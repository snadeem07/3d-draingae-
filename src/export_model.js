// Exports the default model + computed levels from drainage3d.html to JSON (used by levels.html).
// usage: node src/export_model.js <out.json>
const {chromium}=require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader']});const p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../drainage3d.html'));await p.waitForTimeout(1500);
const data=await p.evaluate(()=>{ M=defaults(); compute();
  const r2=v=>Math.round(v*1000)/1000;
  return {UL, datum:M.datum, hl:M.hl,
    runs:M.runs.map((r,k)=>({id:r.id,type:r.type,lvl:r.lvl,from:refName(r.from),to:refName(r.to),len:r2(R.runs[k].len),e0:r2(R.runs[k].e0),e1:r2(R.runs[k].e1),pts:R.runs[k].p3.map(q=>[r2(q.x),r2(q.z)])})),
    gtb:M.gt.map((g,k)=>({id:g.id+'→'+M.mh[g.mh].id,type:'waste',lvl:'UG',from:g.id,to:M.mh[g.mh].id,len:r2(R.gts[k].len),e0:r2(R.gts[k].il),e1:r2(M.mh[g.mh].il+M.mainD-M.branchD),pts:[[r2(g.x),r2(g.z)],[r2(M.mh[g.mh].x),r2(M.mh[g.mh].z)]]})),
    main:M.mh.map((m,i)=>{const b=i<M.mh.length-1?M.mh[i+1]:{id:'MUN-MH',x:M.mun.x,z:M.mun.z,il:R.munIL};return {id:m.id+'→'+b.id,type:'main',lvl:'UG',from:m.id,to:b.id,len:r2(R.pipes[i].len),e0:m.il,e1:r2(b.il),pts:[[m.x,m.z],[r2(b.x),r2(b.z)]]};}),
    stacks:M.stacks.map(s=>({id:s.id,name:s.name,x:r2(s.x),z:r2(s.z),codes:s.codes})),
    mh:M.mh.map(m=>({id:m.id,x:m.x,z:m.z,cl:m.cl,il:m.il})), mun:{x:M.mun.x,z:r2(M.mun.z)},
    gt:M.gt.map(g=>({id:g.id,x:r2(g.x),z:r2(g.z)})),
    cos:M.cos.map((c,k)=>({id:c.id,lvl:c.lvl,x:r2(R.coPos[k].x),z:r2(R.coPos[k].z),e:r2(R.coPos[k].e)}))};});
require('fs').writeFileSync(process.argv[2],JSON.stringify(data)); console.log('runs',data.runs.length);await b.close();})();
