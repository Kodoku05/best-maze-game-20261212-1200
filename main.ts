import {cpSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {buildDossier,DossierError} from './vendor/makefun-game.ts';
const output=resolve(process.env.MAKEFUN_OUTPUT_DIR||'/output');
try{mkdirSync(output,{recursive:true});for(const dir of ['game','screenshots']){rmSync(join(output,dir),{recursive:true,force:true});cpSync(new URL('./'+dir,import.meta.url),join(output,dir),{recursive:true});}writeFileSync(join(output,'dossier.json'),buildDossier(output,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000}));}catch(error){if(error instanceof DossierError){console.error(error.message);process.exit(1);}throw error;}
