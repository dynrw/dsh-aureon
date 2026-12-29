const {chromium}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');
process.chdir(path.resolve(__dirname,'..'));

async function check(browser,reduced){
  const page=await browser.newPage({offline:true,reducedMotion:reduced?'reduce':'no-preference'});
  try{
    await page.addScriptTag({path:'src/live.js'});
    await page.addScriptTag({path:'src/field.js'});
    const result=await page.evaluate(()=>fieldWorker(({render})=>{
      const canvas=document.createElement('canvas');
      let next,error;
      const engine=render(canvas,message=>{if(message.error)error=message.error},{
        requestAnimationFrame(fn){next=fn;return 1},
        cancelAnimationFrame(){next=null}
      });
      const pulse=createPulse();
      const params={...pulse.read(1000,null,{}).frame,x:0,y:0,ratio:1.32,size:286,camera:1.075,
        light:1,away:false,still:false,lab:true,snapshot:true,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
      const target=document.createElement('canvas');
      target.width=target.height=202;
      const ctx=target.getContext('2d',{willReadFrequently:true});
      function sample(){
        ctx.fillStyle='#fff';ctx.fillRect(0,0,202,202);
        ctx.drawImage(canvas,(202-canvas.width)/2,(202-canvas.height)/2);
        const rgba=ctx.getImageData(0,0,202,202).data;
        const out=[];
        for(let y=2;y<200;y+=2)for(let x=2;x<200;x+=2){
          if((x-101)**2+(y-101)**2<96**2)out.push(rgba[(y*202+x)*4+2]);
        }
        return out;
      }
      function similarity(a,b){
        const avg=list=>list.reduce((s,x)=>s+x,0)/list.length;
        const u=avg(a),v=avg(b);
        let p=0,q=0,r=0;
        for(let i=0;i<a.length;i++){
          const x=a[i]-u,y=b[i]-v;
          p+=x*x;q+=y*y;r+=x*y;
        }
        if(Math.min(p,q)<a.length*20)throw Error('Empty or flat image');
        return r/Math.sqrt(p*q);
      }
      engine.update(params);
      const series=[];
      for(let i=0;i<=120;i++){
        next(1000+i*100);
        if(error)throw Error(error);
        if(i%20===0)series.push(sample());
      }
      const idle=series.slice(1).map((f,i)=>Number(similarity(series[i],f).toFixed(4)));
      const rates=[];
      let now=13000;
      pulse.accept({type:'turn/start'},now);
      for(const load of [0,1]){
        const frame={...params,...pulse.read(now,null,{}).frame,load};
        engine.update(frame);
        for(let i=0;i<65;i++)next(now+=80);
        const pose=engine.pose();
        pose.motion.reelTick=142;
        engine.restore(pose);engine.update(frame);
        const start=now;
        for(let i=0;i<25;i++)next(now+=80);
        if(error)throw Error(error);
        rates.push(Number(((engine.pose().motion.reelTick-142)*1001/24/(now-start)).toFixed(4)));
      }
      engine.stop();
      return {idle,rates};
    }));
    console.log(reduced?'reduce':'normal',result);
    const [simple,busy]=result.rates;
    assert(simple>=.983&&simple<=1.017&&busy>=1.275&&busy<=1.3001,'Unexpected working cadence');
    assert(result.idle.every(x=>Number.isFinite(x)&&x<.98),'Standby geometry must move, not just change brightness');
  }finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-first-run','--disable-background-networking','--enable-webgl','--ignore-gpu-blocklist','--force-color-profile=srgb']});
  try{
    await check(browser,true);
    await check(browser,false);
  }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
