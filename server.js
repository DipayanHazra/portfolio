// Zero-dependency backend. Run: node server.js  (Node 18+)
const http=require('http'),fs=require('fs'),path=require('path');
const PUB=path.join(__dirname,'public'),DATA=path.join(__dirname,'data');
const TYPES={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mp4':'video/mp4','.jpg':'image/jpeg'};
const hits=new Map();let cache={t:0,d:[]};
const json=(res,code,o)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};

http.createServer(async(req,res)=>{
  const url=req.url.split('?')[0];
  if(url==='/api/contact'&&req.method==='POST'){
    const ip=req.socket.remoteAddress,now=Date.now();
    const recent=(hits.get(ip)||[]).filter(t=>now-t<6e5);
    if(recent.length>=5)return json(res,429,{error:'Too many messages. Try later.'});
    let body='';
    for await(const c of req){body+=c;if(body.length>1e4)return json(res,413,{error:'Message too long.'})}
    try{
      const {name,email,message,website}=JSON.parse(body);
      if(website)return json(res,200,{ok:true}); // spam trap
      if(!name?.trim()||!/^\S+@\S+\.\S+$/.test(email||'')||!message?.trim())throw 0;
      fs.mkdirSync(DATA,{recursive:true});
      fs.appendFileSync(path.join(DATA,'messages.jsonl'),JSON.stringify({name,email,message,at:new Date().toISOString()})+'\n');
      hits.set(ip,[...recent,now]);
      return json(res,200,{ok:true});
    }catch{return json(res,400,{error:'Please fill every field correctly.'})}
  }
  if(url==='/api/repos'){
    if(Date.now()-cache.t>6e5){
      try{
        const r=await fetch('https://api.github.com/users/DipayanHazra/repos?sort=updated&per_page=30',{headers:{'User-Agent':'portfolio'}});
        if(r.ok)cache={t:Date.now(),d:(await r.json()).filter(x=>!x.fork).slice(0,4).map(x=>({name:x.name,url:x.html_url,about:x.description,lang:x.language}))};
      }catch{}
    }
    return json(res,200,cache.d);
  }
  const file=path.join(PUB,url==='/'?'index.html':path.normalize(url));
  if(!file.startsWith(PUB+path.sep))return json(res,403,{error:'Forbidden'});
  fs.stat(file,(err,s)=>{
    if(err||!s.isFile())return json(res,404,{error:'Not found'});
    const head={'Content-Type':TYPES[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
    const m=/bytes=(\d*)-(\d*)/.exec(req.headers.range||'');
    let start=0,end=s.size-1,code=200;
    if(m&&(m[1]||m[2])){
      if(m[1]){start=+m[1];if(m[2])end=Math.min(+m[2],end)}else start=Math.max(s.size-m[2],0);
      if(start>end){res.writeHead(416);return res.end()}
      code=206;head['Content-Range']=`bytes ${start}-${end}/${s.size}`;
    }
    head['Content-Length']=end-start+1;res.writeHead(code,head);
    fs.createReadStream(file,{start,end}).pipe(res);
  });
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
