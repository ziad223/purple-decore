const sharp=require('sharp'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','images');
(async()=>{
 for(const f of fs.readdirSync(dir).filter(f=>/\.jpg$/i.test(f))){
  const n=f.replace(/\.jpg$/i,'');
  const w=['hero','cta'].includes(n)?1920:1280;
  const img=sharp(path.join(dir,f)).resize({width:w,withoutEnlargement:true});
  await img.clone().webp({quality:76}).toFile(path.join(dir,n+'.webp'));
  const m=await sharp(path.join(dir,f)).metadata();
  console.log(n,m.width,m.height,fs.statSync(path.join(dir,n+'.webp')).size>>10,'KB');
 }
 const root=path.join(__dirname,'..');
 await sharp(path.join(dir,'hero.jpg')).resize(1200,630,{fit:'cover'}).jpeg({quality:80}).toFile(path.join(root,'og-image.jpg'));
 const svg=fs.readFileSync(path.join(root,'favicon.svg'));
 await sharp(svg).resize(32,32).png().toFile(path.join(root,'favicon-32.png'));
 await sharp(svg,{density:600}).resize(180,180).png().toFile(path.join(root,'apple-touch-icon.png'));
 await sharp(svg,{density:600}).resize(192,192).png().toFile(path.join(root,'icon-192.png'));
 await sharp(svg,{density:600}).resize(512,512).png().toFile(path.join(root,'icon-512.png'));
})();
