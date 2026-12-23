import { mkdir, readdir, copyFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';

const root=process.cwd();
const out=path.join(root,'www','assets','pbr');
const temp=await import('node:fs/promises').then(m=>m.mkdtemp(path.join(os.tmpdir(),'beam-pbr-')));
const assets=[
  {id:'Metal050A',folder:'aluminum'},
  {id:'Metal049A',folder:'billet'},
  {id:'Metal059A',folder:'titanium'},
  {id:'Metal053A',folder:'forgedIron'},
  {id:'Metal052C',folder:'castIron'},
  {id:'Fabric004',folder:'carbon'},
  {id:'Metal012',folder:'copper'},
  {id:'Metal060C',folder:'nickel'},
  {id:'Porcelain001',folder:'ceramic'},
  {id:'Metal009',folder:'steel'},
  {id:'Rubber001',folder:'rubber'},
  {id:'Paint001',folder:'paint'},
];
async function downloadWithRetry(url,label){let last;for(let attempt=1;attempt<=6;attempt++){try{const response=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(45000)});if(!response.ok)throw new Error('HTTP '+response.status);const bytes=Buffer.from(await response.arrayBuffer());if(bytes.length<10000)throw new Error('Archive too small');return bytes;}catch(error){last=error;console.warn(label+' attempt '+attempt+'/6 failed: '+error.message);if(attempt<6)await new Promise(resolve=>setTimeout(resolve,1500*attempt));}}throw new Error('Unable to download '+label+': '+last.message);}
async function findFile(dir,pattern){for(const entry of await readdir(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);if(entry.isDirectory()){const nested=await findFile(full,pattern);if(nested)return nested;}else if(pattern.test(entry.name))return full;}return null;}
try{
 await mkdir(out,{recursive:true});
 for(const asset of assets){
  const zip=path.join(temp,asset.id+'.zip');
  const url='https://ambientcg.com/get?file='+asset.id+'_1K-JPG.zip';
  await writeFile(zip,await downloadWithRetry(url,asset.id));
  const unpack=path.join(temp,asset.id);await mkdir(unpack,{recursive:true});
  execFileSync('unzip',['-q',zip,'-d',unpack]);
  const dest=path.join(out,asset.folder);await mkdir(dest,{recursive:true});
  const maps=[
   ['color',/(?:_Color|_Diffuse|_BaseColor)\.jpg$/i],
   ['normal',/(?:_NormalGL|_Normal)\.jpg$/i],
   ['roughness',/_Roughness\.jpg$/i],
   ['metalness',/(?:_Metalness|_Metallic)\.jpg$/i]
  ];
  let copied=0;
  for(const [name,pattern] of maps){const file=await findFile(unpack,pattern);if(file){await copyFile(file,path.join(dest,name+'.jpg'));copied++;}}
  if(!await findFile(dest,/^color\.jpg$/i))throw new Error('No base-color map found in '+asset.id+' archive');
  console.log(asset.id+': packaged '+copied+' PBR maps');
 }
 console.log('CC0 PBR texture pack ready in www/assets/pbr');
}finally{await rm(temp,{recursive:true,force:true});}
