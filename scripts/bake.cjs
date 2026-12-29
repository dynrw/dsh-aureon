const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
process.chdir(path.join(__dirname,'..'));
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-first-run','--disable-background-networking','--force-color-profile=srgb','--enable-webgl','--ignore-gpu-blocklist']});
  try{
    const page=await browser.newPage({offline:true});
    await page.addScriptTag({path:'src/field.js'});
    await page.addScriptTag({path:'src/live.js'});
    const images=await page.evaluate(()=>fieldWorker(({render})=>{
      const result={};
      for(const [id,light]of [['sunrise',1],['ember',0]]){
        const canvas=document.createElement('canvas');
        let f,err;
        const engine=render(canvas,m=>{if(m.error)err=m.error},{requestAnimationFrame:t=>{f=t;return 1},cancelAnimationFrame:()=>{}});
        const idle=createPulse().read(1000,null,{}).frame;
        engine.update({...idle,x:0,y:0,size:800,ratio:1.32,camera:1.075,light,away:false,still:true});
        f(1000);if(err)throw Error(err);
        result[id]=canvas.toDataURL('image/webp',.937).split(',')[1];
        engine.stop();
      }
      return result;
    }));
    for(const [id,data] of Object.entries(images)){
      const b=Buffer.from(data,'base64');
      if(b.length<15000||b.toString('ascii',8,12)!=='WEBP')throw Error('Empty image '+id);
      fs.writeFileSync('assets/'+id+'.webp',b);console.log(id,b.length);
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(String(e).slice(0,230));process.exitCode=1});
