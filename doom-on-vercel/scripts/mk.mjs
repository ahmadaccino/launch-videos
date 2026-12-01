// mk.mjs "start dur Key, start dur Key..." -> script json on stdout
const segs = process.argv[2].split(",").map(s=>s.trim().split(/\s+/));
const ev=[]; for (const [a,d,k] of segs){ev.push([+a,`1:${k}`]);ev.push([+a + +d,`0:${k}`]);}
ev.sort((x,y)=>x[0]-y[0]); console.log(JSON.stringify(ev));
