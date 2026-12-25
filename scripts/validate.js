// CI validation: every test-set line parses, has id/prompt/synthetic; every domain pack complete.
const fs=require('fs'),path=require('path');let errors=0;
for(const pack of fs.readdirSync('domain-packs')){
  const dir=path.join('domain-packs',pack);
  if(!fs.statSync(dir).isDirectory()||pack.startsWith('_'))continue;
  for(const f of ['README.md','rubric.md','examples.md','test-set.jsonl'])
    if(!fs.existsSync(path.join(dir,f))){console.error(`MISSING ${dir}/${f}`);errors++;}
  const lines=fs.readFileSync(path.join(dir,'test-set.jsonl'),'utf8').trim().split('\n');
  lines.forEach((l,i)=>{try{const o=JSON.parse(l);
    if(!o.id||!o.prompt||!(o.synthetic===true||(o.notes&&o.notes.includes('Synthetic')))){console.error(`BAD ITEM ${dir} line ${i+1}`);errors++;}
  }catch(e){console.error(`PARSE ${dir} line ${i+1}`);errors++;}});
  console.log(pack,lines.length,'items');
}
if(errors){console.error(errors+' validation errors');process.exit(1);}
console.log('All datasets valid');
