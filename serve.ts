import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('game');
createServer(async(req,res)=>{try{const path=resolve(root,'.'+decodeURIComponent((req.url||'/').split('?')[0]));if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403).end();return;}let file=path===root?resolve(root,'index.html'):path;let body=await readFile(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css'}[extname(file)]||'application/octet-stream'));res.end(body);}catch{res.writeHead(404).end('Not found');}}).listen(8080,'0.0.0.0',()=>console.log('EMBERMAP ready on port 8080'));
