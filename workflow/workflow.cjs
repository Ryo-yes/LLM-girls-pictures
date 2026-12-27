'use strict';
// Local tooling only. The static gallery does not execute this file.
const {readFileSync, writeFileSync, existsSync} = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const works = require('./prompts.json');
const [action = 'list', id, ...args] = process.argv.slice(2);

async function main() {
  if (action === 'list') {
    for (const work of works) console.log(work.id, work.title, work.references.join(' → '));
    return;
  }
  const entries = action === 'webp' ? works : works.flatMap(w => [w,...(w.retouch || [])]);
  const work = entries.find(w => w.id === id);
  if (!work || !/^(S|PF-|ST-)\d{2}(?:\.[1-9]\d*)?$/.test(id)) throw Error('请先用 list 查看作品编号。');
  if (action === 'prompt') {
    console.log(work.references.map((r,i) => '图'+(i+1)+' '+r).join(' | '));
    console.log(work.prompt);
    return;
  }
  if (action === 'webp') {
    if (args.length !== 1) throw Error('请提供一张已确认的原图路径。');
    const sharp = require('sharp');
    const image = sharp(args[0]);
    const {width,height} = await image.metadata();
    if (width !== 1728 || height !== 2304) throw Error('本辑需要 1728 × 2304 的竖版原图。');
    const full = await image.clone().webp({quality:93,effort:5,smartSubsample:true}).toBuffer();
    const small = await image.clone().resize(600).webp({quality:85,effort:5,smartSubsample:true}).toBuffer();
    for (const [suffix,buf] of [['.webp',full],['-small.webp',small]]) {
      const name=path.join(__dirname, '..', 'docs', 'art', id+suffix);
      if (!existsSync(name) || !readFileSync(name).equals(buf)) writeFileSync(name,buf);
      console.log(path.basename(name),buf.length);
    }
    return;
  }
  if (!['plan','draft'].includes(action)) throw Error('可用命令为 list、prompt、plan、draft、webp。');
  const [project,...refs] = args;
  if (!project || refs.length !== work.references.length || new Set(refs).size !== refs.length ||
      args.some(s => !/^[a-zA-Z0-9_-]+$/.test(s))) {
    throw Error('请提供画布 ID，并按顺序提供不同的参考图节点 ID，顺序为 '+work.references.join(' → '));
  }
  const prompt = work.prompt.replace(/图([12])/g, (_,n) => '{{node:'+refs[Number(n)-1]+'}}');
  const flags = ['node','create','image','--project-id',project,
    '--mode','i2i','--model','seedream_5.5','--ratio','3:4','--resolution','2K','--count','1',
    '--title',work.id+' '+work.title,'--prompt',prompt,
    ...refs.flatMap(value=>['--ref','node:'+value]),'--non-interactive','--format','json'];
  if (action === 'plan') flags.push('--dry-run');
  // No --run flag. A draft must be reviewed and submitted in the user's own canvas.
  const result = spawnSync('dreamina-canvas',flags,{stdio:'inherit',shell:false});
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
main().catch(error => {console.error(error.message);process.exitCode=1;});
