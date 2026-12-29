function fieldWorker(expose){
 'use strict';
 const meshRev=1,lookRev=1,solo=null;
 const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
 const names=new Set(["half","mate","fan","arm","rimA","rimB","rimC","A","B","finA","finB","route","pad","pcb","wave","loose","wake","bus","bridge","short","core","cross","lip","teeth","gear","knot","strand","cloud","strut","board","chips","pane","tendril","skin","motes","dust","astrolabe","stardust","veil1","veil2","veil3","comet","web","beam","planet","dial","dialDust","dialBlue","dialLilac","dialJade","dialComets"]);
 const keys=["half","mate","fan","A","B","finA","finB","route","pad","pcb","wave","loose","wake","bus","bridge","short","core","cross","lip","teeth","gear","knot","strand","strut","board","chips","pane","tendril","skin","motes","dust"];
 const project={
  global:{"cinema":1,"transmission":0.36,"brightness":1.075,"glow":0.836,"veil":0.784,"focus":0.63,"warmth":0.73,"base":"#ff4706","peak":"#ffb338","hue":0,"contrast":1.022,"scale":0.856,"tempo":1,"flow":1,"spin":1,"flip":1,"perspective":5.6,"thickness":1,"faces":0.93,"dots":0.9,"quality":1150,"back":"#0b0d10","aperture":1,"depth":1,"signal":1,"grain":0.79,"ringTilt":0},
  layers:{
   half:{"copies":1,"spacing":36,"on":true,"count":24,"gain":1.01,"width":1,"height":1,"radius":1.26,"relief":0.003,"frequency":5,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1.2,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.17,"span":176,"ribs":4,"skew":0.31,"jitter":0.69,"seed":12,"src":"meridian","cascade":1,"foil":1},
   mate:{"copies":1,"spacing":36,"on":true,"count":23,"gain":1,"width":0.91,"height":1,"radius":1.13,"relief":0.004,"frequency":6,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":0.91,"weight":1.12,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.19,"span":182,"ribs":4,"skew":0.24,"jitter":0.62,"seed":28,"src":"keel","cascade":1,"foil":1,"tremor":1,"penGlow":1},
   fan:{"copies":1,"spacing":36,"on":true,"count":19,"gain":1.01,"width":0.95,"height":1,"radius":1.53,"relief":0.004,"frequency":5,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1.18,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.21,"span":176,"ribs":5,"skew":0.31,"jitter":0.72,"seed":6,"src":"sail","cascade":1,"foil":1},
   A:{"copies":1,"spacing":36,"on":true,"count":3,"gain":1.95,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1.26,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   B:{"copies":1,"spacing":36,"on":true,"count":2,"gain":1.32,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   finA:{"copies":1,"spacing":36,"on":true,"count":37,"gain":0.48,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.92,"points":0.86,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   finB:{"copies":1,"spacing":36,"on":true,"count":29,"gain":0.59,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.92,"points":0.86,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   route:{"copies":1,"spacing":36,"on":true,"count":10,"gain":1,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   pad:{"copies":1,"spacing":36,"on":true,"count":10,"gain":1,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.97,"points":1.03,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   pcb:{"copies":1,"spacing":36,"on":true,"count":19,"gain":0.95,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   wave:{"copies":1,"spacing":36,"on":true,"count":21,"gain":1.49,"width":0.88,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   loose:{"copies":1,"spacing":36,"on":true,"count":3,"gain":0.62,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   wake:{"copies":1,"spacing":36,"on":true,"count":14,"gain":0.98,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.9,"points":0.75,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   bus:{"copies":1,"spacing":36,"on":true,"count":30,"gain":1.49,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   bridge:{"copies":1,"spacing":36,"on":true,"count":14,"gain":0.67,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   short:{"copies":1,"spacing":36,"on":true,"count":9,"gain":1,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   core:{"copies":1,"spacing":36,"on":true,"count":9,"gain":0.68,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   cross:{"copies":1,"spacing":36,"on":true,"count":2,"gain":0.35,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   lip:{"copies":1,"spacing":36,"on":true,"count":6,"gain":0.95,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1.26,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   teeth:{"copies":1,"spacing":36,"on":true,"count":56,"gain":0.64,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   gear:{"copies":1,"spacing":36,"on":true,"count":6,"gain":0.64,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   knot:{"copies":1,"spacing":36,"on":true,"count":19,"gain":0.57,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.9,"points":0.78,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   strand:{"copies":1,"spacing":36,"on":true,"count":22,"gain":0.67,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.95,"points":0.88,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   strut:{"copies":1,"spacing":36,"on":true,"count":8,"gain":1,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   board:{"copies":1,"spacing":36,"on":true,"count":57,"gain":1.08,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.96,"points":1.01,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   chips:{"copies":1,"spacing":36,"on":true,"count":48,"gain":1,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.96,"points":1.01,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   pane:{"copies":1,"spacing":36,"on":true,"count":12,"gain":0.94,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   tendril:{"copies":1,"spacing":36,"on":true,"count":19,"gain":0.57,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   skin:{"copies":1,"spacing":36,"on":true,"count":205,"gain":1.26,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   motes:{"copies":1,"spacing":36,"on":true,"count":22,"gain":0.64,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":0.94,"points":0.86,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
   dust:{"copies":1,"spacing":36,"on":true,"count":106,"gain":0.39,"width":1,"height":1,"radius":1,"relief":0,"frequency":8,"tilt":0,"roll":0,"yaw":0,"offset":0,"x":0,"y":0,"drift":0,"rate":1,"breathe":0,"pulse":1,"weight":1,"dots":1,"points":1,"panels":1,"ink":1,"angle":0,"hue":0,"shake":0,"gap":0.24,"span":176,"ribs":3,"skew":0.38,"jitter":0.71,"seed":0,"src":"146"},
  },
  plan:{"mode":"auto","fade":0.48,"gains":[0.59,0.89,0.96,0.98,0.86,0.79,0.84,0.93,0.94,1.02,0.91,0.95,0.76,0.84],"points":[0.78,0.97,0.99,0.94,0.89,0.89,0.88,0.97,0.95,1.03,0.95,0.96,0.75,0.84],"speed":[0.58,0.98,1.03,1.01,0.75,0.52,0.83,0.93,0.86,0.97,0.94,0.92,0.36,0.74],"tint":[-0.065,0.03,-0.046,0.065,-0.19,0.045,-0.015,0.058,0.02,-0.078,0.038,0.05,0.012,-0.047],"light":[0.87,1.01,0.97,1.01,0.94,0.94,0.96,0.99,0.96,0.99,0.98,0.99,0.87,0.92],"bloom":[0.78,0.93,0.87,0.92,0.81,0.82,0.84,0.92,0.85,0.89,0.91,0.93,0.72,0.86],"masks":{"half":16383,"mate":16383,"fan":16383,"A":16383,"B":16383,"finA":1090,"finB":2308,"route":2196,"pad":1572,"pcb":516,"wave":16383,"loose":8,"wake":136,"bus":3080,"bridge":2274,"short":776,"core":16383,"cross":8208,"lip":16383,"teeth":4624,"gear":12352,"knot":2,"strand":8194,"strut":16383,"board":16383,"chips":16383,"pane":9472,"tendril":132,"skin":16383,"motes":16383,"dust":1}}
 };
 const tau=Math.PI*2;
 const library=(()=>{let shell;return ()=>shell??=geom146()})();
function geom146(){
    const tags=[];function mark(name){tags.push([name,lines.length,stars.length,facets.length])}

    const tau=Math.PI*2;
    let seed=41751;
    function random(){seed=Math.imul(1664525,seed)+1013904223>>>0;return seed/4294967296}
    const range=(lo,hi)=>lo+(hi-lo)*random();
    const {cos,sin}=Math;
    const lines=[],stars=[],facets=[];

    function film(n,near,far,type,key,power){
      const sample=(p,t,alpha)=>[...p,type,key,alpha*sin(Math.PI*t),1];
      let a=sample(near(0),0,power),b=sample(far(0),0,0);
      for(let i=1;i<=n;i++){
        const t=i/n,c=sample(near(t),t,power),d=sample(far(t),t,0);
        facets.push(...a,...b,...c,...c,...b,...d);
        a=c;b=d;
      }
    }

    function face(a,b,c,d,f,id,base,rim,fin=false){
      const u=[...a,f,id,base,1],v=[...b,f,id,base,1];
      const w=[...c,f,id,rim,fin?2:1],z=[...d,f,id,rim,fin?2:1];
      facets.push(...u,...v,...w,...w,...v,...z);
    }
    const pt=(v,f,b,a,size)=>stars.push(v[0],v[1],v[2],f,b,a,size);
    const line=(p,q,f,b,a)=>lines.push(...p,f,b,a,1,...q,f,b,a,1);
    const sphere=(lon,lat,r=1)=>[r*cos(lat)*cos(lon),r*sin(lat),r*cos(lat)*sin(lon)];
    function plane(a,b){
      const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
      return ([x,y,z])=>{
        const u=ca*y-sa*z, v=sa*y+ca*z;
        return [x*cb-u*sb,x*sb+u*cb,v];
      };
    }

    const trace=(n,fn,f,key,power,beads=0)=>{
      let p=fn(0);
      for(let i=1;i<=n;i++){
        const q=fn(i/n);
        line(p,q,f,key,power);
        if(beads&&i%beads===0)pt(q,f,key,range(.42,1.38),range(1.4,4));
        p=q;
      }
    };
    for(let k=0;k<12;k++){ mark('core');
      const tilt=plane(range(-1,1),range(-.48,.52));
      const a=range(0,tau), length=range(2.1,5.9),r=range(.077,.176);
      for(let b=0;b<3;b++)trace(26,t=>{
        const p=a+t*length;
        const x=r+.023*sin(p*3+k)+b*.007;
        return tilt([x*1.24*cos(p)+.03*sin(2*p),x*.72*sin(p),.07*sin(p*2+k)]);
      },0,k,b===0?.69:.23,b===0?6:0);
    }

    for(let k=0;k<5;k++){ mark('cross');
      const orient=plane(.53*sin(3.29*k),k*2.4);
      const glow=(t,h)=>orient([.133*cos(3.26*t+k),.076*sin(3.26*t+k),
                                .04*cos(5.*t+k)+h*sin(Math.PI*t)]);
      film(11,t=>glow(t,0),t=>glow(t,.071),0,k,.138);
    }

    for(let k=0;k<35;k++){ mark('bus');
      const side=k%4?1:-1, x=range(.04,.305),y=range(-.137,.137),z=range(-.21,.21);
      const len=range(.18,.99)-x*.4,delta=range(-.12,.16);
      const q=range(.18,.6);
      const at=u=>[side*(x+len*u),y+delta*Math.max(0,Math.min(1,(u-q)*8)),z+.016*sin(u*7+k)];
      trace(15,at,5,k,k%4===0?.39:.155,0);
      pt(at(q),5,k,.97,2.9);
    }

    const hoop=(f,r,a,length,depth,thickness,n,alpha)=>{
      const at=(t,h=0,d=0)=>[cos(a+t*length)*(r+thickness*d),sin(a+t*length)*(r+thickness*d),(h-.5)*depth];
      for(const [h,d,b] of [[0,0,1],[0,1,.75],[1,0,.68],[1,1,.55],[.5,0,.27],[0,.56,.35]]){
        trace(n,t=>at(t,h,d),f,13*h+17*d,b*alpha,h===0?7:0);
      }
      for(let j=0;j<5;j++){
        const start=j*.2+.021,span=.084+.073*(.5+.5*sin(j*7.13+r*29));
        film(5,t=>at(start+t*span,0,.1),t=>at(start+t*span,.94,.85),f,j+9,.104*alpha);
      }

      const keys=f===1?1.4:3.4;
      const count=Math.round(length*9);
      for(let j=0;j<count;j++){
        const u=(j+.12)/count,env=sin(Math.PI*u);
        const tip=u+(.34+.14*sin(j*2.43))/count;
        if(j%7===2||j%7===3||env<.24)continue;
        const id=Math.round(11*(a+u*length+6));
        const h=.56+.26*sin(j*1.8);
        const atFin=(t,v,dr)=>at(t,h+v,1+dr/thickness);
        const reach=.012+.009*(.5+.5*sin(id*.89));
        const A=atFin(u,-.20,0),B=atFin(tip,-.20,0),C=atFin(u,-.20,reach),D=atFin(tip,-.20,reach);
        const E=atFin(u,.26,reach),F=atFin(tip,.26,reach);
        face(A,B,C,D,keys,id,.033,.111,true);
        face(A,atFin(u,.26,0),C,E,keys,id,.062,.155,true);
        facets.push(...C,keys,id,.186,2,...D,keys,id,.186,2,...E,keys,id,.095,2,
                    ...E,keys,id,.095,2,...D,keys,id,.186,2,...F,keys,id,.095,2);
        lines.push(...A,keys,id,.21,1,...C,keys,id,.32,2,...C,keys,id,.71,2,...D,keys,id,.71,2,
                   ...C,keys,id,.52,2,...E,keys,id,.52,2);
        if(j%4===0)pt(E,keys,id,.91,2.25);
      }
      for(let j=0;j<3;j++){
        const u=.07+j*.32,l=.19+.036*cos(j*3.1+r);
        film(9,t=>at(u+t*l,0,1),t=>at(u+t*l,.95,1),f,j,.131*alpha);
        film(8,t=>at(u+t*l,0,.9),t=>at(u+t*l,.02,.87-.86*sin(Math.PI*t)),f,j,.114*alpha);
      }
      for(let j=0;j<n;j++){
        const u=j/n,power=j%8===0?.78:j%2?.14:.069;
        line(at(u,0),at(u,1),f,j,power*alpha);
        if(j%2===0)line(at(u,0),at(u,0,1),f,j,power*alpha);
        if(j%7===0){
          const t=Math.min(1,u+.04);
          line(at(u,.74,-.32),at(t,.74,-.32),f,j,alpha*.48);
          pt(at(u,.74,-.32),f,j,alpha*1.8,3.6);
        }
      }
    };
    mark("A");    hoop(1,.563,-1.91,4.45,.103,.035,115,.99);
    mark("A");    hoop(1,.575,2.68,1.35,.085,.024,40,.60);
    mark("A");    hoop(1,.546,-1.56,1.18,.017,.008,26,.53);
    mark("B");    hoop(3,.807,-2.88,3.2,.046,.017,80,.75);
    mark("B");    hoop(3,.811,.68,2.28,.022,.013,62,.57);

    for(let j=0;j<76;j++){ mark('board');
      const az=range(0,tau),el=Math.asin(range(-.98,.98)),r=range(.949,1.014);
      const scale=1/Math.max(.36,cos(el)),lw=range(.072,.25),h=range(.035,.144);
      const board=(x,y,z=0)=>sphere(az+x*scale,el+y,r+z);

      const power=range(.17,.59),ic=j%4===0,tag=ic?2.2:2;
      if(ic){
        const p=board(0,0),q=board(lw,0),v=board(0,h),w=board(lw,h);
        const a=board(0,0,-.036),b=board(lw,0,-.036),c=board(0,h,-.036);
        face(p,q,v,w,tag,j,.084,.017);
        face(a,c,p,v,tag,j,.022,.14);
        line(p,a,tag,j,.62);line(a,b,tag,j,.36);line(a,c,tag,j,.41);line(c,v,tag,j,.48);
        const k=(x,y,z=.018)=>board(lw*x,h*y,z);
        face(k(.18,.23),k(.54,.23),k(.18,.59),k(.54,.59),tag,j,.17,.086);
        line(k(.18,.23,0),k(.18,.23),tag,j,.69);line(k(.18,.23),k(.54,.23),tag,j,.5);
        pt(k(.54,.23),tag,j,1.46,2.6);
      }
      for(let k=0;k<6;k++){
        const y=k*h/6,x=range(-.08,.06),end=x+range(.29,1.16)*lw;
        const jump=range(-.03,.036);
        const p=board(x,y),q=board(x+.32*lw,y);
        const b=board(x+.32*lw+Math.abs(jump),y+jump);
        const c=board(end,y+jump);
        line(p,q,tag,j,power);line(q,b,tag,j,power);line(b,c,tag,j,power);
        pt(p,tag,j,range(.24,1.1),range(1.1,3.3));
        if(k%3===0)pt(c,tag,j,1.41,range(2.4,5.9));

        if(k%2===0)pt(b,tag,j,range(.62,1.51),range(1.45,2.9));
        if(k===1||k===4)pt(q,tag,j,.76,1.84);
      }
      if(j%3===0){
        for(let i=0;i<6;i++)line(board(i*.017,0),board(i*.017,h,.089),tag,j,power*.77);
        pt(board(0,h,.089),tag,j,1.17,5.3);
      }
      if(j%2===0){
        const v=board(0,0),q=v.map(x=>x*.72),w=q.map((x,i)=>i===1?x+.056:x*.83);
        line(v,q,tag,j,.31);line(q,w,tag,j,.21);line(w,w.map(x=>x*.31),tag,j,.136);
        pt(q,tag,j,1.1,3.8);
      }
    }

    seed=0x5d9acce3;

    for(let j=0;j<70;j++){ mark('chips');
      const lon=range(0,tau),lat=Math.asin(range(-.98,.98)),r=range(.947,1.048);
      const length=range(.12,.69);
      trace(10,t=>sphere(lon+t*length,lat,r),2,j,range(.17,.55),j%3?0:3);
      trace(6,t=>sphere(lon+.026*t,lat+t*.15,r),2,j,range(.15,.46),0);
    }

    for(let k=0;k<12;k++){ mark('pane');
      const orient=plane(sin(k*4.12)*1.36,k*2.4),l=.64+.55*(.5+.5*cos(k*1.64));
      const curl=(t,w)=>orient(sphere(k*2.88+l*t,.08*sin(3*t+k)+w*.068*sin(t*Math.PI),
        .991+.036*sin(t*5+k)+.014*w));
      film(14,t=>curl(t,.1),t=>curl(t,1),2,k+140,.116);
      trace(18,t=>curl(t,.1),2,k+140,.42);
    }

    for(let j=0;j<3;j++){ mark(['rimA','rimB','rimC'][j]);
      const f=4+.2*j;
      const a=[1.79,-1.74,.85][j], len=[2.77,.79,.73][j];
      const at=(t,d,z)=>{
        const radius=.968+.258*d;
        const projected=Math.sqrt(radius*radius-z*z);
        return [projected*cos(a+len*t),projected*sin(a+len*t),z];
      };

      const sweep=(t,d)=>at(.06+.86*t,.19+(.29+.17*j)*sin(Math.PI*t)+d,.135+.066*sin(4*t+j));
      film(30,t=>sweep(t,0),t=>sweep(t,-.31*sin(t*Math.PI)),f,j,.146);
      trace(36,t=>sweep(t,0),f,j,.59);
      trace(31,t=>sweep(t,-.077),f,j,.37);
      for(let k=0;k<3;k++){
        const u=.04+.31*k,span=k===1?.18:.28;
        film(10,t=>at(u+t*span,.25,-.17),t=>at(u+t*span,.25,-.17+.27*sin(t*Math.PI)),f,j,.136);
        film(8,t=>at(u+t*span,.25,-.17),t=>at(u+t*span,.03,-.17),f,j,.174);
      }
      for(const d of [.12,.255]){
        trace(48,t=>at(t,d,-.17),f,j,.46,3);
        trace(48,t=>at(t,d,.17),f,j,.27,6);
      }
      for(let i=0;i<=38;i++){
        if(i%7===4)continue;
        const u=i/38,z=.155+.014*cos(i*3.3);
        if(i%5!==2)line(at(u,.255,-z),at(u,.255,z),f,i,i%3?.12:.65);
        if(i%3===0||i%5===0){
          for(const h of [-z,z]){
            const p=at(u,.255,h);
            line(at(u,.007,h),p,f,i,.6);pt(p,f,i,1.42,3.6);
          }
        }
        if(i%9===0){
          const t=Math.min(1,u+.15);
          trace(12,q=>at(u+(t-u)*q,.22,.12),f,i,.68,4);
        }
      }
    }

    for(let i=0;i<36;i++){ mark('tendril');
      const rot=plane(range(0,tau),range(0,tau)),a=range(0,tau),l=range(.11,.57);
      const r=range(.943,.997),d=range(-.019,.019);
      for(let j=0;j<2;j++){
        const strand=t=>rot(sphere(a+t*l,d+.007*j+.018*sin(i+t*9)+.006*cos(t*32+i),r+.009*j+.016*cos(t*15+i)));
        trace(11,strand,2,i,j?.16:.33,4);
      }
    }
    for(let i=0;i<14;i++){ mark('short');
      const dir=i%3?1:-1, w=range(.13,.48),level=range(-.12,.12),lift=range(-.22,.22);
      trace(24,t=>[dir*(.055+w*t),level+t*lift+.023*cos(t*9+i)+.01*sin(t*22+i),.133*cos(i+t*4)],5,i,.46,7);
    }
    for(let i=0;i<245;i++){ mark('dust');
      const radius=i<191?range(.91,1.02):range(.24,.91);
      const p=sphere(random()*tau,Math.asin(range(-1,1)),radius);
      pt(p,6,i,range(.14,.71),range(.86,2.28));
    }

    seed=0xfafbc89d;
    for(let row=0;row<27;row++){ mark('wave');
      const spine=row%6===1,across=(row-13)/13+range(-.026,.026);
      const offset=range(-.012,.012),start=range(-1.41,spine?-.63:.96);
      const extent=spine?range(4.9,6.05):range(2.3,5.12);
      const strength=spine?range(.31,.48):range(.071,.195);
      const n=Math.ceil(extent*21);
      const strand=t=>[start+extent*t,across+.073*sin(6.4*t+row),offset];
      let p=strand(0);
      for(let i=1;i<=n;i++){
        const t=i/n,a=strength*Math.pow(sin(Math.PI*(i-.5)/n),.58);
        const v=strand(t);
        if(spine||random()>.07)line(p,v,7,row,a);
        if(random()<.19)pt(v,7,row,a*2.6,range(1.12,2.65));
        p=v;
      }
      if(spine){
        const strip=t=>strand(.08+t*.84);
        film(26,strip,t=>{
          const [a,w,d]=strip(t);
          return [a,w+.36*sin(Math.PI*t),d+.008];
        },7,row,.075);
      }
    }

    for(let j=0;j<6;j++){ mark('loose');
      const loose=(t,w,h)=>[.76*j+2.5*t,(j%2?1:-1)*(.42+.95*sin(Math.PI*t))+w,
                            h+.057*cos(5*t+j)];
      film(16,t=>loose(t,0,0),t=>loose(t,.22,.008),7,32+j,.103);
      film(10,t=>loose(t,0,0),t=>loose(t,0,-.024),7,32+j,.087);
      trace(28,t=>loose(t,0,0),7,32+j,.19);
    }

    for(let k=0;k<14;k++){ mark('wake');
      const a=random()*tau,w=range(-.92,.92);
      for(let j=0;j<10;j++){
        const p=[a+range(-.073,.073),w+range(-.09,.09),range(-.012,.012)];
        pt(p,7.23,k,range(.51,1.46),range(1.24,3.12));
      }
    }
    seed=0x7018e6d0;

    const lip=(r,a,z)=>[cos(a)*r,sin(a)*r,z];
    for(let k=0;k<13;k++){ mark('lip');
      const r=.101+k*.0064, z=.06-.008*k, a=random()*tau, l=k<3?tau:range(2.1,5.5);
      trace(42,t=>lip(r+.002*sin(t*18+k),a+t*l,z),9,k,k<3?.82:.36,k%3===0?8:0);
    }
    for(let k=0;k<113;k++){ mark('teeth');
      const a=k*tau/113;
      const r=k%9===0?.218:.158;
      line(lip(.115,a,.045),lip(r,a+.035,-.018),9,k,k%7?.105:.53);
      if(k%4===0)line(lip(.108,a,.052),lip(.108,a,-.08),9,k,.32);
      pt(lip(range(.114,.19),a,range(-.03,.066)),9,k,range(.29,1.32),range(1,4));
    }

    for(let k=0;k<6;k++){ mark('gear');
      const seq=k%2,orient=plane(seq?.41:-.54,seq?.72:-.25);
      const arc=(t,h,w)=>orient(lip((seq?.213:.269)+w*.015,k*1.047+t*(seq?.83:.64),h*.025));
      const id=seq*100+k;
      film(9,t=>arc(t,-.5,0),t=>arc(t,.5,0),9.15,id,.18);
      film(9,t=>arc(t,.5,0),t=>arc(t,.5,1),9.15,id,.127);
      trace(14,t=>arc(t,.5,0),9.15,id,.52);
      trace(12,t=>arc(t,-.5,1),9.15,id,.27);
      for(let j=0;j<4;j++){
        const u=j*.07+.05;
        line(arc(u,-.5,0),arc(u,.5,1),9.15,id,.63);
        if(!j)pt(arc(u,.5,1),9.15,id,.92,2.54);
      }
    }

    for(let k=0;k<14;k++){ mark('bridge');
      const orient=plane(.87*sin(k*3.6),k*2.4);
      const link=t=>orient(lip(.14+(.45+.24*cos(k*2.6))*t,.52*sin(3.4*t+k)+.56*t,.21*sin(t*4+k)));
      for(let n=0;n<17;n++)line(link(n/17),link((n+1)/17),5,k+90,.42*sin((n+.5)*Math.PI/17));
    }

    for(let k=0;k<10;k++){ mark('route');
      const angle=k*tau/10+range(-.16,.16),depth=range(-.37,.39),slope=range(-.2,.15);
      for(let j=0;j<5;j++){
        const r=.91+random()*.1;
        const reach=v=>lip(.157+v*(r-.157),angle+.012*j+slope*v+.041*sin(v*6+k)+.012*cos(j+v*7),v*depth+.009*j);
        let p;
        for(let i=0;i<=28;i++){
          const q=reach(i/28);
          if(i&&random()>.046)line(p,q,8,k,j===0?.52:range(.065,.22));
          if(i===28||random()<.11)pt(q,8,k,.85,i===28?4.5:2.65);
          if(!j&&i===28){
            const at=(x,y,z)=>[q[0]+x*cos(angle)-y*sin(angle),q[1]+y*cos(angle)+x*sin(angle),q[2]+z];
            const a=at(-.05,-.024,0),b=at(-.05,.024,0),c=at(0,-.024,0),d=at(0,.024,0);
            face(a,b,c,d,8,k+10,.058,.18);
            face(a,c,at(-.05,-.024,.018),at(0,-.024,.018),8,k+10,.035,.143);
            line(a,c,8,k+10,.52);line(c,d,8,k+10,.66);line(a,b,8,k+10,.38);
            pt(c,8,k+10,1.25,2.73);
          }
          p=q;
        }
      }
    }

    for(let j=0;j<19;j++){ mark('knot');
      const a=j*2.39996,span=range(1.25,3.6),r=range(.072,.172);
      const point=u=>{
        const x=a+u*span;
        const radius=r+.018*sin(x*3+j)+.018*cos(2*x-.7*j);
        return lip(radius,x,.035*sin(2*x+j)+.056*cos(x*3.2));
      };
      for(let k=0;k<19;k++){
        const a=k/19,b=(k+1)/19;
        line(point(a),point(b),9.3,j,(j%3===0?.74:.46)*sin(Math.PI*(a+b)*.5));
      }
    }

    for(let j=0;j<22;j++){ mark('strand');
      const side=j%3?1:-1,span=range(.25,.57),offset=range(-.13,.08);
      const y=side*range(.071,.119),slant=range(-.14,.21);
      const fibre=u=>{
        const x=(u-.5)*2*span+offset;
        return [x,y+slant*x-side*.39*x*x+.014*sin(x*16+j),
                .099*side+.083*sin(x*7+.32*j)+.018*cos(x*22+j)];
      };
      for(let k=0;k<32;k++){
        const a=k/32,b=(k+1)/32,alpha=sin(Math.PI*(a+b)*.5);
        line(fibre(a),fibre(b),9.6,j,(j%5?.31:.61)*alpha);
        if((j+3*k)%13===1)pt(fibre(b),9.6,j,1.17*alpha,2.55);
      }
      if(j%6===0)film(14,fibre,u=>{
        const [x,y,z]=fibre(u);
        return [x,y-.012,z+.069*sin(Math.PI*u)];
      },9.6,j,.105);
      if(j%5===1)film(18,fibre,u=>{
        const [x,y,z]=fibre(u);
        return [x,y+.052*sin(Math.PI*u)*side,z+.024];
      },9.6,j,.128);
    }
    seed=0xf30ebbea;

    for(let k=0;k<22;k++){ mark('motes');
      const angle=range(0,tau),lat=range(-1.14,1.14);
      for(let j=0;j<14;j++){
        const p=sphere(angle+range(-.18,.18),lat+range(-.025,.025),range(.969,1.032));
        pt(p,6,k,range(.42,1.6),j%12?range(1,3.45):range(3.5,6.2));
      }
    }
    seed=0x2b2191e6;

    for(let j=0;j<205;j++){ mark('skin');
      const a=j*2.39996323, l=Math.asin(1-(j+.5)*2/205);
      const n=sphere(a,l),u=[-sin(a),0,cos(a)];
      const v=[-sin(l)*cos(a),cos(l),-sin(l)*sin(a)];
      const angle=range(-1.32,1.32);
      const dir=u.map((p,k)=>p*cos(angle)+v[k]*sin(angle));
      const span=range(.044,.19);
      const point=(t,r)=>n.map((p,k)=>r*(p*cos(t)+dir[k]*sin(t)));
      trace(5,t=>point(t*span,1.012),2,j,.38,0);
      if(j%3===0)trace(4,t=>point(t*span*.65,1.023),2,j,.21,0);
      const contact=point(span,1.012);
      pt(contact,2,j,1.23,2.64);
      if(j%3===0)line(contact,point(span,.976),2,j,.28);
    }

    for(const arr of [lines,stars])for(let i=0;i<arr.length;i+=7){
      const type=arr[i+3];
      if(type!==2&&type!==2.2&&type!==6)continue;
      const r=Math.hypot(arr[i],arr[i+1],arr[i+2]);
      if(r<=1.02)continue;
      const scale=(1.02+.03*Math.tanh((r-1.02)/.066))/r;
      arr[i]*=scale;arr[i+1]*=scale;arr[i+2]*=scale;
    }
    seed=0x073f61ae;

    const band=4.1;
    const surface=(u,v,r)=>{
      const a=(.5+u)*Math.PI,latitude=.354*v;
      const xy=r*cos(latitude);
      return [xy*cos(a),xy*sin(a),r*sin(latitude)];
    };
    const rim=(u,v,offset=0)=>{
      const t=Math.min(1,4.6*u,4.6*(1-u));
      const bevel=.032*v*v+.08*(1-t)*(1-t);
      return surface(u,v,1.211-bevel+offset);
    };
    const under=(u,v)=>surface(u,v,1.094+.006*v*v);

    const joints=[0,.061,.152,.205,.323,.386,.471,.576,.622,.706,.805,.849,.944,1];
    for(let j=0;j<joints.length-1;j++){ mark('half');
      const a=joints[j]+(j?range(.003,.011):0);
      const b=joints[j+1]-(j===joints.length-2?0:range(.003,.009));
      const inset=range(-.023,.004);
      const left=j%4===1?-.67:-1,right=j%5===2?.55:1;
      const at=t=>a+(b-a)*t;
      const edge=(t,v)=>rim(at(t),v,inset);
      const foot=(t,v)=>under(at(t),v);
      const rail=(f,v,power,from=0,to=1)=>{
        trace(4,t=>f(from+(to-from)*t,v),band,j,power);
      };

      const end=j%3===0?.63:.94;
      film(6,t=>edge(.02+end*t,right),t=>edge(.02+end*t,right-.42-.15*sin(t*3.14)),band,j,.147);
      if(j%2===0)film(4,t=>edge(0,left+t*.88),t=>foot(0,left+t*.88),band,j,.10);
      if(j%3!==1){
        film(7,t=>edge(t,left),t=>edge(t,left+.58*sin(t*Math.PI)),band,j,.123);
        film(5,t=>edge(t,right),t=>foot(t,right),band,j,.17);
      }

      rail(foot,left,.29);
      if(j%3!==1)rail(foot,right,.33,.11,.90);
      rail(edge,right,.67,0,j%3===0?.68:1);
      rail(edge,left,.53,j%3===1?.26:0,1);
      if(j%4!==2)rail(edge,right-.074,.37,.055,.48);
      for(const t of [0,1]){
        const cut=t===0?left:right;
        const mid=range(-.24,.24);
        const join=(u,v)=>edge(t+(1-2*t)*u,v);
        line(foot(t,cut),edge(t,cut),band,j,.79);
        line(foot(t,mid),edge(t,mid),band,j,.52);
        trace(4,q=>edge(t,cut+(mid-cut)*q),band,j,.56);
        line(join(0,mid),join(.14,mid-.16),band,j,.61);
        line(join(.14,mid-.16),join(.38,mid-.16),band,j,.52);
        pt(edge(t,cut),band,j,1.15,2.3);
      }

      const count=2+j%4;
      for(let k=0;k<count;k++){
        const v=left+.11+(right-left-.4)*k/count;
        const from=range(.025,.27),end=range(.64,.98),t=range(.31,.47);
        const dy=range(.075,.22);
        const p=edge(from,v),q=edge(t,v),r=edge(t+.12,v+dy),tail=edge(end,v+dy);
        const power=range(.26,.57);
        line(p,q,band,j,power);line(q,r,band,j,power);line(r,tail,band,j,power);
        if(k%2===0)pt(tail,band,j,1.18,2.27);
        if(k===1)line(q,foot(t,v),band,j,.42);
      }
      if(j%3!==2){
        const anchor=range(.3,.73);
        for(let k=0;k<6;k++){
          const t=anchor+.033*k;
          const v=right-range(.11,.32);
          line(edge(t,right),edge(t,v),band,j,k===0?.86:.43);
          if(k%2===0)pt(edge(t,v),band,j,.97,1.96);
        }
      }

      if(j%3!==1){
        const t=j%2?.16:.64;
        const contact=(u,v)=>edge(t+u,right-v);
        line(contact(0,.02),contact(.07,.17),band,j,.69);
        line(contact(.07,.17),contact(.24,.17),band,j,.58);
        line(contact(.24,.17),foot(t+.22,right-.29),band,j,.45);
        for(let k=0;k<9;k++){
          pt(contact(range(.06,.22),range(.05,.21)),band,j,range(.62,1.46),range(1.35,2.88));
        }
      }

      if(j===1||j===5||j===8||j===11){
        for(let k=0;k<28;k++){
          const v=range(-.6,.3);
          pt(edge(range(.11,.38),v),band,j,range(.64,1.55),range(1.3,2.88));
        }
        rail(edge,.34,.77,.07,.39);
        line(edge(.39,.34),foot(.39,.34),band,j,.76);
      }
    }

    const fan=4.12;
    const spans=[[.394,.456],[.468,.537],[.565,.621],[.637,.727],
                 [.738,.774],[.799,.866],[.879,.958]];
    for(const [j,[a,b]] of spans.entries()){ mark('fan');
      const h=[1.374,1.433,1.391,1.444,1.376,1.411,1.351][j];
      const at=t=>a+(b-a)*t;
      const tip=(t,v=0)=>surface(at(t),-.90+v,h-.14*v);
      const base=t=>surface(at(t),-.90,1.10);
      const joint=(t,d)=>surface(at(t),-.91+.15*d,h-.047-.053*d);
      const key=j+15;
      film(5,t=>tip(t),t=>joint(t,.45),fan,key,.137);
      trace(5,t=>tip(t),fan,key,.86);
      trace(4,t=>tip(.04+.68*t,.103),fan,key,.56);
      line(tip(0),tip(0,.103),fan,key,.7);
      const n=j%3+3;
      const corner=j%2?.23:.65;
      line(base(.08),joint(corner,.82),fan,key,.42);
      line(joint(corner,.82),tip(corner+.16,.1),fan,key,.57);
      line(joint(corner,.82),joint(corner+.16,.82),fan,key,.37);

      for(let i=0;i<3;i++){
        const t=.035+range(0,.21);
        const span=range(.19,.48);
        trace(3,q=>tip(t+span*q,.035+i*.05),fan,key,i===1?.61:.38);
      }
      for(let k=0;k<16;k++){
        const u=corner+range(-.10,.17);
        pt(tip(u,range(.015,.25)),fan,key,range(.7,1.36),range(1.45,2.83));
      }
      for(let k=0;k<n;k++){
        const t=k/n+(k?range(-.038,.045):0);
        const start=k===0?base(t):surface(at(t),-.90,range(1.12,h-.055));
        line(start,tip(t+(k===0?.028:range(-.07,.085))),fan,key,k===0?.51:.24);
      }
      line(tip(.72,.103),tip(.88,.2),fan,key,.55);
      line(tip(.88,.2),tip(1,.2),fan,key,.5);
      pt(tip(.72,.103),fan,key,1.04,2.5);
      pt(tip(1),fan,key,1.29,2.12);
    }

    for(let j=0;j<3;j++){ mark('arm');
      const u=[.427,.504,.593][j],id=30+j,reach=[1.382,1.441,1.39][j];
      const path=[[0,0],[.32,0],[.46,-.022],[.69,-.022],[.8,.007],[1,.003]];
      const P=(k,w=0,h=0)=>{
        const [x,y]=path[k];
        return surface(u+y+.009*w,-.84+.078*h+.096*x,1.111+x*(reach-1.111));
      };
      for(let k=0;k<5;k++){
        const a=P(k,-.5,.5),b=P(k,.5,.5),c=P(k+1,-.5,.5),d=P(k+1,.5,.5);
        line(a,c,fan,id,.86);line(b,d,fan,id,.56);
        line(P(k,-.5,-.5),P(k+1,-.5,-.5),fan,id,.40);
        if(k%2===0)face(a,b,c,d,fan,id,.062,.147);
        if(k===2||k===4)face(a,c,P(k,-.5,-.5),P(k+1,-.5,-.5),fan,id,.16,.03);
        if(k!==1){line(c,d,fan,id,.64);pt(d,fan,id,1.26,2.46)}
      }
      face(P(5,-.5,-.5),P(5,.5,-.5),P(5,-.5,.5),P(5,.5,.5),fan,id,.186,.188);
      for(let b=0;b<2;b++){
        const silk=(t,w=0)=>surface(u+.07*t,-.82-.31*t+.068*b*sin(t*4)+w,
          1.112+(reach-1.112)*Math.pow(sin(t*Math.PI),.83)+.008*sin(9*t+b));
        trace(19,silk,fan,id,.27);
        if(!b)film(12,silk,t=>silk(t,.060*sin(t*Math.PI)),fan,id,.082);
      }
    }

    {
      const axes=[[.26,.33],[1.92,-.42],[3.52,.63],[4.78,-.23],[5.61,.16],[2.87,-.71],[1.12,.57],[4.03,-.51]];
      for(const [i,[a,z]] of axes.entries()){
        mark('strut');
        const c=Math.cos(a),s=Math.sin(a),q=Math.sqrt(1-z*z);
        function v(r,w=0,h=0){return [c*(q*r-z*h)-s*w,s*(q*r-z*h)+c*w,z*r+q*h]}
        function link(a,b,p){lines.push(...a,2.36,i,p,1,...b,2.36,i,p,1)}
        function pin(a,p,d){stars.push(...a,2.36,i,p,d)}
        const end=.979+.008*(i%3),dbl=i===1||i===3||i===4;
        for(let j=0;j<16;j++){
          const r=.104+(end-.104)*j/16,u=.104+(end-.104)*(j+1)/16;
          link(v(r),v(u),dbl?.88:.74);
          if(dbl&&j<15)link(v(r,.009+.013*r,.006*r),v(u,.009+.013*u,.006*u),.54)
        }
        if(dbl){
          link(v(end-.055,.021,.006),v(end),.61);
          link(v(.74),v(.81,.019,.005),.48);
          link(v(.13),v(.27,.012,.002),.63)
        }
        link(v(end-.102),v(end-.032,-.025,.012),.51);
        link(v(end-.032,-.025,.012),v(end),.55);
        pin(v(end),.78,2.8);pin(v(.159),.49,1.8)
      }
    }

    return split(tags,lines,stars,facets);
}
function split(tags,lines,stars,facets){
 const src=[lines,stars,facets],result={};
 tags.push(['end',lines.length,stars.length,facets.length]);
 for(let z=0;z<tags.length-1;z++){
  const [key,...start]=tags[z],end=tags[z+1].slice(1),map={};
  for(let m=0;m<3;m++){
   const a=src[m],stride=[14,7,21][m];
   if((end[m]-start[m])%stride) throw Error('split '+key);
   for(let i=start[m];i<end[m];i+=stride){
    const f=a[i+3],n=a[i+4];
    const k=f===1.4?'finA':f===3.4?'finB':f===2.2?'pcb':f===8&&n>=10&&key==='route'&&tags.some(t=>t[0]==='gear')&&tags.some(t=>t[0]==='arm')?'pad':key;
    const id=k.startsWith('fin')?k+'-'+n:k;
    const rec=map[id]??={k,m:[[],[],[]]};
    for(let u=0;u<stride;u++)rec.m[m].push(a[i+u]);
   }
  }
  for(const {k,m} of Object.values(map)){
   if(!names.has(k))throw Error('key '+k);
   (result[k]??=[]).push(m.map(x=>new Float32Array(x)));
  }
 }
 return result;
}
function entry(faced=false){const m=[[],[],[]];const line=(a,b,f,j,l,wa=1,wb=1)=>m[0].push(...a,f,j,l,wa,...b,f,j,l,wb);
 const dot=(p,f,j,l,d)=>m[1].push(...p,f,j,l,d);
 const quad=(a,b,c,d,f,j,l,r)=>{for(const p of [a,b,c,c,b,d])m[2].push(...p,f,j,p===a||p===b?l:r,faced?(p===a||p===b?2:3):1)};
 return {line,dot,quad,get:()=>m.map(x=>new Float32Array(x))}}
const cineFPS=24000/1001,cineRepeat=432,cineEnd=486;
const cineFrame=q=>q<cineEnd?q:54+(q-54)%cineRepeat;
const cineBow=s=>s==='meridian'||s==='keel'||s==='sail';

function choreographer(random=Math.random){
 const between=(a,b)=>a+random()*(b-a);
 const gestures=[
   [1,-.32,.61,-.58],[-.62,.84,-.4,.69],[.36,.61,-1,.28],
   [-.87,-.24,.69,.85],[.57,-1,-.53,.41],[-.28,.48,.95,-.96]
 ];
 let previous=-1,last=-1;
 function gesture(){
   const available=gestures.filter((_,k)=>k!==previous&&k!==last);
   const next=available[Math.floor(random()*available.length)];
   previous=last;last=gestures.indexOf(next);
   return next.map(x=>x*between(.62,1));
 }
 function lane(n,min,max,choose){
   let old=Array(n).fill(0),next=old,duration=0,age=0;
   const current=old.slice();
   return dt=>{
     if(!(dt>0))return current;
     age+=dt;
     if(age>=duration){
       age-=duration;duration=between(min,max);
       old=next;next=choose();
     }
     const t=age/duration,k=t*t*(3-2*t);
     for(let i=0;i<n;i++)current[i]=old[i]+(next[i]-old[i])*k;
     return current;
   };
 }
 const drift=()=>between(-1,1);
 const swing=lane(4,1.65,3.65,gesture);
 const glint=lane(3,.66,1.74,()=>[drift(),drift(),drift()]);
 const rest=lane(3,4.2,9.4,()=>[drift(),drift(),drift()]);
 const pace=lane(1,2.3,5.7,()=>[drift()]);
 let load=0;
 const live={speed:1,restRate:1,yaw:0,pitch:0,load:0};
 function advance(seconds,phase,calm){
   const busy=!phase.slow;
   const demand=busy?clamp(phase.load||0,0,1):0;
   load+=(demand-load)*(1-Math.exp(-seconds*(demand>load?1.13:1.72)));
   const active=busy?seconds:0;
   const [speed]=pace(active);
   const [turn,yaw,pitch]=rest(seconds*calm);
   live.load=load;
   live.speed=busy?Math.min(1.30,(1+.016*speed)*(1+.30*load)):1;
   live.restRate=1+.079*turn;
   live.yaw=.014*yaw;
   live.pitch=.011*pitch;
   swing(active*live.speed);glint(active*live.speed);
   return live;
 }
 function vary(v,calm){
   const [lift,bank,open,roll]=swing(0);
   const [shine,lead,trail]=glint(0);
   const amount=1-calm;
   const small=amount*(1+.1*load);
   v[5]+=.098*lift*small;
   v[6]+=.083*bank*small;
   v[7]+=.082*roll*small;
   v[9]-=.072*bank*small;
   v[10]+=.05*open*small;
   v[11]-=.047*roll*small;
   v[12]*=1+.027*open*small;
   v[13]-=.058*lift*small;
   v[15]+=.073*bank*small;
   v[16]*=1+amount*(.103*shine+.043*lift);
   v[20]*=1+amount*(.076*lead-.038*bank);
   v[24]*=1+amount*(.093*trail+.044*open);
   v[32]+=.076*bank*small;
   v[33]+=.103*roll*small;
   v[34]-=.08*lift*small;
   v[35]-=.085*roll*small;
   v[65]+=.127*roll*small;
   v[69]+=.111*roll*small;
   v[67]+=.14*lead*amount;
   v[71]-=.12*trail*amount;
   v[72]-=.09*open*small;
   v[89]+=.023*lift*small;
   v[96]*=1+amount*(.069*lead+.022*bank);
   v[104]+=.036*bank*small;
 }
 return {advance,vary}
}

function workingFrames(frame,seconds){
 const focusFPS=64/2.44;
 const lead=Math.max(0,344-frame)/cineFPS;
 const span=Math.max(0,408-Math.max(344,frame))/focusFPS;
 const focus=clamp(seconds-lead,0,span);
 return (seconds-focus)*cineFPS+focus*focusFPS
}

function cineAt(table,x){
 let i=0;while(i<table.length-2&&table[i+1][0]<x)i++;
 const a=table[i],b=table[i+1],l=table[i-1]||a,r=table[i+2]||b;
 const h=b[0]-a[0],s=clamp((x-a[0])/h,0,1),z=s*s*(3-2*s);
 const mean=(x,y)=>x*y<=0?0:2*x*y/(x+y),out=[];
 for(let k=1;k<a.length;k++){
   const m=(b[k]-a[k])/h,da=mean(m,(a[k]-l[k])/Math.max(.001,a[0]-l[0])),db=mean(m,(r[k]-b[k])/Math.max(.001,r[0]-b[0]));
   out.push(a[k]+(b[k]-a[k])*z+h*s*(1-s)*((1-s)*da-s*db))
 }
 return out
}

const vaneTracks=[

 [.16,.135,0,[
 [92.45,175,687,3,-2,-2,21,0],[93,139,784,35,-23,-12,121,1.05],
 [94,111,829,36,-23,-7,158,1.23],[94.48,131,842,23,-14,6,147,.88],
 [95,193,787,29,-10,1,106,.99],[95.85,213,778,2,-2,8,51,0]]],
 [.13,.124,0,[
 [92.32,192,641,3,-1,-4,16,0],[93,150,696,33,-12,-8,43,.96],
 [93.64,123,728,19,-11,-6,16,.64],[94,117,741,4,-4,-2,7,0]]],
 [.19,.235,1,[
 [92.79,184,768,2,-1,5,44,0],[93,200,787,21,-10,5,133,1.88],
 [94,151,936,51,-37,25,89,2.81],[95,201,906,30,-17,26,77,2.28],
 [96,225,894,19,-13,32,87,1.76],[97,234,901,9,-5,28,77,.56],
 [97.82,241,905,3,-1,19,28,0]]],
 [.20,.123,1,[
 [92.4,198,667,2,0,7,25,0],[93,188,692,38,4,0,13,.97],
 [94,151,854,43,-24,2,35,2.04],[95,194,835,26,-9,5,36,1.83],
 [96,210,828,17,-5,6,35,1.48],[97.12,230,814,2,-9,4,8,0]]],
 [.15,.089,3,[
 [92,180,633,3,1,6,3,0],[93,183,647,100,-11,-1,6,1.87],
 [93.44,166,670,75,-19,-2,7,1.32],[94,162,775,8,0,-4,121,3.31],
 [94.53,186,813,4,0,5,78,.88],[95.28,203,833,3,0,7,36,0]]],
 [.13,.16,3,[
 [92,179,666,12,-2,1,1,0],[93,186,658,117,4,-1,4,1.55],
 [93.7,183,703,49,9,0,2,.49],[94.12,166,737,24,2,0,2,0]]],
 [.21,.214,0,[
 [93.02,214,850,11,-5,3,15,0],[94,235,979,33,-21,27,49,.53],
 [94.44,201,988,21,-15,24,55,.34],[94.99,114,1002,55,-38,16,46,1.12],
 [95.4,139,1022,62,-41,23,58,.63],[96,252,1021,43,-32,52,88,1.45],
 [96.58,281,1030,19,-21,35,52,.35],[97.07,301,998,5,-7,18,18,0]]],
 [.17,.133,3,[
 [93.34,255,915,0,1,0,0,0],[94,223,952,45,-34,4,8,.94],
 [95,165,963,129,-74,1,4,.71],[96,213,912,66,-49,1,3,.49],[97.18,286,878,6,-5,0,3,0]]],

 [.17,.147,0,[
 [98.44,192,698,5,-4,-1,11,0],[99,172,758,30,-11,-3,27,1.15],
 [99.48,157,797,34,-15,-2,56,1.26],[100,164,844,35,-14,7,91,1.43],
 [101,204,834,18,-6,9,82,1.27],[102,225,842,7,-3,17,47,.46],
 [102.53,235,841,1,0,18,27,0]]],
 [.21,.244,1,[
 [99.02,158,837,19,-6,-1,9,0],[99.6,143,908,40,-17,17,67,1.28],
 [100,172,930,42,-30,27,81,2.54],[101,209,922,19,-7,29,77,2.41],
 [102,233,916,17,-12,29,79,1.79],[103,238,912,8,-7,31,83,.57],
 [103.6,241,909,2,-3,20,33,0]]],
 [.12,.1,3,[
 [99.28,209,715,2,1,1,11,0],[100,179,758,7,-3,-3,27,2.91],
 [100.76,188,819,3,-2,3,33,.56],[101.42,224,886,2,-2,4,27,0]]],
 [.19,.17,0,[
 [100.07,216,935,9,-3,7,18,0],[101,195,990,30,-21,4,8,.76],
 [101.37,176,1038,41,-27,31,39,.42],[102,249,1032,19,-13,32,48,.55],
 [102.81,268,1010,6,-5,11,21,0]]],

 [.035,.123,0,[
 [95,166,620,4,0,4,3,0],[96,184,618,12,-6,2,13,.72],
 [97.6,184,621,41,-29,4,18,1.35],[100,179,633,52,-38,6,16,1.51],
 [104,177,632,65,-37,5,15,1.38],[107,174,637,61,-33,4,14,.58],[110,171,636,44,-27,3,12,0]]],
 [.052,.113,0,[
 [95.44,136,673,2,-3,2,4,0],[96.57,134,680,6,-9,4,18,1.06],
 [99.98,137,674,15,-19,5,20,1.44],[104,131,675,12,-18,5,17,1.29],
 [107,128,681,13,-16,5,20,.51],[110,127,683,4,-5,2,8,0]]],
 [.05,.085,0,[
 [97.88,145,661,1,-3,1,9,0],[99,150,651,13,-18,4,21,1.32],
 [101.3,148,652,12,-18,5,17,1.57],[105,145,653,14,-18,6,18,1.25],[109.9,145,655,4,-8,2,7,0]]],
 [.06,.09,3,[
 [97.81,116,708,2,-1,2,3,0],[100,115,712,3,-3,4,23,.78],
 [104,114,709,5,-6,3,15,1.17],[109,108,710,2,-3,2,6,0]]],

 [-.045,.37,2,[
 [91.91,944,818,2,1,-2,1,0],[93,1003,725,31,12,-14,26,.83],
 [94,1107,751,35,13,-13,26,1.39],[94.42,1090,743,23,8,-4,11,.66],
 [95,1008,723,42,6,-16,26,1.46],[95.63,991,719,24,3,-11,20,1.14],
 [96,983,723,41,7,-16,25,1.12],[97,990,724,19,6,-8,17,0]]],
 [-.025,.34,2,[
 [92.45,985,829,9,5,-4,4,0],[93,1031,835,66,30,-15,19,.63],
 [94,1061,734,33,7,-18,19,.74],[95,1030,705,27,6,-6,15,.89],
 [96,1028,701,19,7,-3,11,.44],[96.89,981,710,8,4,-2,7,0]]],
 [-.03,.30,2,[
 [92.28,998,799,9,5,-3,7,0],[93,1054,780,46,18,-18,15,.53],
 [94,1111,665,50,1,-7,14,1.59],[95,1165,665,46,3,-6,7,.65],
 [96,1107,666,42,2,-5,11,1.33],[97,1057,674,29,3,-4,7,.38],[97.68,1034,675,4,1,-3,3,0]]],
 [-.026,.256,2,[
 [93.13,1077,735,5,3,-3,9,0],[94,1144,676,34,2,-2,7,.89],
 [95,1200,662,39,2,-6,12,1.22],[96,1112,646,39,1,-8,17,.44],[96.74,1066,652,11,3,-1,8,0]]],
 [-.045,.336,2,[
 [98.25,951,801,8,2,-2,3,0],[99,1022,741,35,19,-13,24,.61],
 [100,1052,727,48,4,-12,34,2.06],[101,1020,717,36,9,-12,25,1.33],
 [102,997,711,32,7,-12,20,.61],[103,996,713,13,10,-7,11,0]]],
 [-.033,.236,2,[
 [98.56,1001,800,7,4,-5,3,0],[99,1030,750,44,16,-18,18,.53],
 [100,1096,698,42,0,-16,17,.95],[101,1064,694,17,-17,6,9,1.17],
 [102,1034,683,16,-18,5,10,.46],[103,1019,685,7,-6,3,8,0]]],
 [-.032,.286,2,[
 [99.11,1060,748,6,1,-2,4,0],[100,1114,671,43,1,-9,11,1.14],
 [101,1155,657,48,-2,-10,13,1.25],[102,1116,655,34,6,-6,14,.94],
 [103,1072,669,26,2,-5,8,.32],[103.88,1047,666,9,0,-2,4,0]]],
 [-.056,.37,2,[
 [100.36,1132,663,8,2,-1,4,0],[101,1170,638,38,0,-8,22,.57],
 [102,1123,639,29,4,-5,18,.56],[103.25,1055,645,12,0,-2,6,0]]]
];

function sweptGuide(rows){
 return [-.018,.116,3,rows.map(([q,ax,ay,bx,by,w,power])=>
    [q,(ax+bx)*.5,(ay+by)*.5,bx-ax,by-ay,-w*(by-ay)/Math.max(1,bx-ax),w,power])];
}
vaneTracks.push(
 sweptGuide([[91.8,855,724,930,751,2,0],[93,844,693,1081,785,3.5,1.79],
  [94,815,713,1085,780,3.4,1.56],[95,846,712,1018,760,3,.89],[96.25,890,701,948,717,2,0]]),
 sweptGuide([[92.24,848,717,959,754,2,0],[93,838,710,1060,800,3.6,1.72],
  [94,828,710,1068,748,2.1,1.32],[95.16,905,707,991,741,2,0]]),
 sweptGuide([[92,884,747,975,799,2,0],[93,855,751,1053,863,11,.91],
  [94,857,737,1034,818,6,1.04],[95,895,722,1006,783,4,.49],[95.5,901,721,988,765,1,0]]),
 sweptGuide([[98.12,857,751,907,771,2,0],[99,845,704,1055,757,4,1.32],
  [100,826,704,1057,735,4.6,1.67],[101,861,703,1012,718,2.4,.75],[102,888,702,973,716,2,0]]),
 sweptGuide([[98.4,859,759,932,798,1,0],[99,846,724,1020,803,4,1.61],
  [100,841,705,1045,754,3.2,1.68],[101,899,711,1000,742,1.8,0]]));

vaneTracks.push(
 [-.10,.12,0,[[92.38,980,825,7,3,-4,2,0],[93,1045,780,61,28,-18,12,.43],
    [94,1055,787,51,16,-40,35,.31],[94.9,999,742,17,5,-7,14,0]]],
 [-.105,.11,0,[[98.52,976,794,14,4,-8,3,0],[99,1021,761,47,14,-42,26,.36],
    [100,1023,747,49,17,-49,30,.23],[100.92,1004,725,19,5,-21,12,0]]],
 sweptGuide([[92.18,814,683,866,698,1,0],[93,839,686,1068,795,2.7,.83],
    [94,833,728,1037,808,3.3,1.33],[94.86,910,710,1029,746,2,.14],[95.28,921,698,976,699,1,0]]),
 sweptGuide([[92.33,859,732,899,750,0,0],[93,812,739,1039,865,2.5,1.04],
    [94,822,755,1003,844,2.2,.68],[94.85,904,714,970,747,2,0]]),
 sweptGuide([[91.17,177,641,198,629,2,0],[93,166,646,241,580,2.9,1.31],
    [94,159,659,244,595,3.1,1.76],[98.72,146,661,252,585,2.6,.87],
    [103,150,657,255,580,2.4,.65],[109,144,657,175,630,2,0]]),
 sweptGuide([[94.42,198,811,228,799,2,0],[95,192,832,253,814,3,.58],
    [96,211,812,242,799,2,.5],[96.51,230,789,248,782,2,0]]));

vaneTracks.push(
 sweptGuide([[92.6,137,669,165,653,2,0],[93,117,741,192,707,3,.68],
   [94,107,914,228,838,2.8,.77],[95,139,989,243,925,3.1,.67],[96.25,180,1004,243,969,2,0]]),
 sweptGuide([[98.58,144,762,167,758,1,0],[99.21,154,810,184,792,2,.48],
   [100,180,940,249,896,2.6,.92],[101,183,959,229,915,3.7,.77],[102.4,227,977,257,952,1,0]]),
 sweptGuide([[95.1,143,696,152,690,1,0],[97.5,159,689,184,685,2.6,.97],
   [100,125,718,173,708,3.9,1.31],[103,114,719,169,713,2.5,.93],
   [106,128,715,144,712,1.7,.21],[108,129,715,139,712,1,0]]),
 sweptGuide([[90,157,713,159,707,2,0],[93,118,742,122,731,3.8,1.73],
   [96,112,745,116,733,3.9,1.32],[100,105,749,109,737,3.1,1.56],
   [104,103,745,107,736,2.7,.74],[105.61,111,746,112,742,1,0]]));
function vaneSample(dst,q){
 dst.fill(0);
 if(q<90||q>110)return dst;

 for(let i=0;i<vaneTracks.length;i++){
  const [z,drag,kind,keys]=vaneTracks[i];
  if(q<keys[0][0]||q>keys[keys.length-1][0])continue;
  const [x,y,ux,uy,vx,vy,radiance]=cineAt(keys,q);
  const ahead=cineAt(keys,q+.20),behind=cineAt(keys,q-.20);
  const dx=ahead[0]-behind[0],dy=ahead[1]-behind[1];
  const shutter=drag*Math.min(1,16/Math.max(1,Math.hypot(dx,dy)))*2.5;
  const depth=z+.00041*(x-(x>648?1050:155))+.017*Math.sin(q*.86+i);
  const k=(1-depth/5.6)/(648*.745*.856*.902);
  dst.set([(x-648)*k,(648-y)*k,ux*k,-uy*k,vx*k,-vy*k,depth,radiance,
    dx*shutter*k,-dy*shutter*k,kind,drag],12*i);
 }
 return dst;
}

const orbitNotes=[

 [[0,1.27,-24,83,-14],[10,1.27,-23.5,81,-8],[36,1.28,-22.6,75,7],[54,1.29,-25,64,27],
 [75,1.28,-27.3,53.2,52],[91,1.265,-29,50,67],[110,1.225,-33,47,81],
 [124,1.236,10,22,68],[138,1.27,62,-16,31],[157,1.27,58.2,-19.9,32],
 [180,1.28,52.6,-21,37],[194,1.26,47,-24,41],[202,1.25,45.3,-25,42],[209,1.25,44.67,-25.8,41.6],
 [250,1.227,39.9,-35.2,26.2],[295,1.21,29,-50.2,14.1],[328,1.23,21,-56,2],
 [348,1.304,14,-51,-18],[364,1.38,11,-45,-17],[381,1.415,7,-42,-19],[405,1.413,4,-40,-20],[419,1.349,14,-41,-13],
 [441,1.27,4,-35,-16],[462,1.26,-23,55,9],[486,1.29,-25,64,27],[501,1.28,-27,57,44]],

 [[0,1.124,-54,25,188],[10,1.12,-55.8,23.6,193],[36,1.12,-58.5,18.5,206],[54,1.13,-60,15,211],
 [75,1.14,-72.8,11,221],[95,1.15,-75,5,228],[110,1.15,-69,3,246],
 [118,1.151,-64.9,3.2,251],[128,1.155,-53,6.2,254],
 [186,1.153,-11,34,229],[259,1.124,14,43,201],[306,1.118,33,33,204],[328,1.119,36,28,215],
[347,1.121,16,22,236],[360,1.122,7,13,264],[383,1.134,6,4,291],[398,1.135,3,4,293],[408,1.14,1,5,294],[428,1.133,-29,-3,252],
 [443,1.14,-43,3,192],[459,1.12,-55,16,196],[486,1.13,-60,15,211],[501,1.14,-71,12,217]],

 [[0,1.46,-44,18,132],[54,1.45,-44,18,137],[86,1.444,-49,16,144],[103,1.472,-52,10,133],
 [116,1.498,-54.8,10,134],[138,1.566,-62.4,12.2,132],[148,1.55,-63.8,11.1,134],[157,1.533,-65.3,10.1,136],
 [165,1.549,-67.2,9.68,139],[172,1.574,-70.9,9.51,142],[179,1.58,-77.2,8.87,145],[185,1.561,-80,7.11,145],[194,1.531,-82.6,4.45,145],
 [202,1.505,-84,4.05,146],[211,1.51,-85,2.45,145],[219,1.51,-86,1.36,145],[235,1.489,-88,-1.26,144],
 [250,1.47,-90.12,-2.81,142],[261,1.46,-91.1,-3.21,143],[267,1.433,-91.96,-3.71,143],[272,1.365,-92.9,-4.25,143],[277,1.339,-94,-4.79,144],
 [284,1.285,-98,-8,146],[318,1.275,-112,-11,152],[343,1.26,-105,8,139],[358,1.296,-104,7.5,138],
 [377,1.301,-102,6.28,135],[396,1.298,-99.6,5.94,136],[415,1.311,-97,4.51,137],[455,1.37,-65,9,133],[486,1.45,-44,18,137]]
];
const lampNotes=[

 [[0,0,0,1,0],[2,.04,0,1,0],[4,.37,0,1,.36],[7,.63,0,1,.84],[11,.92,0,1,1],[17,1.15,0,1,1],[25,1.16,0,1,.94],[34,1,0,1,.48],
 [38,1.06,.034,.97,.24],[40,.97,.04,.85,.19],[44,.33,.171,.77,.06],[47,.044,.25,.66,0],[51,.013,.26,.64,0],[54,.065,.29,.6,.01],[58,.36,.23,.82,.01],[66,.94,.03,.98,.05],[74,1.09,0,1,.04],
 [90,1.05,.064,.926,.04],[99,.96,.135,.854,.03],[108,.61,.26,.793,.02],[117,.07,.4,.67,0],[124,.0,.15,.29,0],
 [133,.03,.5,.95,.01],[138,.122,.68,1,.04],[144,.307,.51,1,.05],[152,.76,.19,1,.11],[163,.82,.062,1,.12],[180,.79,.038,1,.1],
 [206,.93,0,1,.16],[222,.95,0,1,.16],[241,1.17,0,1,.17],[251,1.18,0,1,.14],[265,1.10,0,1,.13],[278,1,0,1,.11],[288,.82,0,1,.09],[298,.93,0,1,.08],[308,.77,0,1,.08],
 [315,.64,.04,.94,.06],[319,.57,.05,.81,.07],[324,.44,.09,.632,.08],[328,.33,.15,.492,.05],[342,.15,.22,.59,.09],
 [350,.255,.18,.75,.13],[357,.39,.18,.83,.09],[368,.79,.085,.855,.125],[380,.724,.069,.88,.16],[392,.67,.049,.899,.14],[407,.63,.033,.947,.15],[418,.72,.012,.89,.26],[439,.24,.17,.65,.16],[453,.0,.25,.6,.0],[477,.012,.26,.64,0],[486,.065,.29,.6,.01],[490,.36,.23,.82,.01]],
 [[0,0,0,1,0],[3,.08,0,1,.03],[5,.56,0,1,.19],[8,.78,0,1,.76],[11,1.1,0,1,1],[20,1.08,0,1,1],[30,.99,0,1,.82],
 [40,.91,0,1,.38],[49,.99,0,.99,.17],[54,1.07,0,1,.16],[66,.94,.03,1,.14],[75,.64,.19,.97,.11],[89,.22,.4,.83,.07],[103,.84,.41,.96,.11],
 [111,.93,.34,.93,.08],[125,.33,.29,.73,.1],[138,.17,.12,.74,.08],[146,.49,.09,.72,.12],[158,.86,.02,.81,.13],
 [175,.89,0,.98,.075],[197,.98,0,1,.09],[226,1.03,0,1,.16],[250,1.04,0,1,.15],[266,1.02,0,.96,.16],
 [292,.91,0,.93,.16],[313,.74,0,.86,.18],[328,.46,0,.73,.17],[349,.651,.02,.94,.17],[368,.91,.026,1,.24],[380,.82,0,1,.16],[406,.69,0,1,.09],[419,.67,0,.89,.18],[458,.85,.05,.93,.17],[486,1.07,0,1,.16],[500,.94,.03,1,.14]],
 [[0,0,0,0,0],[54,0,0,0,0],[84,0,.02,.13,0],[93,.06,.033,.15,.04],[99,.11,.02,.163,.14],[105,.43,.0,.21,.2],[110,.57,0,.31,.08],[120,.69,0,.58,.19],
 [138,1,.025,.79,.34],[145,.94,.016,.685,.31],[152,.92,.008,.581,.36],[158,.96,.01,.526,.34],[166,.85,.045,.481,.3],[173,.61,.04,.419,.19],
 [178,.49,.037,.32,.18],[186,.55,.045,.38,.15],[194,.6,.025,.41,.11],[202,.46,.035,.48,.085],[211,.57,.03,.413,.056],[219,.67,.04,.473,.048],
 [241,.63,.1,.469,.028],[250,.48,.11,.443,.023],[263,.41,.104,.423,.022],[270,.38,.128,.416,.012],[276,.21,.135,.375,.0],[282,.0,.16,.31,0],
 [334,.037,.1,.38,0],[345,.505,.03,.43,.12],[354,.83,.015,.475,.11],[367,.973,.016,.507,.2],[379,.91,0,.547,.232],[407,.86,.02,.57,.153],[427,.64,.07,.45,.11],[454,0,.16,.36,0],[486,0,0,0,0]]
];

const lightNotes=[[0,.012,0,0,0],[7,.018,0,0,0],[10,.11,.06,0,.006],[14,.26,.63,.02,.05],[20,.34,.66,.075,.21],[26,.49,.57,.32,.61],[31,.64,.68,.83,.92],[38,.76,.76,.82,.85],[46,.92,1.01,1.06,1.14],[54,1,1.05,1.14,1.18],[65,1,1,1.13,1.14],[82,1,.94,1.15,1.12],[100,1.1,1.18,1.09,1.17],[112,.98,1.01,1.12,1.1],[138,1.07,1.05,.89,.82],[177,1.08,1,.78,.7],[202,1,1.04,1.02,.93],[219,1.02,1.06,1.09,.98],[237,1,.97,1.03,.83],[250,1,.84,.94,.78],[269,1.01,.92,.91,.71],[288,1.09,.97,.88,.74],[316,.98,1.03,.93,.82],[337,1.05,1.17,.86,.96],[357,1.44,.73,.58,.63],[374,1.47,.61,.613,.67],[405,1.39,.61,.662,.61],[444,1,1,1,.92],[486,1,1.05,1.14,1.18],[500,1,1,1.14,1.12]];

const axisNotes=[[0,67,21,26,-27],[12,62,33,35,-29],[28,69,22,53,-34],[54,84,-2,55,-59],[70,85,-1,33,-81],[87,85,0,29,-102],[110,81,0,30,-106],[138,68,42,39,-123],[163,80,49,28,-141],[194,71,43,14,-149],[219,69,38,12,-137],[246,75,36,20,-124],[271,76,35,29,-126],[300,76,28,38,-118],[328,59,42,40,-127],[353,76,13,51,-136],[372,78,4,29,-169],[392,79,6,36,-167],[415,77,2,43,-135],[456,71,-17,62,-41],[486,84,-2,55,-59],[502,85,-1,33,-81]];
const pulseNotes=[[0,0,.55,.0,0],[8,0,1,0,0],[15,.3,1,0,0],[28,.53,.7,.08,.05],[54,1.18,.55,.23,.62],[76,1.02,.37,.44,.65],[103,.95,.5,.92,.72],[112,.91,.36,.93,.58],[137,.41,.29,.45,.16],[163,.27,.38,.28,.11],[193,.4,.36,.22,.29],[219,.6,.39,.25,.45],[244,.5,.36,.49,.58],[269,.31,.34,.61,.48],[300,.35,.3,.69,.37],[336,.58,.41,.48,.5],[360,.62,.56,.22,.43],[390,.7,.5,.43,.22],[420,.62,.46,.59,.32],[460,.9,.4,.45,.49],[486,1.18,.55,.23,.62],[508,1.02,.37,.44,.65]];

const crossings=[
 [[0,-.12,14,0,0],[23,-.175,5,0,.27],[34,-.213,3,.29,.11],
 [43,-.255,1,.65,.17],[54,-.229,-2,.73,.21],[68,-.184,-6,.87,.21],[77,-.152,-3,.87,.14],
 [91,-.109,-1,.76,.05],[110,-.052,2,.59,-.12],[124,-.114,24,.36,.05],
 [138,-.151,48,.91,.14],[146,-.119,45,1,.12],[154,-.088,43,1.1,.08],[160,-.064,42,.98,.02],
 [165,-.042,41.5,.89,-.03],[170,.019,40,.98,.04],[175,.052,39,1.1,.07],[185,.098,38,1.22,-.037],[194,.142,37,1.01,-.11],
 [202,.133,37.5,.89,.05],[210,.15,36.4,1.03,.006],[216,.191,39,1.22,-.03],[224,.221,36,1.29,.04],
 [232,.25,34,1.03,-.036],[241,.271,39,.79,-.114],[251,.316,45,.42,-.16],[259,.306,44,.15,-.32],
 [268,.201,37,.15,-.32],[279,.211,35,.19,-.21],[290,.211,31,.27,-.08],[303,.171,29,.26,-.24],[325,.081,32,.16,-.16],
 [340,-.018,14,0,-.02],[395,-.136,4,0,.06],[432,-.198,3,0,-.01],[458,-.264,2,.37,.01],[486,-.229,-2,.73,.21],[498,-.19,-6,.85,.21]],
 [[0,.21,20,0,0],[28,.185,11,0,-.12],[47,.186,2,.49,-.06],[54,.155,1,.48,-.18],[68,.072,-1,.38,-.25],[93,-.005,1,.63,-.24],
 [108,-.09,3,.53,-.15],[130,.175,37,.26,-.1],[138,.282,35,.63,.01],[145,.355,29,.42,.09],[158,.43,31,.18,.04],[169,.485,37,0,.02],
 [179,-.4,52,0,.14],[190,-.316,53,.31,.14],[194,-.277,51,.44,.14],[202,-.372,41,.33,.084],
 [210,-.347,39,.36,.013],[222,-.25,46,.37,.106],[235,-.142,45,.23,.216],[244,-.079,43,.25,.34],
 [254,-.055,45,.21,.26],[260,-.031,42,.14,.1],[270,-.215,27,.25,-.57],[278,-.242,26,.29,-.49],[286,-.249,25,.31,-.38],
 [295,-.281,26,.34,-.22],[304,-.421,35,.53,-.124],[312,-.394,44,.77,-.139],[320,-.304,47,1.08,-.03],[328,-.227,46,1.22,.027],
 [341,-.141,39,.31,.1],[350,-.133,7,0,.18],[424,-.07,4,0,-.21],[462,.209,2,.33,.018],[486,.155,1,.48,-.18],[497,.091,-1,.38,-.25]],

 [[0,18,.08,.1,.28],[18,58,.15,.2,.36],[31,77,.16,.47,.67],[54,78,.134,.77,.83],[77,82,.135,.88,.87],[91,78,.161,.76,.86],
 [110,86,.227,.74,.73],[138,107,.38,.92,.53],[151,113,.35,1.13,.64],[167,110,.23,1.26,.61],[178,95,.184,1.1,.71],
 [191,56,.194,.97,.83],[205,34,.206,.82,.93],[235,22,.235,.81,.94],[266,30,.184,.75,.94],[302,43,.19,1.07,.93],[327,71,.28,1.11,.7],
 [345,57,.09,.29,.16],[365,40,.1,.42,.22],[385,27,.18,.59,.42],[414,18,.19,.51,.31],[464,81,.12,.56,.86],[486,78,.134,.77,.83],[497,81,.135,.82,.85]]
];

const forkTracks=[
 [[0,1.56,-.36,-.49,.8],[162,1.557,-.351,-.485,.734],[168,1.581,-.297,-.432,.781],
 [172,1.608,-.309,-.414,.772],[177,1.616,-.246,-.341,.699],[181,1.624,-.193,-.298,.708],
 [185,1.619,-.138,-.236,.786],[190,1.607,-.088,-.192,.862],[194,1.593,-.066,-.169,.922],
 [202,1.567,-.105,-.176,.848],[207,1.572,-.124,-.17,.747],[211,1.565,-.088,-.145,.753],
 [215,1.564,-.04,-.119,.796],[219,1.559,-.024,-.094,.856],[223,1.552,-.016,-.072,.902],
 [229,1.537,-.009,-.043,.943],[236,1.52,.008,-.021,.956],[244,1.508,.032,.011,.991],
 [250,1.508,.054,.045,.99],[486,1.55,.05,.08,.94]],

 [[0,.018,-.11,.093,.01],[163,.018,-.101,.101,.016],[170,.039,-.084,.105,.015],
 [175,.011,-.057,.075,.013],[179,.016,-.05,.071,.02],[183,.058,-.044,.062,.034],
 [188,.104,-.003,.049,.061],[194,.11,.017,.043,.065],[202,.031,-.045,.036,.047],
 [207,.006,-.044,.027,.011],[210,.006,-.048,.027,.013],[215,.073,.001,.027,.046],
 [222,.101,.016,.033,.054],[230,.111,.046,.026,.053],[244,.126,.091,.02,.041],[486,.126,.091,.02,.041]],

 [[0,0,.5,0,0],[161,0,.68,.22,0],[168,.69,.91,.89,-9],[173,1,.68,1,-18],
 [177,.92,.49,.73,-27],[182,.91,.48,.66,-26],[189,1.14,.86,.94,-18],[194,.98,.92,.89,-12],
 [202,.92,1,.961,-6],[207,.897,.65,.73,-10],[212,1.092,.78,.93,-7],
 [217,1.203,1,1.05,-5],[229,1.12,.98,.7,-2],[236,.81,.87,.46,0],[242,.263,.65,.28,3],[247,0,.45,0,4],[486,0,0,0,0]]
];
function threadClock(dst,f) {
 for(let j=0;j<3;j++)dst.set(cineAt(forkTracks[j],f),76+j*4);
 for(let i=0;i<3;i++){
    let v=cineAt(crossings[i],f);
    if(i===2)v[0]*=Math.PI/180;
    else{v[0]=-Math.asin(clamp(v[0]*(1-.764/5.6)/.764,-.97,.97));v[1]*=Math.PI/180}
    dst.set(v,64+i*4)
 }
}

const lowerCradle=[
 [102,250.5,1.181,23.2,78,.047,.0],
 [125,256.89,1.2,29.9,73,.055,-.004],
 [132,258.63,1.214,30.4,72,.061,-.005],
 [138,260.536,1.218,30.7,71.5,.06,-.004],
 [149,264.412,1.226,31.3,70,.065,-.003],
 [158,267.2,1.23,31.8,69.2,.07,-.002],
 [165,268.965,1.232,32.2,67.65,.075,0],
 [175,271.537,1.235,32.36,65.1,.08,0],
 [185,274.353,1.238,32.8,62.9,.081,.004],
 [194,276.935,1.238,32.99,59.14,.08,.007],
 [202,279.4,1.218,31.1,46.9,.054,.009],
 [209,281.006,1.219,30.42,45.4,.035,.011],
 [221,284.01,1.213,31.4,45.8,.037,.012],
 [235,289.122,1.223,32.15,45.4,.043,.011],
 [250,295.58,1.237,33.94,44.4,.045,.010],
 [265,302.12,1.248,34.92,41.95,.049,.009],
 [283,308.75,1.243,35.65,39.64,.05,.012],
 [298,313.26,1.221,37.89,36.49,.046,.01],
 [313,315.88,1.206,39.69,33.37,.037,0],
 [328,317.24,1.171,37.36,33.31,.017,0],
 [341,318.16,1.13,26.6,28.61,.006,0],
 [360,324.93,1.121,20,26,0,0]
];

const returnLight=[
 [107,0,.51,.6,.0],[125,.018,.48,.55,.0],[132,.09,.429,.56,.09],
 [138,.514,.391,.58,.14],[142,.72,.356,.611,.21],[146,.85,.336,.682,.29],
 [151,.982,.316,.719,.39],[156,1.061,.287,.77,.42],[161,1.136,.213,.82,.53],
 [165,1.162,.126,.899,.53],[171,1.182,.061,.976,.44],[179,1.197,.015,1,.39],
 [193,1.164,.014,1,.47],[207,1.066,0,1,.38],[223,1.01,0,.988,.31],[242,1.061,0,.965,.31],
 [250,1.085,0,.958,.34],[262,.921,0,.944,.36],[279,.79,0,.913,.31],[298,.73,0,.855,.31],
 [312,.719,0,.825,.27],[324,.55,.033,.74,.17],[330,.49,.084,.682,.17],[345,.057,.306,.578,.11],[353,0,.4,.5,0]
];

const rayComb=[
 [103,187.42,222,259],[130,174.21,201.8,238.5],
 [138,167.43,194.64,226.6],[142,164.14,191.05,222.3],
 [150,158.02,184.57,214.7],[154,155.34,181.5,210.55],
 [158,152.07,177.83,206.04],[162,149.07,173.55,202.21],
 [166,144.68,169.07,197.86],[170,139.23,163.66,193.45],
 [174,131.59,156.08,189.51],[181,117.06,141.47,187.2],
 [196,100,117.2,178.46]
];

const reliefKnots=[
 [112,0,0],[138,-.04,0],[142,-.12,-.08],[145,.39,-.21],
 [146.65,.14,.07],[148.36,-.63,.19],[150,.11,-.13],[151,.81,-.09],
 [152.76,.26,-.09],[154.27,-.42,.13],[156,-1.024,.36],[157,-.54,.16],
 [158,.28,-.102],[159,1.246,-.38],[160.23,.708,-.242],[162,.55,-.31],
 [163,-.64,.18],[164,-1.14,.38],[165,-.77,.355],[166,-.73,.49],
 [167,-.19,.32],[168,.99,-.67],[169,1.23,-.61],[170,.97,-.51],
 [171,-.16,.167],[172,-1.16,.52],[173,-.6,.19],[174,-.194,.11],[175,.226,.01],
 [176,.786,-.728],[177,-.13,.18],[179,-.722,.593],[180,.31,.01],
 [181,1.297,-.72],[182,.5,-.378],[183,-.28,.02],[185,-.65,.274],
 [187,.03,.08],[188,.212,.167],[190,-.11,.06],[192,-.06,-.08],[194,.2,-.14],
 [198,-.03,.028],[202,0,0]
];

function registerCradle(out,t){
 const rad=Math.PI/180,[az,r,tilt,ax,x,y]=cineAt(lowerCradle,t);

 const b=tilt*rad,a=ax*rad,d=az*rad-a;
 const u=Math.sin(d),v=Math.cos(d)*Math.cos(b);
 const delta=(y*Math.cos(az*rad)-x*Math.sin(az*rad))/r;
 const theta=Math.atan2(u,v)-Math.asin(clamp(delta/Math.hypot(u,v),-.98,.98));
 const start=theta-.449*182*rad;
 const ease=s=>{s=clamp(s,0,1);return s*s*(3-2*s)};
 const duty=ease((t-109)/18)*(1-ease((t-328)/20));
 const fan=ease((t-113)/16)*(1-ease((t-174)/15));
 out.set([r,b,a,start],88);
 out.set([x,y,duty,t],92);
 out.set(cineAt(returnLight,t),96);
 const [far,middle,near]=cineAt(rayComb,t);
 out.set([far*rad,middle*rad,near*rad,fan],100)
}

const skinDrive=[
 [0,-5.33,-3.6],[16,-4.39,-3.14],[38,.39,-1.84],[54,6.31,.07],
 [70,13.43,1.83],[85,20.13,3.54],[99,25.79,5.1],[111,29.82,6.31],
 [128,35.32,7.49],[138,38.39,7.86],[149,42.4,8.08],
 [158,45.47,8.45],[171,48.92,8.49],[182,52.18,8.19],
 [194,56.71,8.53],[206,62.223,9.54],[218,68.46,12.03],[232,77.47,15.04],
 [243,86.79,17.2],[258,100.19,19.17],[272,111.68,20.08],[286,122.66,20.63],
 [300,133.31,20.88],[314,140.22,20.02],[328,146.05,19.51],[344,152.02,19.53],
 [360,154.83,19.23],[379,158.63,18.05],[394,162.89,15.81],[408,165.95,14.22],
 [430,170.0,11.54],[457,175.33,10.04],[470,178.23,9.65],[486,184.31,11.07],[502,191.43,12.83]
];
function scorePack(arr,q,active,poseTick,drive,wave,stage,study){
 const rad=Math.PI/180,f=cineFrame(q),t=q/cineFPS;
 threadClock(arr,f);
 arr.set([t,f,study?1:0,active?1:0],0);
 const a=poseTick==null?f:poseTick;
 registerCradle(arr,a);
 const skinTurn=cineAt(skinDrive,f),turns=Math.round((q-f)/cineRepeat);
 const relief=a>111&&a<202?cineAt(reliefKnots,a):[0,0];
 arr.set([(skinTurn[0]+178*turns)*rad,(skinTurn[1]+11*turns)*rad,relief[0],relief[1]],104);
 for(let j=0;j<3;j++){
   const b=cineAt(orbitNotes[j],a),b0=cineAt(lampNotes[j],a);
   arr.set([b[0],b[1]*rad,b[2]*rad,b[3]*rad],(1+j)*4);arr.set(b0,(4+j)*4)
 }
 arr.set(cineAt(lightNotes,f),28);
 arr.set(cineAt(axisNotes,f).map(e=>e*rad),32);
 arr.set(cineAt(pulseNotes,f),36);
 arr.set([drive,wave,stage,poseTick==null?0:1],40);
 const g=project.global;
 arr.set([g.spin-1,g.flip-1,g.ringTilt*rad,g.flow],44)
}

function cineRandom(s){
 let a=s>>>0;return ()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296}
}

function laceCradle(net,p){
 const rnd=cineRandom(9621+Math.imul(733,p.seed)),rad=p.span/182;
 const seam=p.gap/.19,odd=p.jitter/.62;
 const P=(u,h,z=0)=>[u,-.0096+h/300,-.027+h*.00047+z];
 let serial=0;
 function stroke(t0,t1,power,knots,c=.02){
   const key=-293.-(serial++*1.231+rnd()*.27),pts=knots.map(a=>P(...a)),m=pts.length;
   const lengths=[0];
   for(let i=1;i<m;i++){
     const a=pts[i-1],b=pts[i];
     lengths.push(lengths[i-1]+Math.hypot(1234*rad*(b[0]-a[0]),324*(b[1]-a[1]),224*(b[2]-a[2])));
   }
   const span=(t1-t0)/Math.max(.01,lengths[m-1]);
   for(let i=1;i<m;i++){
     const a=pts[i-1],b=pts[i],n=Math.max(1,Math.ceil(Math.abs(a[0]-b[0])*p.span/1.17));
     const u0=t0+span*lengths[i-1],u1=t0+span*lengths[i];
     let prev=a,start=u0;
     for(let k=1;k<=n;k++){
       const f=k/n,next=[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2])];
       const end=u0+(u1-u0)*f;
       net.line(prev,next,21+c,key,power,-start,-end);
       prev=next;start=end;
     }
   }
 }
 const run=(a,b,h,t0,t1,l,z=0)=>stroke(t0,t1,l,[[a,h,z],[b,h,z]]);

 const tie=(x,y,h,k,t,l=.72,d=.82)=>stroke(t,t+d,l,[[x,h],[y,k]],.204);
 function comb(a,b,h,k,t0,t1,count,l=.67,bend=.0005,back=false){
   let n=p.ribs?Math.max(1,Math.round(count*p.ribs/4*Math.sqrt(p.count/23))):0;
   for(let j=0;j<n;j++){
     const g=(j+.18*(rnd()-.5)*odd)/Math.max(n-1,1),x=a+(b-a)*g;
     const y=x+bend+.002*(p.skew-.24);
     const t=t0+(t1-t0)*g+(.46*rnd()-.23)*odd;
     const flip=back&&j%4===2;
     tie(flip?y:x,flip?x:y,flip?k:h,flip?h:k,t,l*(.72+.46*rnd()),.68+1.13*rnd());
   }
 }

 run(.376,.435,7.2,132.2,137.9,.91);
 run(.427,.414,1.8,134.7,136.3,1.74);
 stroke(134.6,139.85,.98,[[.434,1.8],[.434,7],[.45,20],[.424,20],[.422,17]]);
 run(.381,.411,1.,137.8,142.,1.32);
 run(.377,.350,7.2,138.4,141.9,.76);
 run(.417,.387,21,139.7,142.6,.81);
 tie(.387,.387,21,7.2,141.8,.71,.82);
 tie(.417,.413,21,7.2,142.5,.82,.87);
 stroke(137.4,141.6,1.23,[[.438,19],[.456,19],[.456,11],[.481,11],[.481,20]]);
 run(.477,.448,20,138.8,141.4,1.1);
 run(.458,.480,2,141.2,143.7,1.43);
 run(.44,.509,7,142.2,146.5,1.07);
 run(.455,.408,0,143.9,146.5,1.35);
 run(.412,.441,5,144.7,147.65,.87);
 const U=.467;
 run(U,.484,46,135.8,138.7,1.58);
 tie(.479,.478,46,66,138.7,.65);
 run(.456,.426,37.6,136.9,143.1,1.13);
 run(.457,.501,37.6,141.8,147.8,.98);
 comb(.463,.426,37.4,66,137.7,143.4,8,.71,-.0023);
 comb(.469,.498,46,66,139.7,143.1,7,.79,-.002);
 run(.467,.442,46,142.9,146.15,1.14);
 run(.482,.511,46,142.2,145.6,1.16);
 run(.527,.491,37.3,138.35,142.5,1.29);
 run(.548,.513,46.2,137.6,141.9,1.12);
 run(.568,.543,47,135.7,141.6,1.36);
 run(.57,.544,38.1,140.4,144.25,1.05);
 stroke(136.,139.75,1.26,[[.565,11],[.56,10.5],[.554,16.5],[.544,16.5]]);
 stroke(138.,143.3,.86,[[.553,8],[.54,8],[.535,18],[.528,20],[.521,19.7]]);
 stroke(139.65,144.7,.93,[[.529,15.2],[.544,24],[.548,37.7],[.562,38.3],[.568,29.4]]);
 run(.572,.516,6.8,141.6,146.2,1.27);
 run(.57,.541,1.7,143.3,146.9,.98);
 run(.534,.501,20.5,144.,147.45,.81);
 run(.518,.478,0,144.4,149.2,1.33);
 run(.493,.48,18,143.6,145.9,1.06);
 run(.522,.502,47.1,143.,145.9,1.17);
 run(.516,.562,38.2,144.,146.9,.97);
 comb(.517,.554,38.2,58,142.6,146.3,7,.86,-.0013);
 comb(.501,.515,46,65,143.6,146.5,4,.65,.0002);
 run(.423,.495,67.,142.8,149.4,.5);
 run(.527,.609,65,143.9,150.4,.46);
 tie(.505,.505,7.6,35.8,145.4,.84,2.2);
 tie(.537,.537,38.,6.,145.45,.79,2.11);
 tie(.451,.451,8,23,144.4,.71);
 tie(.477,.477,20,38,146.6,1.,1.22);
 tie(.476,.477,45.9,66,143.2,.82);
 stroke(146.,150.3,1.11,[[.499,7],[.505,16],[.514,16],[.516,9],[.523,2],[.535,2]]);
 run(.386,.463,24.5,149.15,154.34,.46,.013);
 run(.494,.472,29,154.3,156.8,.84);
 run(.438,.494,29,158.35,163.1,.84);
 run(.514,.542,29,156.4,160.8,.94);
 run(.448,.502,53.7,149.6,155.24,.65,-.007);
 run(.412,.447,54.5,158.,162.61,.62);
 run(.407,.465,29,162.8,167.31,.97);
 comb(.42,.452,46,57,146.4,151.6,7,.55,.0017);
 comb(.489,.528,6.2,21.,149.1,155.7,5,.7,.002,true);
 comb(.41,.467,6.2,19,148.7,153.8,4,.69,.002);

 run(.338,.375,46,141.9,144.3,1.61);
 run(.375,.414,46,144.3,147.85,1.58);
 run(.414,.448,46,147.85,151.7,1.31);
 tie(.4,.402,46,36,141.36,1.06,1.16);
 run(.397,.358,65,142.2,148.2,.59);
 comb(.399,.332,45.5,67,143.45,151.3,17,.67,-.0039);
 run(.338,.329,46,148.6,151.9,1.24);
 run(.342,.372,54.7,147.7,151.44,.42);
 run(.384,.341,6.9,141.9,148.,.41);
 tie(.394,.394,46,6.8,143.95,.98,1.77);
 tie(.363,.364,46,6.8,146.44,.59,1.81);
 tie(.405,.412,6.8,46,145.9,.69,1.96);
 stroke(145.7,148.86,1.47,[[.396,.4],[.362,.4],[.356,6.9]]);
 run(.398,.364,2.6,147.1,149.6,1.36,-.001);
 run(.346,.334,6.8,148.,150.25,.39);

 stroke(152.31,154.85,.67,[[.351,22.5],[.353,22.4],[.357,22.35],[.385,22.35],[.39,22.35]]);
 stroke(152.31,155.59,.411,[[.333,46],[.333,35],[.332,27],[.333,20],[.335,10]]);
 tie(.372,.372,22,1.2,152.91,.69,.82);
 tie(.383,.384,21.8,1.7,153.32,.63,.79);
 tie(.39,.393,22.,6.9,155.2,.94,.81);
 stroke(155.48,158.1,.79,[[.333,11.2],[.331,13.1],[.328,39.4],[.326,46.],[.323,52.]]);

 run(.364,.347,37.6,153.764,154.987,1.28);
 run(.363,.366,37.6,153.91,155.12,.972);
 run(.366,.373,37.6,155.14,157.14,1.22);
 run(.373,.384,37.6,157.14,158.17,1.26);
 run(.384,.398,37.6,158.17,159.11,1.25);
 run(.347,.338,37.6,157.28,158.59,1.25);
 run(.398,.412,37.6,159.11,159.94,1.23);
 run(.416,.38,29.7,165.37,169.51,.76);
 run(.355,.39,30.1,168.81,172.71,.76);
 run(.376,.335,24,160.24,163.52,.55);
 run(.355,.388,13.8,162.96,165.13,.8,.012);
 run(.386,.341,58,153.52,158.21,.49);
 run(.334,.409,67.3,156.5,163.4,.53);
 comb(.336,.4,46.2,37.1,159.3,161.46,15,.54,.0006,true);
 comb(.325,.345,7.9,23.4,156.18,160.3,3,.74,.0027);
 tie(.333,.327,8,46,156.36,1.35,1.81);

 stroke(154.31,156.86,.353,[[.33,46.],[.33,33.],[.328,15.6],[.319,12.1],[.309,12.1]]);
 stroke(156.33,159.06,.81,[[.331,45.6],[.312,49.],[.317,41.],[.3,41.5],[.278,45.9]]);
 stroke(156.65,158.87,.644,[[.315,12.1],[.309,14.1],[.295,17.4],[.272,17.4],[.237,17.4]]);
 run(.326,.197,35.3,156.55,159.62,.63);
 run(.315,.216,52.,158.08,160.59,.57);
 run(.306,.201,7.6,158.6,162.17,.69);
 stroke(158.75,161.18,.67,[[.239,17.4],[.238,17.4],[.231,20.5],[.208,20.5],[.206,11.5]]);
 run(.27,.236,1.8,159.,161.2,.64);
 run(.314,.266,1.6,158.7,162.15,.6);
 stroke(159.7,162.4,.81,[[.322,9],[.317,23],[.302,23],[.301,20],[.264,20]]);
 stroke(156.93,158.95,.99,[[.322,49.],[.312,52.5],[.314,67.7]]);
 run(.314,.281,46,157.88,161.53,1.14);
 run(.277,.239,37.5,158.68,161.23,1.46);
 run(.237,.209,37.4,161.31,163.75,.81);
 run(.267,.311,46.,161.,164.55,1.21);
 run(.31,.335,46.,163.24,165.16,.98);
 run(.287,.339,37.5,165.23,170.28,.95);
 run(.306,.272,29,166.36,170.51,.88);
 run(.302,.253,67,161.92,165.9,.71);
 comb(.308,.234,19.,7.5,158.7,161.11,7,.86,.0002,true);
 comb(.319,.239,37.,48.,162.2,165.3,13,.55,.0016);
 comb(.256,.191,17,8,160.9,163.23,5,.63,.002);
 stroke(159.13,162.5,.84,[[.22,17.4],[.214,15.8],[.214,21],[.224,33.1],[.224,38.5],[.22,41.2],[.22,57.4]]);
 tie(.289,.286,6,34.3,160.96,.79,1.26);
 tie(.263,.262,8,49,161.98,.81,1.38);

 comb(.399,.43,46,68,144.4,147.68,7,.58,-.0022);
 comb(.594,.619,47.7,64,146.34,147.54,4,.72,-.0032);
 run(.393,.431,66,144.65,146.2,.41,.013);
 run(.446,.475,37.2,144.33,146.95,.95);
 run(.431,.4,37.3,143.73,147.41,.99);
 run(.492,.541,17.1,152.17,155.84,.52);
 run(.549,.531,29.7,149.35,154.94,.46);
 run(.41,.431,2.6,148.9,151.36,.84);
 run(.393,.409,6.2,149.34,152.4,.58);
 run(.338,.321,37.6,159.21,160.14,1.27);
 run(.272,.31,36.5,162.42,166.62,.97);
 run(.28,.263,38.6,161.68,163.33,1.03);
 run(.211,.186,46,164.61,166.75,.79);
 run(.068,.048,5.6,168.21,169.54,.96);
 stroke(156.43,158.6,.88,[[.315,7.5],[.319,19.1],[.319,39.2],[.327,52.3]]);
 if(p.ribs>0){
   const J=cineRandom(Math.imul(p.seed,1751)+787);
   const n=Math.round(54*Math.sqrt(p.count/23)*Math.sqrt(p.ribs/4));
   const start=.172,limit=.711,du=(limit-start)/n;
   const tangle=(a,b,v,x,k)=>{
     const f=a[0],h=a[1],w=b[0];
     const knots=[a,[a[0]+(w-f)*.57,a[1]*.6+b[1]*.4+(J()-.53)*5,.004*J()],b];
     stroke(v,v+x,k,knots,.234);
   };
   let past=null;
   for(let i=0;i<=n;i++){
     const u=start+i*du;
     const time=u<.316?161.8-62*(u-.25):u<.52?146.-44*(u-.35):139.+42*(u-.52);
     const diag=Math.sin(u*120.+.72)*2.7+Math.sin(u*84.)*4.5;
     const cell=time+J()*1.57;
     const key=.37+J()*.42;
     const node=(m)=>[u+du*(J()-.5)*.74,67+diag+J()*6+(m-1)*5.,.039*(J()-.5)];
     const thisP=[node(0),node(1),node(2)];
     if(past){
       for(let k=0;k<3;k++){
         const j=J()<.68?k:J()<.54?1:2;
         if(k===2&&J()>.85)continue;
         tangle(past[k],thisP[j],cell-.46+J(),.94+.41*J(),key*.74);
       }
       if(J()<.56)tangle(thisP[0],past[2],cell,.8,key*.82);
     }
     if(J()<.68)tangle(thisP[0],thisP[2],cell+.26,1.26,key*.53);
     if(J()<.34)tangle(thisP[1],[u+.0039,82+J()*14,0.],cell,.67,key*.41);
     if(J()<.38)stroke(cell,cell+.56,.61+.5*J(),[[u,66.],[u+.003,69.]],.237);
     past=thisP;
   }
 }

 stroke(146.4,150.1,1.4,[[.514,5.8],[.509,1.],[.505,1.],[.5,8.],[.49,9.]]);
 stroke(148.1,149.92,1.57,[[.477,9.6],[.496,9.6],[.506,1.]]);
 run(.466,.493,10.7,147.61,151.73,1.31);
 stroke(150.8,152.56,.92,[[.466,37.6],[.459,33.],[.457,23.7]]);
 stroke(153.,155.77,1.11,[[.525,21.],[.519,24.],[.523,28.9],[.559,29.4]]);
 run(.559,.594,28,153.5,155.,.98);

 if(p.ribs){
   const thread=(a,b,k,power)=>stroke(a,b,power,k,.242);
   const pin=(a,b,u,h,amt)=>thread(a,b,[[u,h,.021],[u+.0026,h+1.3,.021]],amt);
   thread(138.24,142.75,[[.396,124],[.396,94],[.389,78],[.389,73]],.63);
   thread(139.8,144.72,[[.397,157],[.396,124],[.397,101]],.47);
   thread(142.3,146.21,[[.402,127],[.401,105],[.395,91],[.396,66]],.49);
   thread(145.14,148.56,[[.403,101],[.398,87],[.398,71]],.61);
   thread(141.8,147.06,[[.491,65],[.49,108],[.492,123],[.489,161],[.502,213]],.62);
   thread(141.77,144.39,[[.496,198],[.488,177],[.487,148],[.48,118]],.58);
   thread(143.78,147.41,[[.486,76],[.488,92],[.483,128]],.48);
   thread(147.45,153.5,[[.51,84],[.512,98],[.526,111],[.52,182]],.35);
   thread(136.72,142.25,[[.575,65],[.574,91],[.561,119],[.567,161]],.76);
   thread(138.5,143.21,[[.595,64],[.598,87],[.594,107],[.602,142]],.51);
   thread(138.28,142.36,[[.605,147],[.599,112],[.598,67]],.81);
   thread(143.25,145.4,[[.612,119],[.604,84],[.606,68]],.88);
   thread(142.14,145.6,[[.626,67],[.624,80],[.629,128]],.76);
   thread(145.16,147.55,[[.631,59],[.626,82],[.633,115]],.63);
   thread(150.27,155.8,[[.595,208],[.586,155],[.591,119],[.593,82]],.66);
   thread(153.14,157.1,[[.585,88],[.583,107],[.59,119],[.574,168]],.74);
   thread(148.55,152.,[[.645,64],[.644,105],[.654,122]],.43);
   thread(147.21,151.,[[.647,80],[.642,103],[.641,126],[.636,145]],.58);
   thread(151.,156.5,[[.621,143],[.631,115],[.626,104],[.637,102],[.632,44]],.7);
   for(let i=0;i<18;i++){
     const u=.403+i*.0024;
     const x=.41+(.017*rnd());
     const t=140.25+6.53*rnd();
     if(i%3===1)thread(t,t+.92,[[u,73],[u,91+9*rnd()]],.38);
     if(i%3===2)pin(t,t+.35,x,92+8*rnd(),1.45);
   }
   for(let i=0;i<22;i++){
     const u=.406+.206*rnd(),t=142.+14.8*rnd();
     pin(t,t+.46,u,67+4.9*Math.sin(74*u)+rnd()*4.81,.82+.6*rnd());
   }
   for(let i=0;i<8;i++){
     const u=.584+.064*rnd(),t=145.+5.3*rnd();
     thread(t,t+.74,[[u,80],[u-.0006,85+5*rnd()]],.78);
   }
 }

 run(.71,.815,1.9,153.11,160.21,1.26,.028);
 run(.761,.854,8.4,156.,163.87,1.53,.034);
 run(.821,.897,2.8,160.02,166.81,1.38,.03);
 run(.838,.948,13.2,162.14,169.41,1.27,.032);
 run(.76,.84,5.8,158.2,162.49,1.57,.028);
 run(.715,.763,6.3,155.93,159.78,1.26,.025);
 run(.615,.589,25,145.06,147.38,.68);
 run(.568,.627,55.4,145.74,149.01,.82);

 run(.242,.093,22.2,159.49,164.16,.798);
 run(.215,.09,48,160.91,164.65,.78);
 run(.224,.152,63,160.99,163.65,.528);
 run(.178,.084,65,161.2,164.33,.73);
 stroke(161.98,165.39,1.03,[[.19,8],[.165,8],[.159,12],[.159,24],[.131,24],[.128,46]]);
 stroke(162.4,165.35,1.19,[[.15,48],[.095,48],[.093,43],[.092,21],[.087,21],[.083,6],[.069,5]]);
 comb(.218,.131,47.,67.,161.7,164.2,14,.85,.0002);
 comb(.127,.077,65.6,47,162.1,164.63,9,.75,.0004,true);
 comb(.201,.171,8.,21.,161.66,164.6,4,.82,.0003);
 run(.201,.156,7.,162.77,164.6,.84);
 run(.205,.277,46.5,162.26,166.44,.94);
 run(.148,.2,46.,164.4,166.76,.78);
 run(.187,.124,7.5,165.,169.4,.66);
 run(.089,.135,37.7,165.84,168.32,.91);
 run(.098,.152,2,166.56,169.94,.81);
 run(.201,.302,54.7,163.19,170.1,.61);
 run(.201,.247,28,168.81,171.1,.81);
 run(.153,.21,37.7,168.9,171.5,.79);
 run(.123,.212,29.4,168.3,173.6,.91);
 run(.246,.194,2.2,172.3,175.6,.81);
 run(.223,.168,14,174.1,177.6,.78);
 run(.261,.225,14,171.27,174.2,.69);
 stroke(162.1,165.88,1.18,[[.109,23],[.094,23],[.088,15],[.08,15],[.08,10.5],[.051,11.3],[.048,27.2],[.042,33]]);
 run(.071,.041,7.,164.36,166.22,1.09);
 tie(.107,.108,22,5.,163.86,1.03,1.65);
 run(.13,.085,6.5,167.26,170.28,.97);
 run(.108,.123,5.9,167.33,169.91,.71);
 run(.059,.096,2.5,165.88,169.31,.98);
 run(.036,.084,46.6,163.1,166.31,1.02);
 run(.043,.059,37.6,163.66,165.77,1.);
 stroke(164.4,168.15,1.15,[[.062,65],[.018,65],[.018,51],[.01,48.1],[.01,35]]);
 stroke(165.61,169.7,1.09,[[.07,22.2],[.02,22.2],[.015,15],[.006,15],[.006,5.5],[.001,5.5]]);
 run(.001,.043,5.5,168.,171.3,.75);
 run(.029,.05,24.6,166.54,169.87,.86);
 run(.074,.063,39,166.,167.3,1.1);
 run(.053,.012,47,166.35,170.8,.94);
 comb(.053,.016,65,37,165.87,169.53,6,.81,.0012,true);
 comb(.04,.105,22,7,167.96,172.99,7,.78,-.0022,true);

 run(.603,.588,46,137.14,141.66,1.12);
 run(.607,.648,39,139.32,144.5,1.38);
 run(.625,.643,47,141.14,143.7,1.04);
 run(.577,.622,38,142.2,145.81,.89);
 run(.606,.579,21,142.,144.21,1.);
 run(.583,.626,7,142.21,146.19,1.09);
 run(.574,.62,2.6,144.39,149.38,.93);
 run(.578,.641,28,150.66,158.32,.84);
 run(.657,.589,45.8,143.89,150.45,1.04);
 stroke(141.7,146.36,1.12,[[.564,4],[.577,4],[.581,11],[.593,11],[.593,25],[.604,25],[.606,35.1]]);
 stroke(142.68,146.73,.99,[[.625,6.3],[.644,6.3],[.644,21.6],[.654,21.6],[.661,15.6]]);
 run(.626,.681,24.5,145.47,148.43,1.01);
 run(.579,.549,15,145.43,149.77,.95);
 comb(.557,.599,39,67.,143.59,147.25,7,.79,.0026);
 comb(.618,.695,45.7,68,145.36,152.1,15,.63,.0018);
 run(.591,.665,60,145.28,153.69,.59);
 comb(.632,.561,6.1,23.1,146.46,149.76,9,.73,-.0026);
 run(.671,.63,7,145.45,149.75,1.09);
 run(.691,.643,47,144.64,149.24,.95);
 run(.66,.718,38,145.64,149.26,.97);
 run(.656,.68,1.3,147.55,149.91,1.38);
 run(.688,.739,8.2,148.74,152.85,1.06);
 run(.717,.686,19.4,146.83,151.36,.87);
 run(.707,.77,46.7,147.61,152.45,.92);
 run(.69,.757,62.,148.64,157.19,.61);
 run(.765,.718,37.8,151.83,154.39,.78);
 run(.706,.688,46.3,151.13,153.55,.86);
 run(.672,.78,28.,150.43,158.61,.86);
 run(.729,.754,1.6,151.86,155.76,1.39);
 comb(.646,.72,6.7,24.,147.92,153.21,8,.81,.0012,true);
 comb(.702,.763,47.,65.,149.1,153.11,9,.65,.0004);
 stroke(145.8,150.66,1.21,[[.613,6.3],[.645,6.3],[.656,11.7],[.67,11.7],[.685,6],[.692,6.1],[.703,1.2]]);

 const spacing=Math.max(8,p.count);
 for(let j=0;j<spacing;j++){
   const x0=j/spacing,x1=(j+1)/spacing;
   const a=x0+Math.min(.23,seam*(.012+.067*rnd()))/spacing,b=x1-Math.min(.22,seam*(.031+.061*rnd()))/spacing;
   const m=(a+b)*.5,d=b-a;
   const t=m<.32?166.76-34.5*m:m<.424?149:(m<.61?140.2:143.4+59*(m-.61));
   const c=t+2.71+2.0*rnd(),gain=.66+.3*rnd();
   const flip=rnd()<.5,g=.19+.04*rnd();
   if(m>.743){
     const high=43+5*rnd(),h=4.2+5.1*rnd();
     run(b,a,high,t+.1,t+2.85,1.09);
     run(a,b,h,t+1.93,t+5.64,gain*1.16);
     stroke(c,c+3.1,gain,[[a,h],[a,20],[m,24],[m,high]]);
     if(j%3!==1)comb(a,b,high,66,t+1.27,t+4.1,6,.68,.0017);
     if(j%4!==2)run(b,a,65,t+.96,t+4.5,.67);
     run(m,b,35.,t+4.46,t+7.35,1.);
     if(j%5!==3)run(b,a,1.,t+4.9,t+7.,1.16);
     if(j%3)comb(b,a,21,h,t+6,t+8.9,4,.72,-.0016);
     run(b,a+d*g,20.,t+5.3,t+9.,1.02);
   }
   if(m<.329||m>.4){
     let lag=m<.32?6.36:m<.55?5.53:3.2;
     const k=c+lag+.82*odd*(rnd()-.5);
     const start=flip?a:b,end=flip?b:a,temp=j%3===1?1.4:8.3;
     if(j%5!==0)stroke(k,k+2.7+.97*rnd(),gain,[[start,46.2],[start,27.1],[start+d*(flip?.13:-.13),23.1],[start+d*(flip?.13:-.13),temp]]);
     if(j%3!==2)run(start,end,13.2,k+1.76,k+5.53,gain*.96,.003);
     stroke(k+1.46,k+5.14,gain*1.17,[[a,7.3],[a+g*d,1.2],[b-g*d,1.2],[b,7.3]]);
     if(j%7!==3)run(start,m,2.7,k+1.78,k+4.41,1.15,-.0017);
     if(j%3!==2)run(start,end,55.8,k,k+3.72,gain*.81);
     if(j%4!==2&&p.ribs)comb(start,end,46,37.7,k+2.7,k+5.32,5,.55,.00054);
     if(j%4===1)tie(m,m+.001,13,28,k+3.18,gain,1.32);
     if(j%3)stroke(k+.93,k+4.7,.88,[[a,37],[m,37],[m,31],[m+d*.12,25]]);
     if(m>.44&&m<.78&&j%5!==2)run(m,b,1.16,k+3.3,k+5.21,1.12);
   }
 }

 stroke(158.42,160.15,1.234,[[.292,22.1],[.278,22.35],[.266,22.35]],.274);
 stroke(160.1,163.8,.798,[[.266,22.35],[.247,22.35],[.231,22.35]],.274);
 stroke(160.3,162.2,1.31,[[.319,36.7],[.309,36.7],[.302,36.9]],.274);
 stroke(161.22,162.71,.89,[[.308,49.6],[.298,51.4],[.298,54],[.285,54]],.274);
 run(.281,.234,46.,159.5,161.26,.98);
 run(.231,.215,36.7,161.06,161.96,.61);
 run(.268,.249,14.1,161.57,164.51,.62);
 tie(.275,.275,22,16.7,159.55,.64,.92);
 tie(.298,.296,46,21,161.99,.62,1.36);
 tie(.234,.233,33,22,161.11,.74,.88);
 tie(.204,.208,49,22,162.32,.75,1.01);
  stroke(155.66,158.67,.58,[[.335,46],[.329,41.2],[.323,20],[.315,14.2],[.297,14.2]]);
  stroke(156.31,159.24,.52,[[.33,11],[.326,4],[.31,3.5],[.293,7.4],[.286,10]]);
  stroke(156.68,158.41,.91,[[.331,36.8],[.329,34],[.328,32.1],[.319,32.5],[.312,32.4]]);
  run(.29,.238,30.6,161.18,163.57,.48);
  run(.298,.264,41.9,165.31,167.62,.51,-.0032);
  tie(.255,.256,49,21,163.84,.55,1.21);
  tie(.308,.3,14.8,36,158.95,.56,1.31);

  stroke(162.7,170.27,1.21,[[.283,8.1],[.292,.3],[.303,.3],[.318,.3],[.323,5.8]]);
  stroke(166.6,172.1,.87,[[.313,18.9],[.329,18.8],[.331,15.3],[.33,5.1],[.34,1.6]]);
  run(.328,.342,1.6,169.9,172.1,1.06);
  stroke(167.76,175.3,.93,[[.389,7.3],[.392,9.1],[.402,17.6],[.404,17.6],[.411,7.6],[.417,5.6]]);
  run(.422,.461,1.98,168.9,173.05,.99);
  run(.433,.466,13.8,169.8,174.3,.86);
  stroke(163.48,167.3,.87,[[.32,8.5],[.324,6.9],[.326,6.7],[.343,6.6],[.344,8.2],[.352,8.2]]);
  stroke(167.62,172.31,1.04,[[.407,7.7],[.413,15.2],[.44,15.2],[.446,7.6]]);
  tie(.483,.479,37.,21,165.4,.67,1.37);
  tie(.513,.51,46.,20,169.1,.64,1.3);
  run(.449,.488,45.7,166.2,172.,.51);
}

const clearSpanNotes=[
 [[0,.229,0,.827,0],[9,.197,.08,.773,.041],[14,.125,.048,.744,.023],
 [18,.14,.068,.817,.029],[22,.172,.066,.85,.033],[27,.193,.052,.882,.021],
 [31,.129,.016,.783,.037],[35,.117,.111,.723,.028],[43,.21,.112,.655,.084],
 [51,.342,.117,.59,.086],[62,.288,.047,.759,.058],[71,.234,.031,.709,.027],
 [81,.139,.053,.76,.017],[96,.185,.04,.71,.043],[104,.234,.067,.687,.047],
 [119,.354,0,.569,0],[147,.12,0,.727,0],[154,.156,.081,.626,.016],
 [162,.191,.051,.612,.012],[176,.179,.057,.573,.013],[186,.129,.052,.495,.018],
 [194,.139,.07,.387,.016],[201,.166,.083,.41,.027],[213,.272,.058,.43,.038],
 [220,.241,.043,.396,.072],[229,.189,.071,.323,.026],[235,.091,.052,.298,.062],
 [240,.062,.027,.277,.034],[243,.031,.011,.254,.008],[245,.019,.016,.243,.004],
 [248,.061,.054,.278,.027],[254,.047,.076,.341,.03],[262,.091,.079,.431,.028],
 [269,.166,.067,.494,.041],[277,.094,.105,.485,.072],[284,.071,.082,.483,.077],
 [293,.127,.101,.529,.082],[302,.181,.066,.528,.049],[309,.184,.077,.532,.054],
 [315,.207,.087,.551,.029],[320,.264,.051,.584,.018],[328,.353,.13,.541,.034],
 [349,.332,.082,.59,.062],[375,.284,.075,.613,.032],[388,.225,.084,.65,.04],
 [404,.182,.062,.603,.054],[426,.21,.084,.607,.033],[451,.231,.084,.746,.026],
 [467,.117,.111,.723,.028],[475,.21,.112,.655,.084],[483,.342,.117,.59,.086],
 [494,.288,.047,.759,.058],[503,.234,.031,.709,.027]],
 [[0,.259,0,.726,0],[8,.247,.078,.698,.042],[12,.288,.043,.657,.015],
 [16,.324,.014,.654,.012],[20,.345,.034,.584,.069],[27,.315,.044,.622,.054],
 [39,.246,.047,.586,.027],[46,.169,.031,.674,.04],[54,.209,.029,.627,.042],
 [60,.304,.025,.57,.059],[71,.397,.026,.698,.032],[94,.497,.031,.696,.022],
 [115,.297,0,.682,0],[186,.239,0,.738,0],[195,.073,.062,.803,.064],
 [207,.069,.076,.853,.118],[215,.103,.044,.933,.048],[225,.175,.076,.864,.049],
 [235,.119,.066,.862,.037],[242,.222,.029,.884,.074],[249,.489,.025,.928,.077],
 [257,.369,.052,.966,.051],[269,.309,.033,.869,.061],[279,.371,.034,.837,.084],
 [291,.281,.054,.814,.055],[307,.327,.067,.691,.053],[321,.407,.072,.556,.012],
 [348,.251,.042,.78,.046],[368,.301,.039,.714,.028],[387,.25,.055,.827,.033],
 [401,.209,.048,.824,.045],[420,.287,.058,.803,.042],[446,.255,.038,.717,.054],
 [471,.246,.047,.586,.027],[478,.169,.031,.674,.04],[486,.209,.029,.627,.042],
 [492,.304,.025,.57,.059],[503,.397,.026,.698,.032]],
 [[0,.222,0,.364,0],[90,.129,.045,.32,.019],[110,.096,.014,.374,.05],
 [127,.067,.047,.386,.017],[138,.057,.059,.336,.035],[145,.031,.028,.339,.018],
 [155,.139,.016,.386,.027],[166,.111,.024,.349,.036],[175,.097,.04,.341,.051],
 [191,.119,.029,.36,.058],[209,.087,.02,.334,.024],[255,.112,.028,.397,.03],
 [271,.166,.047,.374,.069],[291,.172,.041,.31,.038],[342,.071,.023,.433,.04],
 [376,.133,.034,.369,.025],[395,.093,.043,.321,.022],[417,.076,.019,.386,.037],
 [436,.11,.047,.29,.055],[455,.222,.0,.364,.0],[486,.222,.0,.364,.0]]
];

const exposureCharts=[
 [[0,.6,.6,0,1],[4,.43,.43,0,1],[6,.34,.5,.04,1],[8,.243,.741,.412,.55],
  [10,.023,.872,.934,.22],[12,.001,.929,.97,.31],[18,-.02,.948,1,.18],
  [24,-.02,1.04,.99,.13],[31,-.02,1.015,1,.2],[36,.065,.948,.98,.17],
  [40,.153,.822,.98,.32],[43,.208,.785,.932,.492],[46,.314,.654,.461,.7],
  [49,.38,.469,.09,1],[53,.39,.467,.15,1],[57,.266,.638,.58,.7],
  [62,.167,.825,.94,.44],[67,.125,.906,1,.28],[74,.036,.979,.94,.22],
  [83,.022,.925,.98,.29],[93,.083,.848,.83,.44],[104,.23,.79,.74,.48],
  [113,.39,.703,.6,.81],[120,.45,.516,.2,1],[126,.56,.56,0,1],
  [133,.47,.68,.01,1],[138,.47,.762,.038,.93],[143,.476,.827,.057,.9],
  [147,.398,.883,.124,.82],[151,.234,.973,.261,.65],[158,.087,1.007,.41,.48],
  [169,.053,1.02,.54,.48],[181,.019,1.025,.637,.38],[194,-.01,1.03,.793,.32],
  [211,.027,1.029,.84,.24],[222,.064,1.02,.97,.2],[241,.024,1.03,1,.19],
  [256,.028,1.02,.99,.24],[269,.017,1.01,.93,.29],[283,.086,1.02,.81,.52],
  [289,.126,.996,.8,.57],[299,.059,1.014,.83,.47],[306,.118,.983,.77,.54],
  [312,.177,.843,.58,.71],[316,.228,.788,.56,.81],[320,.287,.706,.45,.9],
  [323,.334,.581,.3,.94],[327,.38,.449,.1,1],[332,.38,.412,.05,1],
  [344,.316,.826,.56,.81],[354,.183,.863,.95,.55],[363,.102,.878,1.07,.41],
  [378,.126,.863,1.15,.33],[389,.051,.784,1.19,.38],[399,.023,.841,1.24,.39],
  [409,.063,.763,1.086,.43],[424,.157,.75,.87,.51],[432,.296,.824,.67,.63],
  [447,.479,.684,.45,.8],[456,.55,.55,0,1],[481,.38,.469,.09,1],
  [485,.39,.467,.15,1],[489,.266,.638,.58,.7],[494,.167,.825,.94,.44]],
 [[0,.36,.36,0,1],[4,.302,.46,.12,.84],[6,.31,.611,.41,.81],[8,.137,.814,.82,.42],
  [10,-.012,.88,.94,.28],[12,-.019,.995,1,.21],[18,-.02,1.003,1,.18],
  [25,.022,.935,.97,.32],[30,.046,.902,.88,.51],[37,.155,.971,.91,.32],
  [43,.03,.957,.93,.38],[49,-.003,.953,.97,.23],[55,.023,.968,.95,.23],
  [63,.116,.977,.9,.46],[71,.275,.947,.81,.55],[82,.423,.864,.73,.75],
  [89,.436,.809,.75,.8],[96,.491,.92,.85,.61],[106,.378,.956,.83,.57],
  [115,.33,.863,.52,.75],[127,.345,.772,.79,.6],[138,.247,.77,.97,.42],
  [162,-.01,.997,1,.23],[182,-.01,1.003,1,.19],[196,-.01,1.011,1,.21],
  [207,-.016,.996,.96,.24],[225,.004,1.002,.89,.39],[244,.008,.954,1,.35],
  [255,-.015,.976,.97,.26],[268,.018,.933,.89,.36],[284,-.002,.841,.84,.43],
  [291,.033,.818,.78,.51],[301,.134,.763,.72,.61],[308,.241,.734,.62,.72],
  [313,.302,.743,.45,.83],[322,.168,.662,.39,.85],[328,.248,.523,.31,.92],
  [336,.281,.616,.48,.84],[349,.192,.836,.84,.51],[362,.081,.921,1.02,.43],
  [375,.004,.953,1.08,.362],[386,.051,.918,1.068,.41],[397,.109,.964,1.124,.39],[406,.106,.848,1,.435],
  [424,.234,.897,.85,.65],[444,.18,.847,.77,.51],[456,.083,.839,.71,.42],
  [469,.155,.971,.91,.32],[475,.03,.957,.93,.38],[481,-.003,.953,.97,.23],
  [487,.023,.968,.95,.23],[495,.116,.977,.9,.46]],
 [[0,0,0,0,1],[80,.04,.076,0,1],[96,.082,.135,.45,.88],[108,.005,.294,.83,.47],
  [116,.014,.416,.93,.38],[129,.026,.783,.85,.42],[138,.084,.738,.9,.36],
  [143,.044,.69,.83,.42],[149,.032,.621,.89,.37],[155,.031,.524,.84,.43],
  [163,.043,.433,.74,.52],[169,.088,.397,.68,.61],[175,.117,.286,.58,.78],
  [179,.11,.253,.53,.79],[185,.086,.33,.59,.76],[197,.083,.357,.69,.61],
  [205,.068,.326,.73,.56],[213,.068,.406,.84,.44],[229,.082,.434,.89,.36],
  [243,.112,.426,.83,.49],[262,.136,.413,.86,.41],[272,.176,.347,.71,.52],
  [277,.223,.324,.57,.72],[282,.273,.281,.03,.95],[326,.179,.18,.026,.96],
  [340,.143,.295,.38,.85],[346,.104,.388,.72,.68],[356,.006,.45,.94,.45],
  [372,.037,.511,1,.3],[387,.034,.514,.89,.51],[398,.074,.472,.83,.62],
  [406,.128,.467,.86,.63],[418,.019,.536,.94,.52],[432,.084,.32,.68,.75],
  [446,.154,.218,.33,.85],[454,.173,.173,0,1],[491,0,0,0,1]]
];
const leafMax=37,shutterRows=18+2*leafMax+3;
function outerScore(dst,q){
 const f=q[95];
 const gate=(a,b,t)=>{const x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)};
 for(let k=0;k<3;k++){
   const timing=exposureCharts[k];
   dst.set(cineAt(clearSpanNotes[k],f),4*(shutterRows-3+k));

   const release=k===0?gate(302,310,f)*(1-gate(326,334,f)):0;
   const t=(k===0?1:k===1?.97:1.26);
   for(let j=0;j<6;j++){
     const lag=[1.03,-.74,-1.02,-1.53,-2.02,1.66][j]*t;
     let clock=f+lag+[.32,-.85,-2.34,3.05,4.35,-.15][j]*release;
     if(clock<54&&f>50)clock+=432;
     const [a,b,c,d]=cineAt(timing,clock);
     const length=[.012,.003,-.014,-.027,-.019,.031][j];
     dst.set([a-length,b+length,c,d],(k*6+j)*4);
   }
 }

 for(let j=0;j<leafMax;j++){const o=72+8*j;dst[o+6]=0}
 function leaf(index,left,right,shift,lift,lo,hi,lum,nib=.5){
    dst.set([left,right,shift,lift,lo,hi,lum,nib],72+index*8)
 }

 if(f>128&&f<231){
    const [tail,nose,y,lit]=cineAt([
      [128,.552,.552,.019,0],[134,.55,.546,.014,.31],
      [138,.55,.526,.012,.91],[141,.544,.511,.01,.98],
      [143,.543,.496,.009,1],[145,.549,.476,.006,1],
      [147,.55,.412,.003,1],[151,.535,.351,.002,.99],
      [155,.521,.252,0,1],[161,.501,.191,-.002,1],
      [167,.474,.169,-.004,.98],[175,.443,.141,-.009,.93],
      [184,.398,.09,-.017,.82],[194,.359,.043,-.022,.74],
      [200,.33,.04,-.014,.67],[211,.253,.075,-.006,.46],
      [221,.197,.1,-.003,.23],[231,.151,.147,0,0]],f);
    const width=gate(129,136,f)-gate(191,225,f)*.995;
    leaf(0,nose,tail,tail-.55,y,-.018,width+.018,lit*(.93-.22*gate(143,151,f)),.19);
    const [lug,tongue,limit]=cineAt([
      [128,.62,.79,.824],[138,.619,.772,.839],[142,.618,.739,.871],
      [147,.617,.71,.88],[151,.619,.693,.903],[155,.602,.678,.934],
      [159,.59,.663,.962],[167,.556,.624,.992],[175,.519,.588,1.01],
      [184,.484,.538,1.017],[194,.442,.51,1.009],[204,.41,.47,.982],
      [218,.367,.43,.976],[231,.356,.422,.977]],f);
    const h=gate(176,198,f),n=gate(143,157,f);

    const [run,fold,anchor]=cineAt([
      [146.12,.000,.08,.007],[147,.0052,.72,.0071],[148,.0102,.765,.0092],
      [149,.0111,.81,.0098],[150,.0174,.873,.0089],[151.12,.0349,.941,.0087],
      [153,.0371,1,.0083],[159,.0393,1,0]],f);
    leaf(1,lug-run-anchor,lug+.003-anchor,lug-.62-anchor,y+.0013,-.014,fold-h*.925,
        gate(146.17,146.92,f)*(1-gate(187,201,f))*.604,.67);
    leaf(2,lug-.076-.49*anchor,lug-.061+.0127*gate(149,151.7,f)-.49*anchor,lug-.62-.49*anchor,y+.003,-.02,gate(147.72,149.52,f)*.83-h,
        gate(147.6,148.51,f)*(1-gate(179,193,f))*.529,.66);
    const [l,r,m]=cineAt([[128,.712,.712,0],[136,.695,.706,.92],[138,.682,.712,.97],
     [141,.664,.711,1],[143,.65,.742,1],[145,.636,.771,1],[149,.619,.805,1],[156,.568,.822,1.01],
     [163,.542,.807,.96],[174,.505,.784,.89],[184,.469,.778,.75],[196,.433,.687,.54],[205,.48,.623,.28],
     [219,.513,.53,0],[231,.5,.51,0]],f);
    leaf(3,l,r,.043-.0024*(f-138),.006+y*.63,-.03,1.04,m,.77);
    leaf(4,.553-.11*gate(149,178,f),.598+.181*gate(141,147,f)-.082*gate(149,191,f),lug-.62,.002+y*.49,
     gate(158,174,f)*.94-.02,.171+.869*gate(141.9,145.8,f),gate(140.2,144.6,f)*(1-gate(154,169,f))*.436,.46);
    leaf(5,tongue-.013,tongue+.003+.039*gate(141,144,f),tongue-.716,y*.36,
     gate(151,163,f)-.07,gate(141.19,142.25,f)*1.08,gate(141.45,142.03,f)*(1-gate(151.2,161,f))*(.424+.212*(1-gate(142,144.5,f))),.47);
    leaf(6,.827-.081*gate(140,149,f)-.043*gate(152,171,f),.844+.016*gate(140,143,f)-.087*gate(147,169,f),
      .03-.0022*(f-139),y*.27,-.08+gate(151,160,f),gate(139.25,142.9,f)*1.06,gate(139.35,141.82,f)*(1-gate(150,159,f))*.84,.61);
    leaf(7,.871-.081*n-.085*gate(155,184,f),limit,.01-.0019*(f-143),.0005+y*.4,
     -.085,gate(143,151,f)*1.14-.41*gate(159,178,f),gate(144,150,f)*(1-gate(190,206,f))*.475,.74);
    leaf(8,.846-.152*gate(140,164,f),.855+.16*gate(145,164,f),lug-.62,y*.37,-.01,
     gate(144.5,151,f)*1.04-gate(155,181,f),gate(144.7,149,f)*(1-gate(157,181,f))*.53,.58);
    leaf(9,.615-.154*gate(151,175,f),.733+.147*gate(143,150,f)-.139*gate(147,185,f),
     lug-.619,y*.51,-.081,1.07,gate(145.6,154,f)*(1-gate(185,210,f))*.518,.45);

    const phase=-.00246*(f-143);
    leaf(10,.513-.109*gate(149,179,f),.719+.123*gate(132,141,f)+.099*gate(143,161,f),phase,.001,
     -.12,1.1,gate(129,137,f)*(1-gate(151,171,f)),.73);
    leaf(11,.49-.119*gate(141,156,f),.7-.1*gate(151,179,f),phase,.002,-.1,
      gate(132,139,f)*1.11,gate(137,142,f)*(1-gate(158,182,f))*.914,.57);
    leaf(12,.778-.144*gate(134,154,f),.877,-.006-.0027*(f-142),.002,-.15,
      .67+.45*gate(143,151,f)-.78*gate(169,181,f),gate(131,138,f)*(1-gate(180,195,f))*1.14,.9);
    leaf(13,.882-.095*gate(145,167,f),.884+.129*gate(141,156,f),.01-.00107*(f-156),.000,
      -.05,gate(139,149,f)*1.08-.32*gate(169,199,f),gate(142,155,f)*(1-gate(207,228,f))*(.58+.49*gate(154,169,f)),.71);
    leaf(14,.728-.254*gate(152,183,f),.968,phase,-.004,
      -.04,gate(147,158,f)*1.11,gate(153,170,f)*(1-gate(195,216,f))*.724,.63);
    leaf(15,.624-.168*gate(154,189,f),.757+.121*gate(155,192,f),phase,.000,
      -.03,gate(157,171,f)*1.08,gate(161,171,f)*(1-gate(199,213,f))*.776,.82);
 }

 if(f<123 || f>477){
   const t=f>462?f-432:f,s=(a,b)=>gate(a,b,t),pulse=(a,b,c,d)=>s(a,b)*(1-s(c,d));
   if(f<40){
      leaf(16,.013,.012+.048*s(3.07,3.93)+.033*s(4.05,6.9)+.022*s(7.7,13.2),
        0,.0,-.06,s(3.35,3.97)*.21+s(4.2,6.6)*.54+s(7.4,9.5)*.36,
        pulse(3.18,3.98,11.8,18.8),.81);
      leaf(19,.006,.006+.148*s(3.28,4.39)+.13*s(6.74,9.2)+.09*s(8.9,13.63),
        0,0,-.075,.26*s(3.14,4.02)+.31*s(4.32,5.76)+.55*s(5.17,7.8),pulse(3,3.79,13,22),.66);
      leaf(20,.013,.03*s(3.29,3.97)+.091*s(4.24,6.12),0,0,-.083,
        .386*s(3.19,4.01)+.27*s(4.02,5.23)+.445*s(5,7.1),pulse(3.32,3.98,8.39,12.3),.92);
      leaf(21,.419-.177*s(7.13,10.61),.424+.46*s(5.43,8.93),0,0,-.071,
        s(6.7,11.82)*1.11,pulse(5.49,7.6,11.42,18.22),.71);
   }

   if(t<48){
     const lock=pulse(7.42,8.85,10.31,14.9),exit=pulse(35.4,41.55,43.66,47.44);
     leaf(33,.487-.122*s(8.08,10.34)-.112*s(38.6,42.07),
        .499+.16*s(7.42,9.56)+.096*s(9.85,12),-.046-.0016*t,0,
       -.051+.86*s(43,47),.392+.68*s(7.81,9.84),1.84*lock+exit*1.263,.741);
     leaf(26,.492-.175*s(8.91,11.31),.481+.16*s(8.4,9.8)+.128*s(10.,15.),-.061,0,
       -.05+.14*s(38,44),s(7.27,10.)*1.07,1.27*lock+.49*exit,.466)
   }
   const [a,b,h,offset]=cineAt([
    [0,.29,.29,0,0],[8,.245,.248,.08,.028],[9,.218,.295,.793,.026],[10,.211,.369,1.087,.022],
    [13,.184,.468,1.06,.016],[15,.159,.539,1.31,.012],[19,.187,.726,1.35,0],
    [23,.223,.761,1.18,-.012],[26,.245,.768,1.21,-.026],[33,.257,.797,1.31,-.046],
    [38,.299,.773,1.26,-.059],[41,.337,.707,1.2,-.066],[43,.368,.653,1.19,-.073],
    [45,.52,.55,.484,-.08],[46,.54,.54,0,-.08],[54,.54,.54,0,-.08],
    [56,.54,.557,.31,-.08],[58,.398,.613,.81,-.086],[60,.314,.705,1.16,-.091],
    [65,.244,.728,1.18,-.126],[71,.173,.739,1.1,-.143],[79,.158,.712,1.15,-.183],
    [85,.209,.669,1.23,-.2],[91,.265,.627,.93,-.218],[95,.337,.6,.88,-.224],
    [102,.349,.54,.95,-.23],[109,.356,.486,.91,-.265],[114,.418,.437,.37,-.285],[118,.421,.421,0,-.296]],t);
   leaf(17,a,b,offset,0,-.093,1.09,h,.65);
   const [L,R,dl]=cineAt([
     [0,.57,.57,0],[13,.569,.57,.01],[16,.536,.708,1.24],[20,.452,.761,1.43],
     [24,.442,.727,1.12],[29,.511,.736,1.14],[35,.49,.722,1.21],
     [39,.527,.683,1.22],[42,.478,.683,1.21],[43,.463,.619,1.29],[45,.56,.562,0],
     [57,.525,.526,0],[61,.477,.647,.87],[72,.283,.721,1.01],[83,.297,.647,.96],
     [91,.364,.575,.76],[102,.405,.472,.67],[109,.447,.447,0]],t);
   const latch=pulse(13.5,18,37.6,43.1)+pulse(58.6,66.3,84,100);
   leaf(18,L,R,offset*.879,0,-.085,.091+1.02*latch,dl,.534);
   leaf(22,.167+.22*s(61.,76.),.152+.809*s(7.9,14)-.084*pulse(18.,24.,26.,33.),
     -.0023*(t-35),0,-.056,.18+.98*pulse(9.,16.,23.,29.)+.88*pulse(32.,39.,56.,73.),
     (f>477?gate(477.,485.,f):1)*pulse(8.38,12,62.,78.)*(.96-.437*pulse(20.,25.,29.,37.)),.77);
 }
 if(f>171&&f<345){
   const s=(a,b)=>gate(a,b,f),pulse=(a,b,c,d)=>s(a,b)*(1-s(c,d));

   const [L,R,m]=cineAt([[171,.423,.425,0],[193,.316,.364,0],[198,.206,.371,.48],
     [205,.034,.419,.81],[213,.02,.417,.68],[226,.064,.393,.53],[233,.073,.368,.67],
     [238,.046,.349,.78],[246,-.009,.314,1],[252,-.012,.295,1.09],[267,-.009,.322,1],
     [278,.0,.277,.93],[286,.013,.248,.87],[293,.011,.204,.66],[299,.006,.161,.41],
     [310,.086,.227,.39],[320,.074,.192,.67],[328,.143,.203,.63],[337,.167,.217,.19],
     [342,.2,.202,0]],f);
   const hold=pulse(233.,244.,278.,299.);
   const drift=.0027*(f-258);
   leaf(23,L,R,drift*.27,.002,-.08,.14+.946*hold+.47*pulse(199,208,212,231),m,.69);
   const part=s(190,208);
   leaf(24,.67-.261*part+.237*s(239,267),.659+.243*s(193.,231.)-.18*s(260.,293.),
     .067+.00127*(f-255),0,s(245,282)-.053,s(197.,211.)*1.069,
     pulse(183.,207.,256.,295.)*(.7+.4*pulse(221.,234.,245.,268.)),.55);
   leaf(25,.361-.241*s(193.,224.)+.257*s(288.,317.),.339+.384*s(193.,210.)-.23*s(279.,302.),
     drift*.84,.001,-.067,s(187.,212.)*1.09-.54*s(274.,292.)+.29*s(310.,327.),
     pulse(187.,203.,323.,339.)*(.81-.289*pulse(242.,257.,285.,297.)-.197*pulse(301.,315.,324.,338.)),.623);

   const [left,right,main,backing,foot]=cineAt([
    [171,.629,.641,0,.0,.86],[180,.617,.744,.26,.1,.898],[190,.553,.916,.69,.36,.931],
    [201,.491,.993,.81,.72,.983],[210,.514,1.012,1,.8,.997],[219,.519,1.013,1.13,.94,1.014],
    [236,.478,1.006,1.17,.96,1.018],[246,.401,1.008,1.22,1.03,1.016],
    [257,.422,1.017,1.179,.96,1.02],[271,.537,1.009,.94,.817,1.012],
    [279,.575,.995,.936,.773,1.01],[290,.609,.989,.897,.73,1.012],
    [297,.637,.974,.897,.92,1.013],[302,.633,.96,.974,1,.995],[306,.621,.937,.982,1,.994],
    [309,.637,.891,.79,.96,.996],[312,.663,.872,.904,.94,.999],
    [315,.66,.816,.814,.907,.994],[318,.626,.748,.781,.906,.979],
    [320,.605,.714,.67,.84,.867],[322,.59,.679,.53,.74,.862],
    [324,.595,.617,.348,.42,.756],[326,.568,.569,0,.12,.641],
    [328,.568,.568,0,0,.551]],f);

   leaf(7,.851-.061*s(318.,320.1)+.133*s(320.1,322.6),1.018-.071*s(318.9,320.8)-.026*s(321.87,323.9),
     .031,-.001,-.03,.044,pulse(316.2,319.8,322.,323.8)*.651,.56);
   leaf(3,.539+.111*s(318.4,322.8),.765-.051*s(317.,323.8),
     -.018,.003,-.043,.493,pulse(312.,318.,322.3,325.5)*.592,.511);
   const chase=.029-.00076*(f-217);
   leaf(26,left,right,chase,.002,-.06,
    .157+.926*pulse(194.,220.,278.,308.)+.236*pulse(292.,302.,305.,311.)+.139*pulse(304.,309.,311.,317.),main*(.361+.917*s(284,309)),.81);
   const heel=s(191,216);
   leaf(27,.85-.216*heel+.144*s(269,289),.851+.158*heel-.147*s(273,294.),
    .056-.00129*(f-215),0.,-.115,s(203,229)*1.11-.948*s(271.,286.),
    pulse(182.,212.,277.,293.)*(.236+.18*pulse(224.,232.,251.,268.)),.723);
   leaf(28,.342-.197*s(176.,214.)-.105*s(214.,249.)+.174*s(256.,315.),
    .344+.037*s(177.,195.)+.236*s(195.,258.)-.095*s(276.,306.)-.18*s(314.,325.),
    -.00108*(f-209),.001,-.068+s(271.,304.)*.97,s(175.,198.)*1.08,
    pulse(176.,202.,301.,333.)*(.75+.136*pulse(213.,236.,261.,280.)),.42);
   leaf(29,.522-.161*s(191.,227.)+.191*s(260,292),foot+.041*pulse(238.,277.,317.91,319.64),.59*chase+.025*s(274.,302.),0.,
    -.063+1.273*s(317.56,323.95),s(181.,201.)*1.135,backing*(.375+.59*s(285,310)-.189*s(312.,319.)),.43);
   leaf(34,.298-.189*s(176.,213.)+.187*s(285.,318.),.297+.418*s(179.,224.)-.251*s(298.,324.),
    -.00108*(f-247),0.,s(315.,327.)-.05,s(181.,199.)*1.11,pulse(177.,197.,319.,332.)*(.496+.498*s(273,312)),.643);
 }
 if(f>2&&f<53){

    leaf(35,.882-.193*gate(8.2,16,f)+.247*gate(33.,44.,f),
      .876+.139*gate(8.1,11.4,f),.013*gate(8.,39.,f),.0,
      -.105,gate(8.23,12.2,f)*1.1,gate(8.,11.4,f)*(1-gate(35,45.,f)),.78)
 }

 if((f>85&&f<201)||(f>327&&f<456)){
   const s=(a,b)=>gate(a,b,f),pulse=(a,b,c,d)=>s(a,b)*(1-s(c,d));
   if(f<201){
    const [shoulder0,shoulder1,lap,supply]=cineAt([
      [105,.125,.128,.0,0],[122,.054,.126,.2,.23],
      [133,.043,.112,.41,.52],[138,.05,.118,.53,.67],
      [143,.004,.14,.968,.826],[147,.003,.158,1.06,.79],
      [151,.015,.164,.87,.73],[157,.008,.135,.792,.757],
      [161,.046,.139,1.05,.873],[165,.073,.147,.68,.69],
      [169,.092,.123,.413,.422],[172,.086,.09,.143,.13],
      [176,.096,.097,.0,.0]],f);
    leaf(36,shoulder0,shoulder1,.017-.00172*(f-141),.001,
         -.04+.69*s(162.,172.),lap,supply,.461);
    const [toe,heel,amp]=cineAt([[85,.101,.104,0],[94,.134,.156,.39],[101,.022,.182,.87],[110,.01,.279,.76],
      [124,.011,.363,.93],[138,.004,.362,.87],[146,.02,.343,1.03],
      [152,.069,.318,1.12],[159,.079,.269,.98],[166,.136,.239,.89],
      [173,.143,.21,.76],[178,.147,.157,.32],[183,.159,.16,0]],f);
    leaf(30,toe,heel,-.00205*(f-139),.001,-.027+s(157.,175.),s(91.,106.)*1.095,amp,.65);
    leaf(31,.244-.123*s(111.,141.)+.073*s(157.,176.),.247+.061*s(116.,135.)-.078*s(156.,174.),
     -.00221*(f-138),.001,-.057+s(150.,165.),s(112.,128.)*1.104,pulse(108.,138.,157.,171.)*.77,.68);
    leaf(32,.292-.056*s(102.,124.)+.09*s(146.,167.),.3+.402*s(103.,135.)-.351*s(142.,167.),
     -.00197*(f-124),.001,-.068+s(145.,167.),s(105.,132.)*1.1,pulse(103.,128.,155.,166.)*.763,.683);
   }else{
    leaf(30,.177-.124*s(331.,366.)+.098*s(386.,428.),.21+.251*s(334.,377.)-.231*s(386.,431.),
      -.00144*(f-374),.004,-.03+s(384.,438.),s(336.,365.)*1.04,pulse(336.,364.,411.,439.)*.86,.76);
    leaf(31,.216-.095*s(340.,369.),.232+.093*s(351.,377.)-.075*s(384.,419.),
     -.00274*(f-371.),.004,-.02+s(383.,417.),s(342.,376.)*1.064,pulse(339.,373.,394.,424.)*.72,.49);
    leaf(26,.446-.099*s(362.,381.)+.181*s(397.,427.),.563+.301*s(363.,396.)-.208*s(408.,436.),
      .029,.0,-.064+.812*s(405.,429.),1.089*s(356.,378.),pulse(353.,376.,413.,436.)*(.41+.256*s(388.,404.)),.623);
    leaf(33,.589-.266*s(344.,380.)+.208*s(410.,439.),.594+.239*s(348.,388.)-.291*s(389.,432.),
      .00114*(f-369),.004,s(382.,423.)-.04,s(348.,367.)*1.045,pulse(334.,362.,394.,435.)*.912,.79)
   }
 }
}

function millLeaves(net,p,kind){
 const f=20.515+kind;
 const key=i=>kind===1&&i>=23?-(2100+i):2100+i;
 const lines=(i,x,t,y,z,l,side=0,y1=y,z1=z,side1=side)=>{
   const n=Math.max(1,Math.ceil(Math.abs(t-x)*p.span/1.77)),id=key(i);
   let a=[x,y,z],h=side;
   for(let j=1;j<=n;j++){
     const s=j/n,b=[x+s*(t-x),y+s*(y1-y),z+s*(z1-z)],h1=side+s*(side1-side);
     net.line(a,b,f,id,l,2+h,2+h1);a=b;h=h1;
   }
 };
 const band=(i,x,t,y,r,z,w,l,power=1,skew=0,rim=0,far=0)=>{
   const n=Math.max(1,Math.ceil(Math.abs(t-x)*p.span/1.83)),id=key(i);
   const v=(s,c)=>[x+(t-x)*s+c*skew,c?r:y,c?w:z];
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n;
     net.quad(v(a,0),v(b,0),v(a,1),v(b,1),f,id,l,l*power)
   }
   if(rim)lines(i,x,t,y,z,rim);
   if(far)lines(i,x+skew,t+skew,r,w,far,1)
 };
 const comb=(i,x,t,y,r,z,w,n,gain,skew=0)=>{
   if(!p.ribs)return;
   const count=Math.max(2,Math.floor(n*p.ribs/(kind===2?5:4)));
   for(let j=0;j<=count;j++){
     const s=x+(t-x)*j/count,a=gain*(j%4===0?1.26:j%4===2?.67:.86);
     lines(i,s,s+skew,y,z,a,0,r,w,1)
   }
 };
 if(kind===0){

    band(0,.087,.566,.014,-.019,.006,-.022,.964,.81,-.007,.126,.19);
    lines(0,.093,.561,-.011,-.013,.13,.77);
    band(1,.567,.628,-.011,-.052,-.014,-.021,1.73,.94,-.013,.54,.51);
    band(2,.533,.578,-.012,-.042,-.008,-.013,1.42,.84,-.008,.39,.38);

    lines(3,.47,.875,-.009,-.021,1.89);
    lines(3,.47,.875,-.014,-.023,.76,.28);
    lines(3,.603,.668,-.006,-.022,.89,.17);
    lines(3,.697,.762,-.012,-.019,.63,.38);
    lines(3,.607,.633,-.021,-.02,.46,.83);

    for(const [x,t,n] of [[.503,.55,8],[.557,.601,9],[.607,.643,10],[.655,.691,10],[.704,.719,4],[.725,.763,7]]){
       band(4,x,t,.015,.075,.009,.001,.485,.45,.003,.71,.29);
       comb(4,x,t,.016,.075,.009,.001,n,.57,.002)
    }
    band(5,.699,.754,.014,.062,.011,.004,.756,.62,.002,1.33,.64);
    lines(5,.712,.714,.008,.011,1.31,0,.074,.004,1);
    lines(5,.719,.721,.008,.011,.96,0,.074,.004,1);
    lines(5,.725,.726,.008,.011,.72,0,.082,.004,1);
    band(6,.721,.883,.013,.032,.009,.013,1.18,1.09,.002,1.31,.54);
    lines(6,.745,.848,.018,.012,1.37,.33);
    lines(6,.723,.873,.024,.018,1.01,.56);

    lines(7,.728,.904,.001,.003,1.59);
    lines(7,.909,1.082,.0,.004,1.36);
    lines(7,.772,1.087,-.004,.005,.77,.18);
    band(7,.889,1.085,.002,.017,.006,.019,.61,.46,.002,.57,.68);
    band(8,.78,.883,-.02,.004,-.027,-.027,.71,1.09,-.002,.73,.37);
    band(8,.895,.964,-.023,.002,-.028,-.02,.82,.65,.003,1.17,.54);
    lines(8,.899,.912,-.022,-.027,1.28);
    lines(8,.912,.984,.003,.006,.91);

    band(10,.783,.802,-.001,-.024,-.013,-.023,.75,.4,.006,.76,.52);
    band(10,.808,.822,.006,.061,.014,.003,.82,.67,-.006,.46,.43);
    lines(10,.792,.8,-.019,-.016,1.91,0,.026,-.012,.58);
    lines(10,.802,.82,.025,.003,1.44,.52);
    lines(10,.808,.813,.04,.011,1.03,0,.094,.003,.96);
    net.dot([.809,.013,.008],f,key(10),4.2,5.55);
    net.dot([.821,.065,.008],f,key(10),2.3,3.4);
    lines(10,.43,.837,.001,-.012,.314);
    lines(10,.487,.614,.008,-.014,.334);
    lines(10,.766,.801,.017,-.009,.87);
    lines(10,.799,.81,.017,-.009,.84,0,.003,-.012,0);
    lines(10,.802,.887,-.033,-.016,.58);
    lines(10,.806,.904,-.041,-.012,.29,.41);
    lines(10,.799,.807,-.039,-.012,1.22,0,.039,-.013,.57);
    lines(10,.811,.839,-.031,-.014,.96);
    lines(10,.819,.841,-.019,-.014,1.45,.16);
    lines(10,.81,.821,.018,.005,1.47,0,.064,.011,.78);

    for(const [x,t] of [[.487,.535],[.545,.57],[.573,.592],[.6,.616]]){
      lines(11,x,t,-.034,-.014,.38);
      lines(11,x,x+.008,-.032,-.013,.36,0,.002,-.008,1);
      lines(11,t,t-.002,-.034,-.013,.46,0,.009,-.013,1);
      lines(11,x+.003,x+.01,-.034,-.014,.82);
      lines(11,x,t,.042,.011,.51,.92);
    }
    lines(11,.439,.499,-.057,-.046,.28);
    lines(11,.501,.541,.015,.012,.67,0,.101,.001,1);
    lines(11,.495,.506,-.043,-.051,.55,0,.003,-.019,.39);
    function stay(i,x,d,b,g,pad=.009){
      if(!p.ribs)return;
      const at=(s,ox)=>[x+b*s+ox,.036+s*d,.004-.008*s];
      const move=(a,t,l,h=0)=>net.line(at(a,h),at(t,h),f,key(i),g*l,2+a,2+t);
      move(0,.985,.44);move(.045,.93,.18,pad);
      move(.022,.053,1.12);move(.73,.747,1.91);
      move(.86,.885,1.54,pad);move(.26,.33,.68);
      lines(i,x+b,x+b+.017,.036+d,.0,g*.38,.986,.042+d,.001,.988);
    }
    stay(11,.642,.329,-.014,.79);
    stay(11,.697,.146,-.003,.8);
    stay(11,.538,.225,.001,.88);
    stay(12,.819,.416,.016,1.08);
    stay(12,.825,.356,.014,.476);
    stay(12,.767,.137,.003,.47);
    lines(12,.817,.823,.093,.003,2.77,.153);
    lines(12,.817,.821,.026,.004,1.83,.008);

    lines(13,.718,1.078,-.001,.014,1.07);
    lines(13,.744,1.101,.006,.013,.92,.1);
    lines(13,.896,1.1,.009,.014,.76,.25);
    band(13,.881,1.056,.011,.049,.018,.018,.54,.48,-.001,.38,.59);
    lines(13,.92,1.096,.017,.021,.64,.66);
    lines(13,.807,.895,-.006,.018,.88);

    for(const [x,t] of [[.461,.513],[.519,.56],[.566,.67],[.682,.723],[.74,.811],[.827,.879],[.911,.937]]){
       lines(14,x,t,.018,.003,.96);
       lines(14,x,t-.002,.071,.003,.43,.97);
       lines(14,x,x+.004,.009,.003,.92,0,.07,.003,.98);
       lines(14,x+.014,x+.014,.011,.004,.57,0,.064,.003,.93);
       lines(14,t-.006,t,.016,.008,.68,0,.066,.003,.89);
       if(x>.6)lines(14,t-.008,t,-.003,-.01,1.06);
    }
    for(const [x,t,n]of [[.595,.648,5],[.654,.682,7],[.697,.76,9],[.772,.796,4],[.857,.911,12],[.962,1.02,6]]){
       band(15,x,t,.022,.082,.008,.008,.157,.37,.004,.72,.24);
       comb(15,x,t,.018,.081,.008,.008,n,.57,.004);
       lines(15,x+.003,x+.022,-.021,-.017,.67,0,-.021,-.017,.3)
    }
    stay(15,.684,.343,.012,.846);
    stay(15,.692,.339,.014,.749);
    stay(15,.853,.32,.007,.862);
    stay(15,.91,.4,-.011,.927);
    stay(15,.917,.382,-.011,.685);
    stay(15,.947,.39,-.018,.86);
    const stud=(i,x,y,z,w,amp)=>net.dot([x,y,z],f,key(i),amp,w);
    for(const [i,x,y,z]of [[10,.789,-.031,-.009],[10,.811,-.035,-.01],[10,.823,.009,.014],[10,.831,.025,.009],[10,.62,.016,-.012],
     [11,.553,-.006,.007],[11,.565,.031,.015],[11,.592,.023,-.007],[11,.494,-.046,-.034],[11,.627,.005,.004],
     [11,.661,.123,.003],[11,.587,.157,.009],[12,.835,.33,.004],[12,.824,.106,-.004],[12,.79,.066,.009],
     [14,.865,.012,.018],[14,.915,-.016,.011],[14,.739,.062,.003],[14,.644,.029,.012],[14,.732,.022,-.001],
     [15,.866,.256,-.007],[15,.886,.325,.016],[15,.762,.019,.012],[15,.988,.051,-.009]]){
        stud(i,x,y,z,3.88,2.71);
        stud(i,x-.004,y+.012,z-.005,1.92,1.84)
    }
    lines(9,.552,.969,.014,.009,.97);
    lines(9,.556,.969,.02,.01,.64,.25);
    for(const [s,t] of [[.54,.6],[.611,.705],[.728,.811],[.854,.878],[.887,.954]]){
      lines(9,s,t,.006,-.006,.73);
      lines(9,t,t+.003,.002,-.012,.62,0,.045,.004,.49);
    }
 }
  if(kind===0){

    lines(16,.013,.205,.023,-.014,2.36);
    lines(16,.013,.091,.029,-.014,1.09,.09);
    lines(16,.013,.015,.023,-.014,1.84,0,.047,-.014,.36);
    lines(16,.015,.124,.047,-.014,1.95,.36);
    lines(16,.017,.123,.071,-.014,.927,.89);
    lines(16,.02,.02,.041,-.014,1.71,0,.119,-.011,.051);
    if(p.ribs){
      lines(16,.02,.02,.112,-.013,1.28,.052,.33,-.013,.078);
      lines(16,.02,.027,.33,-.013,1.35,.079,.34,-.013,.08);
      lines(16,.027,.025,.34,-.013,1.3,.081,.881,-.013,.16);
      lines(16,.025,.025,.046,-.014,1.38,.36,.78,-.011,.532);
      lines(16,.033,.032,.042,-.014,1.87,.48,.68,-.011,.71);
      lines(16,.034,.035,.321,-.012,3.42,.58,.369,-.012,.66);
      comb(16,.024,.142,.058,.087,-.017,-.016,12,1.14,.003);
    }

    for(const [x,t]of [[.119,.247],[.248,.455],[.456,.614],[.617,.717],[.718,.858],[.861,.98]]){
      lines(17,x,t,-.01,-.001,1.77);
      lines(17,x,t,-.005,.002,1.31,.38);
      lines(17,x,t,.018,-.005,.923,.72);
      lines(17,x+.033,t-.008,.032,-.01,.67,.87);
      if(x<.46||x>.72)band(17,x+.002,t-.027,-.001,.012,.006,.003,.381,.73,-.004,.87,.66);
    }
    for(const [x,t]of [[.265,.387],[.396,.485],[.488,.571],[.612,.71],[.718,.797],[.801,.936]]){
      band(18,x,t,-.025,.001,.013,.021,1.28,1.24,.004,1.08,1.39);
      lines(18,x,t,-.008,.016,1.52,.512);
      lines(18,x+.01,t-.016,.004,.019,.902,.867)
    }
 }
 if(kind===1){
    lines(19,.016,.11,-.043,.036,2.84);
    lines(19,.016,.121,-.037,.034,1.32,.059);
    lines(19,.016,.139,-.007,.031,2.32,.106);
    lines(19,.139,.139,-.007,.031,1.78,.106,-.021,.032,.118);
    lines(19,.139,.166,-.021,.032,1.89,.119);
    lines(19,.016,.017,-.039,.036,2.18,.0,.053,.032,.182);
    for(let j=1;j<5;j++)lines(19,.016+.011*j,.017+.011*j,-.038,.036,1.45,0,.0,.03,.175);
    lines(19,.032,.164,.014,.023,1.89,.37);
    lines(19,.043,.124,.04,.024,1.53,.67);
    lines(19,.072,.161,.052,.018,1.74,.83);
    for(const [x,t]of [[.042,.065],[.08,.132],[.145,.187],[.196,.254],[.274,.301]]){
      band(19,x,t,-.027,-.001,.027,.028,.36,.97,.001,.87,1.18);
      lines(19,x,t,.033,.028,1.09,.56);
      lines(19,t,t,.011,.029,1.23,.36,.047,.028,.82)
    }
    if(p.ribs){
      for(let j=0;j<3;j++){
        const x=.021+j*.019;
        const h=[0,.391,.72][j];
        lines(20,x,x,.009,.034,1.91,h,.107,.031,h+.014);
        lines(20,x,x+.006,.107,.031,.88,h+.014,.764,.009,h+.203);
        lines(20,x+.006,x+.009,.764,.009,.923,h+.203,1.084,.001,h+.284);
        lines(20,x,x+.003,.362-.071*j,.023,2.1,h+.14,.374-.071*j,.024,h+.146);
      }
    }
    for(const [x,t]of [[.196,.242],[.332,.391],[.423,.481],[.569,.645],[.728,.764],[.833,.875]]){
      lines(21,x,t,.023,.041,1.38);
      lines(21,x,t,.029,-.031,.91,.32);
      band(21,x,t,.007,.059,.023,-.012,.394,.72,-.002,1.32,1.07);
      comb(21,x,t,.007,.059,.023,-.012,6,.99,-.002)
    }
    for(const [x,t]of [[.126,.206],[.208,.308],[.313,.478],[.519,.614],[.692,.779],[.781,.852],[.853,.938],[.939,1.018]]){
      lines(22,x,t,.002,.008,1.77);
      lines(22,x,t,.013,.014,1.02,.27);
      band(22,x,t,.021,.04,-.026,.022,.51,.68,-.006,.851,.61);
      if(x<.348||x>.7)comb(22,x,t,.0,.074,.021,.021,6,.89,-.001);
    }
 }
 if(kind===1){

    for(const [x,t]of [[-.037,.006],[.007,.076],[.08,.151],[.153,.236],[.24,.304],[.328,.389],[.395,.48],[.484,.569]]){
      lines(23,x,t,.009,.018,.97);
      lines(23,x,t,-.019,.015,.68,.164);
      lines(23,x,t,.046,.018,.98,.343);
      lines(23,x,t,.079,.012,.76,.82);
      band(23,x,t,.012,.045,.017,.022,.381,.61,.004,.54,.76);
      if(x<.311){
        lines(23,x,t,.066,.011,.58,.61);
        comb(23,x,t,.039,.104,.015,.012,5,.461,.006);
        lines(23,t,t+.004,.049,.019,.73,.48,.125,.012,.99);
      }
    }
    for(const [x,t] of [[.311,.438],[.445,.563],[.573,.685],[.693,.791],[.799,.879]]){
      band(24,x,t,-.012,.023,-.014,.013,.63,.83,.002,1.34,.873);
      lines(24,x,t,.007,.003,.889,.382);
      lines(24,x,t,.037,-.012,1.11,.816);
      lines(24,x+.008,t-.018,.054,-.014,.51,.95);
    }
    for(const [x,t,n]of [[.106,.197,9],[.2,.247,7],[.258,.381,14],[.411,.49,8],[.511,.55,7],[.56,.639,9],[.65,.74,4],[.743,.801,4]]){
      lines(25,x,t,.104,-.008,.74);
      lines(25,x,t,.09,-.011,.471,.09);
      lines(25,x+.003,t-.013,.048,-.002,.71,.52);
      comb(25,x,t,.092,.141,-.01,-.008,n,.42,.004);
      band(25,x,t-.012,.071,.094,-.007,-.012,.181,.77,.004,.61,.47);
      if(n>7){
        lines(25,x+.006,x+.013,.091,.008,.79,.014,.219,.012,.667);
        lines(25,x+.016,x+.024,.091,.008,.51,.014,.219,.012,.667)
      }
    }
 }
 if(kind===0){

    for(const [x,t,n]of [[.367,.421,8],[.422,.551,23],[.553,.611,11],[.618,.739,17],[.741,.824,15],[.826,.925,26],[.927,1.058,21]]){
      lines(26,x,t,-.009,-.005,1.54);
      lines(26,x,t,.008,-.008,1.02,.191);
      lines(26,x,t,.011,.013,.83,.56);
      band(26,x,t,.019,.034,.016,.023,.31,.81,-.002,.59,.69);
      if(x>.5){
        lines(26,x,t,.058,.017,.578,.869);
        comb(26,x,t-.006,.022,.065,.013,.013,n,.494,.002);
      }
    }
    for(const [x,t]of [[.561,.655],[.659,.712],[.719,.821],[.834,.963],[.964,.999],[1.,1.107]]){
      band(27,x,t,-.008,.029,.008,.005,.87,.71,-.002,1.39,.759);
      lines(27,x,t,.006,.008,1.293,.39);
      lines(27,x+.01,t-.009,.038,.006,1.31,.94);
      if(x>.8){
        lines(27,x,t,-.017,.024,.87,.531);
        lines(27,x+.007,t-.012,.039,-.007,1.23,.978)
      }
    }

    band(28,-.09,.43,.019,-.017,.012,-.027,.762,.783,-.009,.229,.284);
    band(28,.436,.728,.017,-.012,.009,-.024,.623,.805,-.007,.218,.23);
    lines(28,.127,.723,-.006,.012,.32,.614);
    for(const [x,t,n]of [[.351,.444,7],[.454,.493,4],[.497,.568,8],[.583,.632,6],[.642,.707,11],
     [.716,.762,6],[.765,.808,4],[.811,.883,5],[.888,.955,3],[.96,1.033,5]]){
      const y=x>.81?.094:.067,d=.005+(n%2)*.006;
      lines(29,x,t,.017,d,1.358);
      if(x>.63&&x<.82){
         lines(29,x+.005,t-.011,.024,d,.934);
         lines(29,x+.012,t-.009,-.016,d,.74,.27);
      }
      lines(29,x+.001,t,.061,d,.829,.47);
      lines(29,x,t,.013,d+.022,.48);
      lines(29,x,t,y,d,.49,.88);
      lines(29,x,x+.002,.016,d,.84,0,y,d,.88);
      comb(29,x,t,.022,y,d,d,n,.721,.002);
      lines(29,x+.002,x+.009,.013,d,1.02,.1,-.017,d,.42);
      lines(29,x+.009,t-.003,-.017,d,.968,.42);
      lines(29,t-.003,t,-.017,d,.86,.42,.013,d,.09);
      if(n===6||n===11)lines(29,x,t,.044,d+.004,.947,.682);
      if(n===3||n===8)lines(29,t-.014,t,.011,d,1.31,.11)
    }

    lines(29,.906,1.036,.009,.009,1.51);
    lines(29,1.013,1.008,-.003,.013,1.38,.16,.156,.007,.67);
    lines(29,1.008,1.002,.156,.007,1.107,.67,.201,.007,.86);
    lines(29,1.015,1.009,.019,.016,1.51,.06,.144,.011,.63);
    net.dot([1.012,.002,.017],f,key(29),3.41,4.97);
    lines(29,.989,.984,-.004,.011,1.013,.21,.164,.009,.788);
    lines(29,.984,.963,.164,.009,1.048,.788,.18,.019,.823);
    lines(29,.986,.984,.037,.021,1.924,.18,.137,.014,.65);
    lines(29,.967,.966,.019,.017,.87,.1,.108,.016,.57);
    lines(29,.887,.903,.021,.005,.994,.088,.274,.003,.836);
    lines(29,.896,.906,.014,.005,.75,.099,.324,.001,.981);
    lines(29,.712,.699,.024,.011,.799,.159,.317,.005,.963);
    net.dot([.989,.014,.011],f,key(29),4.18,4.87);
    net.dot([.986,.037,.018],f,key(29),2.33,3.62);
    net.dot([.965,.112,.015],f,key(29),2.86,4.97);
    for(const [x,t,n]of [[.02,.102,8],[.12,.23,13],[.231,.263,4],[.29,.369,12],[.4,.434,4],[.473,.52,5],[.537,.608,7],[.651,.701,5]]){
      lines(34,x,t,-.009,.011,1.328);
      lines(34,x,t,.017,.011,.879,.26);
      lines(34,x+.005,t,.097,.014,.672,.9);
      comb(34,x,t,.022,.095,.004,.005,n,.698,.006);
      lines(34,x,t,.007,.019,.621,.4,-.013,.012,.41)
    }
    lines(35,.708,1.029,-.004,.006,1.22);
    lines(35,.748,1.033,.071,-.017,1.02,.83);
    lines(35,.798,1.036,.032,-.016,.94,.56);
    for(const [x,t,n]of [[.71,.769,6],[.781,.824,3],[.84,.871,4],[.873,.921,5],[.947,1.036,6]]){
      comb(35,x,t,.004,.091,.006,-.012,n,.928,-.002);
      lines(35,x,t,.118,-.009,.81,.94);
      lines(35,x,x,-.001,.006,.81,0,.123,-.008,1)
    }
 }
 if(kind===2){

    band(36,-.026,.073,-.006,.023,.025,-.036,.592,.737,-.005,.48,.231);
    band(36,.076,.13,-.006,.021,.025,-.036,.504,.713,-.005,.37,.269);
    band(36,.114,.139,-.027,-.039,.042,.077,1.064,.901,.004,1.31,.74);
    band(36,.094,.131,.045,.074,.014,-.038,.871,.701,.002,.741,.38);
    lines(36,.04,.063,-.007,.029,1.07,.036);
    lines(36,.059,.064,-.011,.028,1.37,0,.052,.048,.448);
    lines(36,.068,.072,-.011,.028,1.11,0,.041,.053,.352);
    net.dot([.118,-.026,.054],f,key(36),3.11,4.16);
    for(const [x,t]of [[-.05,.068],[.07,.162],[.163,.235],[.247,.36],[.364,.408],[.432,.502]]){
      lines(30,x,t,-.006,.003,1.04);
      lines(30,x,t,.026,.042,.697,.24);
      lines(30,x+.012,t-.003,.057,.036,.52,.65);
      band(30,x,t,.003,.019,-.018,.01,.547,.757,.002,.37,.25);
    }
    for(const [x,t] of [[.107,.146],[.158,.204],[.223,.264],[.272,.328]]){
      band(31,x,t,.019,.052,.019,.047,.97,.78,-.007,.68,.489);
      lines(31,x,t,.032,.032,.74,.51);
      lines(31,t,t+.003,.019,.018,.89,0,.037,.038,.86)
    }
    for(const [x,t,n]of [[.166,.339,7],[.345,.396,14],[.414,.519,6],[.534,.653,4],[.668,.769,5]]){
      lines(32,x,t,.017,.027,.749);
      lines(32,x+.017,t,.028,.017,.46,.37);
      band(32,x,t,-.012,.041,-.028,.016,.534,.79,-.007,.42,.65);
      if(n>6)comb(32,x,t,.00,.061,.002,-.036,n,.357,-.002)
    }
 }
 if(kind===0){
    for(const [x,t,n]of [[.29,.344,8],[.353,.426,7],[.441,.566,5],[.633,.683,4],[.709,.735,3],[.746,.848,6]]){
      lines(33,x,t,.017,.027,1.11);
      lines(33,x+.006,t,-.016,.018,.716,.52);
      band(33,x,t-.011,.023,.052,-.013,.032,.487,.74,.007,.743,.789);
      comb(33,x,t,.008,.081,.003,.016,n,.744,.004);
      lines(33,t,t+.004,.015,.025,.831,0,.068,-.007,.72)
    }
 }
}

function millArc(p){
 const N=p.count,kind={meridian:0,keel:1,sail:2}[p.src],f=20+kind;
 const rnd=cineRandom(189810+kind*19037+Math.imul(p.seed,77191)),packs=[];
 if(!N)return packs;
 const slots=Array.from({length:N},(_,j)=>Math.max(.32,1+p.jitter*(.58*Math.cos(j*.86+kind)+.93*(rnd()-.5))));
 const total=slots.reduce((x,y)=>x+y,0),wings=kind===2;
 let head=0;
 for(let j=0;j<N;j++){
   const net=entry(true),a=head,b=head+=slots[j]/total,D=b-a,u=q=>a+q*D,K=rnd()+j*3.137;
   const v=(x,y,z)=>[u(x),y,z],pt=(x,y,z,l,r,k=.76,h=K)=>net.dot(v(x,y,z),f+k,h,l,r);
   const beam=(s,t,l,k=.02,h=K)=>net.line(s,t,f+k,h,l);
   const track=(s,t,y,z,l,k=.02,y2=y,z2=z,m=K)=>{
     const n=Math.max(1,Math.ceil(Math.abs(t-s)*D*p.span/2.05));let r=v(s,y,z);
     for(let j=1;j<=n;j++){
       const q=j/n,next=v(s+(t-s)*q,y+(y2-y)*q,z+(z2-z)*q);
       beam(r,next,l,k,m);r=next
     }
   };
   const sheet=(s,t,y,r,z,w,l,h,k=.55)=>{
     const n=Math.max(1,Math.ceil(Math.abs(t-s)*D*p.span/3.1));
     for(let j=0;j<n;j++){
       const x=s+(t-s)*j/n,b=s+(t-s)*(j+1)/n;
       net.quad(v(x,y,z),v(b,y,z),v(x,r,w),v(b,r,w),f+k,K,l,h)
     }
   };
   const gap=Math.max(.019,p.gap*(.24+.96*rnd())),lo=.53*gap,hi=1-.47*gap;
   const crest=-.024-rnd()*.019*p.jitter,mid=.022+.019*rnd(),inside=(wings?.093:.081)+.041*rnd()*p.jitter;
   const ledge=(.037+.023*rnd())*(kind===1?.93:1),zA=ledge,zB=-ledge*.81;

   const power=.69+.4*rnd(),short=rnd()<.19;
   track(0,1,.001,zA*.62,.83*power,.02);
   track(short?lo:0,1,.014,zA*.91,.48*power,.02);
   track(0,short?hi:1,-.006,zB,.54*power,.02);
   track(lo,hi,mid,zB*.87,.45*power,.02);
   track(0,1,.033,zA*.57,.705*power,.032);
   track(0,1,.046,zA*.64,.34*power,.026);
   if(j%3!==0)sheet(0,1,.023,.031,zA*.63,zA*.65,.153,.088);
   sheet(0,1,.005,.019,zA*.64,zA*.86,.168,.053);
   sheet(lo,hi,.006,.006,zA*.64,zB,.087,.024);

   const front=rnd()<.73?1:-1,z=front*ledge,bevel=.064+rnd()*.13;
   if(!short||j%3===0){
     const span=hi-lo,d=Math.min(span*.18,bevel),n1=lo+d,n2=hi-d*.48;
     const off=rnd()*.009;
     track(lo,n1,.001,z,1*.49,.11,crest,z);
     track(n1,n2,crest,z,.65,.11);
     track(n2,hi,crest,z,.58,.11,.004,z);
     if(j%4!==1)track(lo,hi,-.013+off,z,.47,.11);
     if(j%3!==0)track(n1,n2,crest,zB,.39,.11);
     if(j%4===1||j%7===0)sheet(n1,n2,crest,-.005,z,z,.27,.2);
     if(j%3!==2){
       const s=n1+span*(.15+rnd()*.28);
       beam(v(s,crest,z),v(s+(.008+p.skew*.04),-.001,z),.61,.11);
       track(s+.065,hi-.11,crest+.013,z,.38,.11)
     }
     if(j%4===2){
       const step=-.028*p.skew;
       beam(v(n2,crest,z),v(n2+step,crest,zB),.46,.11);
       beam(v(lo,0,z),v(lo+step,.01,zB),.48,.11)
     }
   }
   const runs=rnd()>.19,rail=inside*(.68+.26*rnd()),teeth=Math.min(12,Math.max(2,Math.round(p.ribs*(.74+rnd()*1.28))));

   if(runs){
     const h=rnd()>.49?zB:zA,slip=.05*p.skew;
     track(lo,hi,rail,h,.51,.2);
     if(j%3===2)track(lo,hi,rail+.013,h-.01,.39,.2);
     if(j%5===3||j%8===1)sheet(lo,hi,.021,rail,h,h,.123,.033);
     for(let k=0;k<teeth&&p.ribs;k++){
       const s=lo+(hi-lo)*k/teeth;
       beam(v(s,.017,h),v(s+slip,rail,h),.25+.29*rnd(),.2);
       if(k===0||k===teeth-1)beam(v(s,rail,h),v(s+.03,rail,h-.029*front),.42,.2)
     }
   }

   let n=p.ribs?1+Math.floor(rnd()*Math.min(4,p.ribs)):0;
   if(j%5===2&&p.ribs)n+=2;if(j%4===1)n=Math.floor(n*.5);
   const center=.12+.76*rnd();
   for(let k=0;k<n;k++){
     const x=clamp(center+(.076+rnd()*.074)*(k-.5*n),.014,.985);
     const zz=(rnd()-.5)*.076,m=K+k*.055;
     const l=(.24+.43*rnd())*(k?.91:1.31),bend=(rnd()-.51)*.24*p.skew,join=x+bend;
     const dst=.86+.143*rnd(),vA=v(x,rail*.84,zz),vB=v(x,.118,zz);
     beam(vA,vB,l,.29,m);
     const knot=v(join,3+dst,zz*.86);
     beam(vB,knot,l*.81,.296,m);
     if(rnd()>.6)pt(x,.097,zz,.89,2.62,.29,m);
     if(rnd()>.48)pt(join,3+dst,zz*.86,1.26,2.37,.29,m);
     if(k<2||j%3===0){
       const hub=.105+.017*rnd();
       const a0=v(x+bend,3+dst,.8*zz),a1=v(x+bend,3+.81,.8*zz),
        a2=v(x+bend+.085*p.skew,3+.79,zz*.9),a3=v(x+bend+.085*p.skew,3+hub,zz);
       beam(a0,a1,l,.36,m);beam(a1,a2,l,.36,m);beam(a2,a3,l*.92,.36,m);
       pt(x+bend+.085*p.skew,3+.31+rnd()*.41,zz,1.66,2.75,.36,m);

       pt(x+bend+.085*p.skew,3+.47,zz,2.22,3.6,.41,m)
     }
   }
   const slot=j%9;

   if(slot===2||slot===3||slot===4||slot===7||slot===0){
     const h=slot===7?-.013:.015,bb=slot===4?.46:hi;
     sheet(lo,bb,h,h+.023,zA,zA,.43,.25,.62);
     sheet(lo,bb,h,h,zA,zB,.17,.086,.62);
     track(lo,bb,h,zA,.94,.62);
     if(rnd()>.44)track(lo,bb,h+.016,zB,.71,.62)
   }
   for(let r=0;r<3+3*rnd();r++){
     const s=.1+rnd()*.77,hh=rnd()*.087-.044;
     track(s,s+.025+.127*rnd(),hh,z,.48+rnd()*.62,.72);
     pt(s,hh,z,.86+1.42*rnd(),1.2+2.56*rnd(),.74);
     if(rnd()>.53)pt(s+.07,hh,z,.91,1.62,.74)
   }

   if(j===0||j===N-1){
     const x=j===0?0:1,d=(j===0?1:-1)*.046;
     for(let k=0;k<3;k++){
       const w=x+k*d;beam(v(w,.001,zA),v(w,inside,zB),.82,.2);
       beam(v(w,.001,zB),v(w,inside,zB),.56,.2)
     }
     pt(x,.002,zA,2.7,4,.74)
   }

   if(kind===1){
     if(j===0)laceCradle(net,p);
     const dr=cineRandom(9371+Math.imul(673,p.seed)+Math.imul(1039,j));
     const s0=lo*.63,s1=1-(1-hi)*.66;

     const id=-1.-j*1.821-dr()*.23,power=.84+.27*dr(),step=.013+.02*dr();
     const P=(k,r,z)=>v(k,r,z);
     const path=(a,b,y,z,m,part=.02,yr=y,zr=z,h=id)=>track(a,b,y,z,m*power,part,yr,zr,h);
     const bar=(a,y,z,x,h,b,e,k=.2,key=id)=>beam(P(a,y,z),P(x,h,b),e*power,k,key);
     const coat=(l,r,a,b,z0,z1,w,t,c=.55,key=id)=>{
       const n=Math.max(1,Math.ceil((r-l)*D*p.span/2.95));
       for(let i=0;i<n;i++){
        const u=l+(r-l)*i/n,v=l+(r-l)*(i+1)/n;
        net.quad(P(u,a,z0),P(v,a,z0),P(u,b,z1),P(v,b,z1),21+c,key,w,t)
       }
     };
     const dot=(a,y,z,m,w,k=.747,key=id)=>net.dot(P(a,y,z),21+k,key,m,w);
     const slide=(x,r,z)=>[x,r,z];
     const outline=(points,q,k=.119)=>{
        const m=points.length;
        for(let h=1;h<m;h++){
          const [a,y,z]=points[h-1],[b,r,s]=points[h];
          if(Math.abs(a-b)>.148)path(a,b,y,z,q,k,r,s);
          else bar(a,y,z,b,r,s,q,k)
        }
     };

     const f0=.046+.018*dr(),lip=-.027-.01*dr(),outerZ=-.028+.009*dr();
     const h0=.021+.006*dr(),h1=.038+.009*dr(),z=.025;
     path(0,1,.003,outerZ,1.05);
     path(.01,.996,.012,outerZ,.79);
     path(0,1,.061,z,.81,.023);
     path(s0,1,.071,z,.94,.022);
     path(0,1,.083,z,.51,.024);
     if(j%4!==1)path(s0,s1,.044,outerZ,.38,.022);
     coat(.01,.99,.002,.014,outerZ,outerZ,.151,.04);
     coat(s0,1,.06,.07,z,z,.162,.108);
     if(j%4!==1){
       const rise=.075+.047*p.skew+.065*dr(),end=1-.05*dr();
       outline([slide(s0,.001,outerZ),slide(s0+rise,lip,outerZ),slide(s1-rise*.69,lip,outerZ),slide(s1,.0,outerZ)],1.17);
       path(s0+rise,s1-rise*.73,lip+.008,outerZ,.69,.12);
       if(j%3)path(s0+rise+.057,s1-.136,lip+.021,outerZ,.52,.124,lip+.021,outerZ+.013);
       if(j%3===2)bar(s0+rise,lip,outerZ,s0+rise,lip,z,.97,.13);
       if(j%5===3)dot(s0+rise,lip,outerZ,1.31,2.33);
       if(j%6!==3)path(s0+.035,end,h0,outerZ,.59,.11);
       if(j%2===1)bar(s1-.12,.011,outerZ,s1-.09,h1,outerZ,.93,.13)
     }else{
       path(.01,.451,lip,outerZ+.004,.97,.111);
       bar(.456,lip,outerZ,.554,.0,outerZ,.77,.119);
       path(.561,.997,-.008,z,.73,.12)
     }

     if(j%5===0||j%7===1){
       path(.04,.867,-.004,z,.65,.141);
       outline([slide(.068,.002,outerZ),slide(.16,-.018,outerZ),slide(.67,-.018,outerZ),slide(.77,.003,outerZ)],.67,.14);
       bar(.04,0,z,.04,.07,z,1,.14)
     }
     if(j%7===3||j%6===5)coat(s0,s1,.002,h1,outerZ,z,.123,.037);

     if((b>.4&&a<.711)||(j%7===3&&b<.36)){
       const t=j%4===2?.29:.105, e=j%6===3?.78:.95;
       path(t,e,-.002,-.017,.94,.155);
       path(t,e,.006,-.017,.86,.155);
       bar(t,.005,-.017,t+.047,.025,-.017,1.26,.16);
       bar(e-.03,.018,-.017,e,.061,z,.81,.16);
       if(j%3!==2){
         path(t+.05,e-.09,.052,.029,1.22,.163);
         coat(t+.05,e-.09,.053,.063,.029,.029,.35,.123,.164)
       }
       if(j%4===1||j%5===2){
         path(.033,.472,-.029,-.016,1.43,.176);
         bar(.445,-.029,-.016,.487,-.003,-.023,1.02,.177);
         path(.48,.548,.009,-.027,.93,.177);
         bar(.543,.009,-.027,.545,.067,-.027,.91,.177);
         dot(.448,-.028,-.016,.82,1.96)
       }
     }
     const tooth0=.122+.029*dr(),side=j%3===0;
     const toothZ=side?-.017:.038,sl=side?-.04:.044;
     path(0,1,tooth0,toothZ,1.027,.204);
     path(0,1,tooth0-.01,toothZ,.517,.204);
     if(side)path(0,1,tooth0,.047,.49,.2);
     let cnt=p.ribs?Math.max(1,Math.round(p.ribs*(.55+dr()*1.7))):0;
     if(p.ribs&&j%7===2)cnt+=j===9?2:5;
     if(j%10===2||j%7===1)cnt=Math.ceil(cnt*.39);
     if(a>.421&&a<.481)cnt=Math.min(5,cnt);
     if((a>.456&&a<.519)&&cnt)cnt=Math.ceil(cnt*.67);
     if(j===8&&cnt)cnt+=4;
     for(let h=0;h<cnt;h++){
       const s=(h+.29+.28*dr())/cnt,q=(.75+dr()*.41);
       bar(s,.07,z,s+sl*.6,tooth0,toothZ,q*.64,.217);
       if((j%3===2||j%5===4||j%7===6)&&D>.031&&!((a>.421&&a<.481))){
         const h2=s+.41/cnt;
         bar(h2,.071,z,h2+sl*.52,tooth0,toothZ,q*.61,.216);
         if(h%2===1)bar(h2,.06,z,h2+.008,.039,z,q*.41,.215);
       }
       if(h===0||h===cnt-1||h%6===3){
         bar(s,.07,z,s-.014,.07,outerZ,.51,.221);
         bar(s-.014,.07,outerZ,s-.014,.01,outerZ,.65,.221)
       }
     }
     const e=.15+.33*dr();
     if(j%8<5)path(e,e+.32,.034,z,.58,.151,.034,outerZ);
     if(j%4===0)dot(s0,.07,z,.89,1.62);
     if(j%5===4||j%10===1)path(0,.953,.113,0,.83,.219);
     if(j%6===5)coat(.3,.95,.09,tooth0,toothZ,toothZ,.09,.028);

     if(j%5!==1||j===N-1){
       const l=.027+.135*dr(),r=j%3===0?.63:.97,dl=j%4===0?.03:.0;
       path(l,r,dl-.009,-.045,.92,.621);
       path(l,r,.009+dl,-.045,.72,.621);
       coat(l,r,dl-.009,dl+.013,-.045,-.045,.72,.53,.624);
       if(j%4!==0)path(l+.088,r,.027+dl,-.046,.74,.621);
       if(j%3===2)dot(l,dl,-.045,1.67,2.81,.646);
     }
     if(p.ribs){

       let starts=j%7===1||j%9===3?0:j%5===4?3:1+(dr()>.66?1:0);
       const datum=.16+.36*dr(),foot=.82+.15*dr();
       for(let h=0;h<starts;h++){
         const a=datum+.12*h+.04*dr(),w=.36+.38*dr(),zz=toothZ-.021+dr()*.04;
         const end=clamp(a+.14*(dr()-.5),.04,.976);
         const m=id-.093*h,stop=3+foot-.025*h;
         bar(a,tooth0,toothZ,a,.154,zz,w,.294,m);
         bar(a,.154,zz,end,stop,zz,w*1.42,.296,m);
         if(h===0&&j%4!==2){
           const hub=.16+.38*dr();
           bar(end,stop,zz,end,3+hub,zz,w*1.34,.357,m);
           if(j%3===2)dot(end,3.65,zz,1.39,2.27,.365,m)
         }
       }
     }
     if(j===0||j===N-1){
       const left=j===0,x=left?0:1;
       bar(x,lip,outerZ,x,tooth0,toothZ,1.36,.207);
       bar(x,.071,z,x,.071,-.052,1.13,.205)
     }
   }

   if(wings&&j===0){

     const rr=cineRandom(17291+p.seed),key=22.527;
     const span=(l,h,y,z,w,i,d0=0)=>{
       let a=[l,y,z],n=Math.max(1,Math.ceil((h-l)*69));
       for(let k=1;k<=n;k++){
         const b=[l+(h-l)*k/n,y+d0*k/n,z];
         net.line(a,b,key,i,w);a=b
       }
     };
     const plate=(l,h,y,t,z,b,i,w,q)=>{
       const n=Math.max(1,Math.ceil((h-l)*71));
       for(let k=0;k<n;k++){
         const a=l+(h-l)*k/n,e=l+(h-l)*(k+1)/n;
         net.quad([a,y,z],[e,y,z],[a,t,b],[e,t,b],key,i,w,q)
       }
     };
     const corners=[
       [.088,.109,-.011,.01,.054,1.32],
       [.142,.172,.077,.105,.066,1.16],
       [.179,.202,-.039,-.025,.061,1.5],
       [.219,.249,.044,.094,.059,1.24],
       [.255,.299,.01,.029,.043,1.06],
       [.322,.372,.05,.068,.047,.72]
     ];
     for(const [j,[l,h,b,t,z,w]] of corners.entries()){
       const n=1560+j;
       plate(l,h,b,t,z,z,n,w*.86,w*.65);
       span(l,h,b,z,w*.89,n);
       span(l,h,t,z,w*.61,n);
       net.line([l,b,z],[l,t,z],key,n,w*.81);
       if(j===2||j===3){
         span(l-.004,h+.005,t+.012,z,w*.76,n,.008);
         net.line([h,t,z],[h+.006,t+.017,z],key,n,w*.91)
       }
     }
     const shoes=[
       [.17,.199,.117,.161,.034,-.003,1.09],
       [.096,.13,.112,.144,.03,.003,.36],
       [.196,.214,.111,.155,.042,.027,.51],
       [.258,.335,.111,.163,.031,.029,.53],
       [.34,.414,.09,.134,.03,.008,.49],
       [.232,.271,-.025,-.006,.026,-.012,.912]
     ];
     for(const [j,[l,h,y,t,z,b,w]] of shoes.entries()){
       const n=1572+j,k=(h-l)*.29;
       const v0=[l,y,z],v1=[h,y,z],v2=[l+k,t,b],v3=[h-.001,t,b];
       net.quad(v0,v1,v2,v3,key,n,.822*w,(j===0?.687:.428)*w);
       net.line(v0,v1,key,n,w*.78);
       net.line(v1,v3,key,n,1.24*w);
       net.line(v2,v3,key,n,w*1.19);
       if(j===0||j===3){
         net.line(v0,v2,key,n,w*.61);
         span(l+.002,h+.014,y-.009,z,w*1.35,n,-.009);
         net.line([h+.001,t,b],[h+.006,t-.013,b-.015],key,n,w);
         net.dot([h+.001,t,b],key,n,w,2.22)
       }
     }
     const stops=[.037,.111,.173,.194,.216,.283,.317,.399,.435,.47,.511,.575,.637,.711,.824];
     for(let k=1;k<stops.length;k++){
       const l=stops[k-1],h=stops[k]-.001,d=h-l,n=1500+k*.48,ink=.59+.343*rr();
       const z=.042+.008*rr(),depth=.117+.014*rr(),near=.059+.01*rr();
       span(l,h,depth,.036,ink,n);
       span(l,h,.096,.036,.68*ink,n);
       span(l,h,near,z,.73*ink,n);
       span(l,h,.003,z,.54*ink,n);
       plate(l,h,.071,depth,.028,z,n,.35,.14);
       plate(l,h,.017,near,-.035,z,n,.16,.105);
       if(k===4||k===7||k===9||k===10){
         span(l,h*.93+l*.07,.08,z,1.26,n,.029);
         span(l,h,.126,z,1.05,n);
         plate(l+.001,h,.081,.125,z,z,n,k<5?.53:.33,k<5?.26:.19)
       }
       if(k===4||k===8||k===11){
         span(l,h,-.017,z,.57,n);
         plate(l+.001,h,-.016,.002,z,z,n,.49,.2)
       }
       if(k!==7)net.line([l,.044,.026],[l+d*.035,depth,z],key,n,ink*.84);
     }
   }
   if(wings&&j===0&&p.ribs){

     const random=cineRandom(121964+Math.imul(p.seed,93047)),density=p.ribs/5;
     const bundles=[
        [[-6.31,.62,.18,3],[-2.11,.31,.21,1],[-.63,.82,.16,3],[0,1.87,.075,6],[.94,.89,.22,2],
         [3.12,1.135,.11,3],[5.92,1.42,.06,5],[8.1,.24,.36,1],[11.23,.577,.195,2],[13.57,.322,.27,1],
         [15.97,.74,.12,2],[20.92,.51,.21,2]],
        [[-1.1,.48,.06,1],[0,1.31,.084,4],[1.91,.871,.1,3],[4.27,.53,.19,2],
         [6.36,.44,.07,2],[8.73,.812,.22,3],[11.08,.62,.245,1],[15.87,.59,.265,1]],
        [[-7.87,.43,.105,2],[-5.2,.26,.258,1],[-1.38,.62,.11,1],[0,.76,.073,3],
         [1.62,.54,.162,1],[3.31,.98,.19,2],[6.37,.39,.21,1],[10.42,.92,.13,2],
         [17.68,1.04,.13,3],[20.81,.52,.25,2],[24.37,.882,.074,1],[30.36,.73,.233,2],
         [33.12,.81,.075,2],[38.91,.46,.215,1],[44.22,.58,.084,2]]
     ];
     for(let plane=0;plane<3;plane++){
       for(const [j,[offset,power,space,count]] of bundles[plane].entries()){
         const n=Math.max(0,Math.round(count*Math.min(1.8,density)));
         const track=22.45+plane*.01;
         const R=()=>random(),C=offset/176+.001*p.jitter*(R()-.5);
         const key=1+plane*57+j*2.319,split=(j%3===2?1:-1);
         const len=Math.min(1.22,.905+.24*R()-.076*plane);
         const tip=.18+.42*R(),delta=space*.73+p.gap*.22*R(),d=.019*(R()-.55);
         const slope=.0017*(R()-.5)*p.skew;

         if(n>=3){
           const x=C+.00036*split,y=.0021+.00135*R();
           const a=.032+.095*R(),b=len*(.67+.22*R());
           net.quad([x-y,a,d],[x-y,b,d],[x+y,a,d],[x+y,b,d],track,-key,.18*power,.038*power)
         }
         for(let k=0;k<n;k++){
           const id=-key-k*.141;
           const spread=(k===0?0:split*(k%2===0?1:-1)*(.0011+.0031*R())*Math.ceil(.72*k));
           const z=k===0?.12*d:d+.0145*(R()-.5);
           const x=C+spread;
           const pos=(t,dx=0,dz=0)=>[x+slope*(t-.3)+dx,t,z+dz];
           const line=(a,b,q,dx=0,dz=0)=>beam(pos(a,dx,dz),pos(b,dx,dz),q,track-22,id);
           const pt=(u,l,w)=>net.dot(pos(u),track,id,l,w);
           const a=k?R()*.179:Math.min(.046,delta),b=k?len*(.63+R()*.34):len;
           const gain=power*(k===0?1.:.49+.2*R());

           if(j%3===0&&k===0){
             const cut=.37+.058*(j%5);
             line(a,Math.min(cut,b),gain*.447);
             if(b>cut+.076)line(cut+.076,b,gain*.294);
           }else line(a,b,gain*(k===0?(plane===1?.264:.303):.096));
           const start=Math.min(b-.116,Math.max(a,tip-.253+R()*.276));
           const high=Math.min(b-.03,start+.06+(.089+.158*R())*(1.42-.25*plane));
           const hotGain=gain*(.618+.64*R());
           if((k===0||k===2)&&(j+plane)%2===1&&high>start+.09){
             const slice=start+(high-start)*(.31+.11*(j%3));
             line(start,slice,hotGain*1.16);
             line(slice,Math.min(slice+.022,high),hotGain*.213);
             line(slice+.038,high,hotGain*.95,.00082,.003)
           }else line(start,high,hotGain);
           if(k===0||R()>.62){
             const p0=Math.min(b-.019,high+delta*R()),p1=Math.min(b,p0+.047+R()*.142);
             line(p0,p1,gain*(.57+.63*R()),.0004*(R()-.5),.0021*R());
             if(k===0){
               line(start+.008,Math.min(high,start+.058),gain*1.28,.00056,.002);
               pt(Math.max(a,start-.006),1.12*gain,1.96+R()*.84);
               pt(p0+(p1-p0)*.84,gain,1.17+1.03*R())
             }
           }
           if(k>=1&&k%2===1)line(a,Math.min(b,a+.021+.034*R()),gain*.84,.0003*split,-.001);
           if(k===0&&n>=2)line(.018,.145,.301*gain,.0002,-.001);
           if(plane===0&&j===11&&k===0){
             line(.126,.327,.491,-.0001,-.005);
             line(.462,.59,.694,.0003,.002)
           }
           if(plane===1&&k===0){
             if(j===3||j===4){
               const d=j===3?.379:.408;
               line(d-.111,d+.047,.424,-.0002,.005);
               line(d+.087,d+.205,.463,.0012,-.001);
               line(d+.222,d+.26,.352,.0002,.003);
               pt(d-.05,.542,1.93)
             }
             if(j>=1&&j<7){
               const t=.093+.041*(j%4),z=j%3===1?.084:.147;
               const amp=j===5?1.173:j===3?1.13:.786;
               line(t,t+z,.914*amp,.0001,.002);
               line(t+.017,t+z*.79,.846*amp,-.0011,-.002);
               line(t+z+.043,t+z+.085,.735*amp,.0005,.004);
               pt(t+.012,.937*amp,1.981);
             }
             const m=(j%3===1?.214:j%3===2?.45:.31);
             line(m,m+.078,.63*gain,.0011,-.003);
             line(m+.16,m+.218,.63*gain,-.0008,.004)
           }
           if(plane===2&&k===0&&(j===3||j===6||j===7||j===8)){
             const m=j===3?.29:j===8?.393:.557;
             line(m-.054,m+.115,.63*gain,-.0007,.002);
             line(m+.136,m+.288,.71*gain,.0012,.008);
             pt(m+.12,.87*gain,1.932)
           }
         }
       }
     }
   }

   if(wings&&j===0){
     const weights=[.079,.224,.394,.224,.079];
     for(let i=0;i<vaneTracks.length;i++)for(let n=0;n<5;n++){
       const k=(n-2)*.5, q=weights[n];
       const strips=i<12?4:1;
       for(let side=0;side<strips;side++){
         const a=side/strips-.5,b=(side+1)/strips-.5;
         net.quad([-.5,a,k],[.5,a,k],[-.5,b,k],[.5,b,k],f+.81,i,q,q);
       }
     }

     {
       const R=cineRandom(64897+Math.imul(347,p.seed)),m=.979;
       const V=(s,y=0,z=0)=>[s,y,z];
       const bar=(a,b,y,z,l,i)=>beam(V(a,y,z),V(b,y,z),l,m,i);
       for(let row=0;row<4;row++){
         for(let i=0;i<21;i++){
           const a=i/21,b=(i+.97)/21,l=.52+.572*R(),K=10*row+i/21;
           const d=row%2?.032:-.013,w=row===0?.014:.008;
           bar(a,b,0,d,1.45*l,K);
           if(i%4!==3)bar(a,b,w,d+.003,l*.82,K);
           if(i%3===0)bar(a+.006,b,.018,d+.007,.84*l,K);
           if(i%4===1)net.dot(V(a,.006,d),f+m,K,1.68,2.38);
           if(row===0){
             net.quad(V(a,0,d),V(b,0,d),V(a,-.064,d+.017),V(b,-.064,d+.017),f+m,40+i/21,.82*l,.42*l);
             if(i%4!==0)bar(a,b,-.038,d+.019,l*.74,40+i/21);
             if(i%4===2)beam(V(a,0,d),V(a,-.04,d+.012),.62,m,40+i/21)
           }
         }
       }

       const shoe=(a,y0,y1,w,dx,z,key,l)=>{
         const m=5;
         for(let i=0;i<m;i++){
           let u=i/m,v=(i+1)/m;
           const pt=(q,t=0)=>V(a+dx*q+.016*Math.sin(q*3.14)+w*t*(.58+.41*Math.sin(q*3.14)),y0+q*(y1-y0),z-.044*q+.015*t);
           const a0=pt(u),b=pt(v),c0=pt(u,1),d=pt(v,1);
           net.quad(a0,b,c0,d,f+.979,key,l,.69*l);
           beam(a0,b,1.16*l,.979,key);beam(c0,d,.79*l,.979,key);
           if(i===0)net.dot(a0,f+.979,key,1.36,3.51);
           if(i===m-1)beam(b,d,1.13*l,.979,key)
         }
       };
       shoe(.972,.083,-.059,.015,-.013,.007,50,.59);
       shoe(.95,.147,.016,.026,-.034,.002,50.23,.683);
       shoe(.837,.137,.027,.087,-.033,-.007,51.28,.578);
       shoe(.819,.124,.081,.066,-.019,.02,51.44,.523);
       shoe(.883,.102,.008,.041,.024,-.008,51,.41);
       shoe(.786,.035,-.039,.064,-.073,.031,52,.43);
       shoe(.719,.026,-.092,.074,-.044,.013,53,.56);
       shoe(.652,.056,-.083,.083,.004,.007,54,.52);
       shoe(.54,.079,.013,.046,-.023,.006,55,.43);
       for(let i=0;i<16;i++){
         const a=i/16,b=(i+.953)/16,key=i*.041;
         const v=(x,y=0,z=0)=>V(x,y,z);
         const A=v(a),B=v(b),C=v(a,.036,.017),D=v(b,.036,.017);
         net.quad(A,B,C,D,f+.979,70+key,.83,.254);
         beam(A,B,1.43,.979,70+key);
         beam(C,D,1.1,.979,70+key);
         beam(v(a,.063,-.015),v(b,.063,-.015),.73,.979,70+key);
         if(i%4!==2)beam(v(a,-.019,.007),v(b,-.019,.007),.89,.979,70+key);
         if(i%4===0)net.dot(C,f+.979,70+key,1.7,2.97);
         net.quad(v(a,.021),v(b,.021),v(a,-.006,.034),v(b,-.006,.034),f+.979,80+key,.61,.41);
         if(i%5!==2)beam(v(a,.018),v(b,.018),1.26,.979,80+key);
         if(i%3===2)beam(v(a,.027),v(b,.027),.96,.979,80+key);
       }

       for(let i=0;i<6;i++){
          const k=90+i+.01,w=[.012,.027,.011,.019,.001,.029][i];
          const n=7;
          for(let j=0;j<n;j++){
            const a=j/n,b=(j+.94)/n,l=.63+.63*R();
            const z=i===4?.042:.009;
            const p=(t,y=0)=>V(t,y,z+.006*Math.sin(4.42*t));
            if(i!==4)net.quad(p(a),p(b),p(a,w),p(b,w),f+m,k,l*.71,l*.452);
            beam(p(a),p(b),l,m,k);
            beam(p(a,w),p(b,w),l*.71,m,k);
            if(j===0||j===3||j===6)net.dot(p(a,w),f+m,k,1.32,3.31);
            if(i===4)beam(p(a,0),p(b,0),.81,m,94.1)
          }
       }
       for(let i=0;i<6;i++){
         const a=.24+i*.124,w=.046+.148*R(),d=.052-.016*R();
         bar(a,a+w,d,.052,.86+.521*R(),60+i);
         bar(a,a+w,d+.006,.052,1.36,60+i);
         if(i%2===0)net.dot(V(a,d,.052),f+m,60+i,1.51,3.41)
       }
     }

     for(let z=0;z<2;z++)for(let m=0;m<17;m++){
       {
         const s=.007+.058*m,t=s+(m%6===0?.044:.054),id=m+z*17,w=z?.013:.034;
         const val=m===14?1.14:z?.45:.89;
         const V=(u,d)=>[u,z?.039:-.011,d];
         const a=V(s,-w),b=V(t,-w),c=V(s,w),d=V(t,w);
         net.quad(a,b,c,d,f+.86,id,val,val*.76);
         beam(c,d,.84,.87,id);beam(a,b,.47,.87,id);
         if(m%4===1||m>12)beam(b,d,.51,.88,id);
         if(m%5===0)net.dot(c,f+.89,id,1.24,2.17)
       }
     }

     {
       const V=(u,z,y=0)=>[u,y,z];
       const bridge=(a,z,b,h,light,id,d,code=.92)=>beam(V(a,z,d),V(b,h,d),light,code,id);
       for(let k=0;k<12;k++){
         const x=k/12,q=(k+1)/12;
         bridge(x,.041,q,.041,1.06,k,-.023);
         bridge(x,.033,q,.034,.53,k,.001);
         bridge(x,-.018,q,-.016,k<4?1.07:.69,k+20,.032);
         if(k<6||k===9)bridge(x,-.024,q,-.022,1.36,k+40,.032);
         if(k%3===0)net.dot(V(x,-.019,.034),f+.93,k+60,2.49,4.15);
       }
       bridge(.99,.061,1.01,.018,1.57,80,.012);
       bridge(1.01,.018,.964,.002,.71,81,.012);
       bridge(.963,.003,.846,-.017,.82,82,.012);
       bridge(.64,.039,.64,-.021,.87,83,-.027);
       bridge(.83,.042,.83,-.014,.93,84,-.027);
       for(let i=0;i<2;i++){
          const u=i===0?.864:.646,w=i===0?.081:.064;
          for(let j=0;j<3;j++){
            const l=u+w*j/3,r=l+w*.30;
            const a=V(l,-.049,.013),b=V(r,-.049,.013),c=V(l+.006,-.003,.013),d=V(r+.006,-.003,.013);
            net.quad(a,b,c,d,f+.94,90+i,1.53,1.27);
            beam(a,c,1.51,.94,90+i);beam(c,d,1.54,.94,90+i);
          }
          net.dot(V(u+.025,-.03,.017),f+.94,90+i,3.13,7.08);
       }
       for(let i=0;i<10;i++){
          const u=[1.017,.73,.51,.436,.31,.281,.193,.951,.669,.57][i];
          const v=[.053,.061,-.02,-.026,-.02,-.012,-.033,.013,.031,.019][i];
          net.dot(V(u,v,.011),f+.95,100+i,1.36+1.63*(i%3===1),i<2?4.12:3.29)
       }
     }
   }

   if(j===0)millLeaves(net,p,kind);
   packs.push(net.get())
 }
 return packs
}

const photonic=new Set('A B wave wake bus core lip strut board chips pane skin motes'.split(' '));
function millField(id,p){
 const N=p.count,nets=[],R=cineRandom(5271+Math.imul(7151,Array.from(names).indexOf(id))+Math.imul(1337,p.seed));
 const c=Math.cos,s=Math.sin,rr=(lo,hi)=>lo+R()*(hi-lo),choice=a=>a[Math.floor(R()*a.length)];
 const disk=(t,r,z)=>[c(t)*r,s(t)*r,z],ball=(lon,lat,r)=>[c(lon)*c(lat)*r,s(lat)*r,s(lon)*c(lat)*r];
 const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k), rndsign=()=>R()>.5?1:-1;
 for(let j=0;j<N;j++){
   const pack=entry(),seed=j+.02+.92*R(),z0=j/Math.max(1,N);
   let f=24;
   const beam=(a,b,w=.46,m=seed,k=f)=>pack.line(a,b,k,m,w);
   const tip=(a,w=1.16,r=2.43,m=seed,k=f)=>pack.dot(a,k,m,w,r);
   const panel=(a,b,u,v,w=.08,w1=.031,m=seed,k=f)=>pack.quad(a,b,u,v,k,m,w,w1);
   function path(v,n,w,m=seed,k=f){
     let a=v(0);for(let i=1;i<=n;i++){const b=v(i/n);beam(a,b,w,m,k);a=b}
   }

   if(id==='skin'||id==='board'){
     const board=id==='board';f=board?25:24;
     const a=j*2.399963+rr(-.085,.085),b=Math.asin(rr(-.98,.98)),r=board?rr(.76,.966):rr(.949,1.025);
     const pitch=rr(.009,.023),n=board?18:9,parallel=board?choice([2,2,3,4]):choice([1,1,1,2]);
     const dir=rndsign(),ax=R()<(board?.77:.66),v=(x,y,k=0,r0=r)=>ball(a+x/Math.max(.33,c(b)),b+y+k*pitch*.46,r0);
     const w=rr(.17,.51)*(board?.77:1),scale=board?.97:1.17;
     let x=0,y=0;
     for(let i=0;i<n;i++){
       const t=R(),step=dir*pitch*scale*(t<.22?rr(.8,2.3):rr(1,5.6)),up=rndsign()*pitch*rr(.7,2.3);
       const u=t<.24?0:t>.72?Math.abs(up)*dir:step,vv=t<.24||t>.72?up:0;
       const x2=x+(ax?u:vv),y2=y+(ax?vv:u);
       const br=w*rr(.58,1.31);
       for(let k=0;k<parallel;k++){
         const h=v(x,y,k),t=v(x2,y2,k);
         beam(h,t,br*(k?.62:1),seed+.007*k);
         if(k===0&&R()<.26)tip(t,rr(.5,1.75),rr(1.06,2.7),seed+i*.016,24.21+Number(board));
         if(k===0&&R()<.16&&Math.abs(u)>.014){
           const A=v(x,y,1.61),B=v(x2,y2,1.61);panel(h,t,A,B,.113,.036);
           beam(h,A,.32);beam(A,B,.34);beam(B,t,.39)
         }
       }
       x=x2;y=y2
     }
     if(R()<.56)tip(v(x,y),rr(.94,1.98),rr(1.49,3.63),seed+.073,f+.22)
   }else if(id==='chips'||id==='pane'){
     const pane=id==='pane';f=pane?24.48:24.35;
     const a=2.39996*j+rr(-.13,.13),b=Math.asin(rr(-.974,.974)),r=rr(.88,1.02),
       bend=rr(-.15,.14),len=rr(.123,.48),h=pane?rr(.051,.142):rr(.009,.043);
     const v=(u,y=0,z=0)=>ball(a+len*u/Math.max(.32,c(b)),b+y*h+bend*u,r+z);
     const n=8;
     for(let i=0;i<n;i++){
       const u=i/n,z=(i+.984)/n,emit=rr(.21,.68);
       if(R()>.17)beam(v(u),v(z),emit);
       if(R()>.37)beam(v(u,1),v(z,1),.6*emit);
       if(pane||R()<.25)panel(v(u),v(z),v(u,1),v(z,1),pane?.049:.21,pane?.012:.063);
       if(R()>.62)beam(v(u),v(u,1),.3);
       if(R()>.56)tip(v(z),rr(.66,1.57),rr(1.44,3.08));
       if(i%3===0&&R()<.44)beam(v(z,0),v(z,0,.066),.26)
     }
   }else if(id==='motes'){
     f=24.76;
     const a=2.39996*j+rr(-.12,.12),b=Math.asin(rr(-.93,.93));

     for(let k=0;k<46;k++){
       const t=rr(-.23,.23),l=a+t,m=b+rr(-.049,.057)+.27*t,r=rr(.73,1.073),key=seed+k*.058;
       const v=ball(l,m,r),d=rr(1.14,4.49);
       tip(v,rr(.38,1.85),d,key);
       if(R()<.21)beam(v,ball(l+rr(.009,.064),m,r),rr(.32,1.1),key);
       if(R()<.14)tip(v,rr(.16,.54),d*1.9,key)
     }
   }else if(id==='strut'){
     f=26;
     const a=[.29,1.175,1.62,1.97,3.36,4.28,4.922,5.78][j%8]+rr(-.1,.1),
       z=rr(-.55,.66),len=Math.sqrt(1-z*z),w=rr(.153,.463);
     for(let i=0;i<3+(j%4===1?3:0);i++){
       const phase=a+rr(-.055,.055),a0=phase+rr(-.041,.041),key=seed+i*.043;
       const pt=(q,ang=phase)=>disk(ang,len*q,z*q);
       let d=rr(.26,.61),u=d+.037;
       beam(pt(.12,a0),pt(d,a0),w,key);
       beam(pt(d,a0),pt(u),w*.89,key);
       beam(pt(u),pt(.994),w*.83,key);
       if(i===1)beam(pt(.9),pt(1.09),w,key);
       tip(pt(u),1.12,2.32,key);tip(pt(.97),1.24,2.11,key);
       if(i<3)tip(pt(.72),rr(1.36,2.01),rr(2.3,3.6),key,26.4)
     }
   }else if(id==='core'||id==='lip'){
     const lip=id==='lip';f=lip?27.44:27;
     const a=rr(-.72,.72)+z0*tau,r=lip?rr(.084,.147):rr(.079,.181),
       z=rr(-.078,.074),length=lip?rr(1.2,3.38):rr(2.1,5.1),off=rr(.007,.031),slope=rr(-.024,.025);
     const n=Math.ceil(11*length),v=(q,delta=0,deep=0)=>disk(a+length*q,r+delta+(lip?0:.009*c(11*q+seed)),z+deep+q*slope);
     const l=lip?rr(.56,.98):rr(.21,.49);
     for(let i=0;i<n;i++){
       const u=i/n,b=(i+1)/n;
       beam(v(u),v(b),l);
       if(lip){
         beam(v(u,off),v(b,off),l*.81);
         panel(v(u),v(b),v(u,off),v(b,off),.37,.093);
         if((i+j)%4===0)beam(v(u,off),v(u,off,.022),.69)
       }
       if(R()<.35)tip(v(u),rr(.47,1.38),rr(1.66,3.42),seed+u*.05);
       if(!lip&&j%3===0&&i%5===0){
         const end=v(u,.055,.014);
         beam(v(u),end,.46);beam(end,v(b,.055,.014),.52);tip(end,.78,2.57)
       }
     }
     if(j%3===1)beam(v(.76),v(.76,.091,.023),.51)
   }else if(id==='A'||id==='B'){
     const truss=id==='A';f=truss?28:28.5;
     const a=(truss?.49:-1.3)+z0*tau,span=tau/N*(truss?.89:.8);
     const r=truss?.667:.755,n=Math.ceil(span*23),w=truss?.048:.023;
     const v=(q,d=0,z=0)=>disk(a+q*span,r+d,z+.018*s(4.2*q+seed));
     for(let i=0;i<n;i++){
       const q=i/n,q1=(i+1)/n,t=seed+q*.076;
       const k=(i+7*j)%19,l=truss?.47:.27;
       beam(v(q),v(q1),l,t);beam(v(q,w),v(q1,w),l*.76,t);beam(v(q,-.01,.014),v(q1,-.01,.014),l*.55,t);
       if(truss&&k<12){
         const w1=.009+(k<8?.052:.043);
         beam(v(q,k%2?w1:0),v(q1,k%2?0:w1),.51,t);
         panel(v(q),v(q1),v(q,w1),v(q1,w1),k===2?.24:.098,.039,t);
         if(k%4===0)beam(v(q),v(q,w1),.69,t)
       }else if(R()<.4){
         beam(v(q),v(q,w),.45,t);
         panel(v(q),v(q1),v(q,w),v(q1,w),.1,.033,t)
       }
       if(k===4||k===11)tip(v(q),1.32,2.4,t)
     }
   }else if(id==='wave'||id==='wake'){
     const spark=id==='wake';f=spark?29.44:29;
     const a=rr(-.29,.29)+(j%3===0?.035:Math.PI),L=rr(2.5,4.63);
     const r0=rr(.54,.705),z=rr(-.038,.044),shift=rr(0,6.28),drift=rr(-.046,.041);
     const pt=(q,k=0)=>{
       const t=a+q*L;
       return disk(t,r0+.067*s(2*t+.22)+.023*c(3*t+shift)+.018*s(7*t+shift)+drift*q+k,z+.036*s(t*3+shift)+.018*s(2.4*t))
     };
     if(!spark){
       const n=70;
       for(let i=0;i<n;i++){
         const q=i/n,r=(i+1)/n,key=seed+q*.177;
         beam(pt(q),pt(r),rr(.16,.51),key);
         if(i%8===0)tip(pt(r),rr(.46,1.23),rr(1.23,2.68),key)
         if((i+3*j)%11<3&&j%3===1){
           panel(pt(q),pt(r),pt(q,.027),pt(r,.027),.2,.051,key);
           beam(pt(q),pt(q,.032),.48,key)
         }
       }
     }else for(let i=0;i<37;i++){
       const q=R(),m=seed+.351*i;
       tip(pt(q,rr(-.042,.042)),rr(.69,1.72),rr(1.71,4.14),m);
       if(i%3===0)beam(pt(q),pt(q+.012),.76,m)
     }
   }else if(id==='bus'){
     f=30;
     const x0=rr(-.96,-.18),y0=rr(-.53,.49),z=rr(-.36,.65);
     const n=4+Math.floor(R()*6),l=rr(.11,.24),p0=rr(-.028,.028);let x=x0,y=y0;
     for(let i=0;i<n;i++){
       const b=x+rr(.04,.22),m=seed+i*.048;
       if(b>1.02)break;
       const d=y+p0*.5;beam([x,y,z],[b,d,z],l,m);
       tip([b,d,z],rr(.42,1.38),rr(1.12,2.85),m);
       if(R()<.37)beam([x,y,z],[x+.053,y,z],l*2.8,m);
       if(R()<.59){
         const h=d+rr(-.048,.048);
         beam([b,d,z],[b+.03,h,z],l,m);
         x=b+.03;y=h
       }else{x=b;y=d}
     }
   }

   if(id==='skin'&&j%4===1){
     const R=cineRandom(4223+3173*j+Math.imul(9323,p.seed));
     const a=j*2.399963,b=Math.asin(.98*(R()*2-1)),floor=.964+R()*.037;
     const F=R()*28,cos=Math.cos,sin=Math.sin;
     let x=-.11,y=0;
     const Q=(x,y,k)=>ball(a+(x+.023*k)/Math.max(.26,cos(b)),b+y-.014*k+.006*sin(61*x+k),floor+.005*k+.006*sin(x*97+F));
     const dir=R()>.5?1:-1;
     for(let i=0;i<28;i++){
       const dx=.007+.012*R(),dy=.021*(R()-.5)+.007*sin(i*.8+F),xx=x+dx,yy=y+dy*dir;
       const w=.137+.223*R();
       for(let k=0;k<3+(j%12===1?2:0);k++){
         const key=seed+k*.078,from=Q(x,y,k),to=Q(xx,yy,k);
         if(k===0||R()>.11)beam(from,to,w*(k===0?1.28:.72),key,24.61);
         if(R()<.095)tip(to,.67+R(),1.2+R()*1.33,key,24.595)
       }
       x=xx;y=yy
     }
   }

   if(id==='board'){
     const R=cineRandom(7189+2511*j+Math.imul(9323,p.seed));
     const a=2.3999*j+.223,b=Math.asin((R()*2-1)*.83),radius=.47+.46*R();
     const v=(x,y,z=0)=>ball(a+x/Math.max(.64,c(b)),b+y,radius+z);
     const h=.011+.01*R(),dx=.066+R()*.086,direction=j%2===0?-1:1;
     for(let k=0;k<6;k++){
       const y=(k-3)*h,x=dx*R()*.58,br=.126+.183*R(),q=seed+.131*k;
       const tipA=v(x,y),tipB=v(x+dx,y),tipC=v(x+dx+.031,y+.022*direction);
       beam(tipA,tipB,br,q,25.51);
       beam(tipB,tipC,br,q,25.51);beam(tipC,v(x+dx+.093+R()*.19,y+.022*direction),br,q,25.51);
       if(k%2===0)tip(tipB,.92,2.6,q,25.51);
       if(R()<.59)panel(v(x,y),v(x+.65*dx,y),v(x,y+h*.57),v(x+.65*dx,y+h*.57),.113,.084,q,25.51);
       if(R()<.3)beam(tipA,v(x,y,.073),.24,q,25.51);
     }
   }

   if(id==='core'){
     const R=cineRandom(223+1373*j);
     const h=.04+.031*R(),a=R()*tau;
     for(let i=0;i<14;i++){
       const q=seed+i*.19,u=a+R()*1.34,h1=h*R();
       tip(disk(u,h1,.023*R()),.44+1.51*R(),1.34+R()*2.44,q,27.14);
       if(i%4===0)beam(disk(u,h1,0),disk(u+.04,h+.04,.043),.34,q,27.14)
     }
     if(j%2===1){
       const h2=.054+.009*R();
       path(q=>disk(a+.8*q,h2,.011),10,.59,seed,27.14)
     }
   }

   if(id==='wave'){
     const R=cineRandom(703+873*j+Math.imul(771,p.seed));
     const t0=R()*6.283,r0=.661+.079*R(),z0=(R()-.5)*.092;
     const v=(u,w=0,z=0)=>disk(u,r0+.034*s(2*u+.24)+w,z0+.036*c(2*u)+z);
     for(let k=0;k<28;k++){
       const w=.01+.059*R(),q=t0+k*.069,key=seed+.0031*k;
       const a=v(q),b=v(q+.037*R()+.012),c1=v(q,-w),d=v(q+.002,-w+.002,.017);
       if(R()>.26){
         beam(a,b,.46+.41*R(),key,29.68);beam(a,c1,.28,key,29.68);
         if(k%3===0)panel(a,b,c1,v(q+.022,-w),.163,.032,key,29.68)
       }
       tip(d,.25+R()*.85,1.32+1.96*R(),key,29.68);
       if(R()>.73)tip(a,.64,2.38,key,29.68)
     }
   }

   if(id==='bus'){
     const R=cineRandom(1983+1597*j),y=.795*(R()-.5),z=.92*(R()-.5);
     for(let k=0;k<3;k++){
       let x=-.91+.22*R();const h=y+(k-1)*.02;
       for(let i=0;i<14;i++){
         const length=.024+.099*R(),key=seed+.013*i+.036*k;
         if(R()>.51)beam([x,h,z],[x+length,h,z],.16+.36*R(),key,30.21);
         if(R()>.69)tip([x,h,z],.62+.94*R(),1.37+1.18*R(),key,30.21);
         x+=length+.046*R()
       }
     }
   }

   if(id==='lip'&&j<3){
     const a=[-.99,-.08,1.62][j],span=[2.53,1.91,.708][j];
     const r=[.091,.184,.145][j],dep=[.086,.105,.093][j],q=seed+.04*j;
     const at=(v,w=0,z=0)=>disk(a+span*v,r+w+.009*s(4.34*v),dep+z+.022*v);
     for(let i=0;i<46;i++){
       const v=i/46,b=(i+1)/46,fin=.007+(.026-.005*j)*Math.pow(Math.max(.001,s(v*3.14)),.61);
       const w=j===0?1.29:j===1?.78:.56,l=j===1?.41:.94;
       if(i!==23||j===0)panel(at(v),at(b),at(v,fin),at(b,fin),l,.34*l,q,27.71);
       beam(at(v),at(b),w,q,27.71);
       if(i%7!==0)beam(at(v,fin),at(b,fin),w*.71,q,27.71);
       if(i%6===3)beam(at(v),at(v,.004,-.049),.81,q,27.71);
       if(i%4===0)tip(at(v,fin),.87,2.57,q,27.71)
     }
     if(j===0)tip(at(.68),3.65,6,q,27.71)
   }

   if(id==='wave'&&j<7){
     const R=cineRandom(397+j*773),a=[.25,2.28,3.77,5.02,5.79,1.32,2.91][j],length=.56+.88*R();
     const K=seed;
     const z=.038-.091*R(),r=.59+.13*R(),w=.024+R()*.036;
     const at=(u,d=0,z1=0)=>disk(a+length*u,r+.019*c(u*4.5)+d,z+.039*s(3.41*u)+z1);
     for(let i=0;i<50;i++){
       const v=i/50,b=(i+.79+.204*R())/50,h=-w*(.7+.31*s(i*.23)),l=.33+.43*R();
       const n=K+.003*i,m=i%7===1?.029:.005;
       panel(at(v),at(b),at(v,h),at(b,h),l,.26*l,n,29.86);
       beam(at(v),at(b),1.21*l,n,29.86);
       if(R()<.57)beam(at(v,.005),at(v+.005,h,m),.48,n,29.86);
       if(R()<.27)tip(at(v,h,m),1.9,3.28,n,29.86)
     }
   }

   if(id==='strut'&&j===0){
      const R=cineRandom(51383+Math.imul(2673,p.seed));
      const stations=[-95,-72,-41,-17,14,23,53,73,84,94,105,110,138,212];
      for(let i=0;i<stations.length;i++){
        let angle=stations[i]*.0174533,aux=i>5&&i<12;
        let num=aux?2+(i%3===0):1+(i%2);
        for(let k=0;k<num;k++){
          const key=i+.131*k,q=angle+(k-.48)*.019+.007*R();
          let z=R()*.12-.05,u=.53+.45*R(),l=(aux?.93:.56)*(.69+.62*R());
          let V=(t,o=0)=>disk(q+o,t,z+.039*t);
          beam(V(.103),V(u),l,key,26.72);
          beam(V(u),V(u+.03,.012),l,key,26.72);
          beam(V(u+.03,.012),V(1.08,.012),l*.78,key,26.72);
          if(k===0||aux)tip(V(.34+R()*.66),2.11,3.28,key,26.72);
          if(aux||i%3===1)tip(V(1.066,.012),1.38,4.76,key,26.72);
        }
      }
      for(let k=0;k<8;k++){
        let key=k+2.459;
        const w=(u,i,z=0)=>[-.57+.18*k+.074*i+.04*s(18*u),.84+.059*c(7*u)+.12*i+z,.22+.04*u];
        const cube=(x,y,z=0)=>[-.51+x,.81+y,.148+z];
        for(let t=0;t<8;t++){
          const x=R()*.755,y=R()*.145,z=.11*R(),v=.013+.13*R(),s1=.67+.58*R();
          const a=cube(x,y,z),b=cube(x+v,y,z),c=cube(x+v+.022,y+.016,z);
          beam(a,b,s1,key,26.81);beam(b,c,s1*.8,key,26.81);
          tip(c,2.23,2.7+3*R(),key,26.81);
          if(R()>.7)panel(a,b,cube(x,y+.022,z),cube(x+v,y+.022,z),.45,.24,key,26.81);
          if(t<4){
            const v=x-.42,d=y-.97;
            beam(cube(v,d,z),cube(v-.16,d+.012,z),luminance(k),key,26.84);
            tip(cube(v-.013,d,z),1.95,4.2,key,26.84)
          }
        }
      }
      function luminance(n){return .68+.16*(n%4)}
   }

   if(id==='strut'&&j===1){
      const R=cineRandom(295231+Math.imul(548,p.seed));
      const draw=(x,y,z,len,h,n,sub)=>{
        const P=(u,v,d=0)=>[x+len*u,y+h*v,z+d];
        for(let i=0;i<n;i++){
          const u=R(),v=R(),w=.045+.36*R(),dz=(R()-.4)*.121,key=i+.046*sub;
          const a=P(u,v,dz),b=P(u+w,v,dz),c=P(u+w+.036,v+.071,dz),d=P(u+w+.12,v+.071,dz);
          const l=.32+.79*R();
          beam(a,b,l,key,sub);
          if(R()>.31){beam(b,c,l*.87,key,sub);beam(c,d,l*.67,key,sub)}
          if(R()>.79)beam(a,P(u,v,dz-.11),l*.8,key,sub);
          if(R()>.51){
            const h0=.041+R()*.132;
            panel(a,b,P(u,v+h0,dz),P(u+w,v+h0,dz),l*.54,l*.15,key,sub)
          }
          if(R()>.34){
            const r=2.17+5.51*R();
            tip(b,1.96+1.64*R(),r,key,sub);
            if(i%4===1)tip(b,.63,r*2.35,key,sub)
          }
        }
      };
      draw(-.103,.099,.131,.238,.159,47,26.91);
      draw(-.719,-.338,.048,.517,.335,46,26.92);
      draw(-.51,.778,-.078,.457,.17,34,26.93);
      draw(-.12,-.87,-.084,.164,.095,23,26.94);
      for(let i=0;i<18;i++){
        const k=i+.137,phi=R()*1.2+2.18,r=1.27+.113*R(),wid=.061+.16*R();
        const z=(R()-.5)*.14;
        const at=(q,d=0)=>disk(phi+q*wid,r+d,z+.036*q);
        for(let j=0;j<10;j++){
          const q=j/10,d=q+.086;
          const a=at(q),b=at(d),c=at(d,-.027);
          beam(a,b,.67,k,26.97);
          if(R()>.63)beam(b,c,.66,k,26.97);
          if(j===0)tip(a,1.81,3.5,k,26.97);
          if(j===3||j===6)panel(a,b,at(q,-.026),c,.324,.116,k,26.97)
        }
      }
   }

   if(id==='wave'&&j<=1){
     const R=cineRandom(3947+5431*j+Math.imul(619,p.seed));
     const carrier=j===0?29.935:29.967;
     const u=(a,y=0,d=0)=>[(.764+d)*s(a),y,(.764+d)*c(a)];
     for(let i=0;i<46;i++){
       const a=i*.057-1.311,l=.057*(.68+.32*R());
       const v=(dt,h=0,z=0)=>u(a+dt*l,h,z);
       const key=seed+.084*i,lit=.42+.62*R(),w=.019+.033*R();
       beam(v(0),u(a+.057),1.16,key,carrier);
       if(j===0||i%6<4)beam(v(.12,-.003),u(a+.061,-.003),.44*lit,key,carrier);
       beam(v(0,.005),v(1,.005),.71*lit,key,carrier);
       if(i%7!==2){
         beam(v(.02,-.017),v(.96,-.017),.63*lit,key,carrier);
         panel(v(0),v(1),v(0,-w,.007),v(1,-w,.007),.369*lit,.068,key,carrier);
         if(i%3===1)beam(v(.02,-.017),v(.02,.013,.027),.47,key,carrier);
       }
       if(i%4!==3)beam(v(.23,.017,.018),v(.96,.017,.018),.5*lit,key,carrier);
       if(R()>.59){tip(v(.7,.008),1.12+.78*R(),1.93+R()*2.87,key,carrier)}
       for(let z=0;z<2;z++){
         const h=(R()-.49)*.136,d=(R()-.5)*.11;
         if(R()<.52)beam(v(0,h,d),v(.43+R(),h,d),.26+.44*R(),key+.013*z,carrier);
         if(R()<.7)tip(v(.77,h,d),.51+1.34*R(),1.58+R()*2.3,key+.013*z,carrier)
       }
     }
   }

   if(id==='lip'&&j===3){
     const R=cineRandom(1381513+Math.imul(353,p.seed));
     for(let turn=0;turn<2;turn++){
       const v=(a,h=0,z=0)=>disk(a+(turn?.74:2.83),(turn?.171:.107)+h,.092+z);
       for(let i=0;i<31;i++){
         const a=i*.058,b=a+.048+.01*R(),n=seed+.073*i,w=.009+.013*R();
         const l=.65+.51*R(),f=turn?27.92:27.86;
         beam(v(a),v(b),.96*l,n,f);
         if(i%3!==1)panel(v(a),v(b),v(a,w,.007),v(b,w,.007),.59*l,.19,n,f);
         if(i%6===2){
           const y=-.026-.021*R();
           beam(v(a),v(a,.003,y),.64,n,f);
           beam(v(a,.003,y),v(a+.22,.006,y),.78,n,f);
           tip(v(a),1.62,2.58,n,f)
         }
       }
     }
   }

   if(id==='A'&&j<4){
     const R=cineRandom(6043+1201*j+Math.imul(3109,p.seed));
     const a=[.04,1.33,2.69,4.63][j],sweep=[1.03,.894,1.1,1.52][j];
     const r=[.707,.696,.661,.669][j],dz=.13*(R()-.5),k=28.23;
     const v=(q,y=0,z=0)=>disk(a+q*sweep,r+.051*s(4.86*q+j*.32)+y,dz+.043*c(3.7*q+j)+z);
     for(let i=0;i<21;i++){
       const q=i/21,l=(i+.91+.09*R())/21,T=seed+.024*i;
       const w=.012+.084*Math.pow(s(q*9.543),2),b=.48+.37*R();
       beam(v(q),v(l),.69+.54*b,T,k);
       beam(v(q,w),v(l,w),b*.78,T,k);
       if(i%9!==1)beam(v(q),v(l,w),b,T,k);
       if(i%4!==2)beam(v(q,w),v(l),b*.6,T,k);
       if(i%7===1)beam(v(q),v(q,.071,.05),b*.75,T,k);
       if(i%6!==1)panel(v(q),v(l),v(q,w),v(l,w),.14+.26*R(),.072,T,k);
       if(R()>.76)tip(v(q,w,.003),1.19,2.68,T,k);
       if(i===3||i===14){
         const h=.12+.09*R();
         beam(v(q),v(q,-h,.053),.48,T,k);
         beam(v(q,-h,.053),v(l,-h,.047),.75,T,k);
         tip(v(q,-h,.053),1.69,3.6,T,k)
       }
     }
   }

   if(id==='core'&&j===0){
     const R=cineRandom(2317+Math.imul(3037,p.seed));
     for(let i=0;i<26;i++){
       const a=R()*tau,r=.084+.038*R(),z=.078*(R()-.46);
       const v=(q,b=0,h=0)=>disk(a+b,q+r,z+q*.13+h);
       const w=.022+.43*R(),T=i+.26;
       if(i%3!==1)beam(v(.011),v(w),.31,T,27.18);
       if(i%2===0)beam(v(.037,.023),v(w*.79,.016),.31,T,27.18);
       const at=v(w);
       tip(at,1.58+1.79*R(),2.69+3.36*R(),T,27.18);
       if(i%3===0)tip(v(w,.031,.007),1.32,2.61,T,27.18);
       if(i%5===2)tip(at,.63,9.2,T,27.18)
     }
   }

   nets.push(pack.get())
 }
 return nets
}

function buildMesh(state,solo){
 const remap=state.global.cinema?{finA:28.17,finB:28.58,route:26.12,pad:26.14,pcb:25.51,
  loose:29.19,bridge:26.07,short:30.23,cross:27.22,teeth:27.11,gear:27.06,knot:27.04,
  strand:30.34,tendril:25.26,dust:24.73}:{};
 const dst=[[],[],[],[]];let total=0,units=0;
 const order=keys.map((_,i)=>i).sort((a,b)=>state.plan.masks[keys[b]]-state.plan.masks[keys[a]]);
 for(const index of order){
  const id=keys[index],p=state.layers[id];if(solo==='pair'?!['half','mate'].includes(id)&&p.src!=='sail':solo?solo!==id:!p.on)continue;

  const special=state.global.cinema&&p.src==='146'&&photonic.has(id);
  let list=cineBow(p.src)?millArc(p):special?millField(id,p):library(p.src)[id];
  const n=Math.min(p.count,list.length);units+=n*p.copies;
  for(let cp=0;cp<p.copies;cp++)for(let j=0;j<n;j++){
   const phase=cp*p.spacing*Math.PI/180,co=Math.cos(phase),si=Math.sin(phase);
   const group=list[Math.floor(j*list.length/n)];
   for(let k=0;k<3;k++){
    const a=group[k];if(!a.length)continue;
    const dstIndex=k===0&&p.weight*state.global.thickness>1.02?3:k;
    const target=dst[dstIndex];
    for(let b=0;b<a.length;b+=7){
      let x=a[b],y=a[b+1],f=a[b+3];
       if(p.src==='146'&&remap[id]!==undefined){
         if(id==='loose'){const q=x;x=-.68*y*Math.cos(q);y=-.68*y*Math.sin(q)}
         f=remap[id]
       }
      if(cp){
       if(f>=20&&f<23)x+=cp*p.spacing/Math.max(1,p.span);else if(f>=7&&f<8)x+=phase;
       else {const q=x*co-y*si;y=y*co+x*si;x=q}
      }
      target.push(x,y,a[b+2],f,a[b+4],a[b+5],a[b+6],index)
    }
    total+=a.length/7
   }
  }
 }
 return {parts:dst.map(a=>new Float32Array(a)),total,units}
}
const stages=['静默','思考','命令','输出','异常','回传','准备','联网','查阅','编辑','界面','协作','待确认','压缩'];
const fullMask=(1<<stages.length)-1;
function stageOf(s){return Number.isInteger(s.scene)?s.scene:s.fault?4:s.kind==='completed'?0:s.work?2:s.textFlow?3:s.thought?1:0}
function stageIndex(s){const mode=project.plan.mode;return mode==='auto'?stageOf(s):mode==='all'?-1:+mode}
function gainFor(id,i){
 const p=project.layers[id];
 if(solo)return solo===id||solo==='pair'&&(id==='half'||id==='mate'||p.src==='sail')?1:0;
 if(!p.on||!p.count||p.gain<=0)return 0;
 if(i===0&&(id==='half'||id==='mate'||id==='fan'))return 0;
 const plan=project.plan,bits=plan.masks[id];
 return i<0||bits===fullMask?1:(bits&(1<<i))?plan.gains[i]:0
}
function mixer(){
 const cue=new Float32Array(16),prevCue=cue.slice();
 const values=new Float32Array(keys.length),start=values.slice(),goal=values.slice();
 const style=[1,1,0,1,1],origin=style.slice(),target=style.slice(),fields=['points','speed','tint','light','bloom'];
 let last=-2,pending=-2,revision=-1,age=0,elapsed=0,done=true;
 function tick(s,seconds){
   let stage=stageIndex(s);
   const duration=project.plan.fade,reset=s.still||s.frozen||solo||last===-2||!duration;
   if(pending!==stage){pending=stage;age=0}else age+=seconds;
   if(!reset&&project.plan.mode==='auto'&&revision===lookRev&&![4].includes(stage)&&age<(stage===0?.32:stage===5?.09:.15))stage=last;
   const changed=stage!==last||revision!==lookRev;
   const immediate=reset||(stage===last&&revision!==lookRev);
   if(!changed&&done)return {changed:false,redraw:false};
   if(changed){
    prevCue.set(cue);
    start.set(values);elapsed=0;last=stage;revision=lookRev;
    for(let j=0;j<keys.length;j++)goal[j]=gainFor(keys[j],stage);
    for(let j=0;j<style.length;j++){origin[j]=style[j];target[j]=stage<0||solo?(j===2?0:1):project.plan[fields[j]][stage]}
   }
   elapsed=immediate?duration:Math.min(duration,elapsed+seconds);
   const t=immediate?1:elapsed/duration,f=t*t*(3-2*t);done=t===1;
   let redraw=changed;
   for(let j=0;j<keys.length;j++){
    const old=values[j];values[j]=done?goal[j]:start[j]+(goal[j]-start[j])*f;
    if(!old!==!values[j])redraw=true
   }
   for(let j=0;j<style.length;j++)style[j]=done?target[j]:origin[j]+(target[j]-origin[j])*f;
    for(let j=0;j<14;j++)cue[j]=prevCue[j]*(1-f)+(stage===j&&!solo?f:0);
   return {changed:true,redraw}
 }
 return {values,style,cue,tick,get stage(){return last}}
}
const rgb6=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16)/255);

  function ringFrame(t,x,y,thought,job,out){
    const rad=Math.PI/180;
    const a=(49+6*Math.sin(.41*t+.78*x)+3*Math.sin(y+.45*thought))*rad;
    const b=(32+5*Math.cos(.38*t-.69*y)+3*Math.sin(x+.65*job))*rad;
    const roll=project.global.ringTilt*Math.PI/180+.137*t+.14*Math.sin(t*.42)+.53*Math.sin(x)+.28*Math.sin(y)-.34;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const cr=Math.cos(roll),sr=Math.sin(roll);
    out[0]=cr*ca*cb-sr*sb;out[1]=sr*ca*cb+cr*sb;out[2]=-sa*cb;
    out[3]=-cr*ca*sb-sr*cb;out[4]=-sr*ca*sb+cr*cb;out[5]=sa*sb;
    out[6]=cr*sa;out[7]=sr*sa;out[8]=ca;
    return out;
  }

  function conduct(m,dt,s,heat,thought,work,flow,rest,lift){
    if(!(dt>0))return;
    const sin=Math.sin,cos=Math.cos;
    const adapt=(x,y,t)=>x+(y-x)*(1-Math.exp(-dt/t));
    const drive=Math.min(1,heat*.82+work*.61+thought*.25+flow*.14);
    const request=s.sent>m.nSent,returning=s.back>m.nBack;
    const transition=m.lastScene!==s.scene;
    const stream=s.chunks>m.nChunks;
    m.lastScene=s.scene;m.nSent=s.sent;m.nBack=s.back;m.nChunks=s.chunks;
    m.age+=dt;
    m.resp+=dt*(1.32+.28*sin(.57*m.age)+.16*sin(1.05*m.age+.6)+1.09*drive);
    const breath=.79*sin(m.resp)+.21*sin(m.resp*2-.4);
    m.demand=adapt(m.demand,drive,drive>m.demand?.105:.48);
    m.torque=adapt(m.torque,m.demand,.32);
    m.dwell-=dt;
    if(request||returning||transition||m.dwell<=0){
      const bearing=returning?s.reply:request?s.route:null;

      m.bearing=bearing!=null?bearing*.62831853:m.bearing+2.399963+.51*sin(m.age*1.19);
      m.dwell=(2.65+1.12*cos(.84*m.age)+.33*sin(m.age*1.862))*(1.36-.78*drive);
    }
    const seek=.129+.126*thought+.096*work-.057*flow;
    const k=(request||returning)?.072:.116+.156*rest;
    m.azimuth=adapt(m.azimuth,cos(m.bearing)*seek,k);
    m.elevation=adapt(m.elevation,sin(m.bearing)*seek*.86,k);
    m.gimbalX=adapt(m.gimbalX,m.azimuth,k*.81);
    m.gimbalY=adapt(m.gimbalY,m.elevation,k*.81);

    if(s.scene===0||s.scene===4)m.queued=0;
    else if(request||returning){m.queued=returning?-1:1;m.destination=m.bearing}
    const alive=m.queued||stream||(transition&&(s.work||s.thought||s.textFlow));
    if(alive&&m.flight>=1){
      m.flight=0;m.reverse=m.queued?m.queued<0:s.thought>0&&!s.textFlow;
      m.strength=m.queued?1:Math.min(.94,.56+.36*drive);
      m.heading=m.queued?m.destination:m.bearing;m.queued=0;
      m.period=1.04-.42*drive+.14*cos(.67*m.age);
    }
    m.flight=Math.min(1,m.flight+dt/m.period);
    const wave=sin(Math.PI*m.flight);
    m.packet=wave*wave*m.strength;
    m.front=.06+1.18*(m.reverse?1-m.flight:m.flight);
    const compress=lift*.52+.48*m.packet;
    m.pressure=adapt(m.pressure,compress,.095);
    m.iris=.072*breath-.079*m.pressure+.031*m.torque;

    const stroke=.55*sin(m.resp-.48)+.45*cos(.58*m.resp+.62*sin(m.age));
    m.motor=adapt(m.motor,Math.max(.29,1+stroke*(.68-.23*drive)+.42*(m.demand-m.torque)+.32*m.packet),.165);
    m.run=adapt(m.run,m.motor,.37);
  }
  function advanceBand(m,dt,thought,work,flow,heat,waiting,reply){

    const live=1-waiting;
    m.clock+=dt*(.54+.41*live+.23*heat);
    const drift=Math.sin(.71*m.clock+.46)*.57+Math.sin(.38*m.clock-1.2)*.43;
    const surge=Math.pow(.5+.5*Math.cos(.69*m.clock+.46),4)*live;
    const turn=(.14+.07*live+.15*thought+.16*work+.09*flow+.04*heat)*(1-.42*drift+.30*surge);
    const flip=(.13+.13*live+.32*thought+.18*work+.21*flow+.05*heat)*(1+.46*drift+.11*surge)+.16*reply;
    const settle=1-Math.exp(-dt*2.4);
    m.turn+=(turn-m.turn)*settle;
    m.flip+=(flip-m.flip)*settle;
    m.angle+=m.turn*dt*project.global.spin;
    m.pitch+=m.flip*dt*project.global.flip;
    m.travel+=dt*(.45+.39*live+.17*flow+.19*work+.16*thought+.12*heat+.28*reply)*project.global.spin;

  }
  function bandFrame(angle,out,pitch=0){
    const spin=angle-1.05,tilt=.8+.48*Math.sin(.81*angle-.84);
    const roll=.75+.19*angle+.18*Math.sin(.56*angle);
    const c=Math.cos(spin),s=Math.sin(spin),ct=Math.cos(tilt),st=Math.sin(tilt);
    const cr=Math.cos(roll),sr=Math.sin(roll);
    out[0]=cr*ct*c-sr*s;out[1]=sr*ct*c+cr*s;out[2]=-st*c;
    out[3]=-cr*ct*s-sr*c;out[4]=-sr*ct*s+cr*c;out[5]=st*s;
    out[6]=cr*st;out[7]=sr*st;out[8]=ct;

    const cp=Math.cos(pitch),sp=Math.sin(pitch);
    for(let j=0;j<9;j+=3){
      const y=out[j+1],z=out[j+2];
      out[j+1]=cp*y-sp*z;
      out[j+2]=sp*y+cp*z;
    }
    return out;
  }
  function activity(){
    const levels=new Float32Array(12),history=new Float32Array(12),lanes=new Float32Array(40);
    let elapsed=0,charge=0,kick=0,arm=0,bank=0;
    const clear=()=>{
      history.fill(0);levels.fill(0);lanes.fill(0);charge=kick=elapsed=arm=bank=0;
    };
    function accept(p,s){
      if(!p||p.turn!==s.turn||s.still||s.away||p.still||p.away||s.serial<p.serial){
        clear();return;
      }
      const out=s.sent-p.sent,back=s.back-p.back,delta=s.chunks-p.chunks;
      const released=p.lanes&~s.lanes;
      for(let j=0;j<10;j++){
        if(out>0&&(s.route-j+10)%10<out)lanes[4*j]=1;
        if(back>0&&(j===s.reply||(released&(1<<j))))lanes[4*j+1]=1;
      }

      if(delta>0||out>0||back>0){
        const strength=Math.min(1,Math.log2(1+Math.max(0,delta))*.26+(out>0?.92:0)+(back>0?.96:0));
        kick=Math.min(1,kick+.74*strength);
        charge=Math.min(1.65,charge+strength);
        if(charge>=.90&&arm<.25){
          arm=1;bank=(out>0?s.route:back>0?s.reply:bank+1)%3;
          charge-=.90;
        }
      }
    }
    function tick(dt,s){
      elapsed+=dt;
      while(elapsed>=.07){
        elapsed-=.07;
        history.copyWithin(1,0,11);history[0]=kick;
      }
      const f=elapsed/.07;
      for(let j=0;j<12;j++){
        const prev=j?history[j-1]:kick;
        levels[j]=history[j]+(prev-history[j])*f;
      }
      kick*=Math.exp(-dt*7);
      charge*=Math.exp(-dt*1.32);
      arm*=Math.exp(-dt*1.48);
      for(let j=0;j<10;j++){
        const i=j*4;
        lanes[i]*=Math.exp(-dt*3.3);lanes[i+1]*=Math.exp(-dt*3);
        lanes[i+2]+=((s.lanes>>j&1)-lanes[i+2])*(1-Math.exp(-dt*6));

        const f=lanes[i],arrive=f>0&&f<.45?Math.max(0,1-Math.abs(f-.24)*5):0;
        lanes[i+3]=Math.max(arrive,lanes[i+3]*Math.exp(-dt*4.2));
      }
    }
    return {accept,tick,levels,lanes,
     getState(){return {levels:[...levels],history:[...history],lanes:[...lanes],elapsed,charge,kick,arm,bank}},
     setState(d){levels.set(d.levels);history.set(d.history);lanes.set(d.lanes);({elapsed,charge,kick,arm,bank}=d)},
     get arm(){return arm},get bank(){return bank}};
  }
  function render(canvas, notify, host){
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,
      powerPreference:project.global.cinema?'high-performance':'low-power',depth:false,stencil:false,preserveDrawingBuffer:false});
    if(!gl)throw Error('No WebGL 2');
    let ignition=0,lit=false;
    let phase={},disposed=false,frame=0,first=true,starTime=.28,prev=0,last=0,frames=0;
    let heat=.15,work=0,incoming=0,textFlow=0,flash=0,failed=0,grainPhase=.129;
    let width=0,height=0,quality=1,pending=null,waits=0,measure=0;
    let generation=-1,appearance=-1;

    const igniteAt=keys.map(id=>['core','lip','gear','knot','strand','cross'].includes(id)?0:
      ['route','bus','bridge','wave','loose','wake','strut','short','A','B'].includes(id)?1:
      id==='half'||id==='mate'?3:2);
    const parallel=gl.getExtension('KHR_parallel_shader_compile');
    const issueProgram=(vertex,fragment)=>{
      const prog=gl.createProgram(),parts=[];
      for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
        const shader=gl.createShader(kind);
        gl.shaderSource(shader,source);gl.compileShader(shader);
        gl.attachShader(prog,shader);parts.push(shader);
      }
      gl.linkProgram(prog);
      return {prog,parts}
    };
    const finishProgram=({prog,parts})=>{
      try{
        if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){
          const msg=parts.map(x=>gl.getShaderInfoLog(x)).join(' ')+' '+gl.getProgramInfoLog(prog);
          gl.deleteProgram(prog);throw Error(msg)
        }
        return prog
      }finally{for(const sh of parts)gl.deleteShader(sh)}
    };
    const program=(vertex,fragment)=>finishProgram(issueProgram(vertex,fragment));
    const vertexSource=`#version 300 es
      precision highp float;
      layout(location=0) in vec3 pos;
      layout(location=1) in vec4 attr;
      layout(location=2) in float layerId;
      layout(location=3) in vec3 endPosition;
      layout(location=4) in vec4 endAttr;
      uniform highp sampler2D tableTex;
      uniform vec4 sceneParams;
      uniform vec4 lighting;
      uniform vec2 resolution;
      uniform bool strips;
      vec4 param(int n){return texelFetch(tableTex,ivec2(n,int(layerId)),0);}
      out float fadeEdge;
      out highp vec2 courseClock;
      out highp vec4 bladeAge;
      out highp vec2 bladePen;
      out highp vec3 reliefCut;
      uniform vec4 u;
      uniform vec4 e;
      uniform vec4 size;
      uniform vec2 aim;
      uniform vec3 standby;
      uniform float materialFade;
      uniform vec4 form;
      uniform vec4 axis;
      uniform float grainPhase,beatPhase,ignite;
      uniform vec4 ribbon;
      uniform vec2 routes;
      uniform vec2 collar;
      uniform vec4 intent;
      uniform mat3 rings, bandRotation;
      uniform float bandFace;
      uniform float levels[12];
      uniform vec4 lanes[10];
      uniform vec4 motion;
      out vec3 emission;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
      uniform vec4 sweep;
#if MODEL == 1 || MODEL == 2 || MODEL == 5 || MODEL == 6

      uniform vec4 reel[27];
      #if MODEL == 5
      uniform vec4 vane[${vaneTracks.length*3}];
      #endif
      float ramp(float a,float b,float x){return smoothstep(a,b,x);}
      float gate(float a,float b,float c,float d,float x){return smoothstep(a,b,x)*(1.-smoothstep(c,d,x));}
      float gleam(float a){float q=.5+.5*cos(a);q*=q;q*=q;return q*q;}
      #if MODEL == 1

      uniform highp vec4 horizons[95];
      void negativeSpace(int k,float v,float depth,float h,float slope,float jitter){
        vec4 slot=horizons[92+k];

        float s=v+jitter+slope*(h-.52);
        float a=abs(s-slot.x)-slot.y,b=abs(s-slot.z)-slot.w;
        float u=slot.y>.0004?a+.012*(1.-smoothstep(.0004,.008,slot.y)):1.;
        float t=slot.w>.0004?b+.012*(1.-smoothstep(.0004,.008,slot.w)):1.;
        reliefCut=vec3(u,t,depth);
      }
      bool scored(float id){return abs(id)>=2100.&&abs(id)<2137.;}
      int station(float id){return 18+2*int(abs(id)-2099.5);}
      void deposit(vec3 loc,vec4 att){
        float f=att.x,part=fract(f),id=att.y,v=loc.x;
        const int k=RING;
        vec4 shade=param(6);
        bool point=size.w>.5,plate=size.w<-.5;
        float q=reel[23].w,mixup=shade.z;
        if(mixup<=.00001)return;
        if(scored(id)){
           int si=station(id);
           vec4 range0=horizons[si],range1=horizons[si+1];
           if(range1.z<=0.)return;
           v+=range0.z;
           float h=point?.44:att.w-2.;

           float oblique=abs(id)<2103.?h*.0097:abs(id)<2110.?h*.0024:h*.0031;
           if(abs(id)>2100.5&&abs(id)<2101.5)oblique+=h*.0117;
           float s=v+oblique;
           if(abs(id)>2128.5&&abs(id)<2129.5){

              float peel=gate(313.7,319.9,326.,330.,q);
              float rightmost=smoothstep(.773,.884,v);
              float nick=gate(.812,.869,.965,.987,v);
              h+=peel*(.46*rightmost-.13+.167*nick);
              if(!point&&!plate&&att.w<2.02)h+=.4*peel;

              float vacate=gate(305.,318.,322.,328.,q);
              float crossbar=smoothstep(.26,.46,h)*(.62+.38*cos(87.2*v+.3));
              if(!point)emission*=1.-vacate*gate(.713,.812,.96,1.04,v)*(.18+.43*crossbar);
              else emission*=1.+1.37*vacate;
           }
           bladeAge=vec4((s-range0.x)*67.,(range0.y-s)*67.,
                        (h-range1.x+.025)*4.,(range1.y-h+.025)*4.);
           bladePen=vec2(1.,range1.w);
           float serial=abs(id)-2100.;
           float coverage=point?.7:plate?.993:att.w<2.035?.818:.971;
           if(serial<.5)coverage*=.23+.77*smoothstep(184.,209.,q);
           if(serial>25.5&&serial<26.5&&!plate&&att.w<2.02)coverage=.633;
           if(serial>35.5){

              coverage=.14;
           }
           if(serial>21.5||(serial>16.5&&serial<18.5)||serial<15.5)
                negativeSpace(k,v,coverage,h,.0091,.0042*sin(id*2.79));
           if(k==0&&serial>2.5&&serial<15.5) {
              float hollow=gate(148.,161.,169.,188.,q);
              float start=.794-.00327*(q-154.);
              float eyelet=gate(start-.049,start-.03,start+.009,start+.029,v);
              float reduce=serial>12.5||serial<7.?(.91-.11*cos(2.7*id)):.388;
              emission*=1.-reduce*hollow*eyelet;
           }
           return;
        }
        if(k==1&&REVERSE&&att.w<0.)return;
        bool thread=k==2&&REVERSE;
        bool radial=part>.25&&part<.44;
        bool rimPart=k==2&&id>1490.;
        if(thread){

           float seed=sin(1.373*floor(id)+.27);
           float delay=part<.455?0.:part<.465?3.24:5.22;
           float up=smoothstep(111.,135.2,q-delay-3.03*seed);
           float down=part<.455?160.7:part<.465?173.55:165.38;
           float off=smoothstep(down-5.6,down+6.3,q+3.06*seed);
           float end=1.148*up-.754*off;
           float edgeH=plate?att.w-2.:0.;
           float thick=smoothstep(119.,136.,q-4.4*seed-delay-7.4*loc.y);
           if(plate)emission*=mix(1.,shade.w,mixup);
           bladeAge=vec4((end-loc.y+.047)*7.,(1.17*thick-edgeH+.061)*2.5,
                         (edgeH+.158+(plate?-.98:.0)*off)*2.,1.);
           bladePen=vec2(mixup,.46);
           return;
        }
        if(k==1&&REVERSE)mixup*=1.-gate(111.,124.,185.,202.,q);
        if(mixup<.0001)return;
        bool bus=part>.58&&part<.69,comb=part>.18&&part<.25;
        bool pilot=part<.024&&loc.y<.011&&loc.y>-.003&&loc.z>=0.;
        int lane=point||part>.69?5:plate||bus?4:radial?3:comb?2:part>.091?1:0;
        if(rimPart)lane=plate?4:1;
        vec4 edge=horizons[k*6+lane];
        float a=float(k),j=float(lane);
        float code=sin(1.937*id+.76*j),tab=cos(3.107*id+.43);
        float motor=q*.01454441;
        float whirl=cos(15.16*v+a*2.8+motor*17.0+.47*j);
        float spark=cos(31.39*v-a*3.13-motor*29.+.34*tab-.21*j);
        float stamp=.48*whirl+.28*spark+.24*tab;
        float closure=edge.w;

        float drift=(.007+.017*closure)*code;
        float after=pilot?.014:radial?-.004:.0;
        float l=edge.x+drift-after,r=edge.y+.73*drift+after;
        float blank=.08+.19*closure;
        float strip=stamp+.046*code;
        float ink=1.0;
        float across=plate?clamp(att.w-2.,0.,1.):0.;
        if(plate&&tab<-.13)across=1.-across;
        float width0=1.13;
        float bias=.0;
        if(plate){
           width0=clamp(.44+1.41*strip+.31*code-.33*closure,-.17,1.16);
           ink=(.21+1.68*smoothstep(-.21,.53,strip))*shade.w;
           bias=.012*(across-.35);
        }else if(point){
           ink=.29+1.17*smoothstep(-.33,.58,.71*code+.89*strip);
        }else if(radial){
           ink=.14+1.06*smoothstep(-.54,.26,strip+.39*code);

           across=loc.y>2.5?.28+.68*max(0.,1.-(loc.y-3.)):.2*max(.0,loc.y-.037)/.08;
           width0=clamp(.73+strip+tab*.28-.37*closure,-.15,1.15);
           if(q<34.){width0=max(width0,1.13-.36*gate(6.,7.,8.,11.,q));ink=.63+.54*ink;}
        }else if(pilot){
           ink=.94+.47*smoothstep(-.48,.25,strip);
        }else if(comb){
           across=clamp((loc.y-.014)*12.,0.,1.);
           width0=clamp(.91+.63*strip-.319*closure+.21*tab,-.08,1.16);
           ink=.43+.95*smoothstep(-.34,.44,strip);
        }else if(part<.09){
           ink=.097+1.18*smoothstep(-.42,.27,strip+.076*code);
           if(loc.y>.024)ink*=.21+.83*smoothstep(-.36,.53,spark);
        }else{
           ink=.26+1.09*smoothstep(-.46,.38,strip);
           if(bus)ink*=.14+1.001*smoothstep(-.37,.47,whirl);
        }
        float gain=edge.z*ink;
        if(q<53.){
           if(q>5.){
             float flood=gate(6.,9.,38.,50.,q);

             if(k==0){
               float join=gate(6.,8.7,12.,16.,q);
               l-=.059*join;r+=.102*join;
               if(radial)gain*=1.+.27*join;
               gain*=1.+flood*.215+.8*gate(6.,9.,13.,17.,q)*smoothstep(.27,.533,v);
               gain*=1.+.57*gate(33.,39.,44.,49.,q)*gate(.315,.396,.832,.872,v);
             }
             if(k==1){
               float lead=gate(5.,7.,10.,13.,q);
               r+=.118*lead;l-=.109*lead;
               gain*=1.+.79*lead+.24*flood;
             }
           }
        }
        if(k==0){
           float rise=gate(114.,137.,184.,209.,q);
           float withdraw=gate(291.,306.,323.,341.,q);
           if(!pilot&&part<.094)gain*=1.-.61*rise;
           if(!plate&&part>.09&&part<.25)gain*=1.+.23*rise+.36*withdraw;
           if(radial)gain*=1.-.68*rise;
           if(plate||part<.09)gain*=1.-.33*gate(195.,219.,269.,296.,q);
           if(comb||part<.093)gain*=1.-.38*gate(142.,154.,172.,188.,q);
           if(plate)gain*=1.-.61*rise;
           if(!pilot)gain*=1.-.944*gate(153.,162.,174.,187.,q)*gate(.678,.724,.799,.837,v);
           if(q>344.&&q<430.) {
              float deck=gate(344.,365.,405.,430.,q);
              gain*=1.+deck*(.39+.427*gate(.793,.83,1.,1.11,v));
              if(radial)width0+=.24*deck;
           }
           if(q>301.&&q<333.){
              if(part<.09&&!pilot)gain*=1.-.92*gate(304.,313.,325.,333.,q);
              if(radial)gain*=1.-.76*gate(307.,317.,325.,333.,q);
           }
        }else if(k==1){
           if(q>174.&&q<358.){
              float hands=gate(186.,209.,307.,332.,q);
              if(part<.28)gain*=1.+.151*hands;
              if(part>.095&&part<.222)gain*=1.+.22*hands;
           }
           gain*=1.+.28*gate(342.,369.,406.,429.,q);
        }else{
           if(rimPart)gain*=1.15+.453*gate(140.,149.,161.,171.,q);
           if(plate&&rimPart)gain*=1.+.53*gate(141.,147.,159.,167.,q);
           if(part<.091)gain*=1.13;
           if(plate)gain*=.94;
        }

        float gap=pilot?1.:strip+1.255-blank-(bus?.474:0.);
        if(plate)gap=1.;
        emission*=mix(1.,gain,mixup);
        bladeAge=vec4((v-l+bias)*61.,(r-v-bias)*61.,(width0-across)*3.,gap*4.);
        bladePen=vec2(mixup,plate?.57:comb?.39:radial?.26:.68);
        negativeSpace(k,v,pilot?.59:point?.772:radial?.904:plate?.996:.957,across,
                      plate?.023:.008,-.006+.013*code);
      }
      #elif MODEL == 5 || MODEL == 6

      void foldOut(vec3 loc,vec4 att){
        vec4 shade=param(6);
        if(shade.z<.0001)return;
        float part=fract(att.x),id=att.y,q=reel[0].y;
        bool point=size.w>.5,plate=size.w<-.5;
        float h=plate?clamp(att.w-2.,0.,1.):0.;
        float level=1.,nib=.51;
        vec4 ages=vec4(1.);
        #if MODEL == 5
          if(part<.841){
            int base=3*int(id+.01);
            float styleVane=vane[base+2].z;
            bladeAge=vec4(loc.xy,styleVane,id);
            bladePen=vec2(-1.,shade.z);
            emission*=shade.w;
            return;
          }else if(part<.902){
            float u=loc.x,j=mod(id,17.),root=smoothstep(219.8,239.5,q);
            float from=smoothstep(218.,239.,q+.47*cos(.62*j));
            float end=smoothstep(267.8+.87*sin(.86*j),275.14+.52*cos(.72*j),q);
            float gone=smoothstep(264.8+3.18*u,275.7+1.07*u,q);
            if(id>16.5)h=1.-h;
            if(plate){
              ages=vec4((from-u+.08)*8.,(smoothstep(220.,238.,q-5.28*u)-h+.053)*2.,
                (1.06-end-1.+h)*2.,(1.16-gone-.12)*2.);
              level=.927+.091*cos(1.17*j);
            }else{
              float arrive=smoothstep(214.,234.,q);
              float shut=1.-smoothstep(267.,281.,q);
              ages=vec4((arrive-u+.096)*7.,(shut-u+.383)*7.,1.,1.);
              level=1.-.314*root;
            }
          }else if(plate){
            float off=.16*mod(id,2.);
            ages=vec4(1.,1.,(smoothstep(269.67,272.93,q-off)-h+.03)*2.,
             (h+.058-smoothstep(275.7,278.8,q+off))*2.);
            nib=.93;
          }
        #else
          float u=loc.x,slip=.51*cos(id*2.67),lag=fract(id)*.81;
          if(id>=40.&&id<60.){
            float wake=smoothstep(161.61,171.42,q+slip-2.23*u);
            float turn=gate(174.9,178.46,181.34,189.6,q-1.26*lag);
            float flick=gate(200.3,208.84,210.36,216.4,q+slip+u*1.62);
            float tuck=smoothstep(230.,243.,q-2.*lag);
            float run=1.137*wake-.562*turn-.84*flick;
            if(plate)ages=vec4((run-h)*2.,(h+.111-tuck)*2.,1.,1.);
            level=1.-.42*turn-.28*flick;
            if(id>=50.)level*=plate?.714:.607;
          }else if(id<40.){
            float launch=smoothstep(161.1,169.18,q-.03*id);
            float bow=gate(172.,178.8,181.6,188.3,q+sin(.5*id));
            float clear=smoothstep(225.,246.,q+.109*id);
            float amount=1.14*launch-(id>9.? .303:.097)*bow;
            ages=vec4((amount-u)*6.,(1.+.131-clear-1.+u)*5.,1.,1.);
          }else if(plate){
            float frost=gate(165.,173.,229.,243.,q+2.87*slip);
            float seam=gate(199.,208.,210.,216.,q+1.82*slip);
            ages=vec4(1.,1.,(frost*1.13-h-.404*seam)*2.,1.);
          }

          float unclip=gate(166.2,175.8,180.1,186.4,q)+gate(198.3,203.5,211.1,217.2,q);
          float ship=gate(219.,227.,236.,245.,q);
          float notch=.171*unclip+.104*ship;
          if(id<60.){
            float pivot=.58+.089*cos(.156*q+.72)+.077*float(id>19.);
            float vacancy=abs(u-pivot)-notch*(plate?1.:.627);
            reliefCut=vec3(vacancy+.047*(h-.521)+.032*slip,1.,plate?.966:.81);
          }
        #endif
        if(plate)level*=shade.w;
        bladeAge=ages;bladePen=vec2(shade.z,nib);
        emission*=mix(1.,level,shade.z);
      }
      #endif
      vec2 lensPoint(vec3 loc,vec4 attr,out vec3 color){
        vec4 shape=param(0),rotor=param(1),waveform=param(2),ink=param(3);
        vec4 pos0=param(4),fx=param(5),shade=param(6),style=param(7);
        float f=attr.x,id=attr.y,light=attr.z,diam=attr.w,t=reel[0].x*shade.y,frame=reel[0].y;
        bool point=size.w>.5,plate=size.w<-.5,aux=MODEL!=2,solo=style.z>.5;
        vec3 p=loc;
        vec2 see=aim;
        float rebirth=smoothstep(445.,486.,frame);
        float charge=reel[10].x,hit=reel[10].y,stage=reel[10].z;

        vec4 c0=reel[12],c1=reel[13],c2=reel[14],c3=reel[15];
        float quiet=c0.x+.84*c3.x,call=c0.z,stream=c0.w,back=c1.y,search=c1.w;
        float hand=c2.y,merge=c2.w,fold=c3.y,err=c1.x;
        float rackShot=gate(332.,354.,407.,433.,frame);
        float hot=call+.92*search+.66*back+.46*merge,trail=stream+.62*c2.z;
        float symbol=clamp(sceneParams.w*waveform.w,0.,1.67);
        float liveClock=c3.z*shade.y;
        float energy=clamp(waveform.w*sceneParams.w*(.61*charge+.83*hit),0.,2.);
        float moving=.5+.5*cos(1.51*t+id*1.23),tick=gleam(2.34*t+1.17*id);
        float warmth=.25+.24*moving+.2*tick,depth=1.,radial=0.,edgeGlow=0.;
        #if MODEL == 1
        {
          const int k=RING;float part=fract(f),v=loc.x;
          vec4 orbit=reel[1+k],lamp=reel[4+k];
          bool lower=k==1&&REVERSE;
          bool filament=k==2&&REVERSE;
          float fanTime=reel[23].w;

          bool course=lower&&attr.w<0.;
          float weaveTime=gate(110.,122.,185.,201.4,fanTime);
          if(course&&weaveTime<.00001){color=vec3(0.);gl_PointSize=1.;return vec2(-4.);}
          float fanMix=reel[25].w;
          bool brass=scored(id);
          bool rimSlot=k==2&&id>1490.&&!brass;
          vec4 groove=vec4(0.);
          float lustre=0.;
          if(brass){
            int i=station(id);
            groove=horizons[i];lustre=horizons[i+1].z*shade.z;
            if(lustre<=.000001){color=vec3(0.);gl_PointSize=1.;return vec2(-4.);}
            v+=groove.z;
          }
          if((rimSlot||filament)&&fanMix<.0001){
            color=vec3(0.);gl_PointSize=1.;return vec2(-4.);
          }
          if(lower){orbit=reel[22];lamp=reel[24];}
          if(k==1&&((lower&&reel[23].z<.0001)||(!lower&&reel[23].z>.9999))){
            color=vec3(0.);gl_PointSize=1.;return vec2(-4.);
          }
          bool sail=k==2,upper=k==0,bridge=part>.25&&part<.44,spoke=part>.34&&part<.44;
          if(rimSlot&&id>1550.){
            float stroke=gate(113.,139.,177.,190.,fanTime);
            v+=stroke*((id>1570.?.00236:.00287)*(142.-fanTime)+.002*sin(id));
          }
          float at=orbit.w+v*style.x+style.y;
          float bank=orbit.y,roll=orbit.z;
          at+=reel[11].x*(upper?.244:lower?.127:-.201)*t;
          bank+=.31*reel[11].y*sin(.65*t+float(k));
          roll+=reel[11].z;
          float track=at*2.37+id*.089,beat=gleam(7.5*v-2.77*t+float(k));
          float c=gleam(14.*v+3.15*t+1.2*float(k)),bias=(.78+.28*sin(id*2.12));
          float carrier=orbit.x+shape.x-(upper?1.26:sail?1.53:1.13);
          float nudge=waveform.x*sin(v*waveform.y*6.283+1.7*t);
          float z=loc.z*shape.y;
          if(sail){
            float bankFold=gate(202.,239.,271.,286.,frame),fineEdge=gate(239.,257.,274.,284.,frame);
            z*=1.-.092*gate(128.,137.,147.,156.,frame)-.23*bankFold-.238*fineEdge;
          }
          float r0=max(.92,carrier+nudge+waveform.z*.24*sin(t*2.+id)-.008*energy*beat);
          if(!sail){
            r0+=rackShot*((upper?.033:.012)*sin(id*4.83)+.009*sin(93.*v+frame*.13));
          }
          if(brass)r0+=groove.w*shape.y;
          float r=r0-loc.y*shape.y;
          if(loc.y>2.5){
            float stop=loc.y-3.;
            if(part>.396){
              float p0=fract(liveClock*.50+id*.14),travel=mix(p0,1.-p0,min(1.,back+merge*step(.5,fract(id*.621))));
              stop=.16+.73*travel;
              light*=sin(3.1415926*p0)*(.95+.58*energy);
            }
            r=mix(r0-.085,min(r0-.075,stop),clamp(shape.z,.05,1.));
            z*=smoothstep(.06,.896,r);
          }else if(bridge){r=r0-min(loc.y*shape.y,.137*shape.z);}

          float bar=gleam(9.16*v-1.31*t+float(k)*3.7);
          if(part>.6&&part<.69){
            float fire=.32+.68*bar;
            at+=.016*sin(3.1*t+floor(v*6.)*1.591)*waveform.w;
            r+=.002+.009*fire*energy;
            light*=.42+.86*fire+.67*c;
            if(sail&&reel[10].w<.5){
              float fling=gate(86.,95.,101.,115.,frame);
              r+=fling*.059;z+=fling*.039;light*=1.+1.51*fling;
            }
          }
          if(filament){
            float arm=part<.455?reel[25].x:part<.465?reel[25].y:reel[25].z;
            at=arm+loc.x*style.x+style.y-.129*reel[11].x*t;
            float end=.89+.092*sin(1.79*floor(-id)+.27)+.018*cos(id*8.);
            float travel=clamp(loc.y,0.,1.28);
            float root=max(.922,carrier-.106*shape.y+.012*sin(id*2.1));
            r=mix(root,min(root-.03,end),travel*clamp(shape.z,.08,1.));
            z=loc.z*shape.y*(1.-.367*travel);
          }
          if(course){
            float across=smoothstep(.004,.09,loc.y);
            float sideWing=1.-smoothstep(.134,.36,v);
            float rightWing=smoothstep(.543,.805,v);
            float influence=gate(.067,.282,.607,.899,v);

            float bend=mix(reel[26].z*1.066,reel[26].w*1.372,across)*(.43+.57*influence);
            bend*=1.-.954*smoothstep(.146,.207,loc.y);
            float flex=bend*style.w*shape.y;
            r+=flex*.00314;
            z-=flex*.00037;
            float tuck=gate(121.,142.,158.,180.,fanTime);
            float hem=1.-smoothstep(.514,.721,v);
            r+=.0091*gate(144.,155.,173.,190.,fanTime)*gate(.38,.42,.49,.6,v);
            r-=.0081*gate(137.,143.,163.,179.,fanTime)*smoothstep(.526,.624,v);
            r+=.009*gate(173.,191.,195.,201.,fanTime);
            r-=.005*tuck*hem;
            r+=.006*(1.-across)*tuck;
            r+=.008*gate(.495,.51,.66,.773,v)*across;

            r+=sideWing*(-.010+.034*across);
            r+=rightWing*(.049+.016*across);
            r+=.0022*influence*(.58-across)*sin(v*13.+.75);
          }
          p=vec3(r*cos(at),r*sin(at),z);
          p.yz=rot(bank)*p.yz;p.xy=rot(roll)*p.xy;
          vec3 normal=vec3(0.,-sin(bank),cos(bank));
          normal.xy=rot(roll)*normal.xy;
          float rx=rotor.x+fx.w*sin(.89*t);
          normal.yz=rot(rx)*normal.yz;normal.xz=rot(rotor.y)*normal.xz;
          normal.xy=rot(rotor.z+rotor.w*t)*normal.xy;
          normal.xz=rot(see.x)*normal.xz;normal.yz=rot(see.y)*normal.yz;
          float side=abs(normal.z),grazing=1.-smoothstep(.014,.35,side);
          float mask=smoothstep(lamp.y-.036,lamp.y+.019,v)*(1.-smoothstep(lamp.z-.019,lamp.z+.04,v));
          float fade=lamp.x*mask;
          if(reel[10].w<.5){

            float spread=upper?min(v*1.36,(1.-v)*.81):min(v*.8,(1.-v)*1.19);
            float delay=(upper?2.15:2.71)+spread*12.8+1.62*(.5+.5*sin(3.23*id))+(part<.1?1.2:.0);
            if(spoke)delay=6.02+2.33*(.5+.5*sin(3.23*id))+1.6*max(0.,1.-r);

            delay+=(upper?1.-v:v)*1.27-.56+(upper?.27:.0);
            fade*=smoothstep(delay-.79,delay+1.83,frame);
            if(upper){
              float eclipse=gate(40.,45.,56.,70.,frame)+rebirth;
              fade*=1.-.71*eclipse*(.45+.55*sin(5.12*id));
            }
            if(sail)fade*=.98+.65*gate(89.,96.,99.,107.,frame);
          }
          float pulse=1.+energy*(.054+.41*beat)+.21*c;
          float live=.82+.42*cos(4.*v-1.28*t+float(k)*3.4)+.19*tick;
          if(part<.09)light*=1.03+.19*live+.29*bar;
          else if(part<.19)light*=1.04+.29*live;
          else if(part<.25)light*=.86+.37*beat;
          else if(bridge)light*=bias*(1.37+.62*c+.59*beat);
          else if(part>.69)light*=.59+1.47*tick+.57*beat;
          if(spoke){
            light*=lamp.w*(.43+1.04*gate(8.,12.,26.,33.,frame));
            light+=attr.z*hot*(.11+.78*energy)*(.26+.82*c);
          }
          if(!spoke&&bridge)light*=.79+.29*lamp.w;
          if(sail&&!bridge)light*=1.18-.372*grazing;
          if(sail&&bridge&&!spoke)light*=1.64;
          if(sail){
            float expose=gate(139.,158.,171.,185.,frame);
            light*=1.-.751*gate(162.,176.,183.,194.,frame)*smoothstep(.19,.43,v);
            light*=1.+.36*expose*gleam(v*11.2-2.21);
            light*=1.+gate(169.,174.,182.,195.,frame)*(.331+2.21*gleam(id*3.04));
          }

          float sun=gleam(5.4*v+float(k)*3.31-.89*t);
          if(upper)sun+=.95*gate(9.,18.,38.,47.,frame)*gleam((v-.56)*4.3);
          light*=fade*pulse*(.72+.19*live+.66*sun)*(plate?.77+.36*side:1.);
          float archLight=upper?gate(.17,.34,.63,.82,v):gate(.45,.57,.82,.96,v);
          float hotLine=gate(15.,21.,37.,44.,frame)+gate(66.,75.,91.,104.,frame);
          if(upper&&part<.1){
            light*=1.+hotLine*gleam((v-.54)*4.7)*2.13;
            light*=1.+gate(193.,220.,279.,301.,frame)*gleam((v-.637)*5.)*.54;
          }
          if(!upper&&!sail)light*=.89+.56*archLight;
          if(upper&&part>.75)light*=1.-.06*gate(90.,100.,424.,455.,frame);

          float facet=(.61+.49*gleam(5.2*v-t*.69)+.49*gleam(8.9*v+t*.74));
          float shrink=gate(126.,146.,212.,237.,frame);
          float assembly=gate(6.,9.,31.,46.,frame);
          if(!sail&&!bridge){
            light*=(1.-.16*assembly)*(1.-.147*gate(121.,140.,199.,232.,frame));
            light*=1.-.122*gate(225.,244.,296.,328.,frame);
            if(!plate)light*=.75+.27*facet;
            else light*=.93+.21*facet;
            if(upper)light*=1.-.38*shrink*smoothstep(.12,.73,1.-v);
            if(!upper)light*=1.-.27*shrink;
          }
          if(part>.095&&part<.246)light*=.96+.39*facet;
          if(upper&&v<.77)light*=1.+.13*gate(178.,198.,249.,271.,frame);
          if(upper)light*=1.-gate(143.,151.,202.,219.,frame)*(.53*gleam(v*7.51-5.26)+.09);
          if(!upper&&!sail)light*=1.-.296*gate(112.,145.,184.,209.,frame);
          if(upper&&!bridge&&v>.48)light*=1.-.19*assembly;
          if(upper){
            float high=gate(.349,.546,.857,.984,v);
            light*=mix(1.,(.063+.96*high+.527*tick)*(.52+.923*gleam(id*1.33+.064*frame)),rackShot);
            if(part<.095)light*=1.-.486*rackShot;
            if(bridge)light*=1.-.335*rackShot;
          }else if(!sail){
            light*=mix(1.,.51+.54*gleam(id*3.2+.056*frame)+.84*gleam(6.71*v-.117*frame),rackShot);
          }else{
            light*=1.+.43*rackShot*gleam(5.*v-.37);
            if(bridge)light*=1.-.86*rackShot;
          }
          if(part>.098&&part<.245)light*=1.25;
          if(spoke)light*=.67+.51*gleam(id*2.4);
          warmth=.48+.16*beat+.3*sun+.29*tick+.12*live;
          if(part>.099&&part<.22)warmth-=.095;
          if(sail&&!bridge)warmth+=.062;warmth+=.12*hotLine*archLight;
          edgeGlow=1.;
          if(filament){
            float u=loc.y;
            float nearGate=gate(145.,155.,162.,172.,fanTime);
            float tLo=part<.455?1.-smoothstep(158.3+.117*id,168.2-.208*id,fanTime)
                     :part<.465?1.-smoothstep(170.5,179.,fanTime)
                     :1.-smoothstep(165.,172.,fanTime);
            float zDim=part<.455?1.47:part<.465?1.047:.952;
            if(part<.455)zDim*=.89+.56*smoothstep(142.,154.,fanTime);
            if(part>.455&&part<.465){
              zDim*=.872+.47*smoothstep(141.,162.,fanTime);
              zDim*=1.-.15*gate(157.,165.,172.,178.,fanTime);
            }
            if(part>.465){
              float fracture=gate(149.,158.,168.,173.,fanTime);
              zDim*=1.-.556*smoothstep(151.,164.,fanTime);
              float head=1.-smoothstep(116.,125.,-id);
              float lag=gate(126.,131.,135.,139.,-id);
              zDim*=1.+fracture*(.538*head+.813*lag);
            }
            float stripe=gleam(11.19*u+.94*floor(id)*.47-3.26*t);
            float active0=.745+.406*gleam(id*2.29+.43*t)+.716*stripe+.33*energy;
            float tail=1.-smoothstep(.544,.92+.077*sin(id*3.78),u);
            float intro=gate(121.,137.,171.,181.,fanTime);
            light=attr.z*fanMix*tLo*zDim*active0*(.215+.801*tail)*(.71+.29*intro);
            light*=1.+.54*nearGate*gleam(1.82*id);
            float start=gate(113.,132.,143.,153.,fanTime);
            float bend=gate(156.,163.,172.,179.,fanTime);
            if(part>.465){
              float offRim=gate(134.,149.,178.,187.,fanTime);
              float gapAt=gate(.041,.155,.73,.937,u);
              float inner0=smoothstep(.51,.84,u);
              light*=1.-.38*offRim*(1.-gapAt);
              light*=1.-.24*inner0;
              if(id< -132.)light*=1.-.462*gate(151.,160.,169.,177.,fanTime);
            }
            if(part<.455){
              float gap=1.-smoothstep(.4,.76,abs(id+12.75));
              light*=1.-.633*start*gap;
              float thin=gate(10.42,11.1,13.54,14.1,-id);
              light*=1.-start*thin*.27*smoothstep(.37,.61,u);
              light*=1.-start*.52*smoothstep(.66,.86,u);

              light*=1.+start*.21*gate(24.81,26.4,31.,32.,-id);
              light*=1.-.71*start*(1.-smoothstep(1.6,3.1,-id));
              light*=1.+.26*bend;
              if(!point)light*=1.063-.374*smoothstep(.53,.87,u);
              float hanger=gate(14.,18.,23.5,26.,-id);
              light*=1.+.281*bend*hanger;
              light*=1.-.127*gate(150.,157.,166.,174.,fanTime);
              light*=1.-.334*bend*gate(7.,11.,15.,19.,-id);
            }else if(part<.465){
              light*=1.+.362*bend*gleam(id*.713-1.89)+.119*bend;
              float panel=1.-smoothstep(.41,.93,abs(id+69.77));
              light*=1.-.638*panel*start*smoothstep(.285,.575,u);
              float fade2=smoothstep(.5,.75,u)*.27+.11;
              light*=1.-.24*bend;
              light*=1.-start*.77*fade2;
              light*=1.+start*.336*gate(63.1,64.,68.,68.9,-id);
              light*=1.-.378*bend*(1.-smoothstep(.41,.74,abs(id+62.76)));
            }
            warmth=.67+.16*stripe+.19*gleam(1.78*id+.43*t);
          }else if(rimSlot){
            float fit=gate(121.,137.,157.,176.,fanTime);
            float spot=gleam(9.54*v-2.01+.056*(fanTime-138.));
            float flash=gate(.133,.169,.195,.22,v);
            float nearLip=1.-smoothstep(.479,.657,v);
            float fit2=1.-smoothstep(.389,.591,v)*smoothstep(151.,163.,fanTime);
            float bright=.82+.26*gleam(id*3.092)+.22*spot+.44*flash;
            light=attr.z*fit*bright*nearLip*fit2;
            if(id>1570.){
              float hinge0=1.-smoothstep(157.1+sin(id),172.+sin(id),fanTime);
              if(id>1574.5&&id<1576.5){
                hinge0=gate(113.,135.,162.,174.,fanTime);
                light*=.87+.45*gleam(.21*fanTime-2.11);
              }
              light*=hinge0*(.814+.26*gleam(id*2.17+.13*fanTime));
              if(id<1574.)light*=plate?.716:.737;
              if(id>1571.5&&id<1573.5)light*=.746;
              if(id>1574.)light*=plate?.743:.612;
            }else if(id>1550.){
              light*=.641+.21*gleam(.21*fanTime+id*15.);
              light*=1.-smoothstep(154.+sin(id)*3.3,170.+sin(id)*2.,fanTime);
            }else if(v<.27)light*=.85;
            warmth=.57+.29*flash+.18*spot;
          }else if(sail){
            float sideView=smoothstep(.292,.591,v);
            float crossFold=smoothstep(.416,.739,v);
            if(bridge)light*=1.-.982*fanMix;

            float veil0=fanMix*gate(112.,136.,159.,176.,fanTime);
            if(!bridge){
              light*=1.-veil0*(.076+.758*crossFold);
              light*=1.-.41*veil0*(1.-smoothstep(.01,.16,v));
              if(part>.19&&part<.244)light*=1.-.833*veil0;
              if(v<.113)light*=1.-.388*veil0;
              if(part>.076&&v<.129)light*=1.-.284*veil0;
              if(part>.45&&part<.68)light*=1.-.193*veil0;
              if(part<.086){
                float anch=gate(.12,.152,.325,.372,v);
                light*=1.+veil0*anch*.372;
              }
              if(part>.45&&part<.59)light*=1.-.41*veil0*gate(.033,.086,.267,.385,v);
            }
          }
          if(lower){

            float q=reel[23].w;
            p.xy+=reel[23].xy;
            float easel=gate(127.,148.,194.,210.,q);
            p.x+=easel*.076*smoothstep(.49,.825,v)*smoothstep(.61,1.11,r);
            p.y-=.011*easel*smoothstep(.56,.742,v)+.009*easel*smoothstep(.236,.482,v);
            p.y-=.024*gate(195.,208.,290.,330.,q)*sin(3.1*v);
            float rollUnder=gate(243.,271.,295.,327.,q);
            p.y-=rollUnder*.016*gate(.11,.293,.51,.732,v);
            p.x+=.018*gate(192.,203.,215.,242.,q)*gate(.515,.685,.78,.87,v);
            float bankView=gate(124.,138.,192.,216.,q);
            float overlap=gate(180.,219.,307.,336.,q);
            float cell=sin(id*1.93+2.32);
            float sweepT=gleam(17.53*v-1.68*t-.77);
            float aperture=smoothstep(lamp.y-.059,lamp.y+.023,v+.012*cell);
            aperture*=1.-smoothstep(lamp.z-.037,lamp.z+.066,v-.009*cell);
            float born=gate(130.,139.,145.,170.,q);
            float push=gate(159.,175.,193.,222.,q);
            float flicker=.94+.09*cos(1.64*t+id)+.14*gleam(1.28*t+id*.51);
            float lampDrive=1.+.05*energy+.21*hit*beat;
            float cSun=gleam(8.7*(v-.815)+.11*sin(1.11*t));
            float blade=gleam(8.21*(v-.486)-.42*cos(t*.64));
            float dock=gleam(12.74*(v-.281)-.15*t);
            float a=1.;
            if(part<.09)a=.78+.24*blade+.32*cSun+.16*sweepT;
            else if(part<.19)a=1.012+.18*cell+.32*dock;
            else if(part<.247)a=.678+.146*cell+.29*sweepT;
            else if(bridge){
              a=spoke?(lamp.w*.517+.09*hot):.96;
              a*=.86+.28*cell+.27*gleam(3.*v+id*.42);
              a*=1.-.74*born;
            }else if(part<.6)a=.55;
            else if(part<.69){
              float enter=push*gleam(8.17*(v-.751)-.015*(q-170.));
              float endPlate=gate(.715,.811,.95,1.02,v);
              a=.11+.74*cSun+.24*sweepT+.29*blade+.84*enter;
              a+=endPlate*(.94*push+.48*overlap);
              a*=plate?.68:1.;
            }else a=.42+.83*tick;
            a*=.92+.15*cell+.17*gleam(.34*id-.79);
            a*=1.-.32*born*(.42+.58*sin(id*1.23+v*6.557));
            a*=1.+.41*overlap*gleam(5.4*(v-.368)+.19*cos(t*.78));
            a*=1.-.23*bankView*gate(.0,.058,.153,.28,v);
            a*=1.+.21*push*gate(.597,.681,.821,.981,v);
            float bevel=1.+bankView*(.197+.16*gleam(v*15.4-.58));
            if(part<.25){
              bevel+=.31*gate(.192,.29,.476,.62,v);
              bevel-=.17*gate(.0,.03,.09,.16,v);
              if(part>.194)bevel*=.84;
            }
            if(part>.60&&part<.69)bevel*=1.+push*(.87*cSun+.31);
            if(spoke)bevel*=1.34;
            float clearing=gate(116.,136.,139.5,152.,q);
            float reveal=gate(116.,138.,145.,161.,q);
            float burnish=gate(.137,.259,.369,.479,v)+.81*gate(.55,.601,.737,.813,v);
            if(clearing>0.){

              float shoulder=gate(.136,.151,.183,.191,part);
              float facet=step(.02,sin(id*6.372+part*18.241+.26));
              float shards=part<.092?.026+.43*facet:part<.188?.16+.85*facet:.13+.11*facet;
              shards+=.84*shoulder+1.03*step(.169,part)*shoulder;
              if(part>.59)shards*=.24;
              bevel*=mix(1.,shards,clearing);
            }
            if(part<.247){
              bevel*=1.+.216*bankView*burnish-.084*push*gate(.381,.458,.521,.571,v);
              if(part>.149&&part<.183)bevel*=.61+1.239*reveal;
              if(part>.208)bevel*=1.+.161*bankView;
              bevel*=1.-.168*bankView*gate(.713,.853,.945,.986,v);
            }
            if(part>.6&&part<.69)bevel*=1.-.174*bankView*gate(.787,.876,.928,1.,v);
            if(part<.08)bevel*=1.-.114*bankView;
            float edgeView=gate(158.,172.,203.,227.,q);

            float pickup=gate(.011,.021,.087,.197,v);
            float spindle=gate(.419,.454,.498,.569,v);
            float resting=gate(.202,.256,.362,.419,v);
            if(part>.209&&part<.242)bevel*=1.-.116*bankView;
            if(part>.091&&part<.19)bevel*=1.-.23*bankView*resting;
            if(part<.25){
              bevel*=1.-.29*bankView*spindle;
              if(part>.101&&part<.128)bevel*=1.+.26*spindle;
            }
            if(part>.15&&part<.19)bevel*=1.-.439*clearing;
            if(part<.09)bevel*=1.-.13*bankView*gate(.042,.175,.371,.48,v);
            if(part>.09&&part<.245)bevel*=1.-.259*bankView*gate(.308,.349,.39,.439,v);
            if(part>.24&&part<.44)bevel*=1.07-.273*bankView*gate(.383,.452,.523,.643,v);
            bevel*=1.+.21*edgeView*pickup+.35*gate(217.,243.,287.,319.,q)*gate(.011,.031,.269,.41,v);
            if(part<.249){
              float backing=gate(191.,207.,289.,318.,q);
              bevel*=1.+.196*backing;
            }
            if(part>.614&&part<.67){
              bevel*=1.-.23*gate(182.,212.,258.,299.,q);
              bevel*=1.-.281*bankView*gate(.597,.714,.924,1.,v);
            }
            if(part>.19&&part<.215){
              bevel*=1.+.418*bankView*gate(.274,.423,.656,.773,v);
              bevel*=1.+.42*reveal;
            }
            light=attr.z*a*lamp.x*aperture*reel[23].z*flicker*lampDrive*bevel;
            warmth=.534+.038*cell+.236*cSun+.096*tick;

            float rollIn=185.72+8.25*gate(.028,.318,.491,.854,v)+.72*sin(17.*v-1.14);
            float setTime=rollIn+.44*cell;
            float seated=smoothstep(setTime,setTime+5.68,q);

            if(course){
              float lay=gate(.271,.337,.434,.597,v);
              float bridgeShade=1.-.11*(1.-smoothstep(.17,.334,v));
              float bounce=.93+.109*sin(9.1*id)+.12*gleam(14.83*v-.83*t);
              float face=.973+.15*lay+.15*gate(.7,.75,.96,1.,v);
              float rise=1.26-.234*smoothstep(141.,151.,q);
              float jewel=gleam(22.4*v-1.58*t+2.1);
              float glint=gleam(8.7*v-2.21+.024*q);
              float wingEdge=gate(.124,.217,.297,.342,v);
              float shine=1.+.135*jewel+.18*glint;
              float transit=smoothstep(109.,122.,q)*(1.-seated)*(1.-.198*seated);
              float eye=gate(.303,.333,.393,.418,v);
              float web=gate(.145,.237,.503,.706,v);
              float stack=gate(.32,.383,.54,.625,v);
              float inside0=smoothstep(.122,.179,loc.y);
              float trim=1.-.137*eye-.067*stack+.04*smoothstep(.58,.693,v);
              trim*=1.-.057*web-.144*inside0;
              trim*=1.-.226*gate(.492,.544,.735,.853,v)*gate(.027,.035,.141,.169,loc.y);
              trim*=1.+.316*gate(160.,168.,178.,188.,q)*eye;
              if(part>.19&&part<.223)trim*=.646;
              if(part>.225)trim=.954+.14*jewel;
              if(part>.24)trim=1.03+.54*gleam(v*67.-.45*q);
              if(part>.239)trim*=1.-.75*smoothstep(.63,.78,loc.y);
              if(loc.y<.012&&part<.1)trim*=1.09;
              if(part<.09&&loc.y>.103&&loc.y<.151)trim*=1.05+.30*eye;
              if(part<.09&&loc.y<.02&&eye>.53)trim*=.91;
              trim*=1.-.194*gate(.313,.351,.471,.596,v)*(1.-smoothstep(.004,.016,loc.y))*gate(144.,149.,155.,166.,q);
              trim*=1.+.11*jewel*gate(.301,.328,.413,.531,v)*smoothstep(.128,.18,loc.y);
              if(part<.09&&loc.y<.047&&loc.y>.022)trim*=.76;
              if(part<.09&&attr.z>1.18)trim*=1.124;
              if(part<.09&&loc.y>.024&&loc.y<.088)trim*=.83;
              if(part<.09&&loc.y>.2)trim*=.74;
              float seat=gate(.146,.181,.254,.331,v);
              trim*=1.+.153*seat*gate(154.,159.,166.,172.,q);

              trim*=1.-.195*wingEdge*gate(153.,156.,159.3,162.,q);
              if(part>.26)trim*=1.+.67*gate(158.,160.,162.,167.,q);
              float pickup0=gleam(v*75.3+loc.y*13.9-.125*q+2.15);
              float stripe=gate(.088,.104,.155,.181,loc.y);
              trim*=.952+.079*sin(.07*q+v*49.-loc.y*12.3)+.213*pickup0;
              if(part<.09&&attr.z>1.03)trim*=1.+.147*stripe;
              if(part>.22&&part<.26)trim*=1.+.33*pickup0;
              trim*=1.-.095*gate(164.,175.,197.,201.,q)*gate(.125,.238,.643,.79,v);
              if(part>.221&&loc.y>.173)trim*=1.+.18*jewel+.16*pickup0;
              if(part>.263)trim*=1.06;
              trim*=1.-.12*gate(.445,.475,.523,.596,v)*gate(.01,.045,.116,.153,loc.y);
              light=attr.z*1.17*trim*rise*bounce*lampDrive*face*shine*bridgeShade*transit*reel[23].z;
              warmth=.678+.092*cell+.165*jewel-.15*step(.19,part)+.072*pickup0;
            }else if(bridge){
              float anchor=smoothstep(.026,.112,v)*(1.-smoothstep(.875,.997,v));
              light*=1.-.58*weaveTime*(1.-anchor);
            }else{
              float backing=smoothstep(112.,122.,q)*(1.-seated);
              light*=(1.-backing)*(1.-.315*backing);
            }
          }else if(k==1){
            light*=1.-reel[23].z;
          }
          if(sail&&!filament&&!rimSlot&&part<.79&&reel[10].w<.5){
            float release=gate(164.,175.,211.,244.,frame);
            float base=gate(164.,171.,182.,189.,frame);
            light*=1.-release*(bridge?.86:.946);
            if(v>.247)light*=1.-base*.66;
            if(v<.158&&!bridge)light*=1.+base*.29;
          }
          if(brass){
            float enamel=abs(id)-2100.;
            float shine=.96+.088*cos(v*25.7-.17*fanTime+.21*enamel);
            if(enamel<.5)shine=(.326+.674*smoothstep(.153,.484,v))*(.938+.085*cos(v*23.-.29*fanTime));
            if(enamel>3.5&&enamel<15.6){
              float groove0=.19+.81*smoothstep(-.63,.29,cos(63.*v+.147*fanTime+enamel*.728-.7)+.43*cos(154.8*v-.249*fanTime));
              float wound=enamel>12.5&&enamel<15.5?.28:enamel<6.5?.15:.32;
              if(!point)shine*=mix(1.,groove0,wound+.14*gate(143.,146.,165.,183.,fanTime));
            }
            if(enamel>3.5&&enamel<5.5)shine*=.64+.39*gate(139.,142.,144.,146.,fanTime);
            if(enamel>12.5&&enamel<13.5)shine*=1.+.37*gate(168.,186.,192.,202.,fanTime);
            if(enamel>15.5&&enamel<21.5)shine*=1.21;
            if(enamel>27.5&&enamel<28.5)shine*=.26+.74*smoothstep(.117,.39,v);
            if(point)shine*=.53+1.7*gleam(171.*v+.69*fanTime);
            light=attr.z*lustre*shine*(plate?shade.w:1.);
            warmth=.627+.09*shine+.058*(plate?.5:1.);
          }
        }
        #elif MODEL == 5
        {
          float part=fract(f);
          vec4 orbit=reel[3];
          float bank=orbit.y+.31*reel[11].y*sin(.65*t+2.);
          float roll=orbit.z+reel[11].z;
          {
            if(part<.841){
              int index=3*int(id+.01);
              vec4 centre=vane[index], side=vane[index+1], smear=vane[index+2];
              if(side.w<.001||reel[10].w>.5){
                color=vec3(0.);gl_PointSize=1.;return vec2(-4.);
              }
              float yaw=sin(id*2.24)*.237;
              vec2 at=centre.xy+loc.x*centre.zw+loc.y*side.xy;

              at+=loc.z*smear.xy*(1.+.26*loc.y);
              if(id<11.5){
                at.x+=.043*(loc.y*loc.y-.064);
                at.y-=.004*loc.x*loc.z;
              }
              float z=side.z+.025*loc.x+.073*loc.y*yaw;
              p=vec3(at,z)*shape.x/1.53;
              float energy=smear.z==1.?.79:smear.z==2.?1.15:smear.z==3.?1.28:.92;
              light=attr.z*side.w*energy;
              warmth=smear.z==1.?.57:smear.z==2.?.53:smear.z==3.?.91:.39;
              edgeGlow=.07;
            }else{

              float local=loc.x;
              float hinge=gate(216.,242.,270.,276.,frame);
              float knot=gate(191.,221.,262.,277.,frame);
              float x0=.98+(orbit.x-.973)*local;
              float a0=3.134+.29*(1.-knot)+loc.y;
              float station=mod(id,17.);
              float scrim=smoothstep(268.32+.58*sin(id),274.95+.51*cos(id),frame);
              if(station>11.5)scrim=smoothstep(271.+.45*sin(id),276.+.16*cos(id),frame);
              float drain=smoothstep(272.-.93*sin(id),279.-2.*cos(id),frame);
              float exit0=(1.-smoothstep(274.,282.,frame));
              float wall=1.-.297*gate(226.,251.,269.,280.,frame);
              wall*=1.+.071*gate(235.,242.,249.,253.,frame);
              p=vec3(cos(a0)*x0,sin(a0)*x0,(loc.z+.047*loc.y)*wall);
              p.yz=rot(bank)*p.yz;p.xy=rot(roll)*p.xy;
              float fader=plate?1.-scrim:mix(1.-drain,exit0,float(mod(id,4.)<1.25));
              light=attr.z*hinge*fader*(.39+.87*knot+.3*gleam(local*11.-t*3.4));
              if(id>=17.)light*=.56;
              float opening=gate(260.,267.,272.,276.,frame);
              float void0=gate(6.3,8.4,10.9,13.6,station);
              if(plate)light*=1.-.958*opening*void0;
              if(!plate)light*=1.-.79*opening*void0;
              if(part>.872&&part<.88)light*=1.-.433*opening;
              float clip0=smoothstep(262.,270.,frame);
              p.y+=.011*opening*void0;
              if(!plate&&id<17.)light*=1.-clip0*.51;
              if(id>=17.)light*=1.-clip0*.49;
              if(plate&&id<17.){
                float release0=gate(266.,269.,275.,279.,frame)*smoothstep(1.,13.,station);
                p.y-=.023*release0;
              }
              if(!plate)light*=1.+.31*gate(268.,275.,277.,281.,frame);
              if(reel[10].w>.5)light=0.;
              warmth=.61+.11*gleam(local*7.1-t*3.);
            }
            if(part>.904){
              float u0=loc.x;
              float entry=gate(243.,268.,278.2,283.9,frame);
              float easing=smoothstep(258.,281.,frame);
              float seat=1.5+.016*gate(240.,247.,251.,261.,frame)
                -.042*smoothstep(264.,268.,frame)-.072*smoothstep(269.4,272.4,frame)-.018*smoothstep(275.,282.,frame);
              float radial=.963+u0*(seat-.963),h=loc.z;
              h+=.025*easing*u0-.012*(1.-u0)-.011*gate(238.,246.,259.,266.,frame);
              float remain=1.;
              if(id<12.){
                remain=.72+.21*smoothstep(266.,273.,frame);
                remain*=1.-smoothstep(280.95-id*.018,282.66-id*.024,frame);
                if(id<=1.)remain*=1.-smoothstep(264.,271.,frame);
              }
              else if(id<60.){
                float i=mod(id,20.);
                remain=mix(.15,1.22,1.-smoothstep(281.5-i*.69,284.8-i*.68,frame));
                if(i>6.)remain*=1.-smoothstep(269.8,274.76,frame);
                if(i<3.)remain*=1.84;
                if(i>=3.&&i<6.)remain*=1.-.62*smoothstep(274.,279.,frame);
                h-=.015*easing;
              }else if(id<80.)remain=1.58*gate(266.,271.,277.2,281.-.042*(id-60.),frame);
              else if(id<90.)remain=1.-smoothstep(id<83.?278.:275.,id<83.?283.3:278.3,frame);
              else if(id<100.){
                float off=smoothstep(273.,279.,frame);
                radial-=(id<90.5?.028:.014)*off;
                remain=id<90.5?gate(269.6,272.,275.12,277.2,frame):gate(270.5,273.35,277.69,278.8,frame);
                h-=.017*off;
                radial+=.012+.018*off;
                if(id<90.5)radial-=.015;
                h+=.011+.012*smoothstep(275.,278.,frame);
                remain*=.78;
              }else{
                remain=gate(262.+mod(id,3.),269.4,279.6+1.25*cos(id),283.6+.95*sin(id),frame);
                if(id>100.5)radial-=.029*smoothstep(272.,280.,frame);
              }
              p=vec3(-radial,h,loc.y);
              p.yz=rot(bank+1.5707963)*p.yz;
              p.xy=rot(roll-.012*easing)*p.xy;
              p*=shape.x/1.53;
              light=attr.z*remain*entry*(reel[10].w>.5?0.:1.);
              warmth=id>=90.?.9:.56;
            }
            p.xy=rot(style.y)*p.xy;
          }
        }
        #elif MODEL == 6
        {
          float bank=reel[3].y+.31*reel[11].y*sin(.65*t+2.);
            {
              vec4 a=reel[19],b=reel[20],d=reel[21];
              float u=loc.x,z0=loc.z,y0=loc.y;
              int row=int(id*.1);
              bool high=row==0||row==1||row==4||row==6;
              float r0=1.025,x0=mix(r0,a.x-.004,u);
              float t1=mix(a.y,a.z,u),fade0=d.x;
              float sliding=gate(176.,181.,187.,195.,frame)+gate(201.,207.,210.,215.,frame);
              float y=t1+loc.y,z=z0,x=x0;
              float glow0=.73+.56*gleam(id*6.1+.17*frame+.7)+.46*gleam(12.14*u-t*3.23);
              if(high){
                x=mix(r0,a.x-.039,u*a.w);

                float cy=mix(b.x,b.y,u)+.008*sin(u*3.14);
                float edge=gate(182.,189.,221.,235.,frame);
                cy=mix(cy,a.z+.03,smoothstep(.67,1.13,u)*(.57+.18*edge));
                if(row==1){cy-=b.z;fade0*=.72+.41*gleam(7.5*u+t*3.);}
                if(row==4){y0*=b.w/.064;z+=.03-b.w;fade0*=d.y;}
                if(row==6){fade0*=gate(165.,171.,224.,239.,frame); y0*=.63+1.21*sliding;}
                y=cy+y0;
                if(row==1||row==0)fade0*=.58+.65*gleam(9.4*u+.2*frame)+.74*gleam(11.41*u-.14*frame);
                if(row==0)fade0*=1.94;
                if(row==1)fade0*=1.71;
                if(row==4)fade0*=.61;
                if(row==6){fade0*=.76; x-=.03;}
                if(row!=6&&row!=4)y+=.008;
              }else if(row==5){
                float fold=gate(160.,172.,181.,189.,frame);
                float phase=gate(170.,177.,187.,199.,frame)+gate(199.,206.,218.,233.,frame);
                float seat=id<51.5?t1+.034*fold:id<53.5?t1+.008:b.y+.011;
                vec2 blade=rot(radians(d.w)*(id<52.?.18:.7))*vec2(0.,y0*d.z);
                x+=blade.x;
                y=seat+blade.y;
                if(id>53.5){
                  x-=.044*phase;
                  fade0*=gate(163.,171.,197.,203.,frame)+.72*gate(203.,215.,226.,239.,frame);
                }
                if(id>51.5&&id<53.5)fade0*=.77+.28*phase;
                if(id<50.5)fade0*=1.19;
                if(id>50.5&&id<51.5)fade0*=.69+.31*gleam(frame*.57);
                if(id<51.5)y+=.017*fold;
                fade0*=1.-.82*smoothstep(216.,236.,frame);
              }else if(row==7){

                float stretch=gate(163.,174.,181.,192.,frame)+.47*gate(200.,205.,212.,218.,frame);
                float close=gate(174.,191.,195.,202.,frame)+gate(209.,221.,231.,239.,frame);
                x=mix(1.184+.223*stretch,a.x-.018,u);
                y=mix(b.x-.043-.073*stretch,a.z+.007,.31*u+.69*u*u*u);
                y+=loc.y*(1.-.42*stretch);
                fade0*=.12+1.17*close+.23*gate(159.,165.,170.,174.,frame);
                if(u>.92)fade0*=.49;
              }else if(row==8){
                x=mix(1.296+.139*sliding,a.x-.002,u);
                y=mix(a.y,a.z,.58+.42*u)+loc.y*d.y;
                fade0*=.35+.51*gate(162.,167.,171.,176.,frame)+.49*gate(179.,187.,203.,209.,frame)
                 +.71*gate(209.,218.,232.,239.,frame);
                if(u<.33)fade0*=.36+.39*gleam(t*2.);
              }else{
                if(row==3){y+=.026;z+=.017;fade0*=.48+.33*gleam(6.3*u+frame*.19);}
                fade0*=.59+2.03*gate(.18,.509,.98,1.112,u);
                fade0*=1.-.58*gate(186.,191.,196.,207.,frame);
              }
              if(id>54.5&&id<69.)y+=.021;

              if(row==5){
                float pinch=gate(167.,173.,179.,184.,frame);
                float latch=gate(165.,171.,194.,201.,frame)+gate(201.,205.,218.,230.,frame);
                if(id>53.5){
                   x+=.044*sliding+.054*latch+.021*pinch;
                   y-=.041+.049*pinch;
                   x+=.53*y0*d.z;
                   fade0*=1.134;
                   if(id>54.5) fade0*=.4;
                   if(id<54.5)fade0*=1.-.686*pinch;
                }
                if(id>50.5&&id<51.5){
                  float tilt=gate(167.,173.,180.,189.,frame)+gate(196.,203.,209.,213.,frame);
                  fade0*=1.+1.31*tilt;
                  x+=.015*tilt;
                  y+=.043*tilt+.01*pinch;
                }
                if(id>51.5&&id<53.5){
                   x+=.021;
                   y+=.007;
                   x-=.36*y0*d.z;
                }
                if(id<50.5){
                  y-=.009+.05*pinch;
                  y+=.023*gate(179.,182.,195.,201.,frame)*step(.0,y0);
                  fade0*=1.36;
                  if(frame>182.)fade0*=1.-.48*gate(182.,191.,217.,231.,frame);
                }
              }
              if(high&&row!=6){
                float ripple=gate(170.,174.,177.,183.,frame)+gate(198.,203.,208.,215.,frame);
                x+=.034*ripple*u;
                y-=.011*gate(187.,194.,211.,217.,frame);
                if(row==1||row==0){
                  fade0*=1.26+.72*gleam(.37*frame+id*1.61);
                  if(u>.634)y+=.066*ripple*smoothstep(.62,1.,u);
                }
              }
              float slideRight=gate(206.,215.,224.,234.,frame);
              x+=.022*slideRight*smoothstep(1.1,1.527,x);
              x-=.009*gate(174.,179.,186.,191.,frame)*smoothstep(1.29,1.57,x);
              x-=.011*gate(196.,202.,205.,209.,frame)*smoothstep(1.29,1.54,x);
              if(row==7){
                float unseat=gate(167.,172.,179.,186.,frame)+gate(197.,203.,211.,215.,frame);
                fade0*=1.22+.34*gleam(.31*frame+id*3.71);
                fade0+=.17*unseat;
                y-=.031*gate(180.,185.,196.,204.,frame);
              }
              if(row==2||row==3){
                float extending=gate(173.,176.,181.,186.,frame)+gate(196.,201.,210.,215.,frame);
                float front=smoothstep(.15,.75,u);
                fade0*=.496+.41*front+.55*gleam(18.*u+3.1*t)*extending;
                y-=.012*extending;
              }
              if(row==8){
                fade0*=1.23;
                y-=.011*gate(184.,192.,196.,201.,frame);
              }
              float drift=gate(181.,185.,194.,198.,frame);
              y-=.021*drift;
              if(row==9){
                float drop=gate(166.5,171.,174.,179.,frame);
                float catch0=gate(169.,174.,180.,185.,frame);
                float catch1=gate(195.,202.,205.,211.,frame);
                float join=gate(211.,214.,225.,239.,frame);
                float tail=gate(231.,241.,250.,259.,frame);

                fade0=0.;
                if(id<91.){
                  fade0=(drop+.41*catch0+.41*catch1+.86*join)*.87;
                  float l=clamp(u,0.,1.);
                  float b0=gate(186.,197.,206.,211.,frame);
                  x=a.x-(.049+.087*l)+.017*l*(1.-l);
                  y=mix(t1+.016,b.y+.011,l*.86+.08)+y0-.023*b0;
                  z=loc.z+.014*sin(3.14*l);
                }else if(id<92.){
                  x=a.x-.076-.039*u+.003*cos(13.*u);
                  y=mix(a.z+.026,b.y+.008,u)+loc.y*(1.-.54*join);
                  fade0=catch0*.94+catch1*.51+join*.85;
                  z-=.016;
                }else if(id<93.){
                  x=mix(a.x-.12,a.x-.01,u);
                  y=mix(a.z+.051,a.z+.022,u)+loc.y;
                  fade0=.46*drop+.33*catch0+.63*catch1+.65*join+.59*tail;
                }else if(id<94.){
                  x=mix(a.x-.055,a.x+.004,u);
                  y=mix(a.z-.007,a.z-.051,u)+loc.y;
                  fade0=.71*drop+.31*catch0+.65*catch1+.89*join+.41*tail;
                }else if(id<95.){
                  x=mix(1.251,1.275,u)+loc.z;
                  y=mix(.074,-.015,u)+loc.y+.007*sin(.2*frame);
                  fade0=.89*tail;
                }else{
                  x=mix(a.x-.029,a.x-.119,u);
                  y=mix(a.z+.088,a.z+.026,u)+loc.y-.041;
                  fade0=.68*gate(180.,186.,192.,197.,frame)+.86*catch1+.56*join+.43*tail;
                }
              }
              float wrist=gate(167.,170.,174.,177.,frame);
              float pass=gate(207.,214.,224.,238.,frame);
              float partSeat=gate(199.,203.,210.,214.,frame);
              float edgeWeight=smoothstep(1.315,1.456,x);
              float compress=.281*pass-.201*wrist-.116*gate(195.,201.,204.,208.,frame);
              compress+=.096*gate(223.,229.,231.,237.,frame)-.076*gate(181.,184.,186.,188.,frame);
              compress-=.062*gate(176.,178.,179.,181.,frame);
              float midLine=a.z+.04;
              y=mix(y,midLine+(y-midLine)*(1.-compress),edgeWeight);
              y-=edgeWeight*(.005*pass+.005*gate(224.,228.,240.,247.,frame)+.019*gate(176.,181.,184.,188.,frame)+.012*gate(188.,190.,194.,198.,frame));
              x+=edgeWeight*(.006*gate(215.,226.,236.,239.,frame)-.009*gate(196.,202.,206.,210.,frame));
              if(row==1)fade0*=1.-.83*partSeat;
              if(row==9&&id>91.5&&id<94.5)fade0*=1.34;
              if(row==5&&id>53.5)fade0*=.93;
              if(row==7)fade0*=1.-.15*gate(214.,221.,226.,238.,frame);
              if(row==6)fade0*=.71+.84*gleam(4.6*t+id);
              if(row==9&&id>95.)fade0*=1.29;
              if(row==0||row==2)fade0*=1.+.47*partSeat+.76*gleam(.41*frame+id);
              if(row==4||row==7||row==6)fade0*=1.-.96*partSeat;
              if(row==5&&id>53.5)y-=.033*gate(169.,173.,186.,194.,frame);
              if(row==5){
                float catchLip=gate(163.8,169.,173.,181.9,frame);
                if(id>53.5)fade0*=1.-.719*catchLip;
                if(id>50.5&&id<51.25)fade0*=1.-.292*catchLip;
                if(id>50.1&&id<50.4){
                  fade0*=catchLip*(.79+.17*gleam(id*5.1+frame*.422));
                  x+=.016*catchLip-.079*y0;
                  y+=.011*catchLip;
                }
                if(id>51.1&&id<51.5){
                  fade0*=catchLip*(plate?.59:.73);
                  x-=.018*catchLip;
                  y-=.07+.037*catchLip;
                  if(id>51.37)fade0*=.563;
                  x+=.32*y0;
                }
                if(id>51.5&&id<53.5)fade0*=1.-.38*catchLip;
              }
              if(row==2||row==3){
                fade0*=.23+.81*gleam((id-.047)*11.71+frame*.599)+1.24*gleam((u+.23)*10.11-3.62*t);
                fade0*=.88+.23*partSeat;
              }
              if(row==8)fade0*=1.42;
              if(row==9&&id>91.95)fade0*=1.47;
              if(row==9&&id<91.3)fade0*=.72;
              p=vec3(-x,y,z);
              p.yz=rot(.166*(bank+1.52))*p.yz;
              p.xy=rot(reel[11].z)*p.xy;
              p*=shape.x/1.53;
              light=attr.z*fade0*glow0*(reel[10].w>.5?0.:1.);
              warmth=.53+.14*glow0+.13*gleam(id*.72+t);
            }

          p.xy=rot(style.y)*p.xy;
        }
        #else
        {

          float d=length(p),q=atan(p.y,p.x),az=atan(p.z,p.x);
          float maturity=reel[7].z;
          float pitch=0.,yaw=0.,roll=0.,jolt=0.;
          if(f<26.){
            bool skin=f<25.,dots=f>24.66&&skin;
            yaw=(skin?.23:-.151)*t+.37*sin(.53*t)+(skin?.33:-.27);
            pitch=(skin?.11:-.06)*sin(.47*t+.53)+.09;
            roll=(skin?-.076:.109)*t+.106*cos(.73*t);
            roll+=skin?reel[26].x:reel[26].y;
            yaw+=(skin?1.:-.62)*standby.x;
            pitch+=(skin?1.:-.5)*standby.y;
            roll+=(skin?.41:-.3)*standby.x;
            float route=gleam(az*3.-2.11*t+2.7*p.y);
            float clusterLight=gleam(3.*az+1.87*t+3.5*p.y)+.48*gleam(az*5.-2.9*t+p.y*2.);
            float echo=gleam(.46*id+3.31*t+2.*p.x);
            float band=mix(gleam(4.*p.y-1.8*t),gleam(9.*p.y-5.*liveClock),hand);
            float fill=skin?maturity:reel[7].w;
            float sweepOnly=gate(130.,155.,318.,343.,frame);
            if(skin)fill*=1.-.169*sweepOnly;
            else fill*=1.+.021*sweepOnly;
            float birth=dot(p,vec3(.27,.32,.24))+.37+.2*cos(.72*id);
            if(!dots)fill*=smoothstep(14.+6.*birth,25.+14.*birth,frame);
            else{
              float vapour=gate(-2.,4.,21.,42.,frame);
              p*=1.+vapour*(.24+.73*fract(id*16.32));diam*=1.-vapour*.173;
              fill+=vapour*(.213+.341*tick);
              p.y-=vapour*.16*cos(id+2.*t);
            }
            float flow=.61+.23*moving+1.5*clusterLight+.86*route+.73*echo+.22*band;
            light*=fill*flow*(1.+(.38*energy+.09*hit)*(clusterLight+band));
            if(point)light*=.54+1.82*tick+1.46*echo;
            if(dots)light*=.85+.28*route;
            warmth=.21+.19*echo+.39*clusterLight+.21*route+(point?.28:.0);
            if(f>24.57&&f<24.64){
              light*=.18+1.62*smoothstep(.53,.996,length(p.xy));warmth-=.28;
            }
            if(f>25.4&&f<25.62){light*=1.31+.8*band;warmth+=.018;}
            jolt=(.004+.006*hit)*sin(3.*t+id*6.)*(skin?1.:.28);
          }else if(f<27.){
            roll=.17*t+.39*sin(.51*t);
            pitch=.29*sin(.67*t);yaw=.29*cos(.47*t);
            if(f>26.2&&f<26.59){
              float u0=fract(liveClock*.524+id*.35);
              p*=mix(.23,1.35,mix(u0,1.-u0,back));
              light*=sin(u0*3.1415926)*(.65+1.4*hit);
            }
            float contact=gleam(3.*q+2.01*t);
            light*=reel[7].w*(.61+.65*contact+.33*energy)*(1.-.44*gate(347.,365.,400.,435.,frame));
            light*=1.+hot*(.39+.77*contact);
            warmth=.38+.29*contact+.12*energy;
            if(f<=26.15){
              float beamTilt=gate(106.,136.,193.,224.,frame)+gate(247.,282.,308.,348.,frame);
              float jet=gleam(3.99*q-1.37*t)+.21*gleam(3.26*id-3.79*t);
              light*=1.+beamTilt*(.89+2.13*jet);
            }
            if(f>26.66){
              float k=floor(id);
              float beamCue=gate(332.,352.,401.,432.,frame);
              float chase=gate(353.,368.,387.,407.,frame);
              float progress=smoothstep(343.,406.,frame);
              float group=step(5.5,id)*(1.-step(11.7,id));
              roll=.09-.159*progress+.031*sin(t*1.29+.87*k);
              pitch=.039*sin(.95*t);yaw=.037;
              float fire=gleam((frame-347.)*.214+2.51*k);
              light=attr.z*beamCue*(1.29+1.18*group+1.63*fire+.38*chase);
              light*=.75+.91*gleam(1.92*k+.23*t)+.59*smoothstep(391.,405.,frame)*gleam(id*3.31);
              if(f>26.77){
                roll=.043*sin(.86*t)-.145*progress;
                p.x+=.09*cos(.5*t+1.52*id)-.055;
                light=attr.z*beamCue*(.51+.91*fire+.73*chase);
                if(f>26.825)light*=.88;
              }
              warmth=.34+.45*fire+.26*chase;
              if(f>26.89){
                float pulse=gleam(.318*frame+.971*id);
                light=attr.z*beamCue*(.51+.59*chase+1.78*pulse);
                roll=.068*sin(t*.96)-.037*progress;
                p=loc;
                p.x+=.041*sin(t*1.59+id*.25);
                p.y+=.018*cos(t*2.37+id*.258);
                yaw=.057*cos(.51*t);pitch=.079*sin(.83*t);
                if(f>26.95){
                  roll=.144*sin(.101*frame)-.09;
                  pitch=1.432+.082*sin(.75*t);
                  p.z-=.041;
                  light*=(.29+.51*fire)*(.056+1.97*gate(382.,386.,389.,394.,frame)+.351*gate(352.,360.,367.,381.,frame));
                  if(point)light*=1.25;
                }else{
                  if(f<26.915)light*=1.21;
                  if(f>26.926)light*=.86;
                  if(point)diam+=2.1*chase;
                }
                warmth=.18+.476*fire+.12*chase+.18*pulse;
              }
            }
          }else if(f<28.){
            bool lip=f>27.26;
            yaw=.24*sin(.91*t)+.306;pitch=.177*sin(.71*t);
            roll=(lip?.68:-.89)*t+.26*sin(t*1.72);
            float sun=gleam(q*2.+.58*t)+gleam(q*1.+t*2.51);
            p.xy*=sceneParams.y*(1.+.023*sin(2.6*t)+.036*energy);
            light*=reel[7].x*(.64+.71*sun+.49*tick+.23*energy);
            float shadeHalf=gleam(q+.79*t)+.48*gleam(2.*q-1.7*t);
            light*=lip?.61+1.32*shadeHalf:.67+.59*shadeHalf;
            if(lip)p.x+=.009*sin(1.014*t);light*=.71+.82*gleam(q+t*.41);
            warmth=.28+.46*sun+.13*moving;
            if(f>27.12&&f<27.16){light*=1.56+1.92*tick;p.x-=.019;warmth+=.29;}
            if(f>27.55){
              float principal=length(loc.xy)<.143?1.:0.;
              roll=mix(-.313+.6*cos(.91*t),-.34+.22*cos(.64*t)+.108*sin(.827*t),principal);
              yaw=.227+.32*cos(.92*t);pitch=.12+.23*sin(.745*t);
              p.x+=.006+.029*gate(37.,67.,82.,127.,frame)+.029*rebirth;
              light=attr.z*reel[7].x*(1.19+.76*gleam(q+.78*sin(.96*t))+.27*tick+.17*energy);
              light*=mix(.549,1.,principal);
              vec4 cs=reel[18];
              float tilted=gate(117.,139.,178.,213.,frame);
              roll=cs.x-.303+.068*sin(t*.87);
              yaw=cs.y+.062*sin(t);
              pitch=.06+.08*sin(.89*t);
              p.x=loc.x*sceneParams.y*(1.+.02*energy);
              p.y=loc.y*sceneParams.y*(1.+.02*energy);
              p.xy*=1.054+.02*tilted;
              if(f>27.8){
                light=attr.z*reel[7].x*(.59+.61*gleam(2.31*q-2.1*t)+.59*tick)*cs.z;
                if(f>27.9){ roll+=-1.24+.48*sin(t*.39);light*=1.33; }
                else{roll-=.32+.66*cos(t*.81);light*=.84+.48*gleam(q*2.1+1.68*t);}
              }else{
                light*=mix(.63,1.,principal)*(.63+.712*cs.z);
                if(principal>.5)p.y+=.0034*sin(t);
              }
              float transit=gate(124.,141.,179.,207.,frame);
              float late=gate(201.,244.,311.,337.,frame);
              light*=1.-.29*transit+.123*late;
              if(f<27.8)light*=1.+.097*late;
              float corona=gleam(q+.31+1.17*t);
              light*=1.+.39*corona;
              warmth=.84;
            }else if(lip)light*=.47+.27*gleam(q*2.31+1.13*t);
            if(f>27.165&&f<27.205){
              float flare=gleam(2.13*id+1.96*t);
              yaw=.43+.21*sin(1.19*t);
              pitch=.22+.08*sin(1.327*t);
              roll=.348*t+.16*sin(.71*t);
              float sprout=gate(107.,137.,217.,244.,frame)+gate(231.,251.,307.,337.,frame);
              light=attr.z*reel[7].x*(.56+3.51*flare+.92*gleam(4.17*t+id*2.71)+.47*energy);
              light*=.69+1.36*sprout;
              if(point)light*=1.26;
              float pulsePin=gleam(5.42*t+id*2.45);
              if(point)diam*=.83+.49*pulsePin+.146*sprout;
              if(!point)light*=.48;
              warmth=.96;
            }
            if(f<27.1)light*=.69+.22*gleam(1.7*t+q);
            if(f<27.24)light*=1.-.269*reel[18].w;
          }else if(f<29.){
            bool rack=f<28.31;
            float g=rack?reel[8].z:reel[8].x+.34;
            p.xy=rot((rack?.44:-.27)*t)*p.xy;
            pitch=g+.08*sin(t*.8);yaw=rack?.074:-.054;roll=(rack?reel[8].w:reel[8].y+.12);
            light*=reel[7].y*(rack?.72:.55)*(.81+.36*gleam(q*3.-t)+.26*energy)*smoothstep(11.,32.,frame);
            warmth=.12+.17*tick;if(rack){
              light*=.774+.55*gleam(q+t*.79)+.27*tick;warmth-=.097;
              float v=sin(q*4.+.68*t);p.y+=.041*v+.021*sin(11.*q-.7*t);
              p.z+=.039*cos(q*5.+1.1*t);
            }
          }else if(f<30.){
            float shift=reel[11].w*t;
            pitch=reel[8].x+.037*sin(.8*t);
            yaw=.051*sin(.66*t);
            roll=reel[8].y;
            p.xy=rot(.52*shift+.046*sin(shift*1.7))*p.xy;
            float pulse=gleam(3.*q-2.6*shift)+.68*gleam(1.*q-.63*shift);
            float bend=sin(4.*q-2.33*shift);
            p.z+=.034*bend*(.67+energy)+.015*cos(8.*q+shift*2.);
            p.xy*=1.+.06*sin(2.*q-1.14*shift)+.13*hit*pulse;
            float volume=(.74+.16*energy+.22*hit)*(1.-.434*(gate(28.,41.,97.,138.,frame)+rebirth));
            float beam=1.12*gleam(q*2.+shift*.28+.81)+.2;
            light*=reel[7].y*volume*(.55+.72*beam+.9*pulse+.28*tick);
            if(point)light*=.86+1.72*tick+1.41*pulse;
            light*=1.+stream*(.25+.23*beam);
            warmth=.23+.31*pulse+.31*beam+(point?.17:.0);
            if(f>29.92){
              vec4 stepNote=f<29.95?reel[16]:reel[17];
              float travel=.63*stepNote.w,delta=(loc.x-travel);
              float clear=exp(-3.92*delta*delta);
              float rush=gleam(7.42*loc.x-3.99*liveClock+float(f>29.95)*2.-4.*standby.z);
              p=loc;
              p.y+=.003*sin(7.2*p.x-3.17*t)+.004*sin(11.*p.x-2.1*t);
              p.x+=.008*sin(.71*t+8.*p.x);
              pitch=stepNote.x;
              roll=stepNote.y;
              yaw=.021*sin(.79*t)+.41*stepNote.w;
              float ridgeCoating=.87+.19*sin(4.01*id+3.62*t);
              light=attr.z*stepNote.z*(.14+clear*(1.68+.63*rush))*ridgeCoating*(.81+.38*energy+.22*trail);
              light*=.26+.74*smoothstep(.22,.692,p.z);
              float plus=gate(123.,138.,191.,213.,frame);
              light*=.983+plus*.317+.37*gate(299.,319.,328.,344.,frame);
              if(!point){
                float glint=1.-smoothstep(.0003,.006,abs(loc.y));
                float heart=1.-smoothstep(.14,.64,abs(loc.x));
                light*=1.+plus*(plate?-.276:(.05+glint*(1.179+.54*heart)));
                warmth+=.103*plus*glint;
              }
              if(f>29.95)light*=1.-.48*gate(176.,193.,227.,243.,frame);
              light*=1.+.43*gleam(1.23*id+3.71*t);
              warmth=.696+.256*rush+.14*clear;
              if(!point&&abs(loc.y)<.0001)light*=1.44;
              if(f<29.95&&frame>240.)light*=1.+.27*gate(257.,279.,299.,316.,frame);
            }else if(f>29.8){
              float pass=gate(132.,143.,304.,330.,frame);
              float early=gate(8.,13.,21.,27.,frame);
              float cross=gate(20.,44.,99.,131.,frame)+rebirth;
              p=loc;
              p.xy=rot(.43*shift+.138*sin(.59*shift))*p.xy;
              p.z+=.049*sin(q*2.+shift*.413)+.022*cos(q*3.3956+shift);
              float accent=.51+1.61*gleam(2.*q+.42*shift-.57)+.84*gleam(q*4.-1.29*shift);
              pitch-=.19*pass+.39*early;
              roll+=.086*pass;
              p.z+=.065*pass*cos(q+1.61*t);
              light=attr.z*(reel[7].y*(.69+.445*pass)+.56*early)*accent*(1.-.69*cross);
              warmth=.52+.26*gleam(q+.67*t);
            }else if(f>29.61){

              float incoming=.23+.77*gleam(3.3*q+.5*shift+1.8);
              float recess=gate(32.,41.,104.,140.,frame)+rebirth;
              float indexLight=.63*gleam(2.*q-1.8*shift+.7)+.56*incoming;
              light*=(.23+indexLight+.22*beam)*(1.-.64*recess);
              if(point)light*=.56;
              warmth+=.12;
            }else if(!point)light*=1.19;
            if(f<29.9){
              float travel=gate(111.,138.,327.,347.,frame);
              light*=1.-travel*(.61-.087*gleam(4.*q+t*1.47));
              if(frame>249.&&frame<330.)light*=1.-.38*gate(249.,270.,310.,330.,frame);
              float trace=gate(118.,140.,187.,208.,frame);
              float returnBeat=gate(222.,241.,282.,318.,frame);
              float entering=gleam(2.*q+.67*t);
              light*=1.+.437*trace+.53*returnBeat+.56*entering;
              p.y-=.034*(gate(42.,64.,91.,121.,frame)+rebirth);
            }
          }else{
            yaw=.34*sin(.39*t);roll=.14*sin(.46*t);
            float pulse=gleam(6.8*p.x-.31*id-t*3.4*reel[11].w);
            light*=reel[9].x*(.74+.32*energy+2.04*pulse+1.15*tick)*smoothstep(15.,36.,frame);
            if(f>30.1)light*=.951+3.51*(gate(27.,43.,98.,138.,frame)+rebirth);
            float passing=gate(28.,42.,99.,136.,frame)+rebirth;
            yaw-=.25*passing;roll*=1.-passing;
            light*=1.+.44*trail;
            warmth=.17+.39*pulse+.21*tick;
          }
          if(f>=27.&&f<28.){
            roll+=(f>27.55?-1.:.5)*standby.z;
          }else if(f>=28.&&f<30.){
            roll+=.93*standby.x;
            pitch-=.64*standby.y;
            if(f<=29.92)p.xy=rot((f<29.?-.25:.25)*standby.z)*p.xy;
          }
          p.x*=shape.y;p.y*=shape.z;
          p*=shape.x*(1.+jolt+waveform.x*sin(q*waveform.y+.93*t)+waveform.z*.31*sin(t*2.+id));
          p.xy=rot(style.y)*p.xy;
          p.yz=rot(pitch)*p.yz;p.xz=rot(yaw)*p.xz;p.xy=rot(roll)*p.xy;
          p.yz=rot(rotor.x+fx.w*sin(.88*t))*p.yz;
          p.xz=rot(rotor.y)*p.xz;
          p.xy=rot(rotor.z+rotor.w*t)*p.xy;
          p+=pos0.xyz;
        }
        #endif
        if(aux){
          p.yz=rot(rotor.x+fx.w*sin(.89*t))*p.yz;
          p.xz=rot(rotor.y)*p.xz;
          p.xy=rot(rotor.z+rotor.w*t)*p.xy;
          p+=pos0.xyz;
        }

        if(!aux){
          float leftWeight=smoothstep(-.11,.65,-p.x);
          float upperWeight=smoothstep(.37,.86,p.y);
          if(f<26.){
            float stripe=gleam(4.23*p.x+4.8*p.y+.9*t);
            light*=mix(1.,.46+.36*leftWeight+.45*upperWeight+.94*stripe,rackShot);
          }else if(f>28.&&f<30.){
            light*=mix(1.,.132+.79*leftWeight+.19*upperWeight,rackShot);
          }
        }
        warmth-=.169*rackShot;
        if(!solo){
          float op=1.;
          if(aux){
            float pv=fract(f),u=loc.x;
            float left=gleam(9.11*u+3.7*liveClock);
            float right=gleam(8.74*u-3.99*liveClock);
            float rail=gleam(7.56*u+(f<21.?2.71:-2.71)*liveClock);
            float flashGate=gleam(16.762*u+floor(id*.34)*1.14-.58*liveClock);
            op+=.81*call*right+.64*back*left+merge*(.88*rail+.39*right);
            op+=.83*c1.z*rail+search*(.64*left+.29*right)+c3.x*.93*flashGate;
            op-=err*(.25+.66*flashGate)+.095*quiet;
            if(pv>.585&&pv<.69)op+=1.77*hand*rail+1.61*hot*flashGate;
            if(pv>.22&&pv<.415)op+=1.03*hot*(left+right)+1.9*call*rail;
            if(f<22.)p.xy*=1.+symbol*(.018*call*right-.032*back*left-.097*fold);
          }else if(f<26.){
            float sampleLight=gleam(5.1*p.x+1.22*p.y-3.41*liveClock);
            float scan=gleam(5.13*p.y+.72*p.x+2.33*liveClock);
            float ret=gleam(4.27*p.z-2.61*liveClock+1.17*p.y);
            op+=c2.x*(-.31+1.86*sampleLight)+hand*(-.12+1.67*scan);
            op+=.95*merge*ret+search*1.23*ret+call*.65*scan;
            op+=err*(.71*ret-.18)+.29*c1.z*sampleLight;
            op-=.29*quiet+.29*fold;
            if(f>24.3&&f<24.55)op+=c2.z*(1.03+1.67*sampleLight);
            if(f>25.37)op+=1.69*hand*sampleLight;
            p*=1.-symbol*(.236*fold+.081*hand*scan+.023*back*ret);
          }else if(f<27.){
            op+=.93*hot+merge*.43+back*1.46+c1.z*.43;
            op-=.36*quiet;
          }else if(f<28.){
            op+=.48*back+.96*fold+.43*err+.29*c3.x;
            p.xy*=1.+symbol*(-.16*fold-.065*back+.15*err);
          }else if(f<30.){
            op-=.38*quiet+.18*call+.28*err;
            op+=trail*(.38+.71*gleam(3.*atan(p.y,p.x)-liveClock*4.));
            op+=.46*merge+.59*c1.z*gleam(4.5*p.x+liveClock);
            p.xy*=1.-symbol*fold*.28;
          }else{
            op+=.79*trail+.63*merge;
            op-=.4*quiet;
          }
          light*=max(.08,1.+(op-1.)*symbol);
          if(!aux&&f>28.&&f<30.){
             float curveGate=gate(113.,138.,315.,346.,frame);
             light*=1.-curveGate*(plate?.185:.081);
          }
          warmth+=.062*search+.086*stream-.46*err-.17*quiet;
        }
        p.xz=rot(see.x)*p.xz;p.yz=rot(see.y)*p.yz;
        float lens=sceneParams.x/max(1.24,sceneParams.x-p.z);
        float rim=length(p.xy)*lens,z=p.z;
        float exposed=smoothstep(.867,1.08,rim);
        float nearSide=smoothstep(-.34,.44,z);
        if(aux){
          float visible=max(smoothstep(.88,1.055,rim),smoothstep(-.34,.02,z));
          float down=mix(.105,.79+.18*nearSide,visible);
          depth=mix(.76,down,sceneParams.z);
          if(fract(f)>.34&&fract(f)<.44)depth=max(depth,.68);
          depth*=.81+.24*exposed;
          depth=max(depth,.86*(1.-smoothstep(26.,39.,frame)));
          #if MODEL == 1
          if(f<20.98){
            float topTurn=gate(143.,159.,197.,217.,frame);
            float coronet=gleam(6.61*(loc.x-.651-.067*sin(.092*frame)));
            float rimLight=1.+topTurn*(.179+1.046*coronet);
            if(frame>118.&&frame<231.){
              float slide=gate(121.,142.,185.,224.,frame);
              float block=1.-smoothstep(.05,.76,1.-loc.x);
              if(fract(f)>.279&&fract(f)<.44)light*=1.-.487*slide;
              if(fract(f)<.09)light*=1.+.73*slide*block;
              if(fract(f)>.1&&fract(f)<.28)light*=1.-.213*slide;
            }
            if(fract(f)>.28&&fract(f)<.46)rimLight=mix(1.,rimLight,.43);
            light*=rimLight;
            light*=1.-.29*gate(279.,296.,308.,326.,frame)*smoothstep(.47,.88,loc.x);
            light*=1.-.24*gate(195.,210.,229.,250.,frame)*(1.-smoothstep(.18,.47,loc.x));
          }else if(f<21.98&&id<0.){
            float part=fract(f);
            float leg=gate(.192,.33,.671,.784,loc.x);
            float lit=.61+.33*nearSide+.19*leg;
            if(part<.25||part>.49){
               depth=mix(depth,max(depth,lit),.797);
               if(part<.09)depth*=1.075;
            }
            if(part>.25&&part<.44){
               depth=mix(depth,.62+.29*nearSide,.48);
            }
          }else if(f<21.98){
            float downCue=gate(121.,152.,183.,211.,frame);
            float turnCue=gate(182.,214.,308.,339.,frame);
            float trailLight=gleam(6.54*(loc.x-.53-.21*sin(.58*t)));
            light*=1.+downCue*(.29+.95*trailLight);
            float grip=smoothstep(.028,.573,loc.x)*(1.-smoothstep(.84,.997,loc.x));
            light*=1.+turnCue*(.41+1.16*trailLight)*grip;
            float hotTip=gleam(5.7*loc.x-3.892+.56*cos(.61*t));
            float late=gate(206.,243.,317.,341.,frame);
            if(fract(f)<.087){
               light*=1.+.63*late*grip+.91*late*hotTip;
               depth=mix(depth,max(.65,depth),late*grip*.791);
            }
            if(fract(f)>.39)light*=1.-.364*late;
            if(fract(f)>.278&&fract(f)<.335)light*=1.+.45*turnCue;
          }
          #endif
        }else if(f<26.){
          float contour=smoothstep(.77,.997,rim),shadow=1.-nearSide;
          float shell=f<25.?1.:.0;
          float value=mix(.34+.32*nearSide,.27+.22*nearSide,shell)+(.54+.41*shell)*contour;
          depth=mix(.67,value,sceneParams.z);
          float relay=gate(222.,247.,291.,319.,frame);
          float contact=gate(114.,141.,188.,209.,frame);
          depth*=mix(.18,1.,smoothstep(.11,.63,rim));
          float gap0=1.-smoothstep(.38,.72,rim);
          float opening=gleam(2.66*atan(p.y,p.x)+1.29*t);
          depth*=1.+gap0*(2.28*relay+1.54*contact)*(.71+1.34*opening);
          if(point)depth*=1.083+.47*nearSide;
        }else if(f<27.){
          depth=mix(.73,.35+.41*nearSide+.16*exposed,sceneParams.z);
        }else if(f<28.){
          depth=mix(.8,1.,nearSide);
        }else if(f<29.){
          depth=mix(.79,.49+.51*nearSide,sceneParams.z);
        }else if(f<30.){
          float shoulder=smoothstep(-.68,.58,p.z);
          float rack=gleam(5.*p.x-1.52*t+id*.06);
          depth=mix(.75,.24+.68*shoulder,sceneParams.z);
          light*=.82+.42*rack+.34*shoulder;
        }else depth=mix(.69,.4+.57*nearSide,sceneParams.z);
        if(solo)depth=max(.66,depth);
        if(f<27.||f>=28.){
          if(f>29.92&&f<30.)depth*=.96;
          else depth*=mix(.14,1.,smoothstep(.052,.148,rim/sceneParams.y));
        }
        if(!aux&&f>=28.&&f<29.){
          float sideCue=gate(117.,138.,195.,224.,frame);
          float exitCue=gate(185.,215.,302.,349.,frame);
          float spot=gleam(3.17*atan(p.y,p.x)-.43*t);
          if(f>28.19&&f<28.27){
            float split=gleam(2.76*atan(p.y,p.x)+.56*t);
            float segmented=gleam(9.17*atan(p.y,p.x)+.73*t);
            light*=(.18+.08*spot+(.33+1.52*spot+.61*split)*(sideCue+exitCue*.69))*(.71+.73*segmented);
            warmth=.147+.12*spot;
          }else{
            float seg=gleam(8.81*atan(p.y,p.x)+.64*t);
            light*=1.+(.13+1.21*spot+.79*seg)*sideCue+(.2+.88*spot+.29*seg)*exitCue;
            if(f<28.31)warmth+=.173;
          }
        }
        float blur=point?mix(.92,1.83,smoothstep(.13,1.17,abs(p.z-.05))):1.;
        if(point){
          light*=ink.z*lighting.w*(1.38/(blur*blur));
          if(blur>1.3&&f>24.&&f<26.)light*=1.051;
          if(!aux){
             float body=gate(113.,138.,307.,345.,frame);
             float pin=(.68+.32*nearSide)*(.72+.28*gleam(2.07*id-.318*t));
             light*=mix(1.,pin,body*.68);
             if(f>28.&&diam>4.)light*=1.-body*.226;
             float glint=gleam(1.749*id+2.14*t+.63*p.y);
             light*=1.+body*.29*glint*glint*nearSide;
          }
        }else if(plate)light*=ink.w*lighting.x;
        else light*=fx.x*min(1.,ink.x*lighting.z);
        gl_PointSize=clamp(diam*size.z*lens*ink.y*lighting.y*blur,1.,32.);
        if(!plate&&!point&&!strips)light*=clamp(resolution.y/1080.,.62,1.78);
        if(strips)light*=clamp(resolution.y/1030.,.63,1.);
        if(f>30.3)light*=.45;
        if(aux){
          float fieldCut=gate(111.,134.,312.,346.,frame);
          if(f<21.)light*=1.+.213*fieldCut;
          #if MODEL == 6

            if(!point){
              float seat=gate(158.,169.,219.,235.,frame);
              float latch=gate(48.,49.,56.,56.5,id);
              light*=1.+seat*((plate?.413:.32)+latch*.58);
              if(id>89.)light*=1.+seat*.279;
              if(id>=20.&&id<40.)light*=1.-.22*gate(163.,169.,177.,186.,frame);
            }
          #elif MODEL == 5
            if(!point){
              float rail=gate(213.,229.,278.,283.,frame);
              light*=1.+rail*(plate?.151:.26);
            }
          #endif
          if(f>21.98&&f<22.79&&id>=0.){
            float lift=gate(117.,134.,163.,178.,frame);
            light*=1.+lift*(.43+.126*gleam(17.3*loc.x-4.3));
          }
        }else{
          float contactZone=gate(118.,135.,291.,326.,frame);
          float inward=1.-smoothstep(.46,.91,rim);
          if(point){

            gl_PointSize*=1.-.144*contactZone*smoothstep(3.,7.,diam);
            float occluded=gate(117.,134.,145.,164.,frame)*smoothstep(.884,1.031,rim);
            occluded*=smoothstep(.42,.91,-p.y)*(1.-smoothstep(.32,.76,abs(p.x)));
            light*=1.-.762*occluded;
          }else if(f<26.){
            light*=1.+contactZone*(.09+.15*inward+.29*gleam(id*1.36+.4*t));
            float recess=gate(116.,131.,151.,169.,frame)*smoothstep(.91,1.054,rim);
            recess*=smoothstep(.51,.97,-p.y)*(1.-smoothstep(.23,.54,abs(p.x)));
            light*=1.-.81*recess;
          }else if(f>=29.&&f<30.){
            light*=1.+.17*contactZone*(1.-.58*inward);
          }
        }
        vec3 tint=mix(vec3(1.,.249,.016),vec3(1.,.816,.266),clamp(warmth,0.,1.));
        tint.gb*=vec2(exp(.89*fx.y),exp(1.3*fx.y));
        color=tint*light*max(.017,depth)*shape.w*materialFade;
        return p.xy*size.xy*lens;
      }

      vec2 transformPoint(vec3 pos,vec4 attr,out vec3 color){return lensPoint(pos,attr,color);}
      #endif
      void main(){
        fadeEdge=0.;courseClock=vec2(16.,0.);bladePen=vec2(0.);bladeAge=vec4(4.);reliefCut=vec3(1.,1.,0.);
        #if MODEL == 1
        if(attr.w<0.&&attr.x>=21.&&attr.x<22.){
          float arrival=(strips&&gl_VertexID>=2)?endAttr.w:attr.w;
          courseClock=vec2(reel[23].w+arrival,1.+param(5).z);
        }
        #endif
        vec3 ca;
        vec2 a=transformPoint(pos,attr,ca);
        if(strips){
          vec3 cb;vec2 b=transformPoint(endPosition,endAttr,cb);
          vec2 ab=(b-a)*resolution;
          vec2 normal=vec2(-ab.y,ab.x)/max(.0001,length(ab));
          float side=(gl_VertexID&1)==0?-1.:1.;
          bool second=gl_VertexID>=2;
          float thickness=param(3).x*lighting.z*(attr.x>=20.?max(1.,resolution.y/1150.):1.);
          if(attr.w<0.&&attr.x>=21.&&attr.x<22.)thickness*=attr.x>21.26?1.51:attr.x>21.22?.862:attr.x>21.19?.927:attr.z>1.08?1.434:1.003;
          gl_Position=vec4((second?b:a)+normal*side*(thickness+.54)/resolution,0.,1.);
          fadeEdge=side;emission=second?cb:ca;
        }else{emission=ca;gl_Position=vec4(a,0.,1.);}
        #if MODEL == 1
        bool tailVertex=strips&&gl_VertexID>=2;
        deposit(tailVertex?endPosition:pos,tailVertex?endAttr:attr);
        #elif MODEL == 5 || MODEL == 6
        bool aft=strips&&gl_VertexID>=2;
        foldOut(aft?endPosition:pos,aft?endAttr:attr);
        #endif

        if(ignite<1.&&reel[0].w<.5){
          float group=param(4).w;
          vec2 q=gl_Position.xy/size.xy;
          float r=length(q);
          float az=dot(q,vec2(.71,.48))/max(.06,r);
          float delay=group<.5?.032:(group<1.5?.124:(group<2.5?.218:.362));
          float front=delay+.076*min(1.3,r)+(.044+.036*group)*(.5+.5*az);
          float latch=smoothstep(front,front+.257,ignite);
          float grow=smoothstep(.014,.85,ignite);
          float radius=group<.5?mix(.055,1.,smoothstep(.015,.52,ignite)):
                       group<1.5?mix(.054,1.,smoothstep(.023,.795,ignite)):
                       group<2.5?mix(.045,1.,grow):mix(.086,1.,smoothstep(.01,.825,ignite));
          gl_Position.xy*=radius;
          emission*=latch*(.49+.51*radius)*(1.+.27*(1.-latch));
          if(size.w>.5)gl_PointSize*=.42+.58*radius;
        }
      }`, fieldFragment=`#version 300 es
      precision highp float;
      in vec3 emission;
      in float fadeEdge;
      in highp vec2 courseClock;
      in highp vec4 bladeAge;
      in highp vec2 bladePen;
      in highp vec3 reliefCut;
      uniform vec4 size;
      out vec4 frag;
      void main(){
        float w=1.;
        if(size.w>.5){
          vec2 d=gl_PointCoord-.5;
          float q=dot(d,d);w=exp(-q*22.)+.22*exp(-q*69.);
        }

        vec3 signalColor=emission*w;
        if(courseClock.y>0.){

          float age=courseClock.x;
          float edge=clamp(.67*fwidth(age),.032,.24);
          if(age<=-edge)discard;
          float exposed=smoothstep(-edge,edge,age);
          float tip=1.-smoothstep(.028,.299+edge*.61,max(0.,age));
          float trail=1.-smoothstep(.0,1.04,max(0.,age));
          signalColor*=exposed*(vec3(1.)+(courseClock.y-1.)*(tip*vec3(1.27,2.02,1.69)+trail*vec3(.38,.59,.62)));
        }
        if(bladePen.x<0.){
          vec2 coord=bladeAge.xy, a=abs(2.*coord), aa=clamp(fwidth(coord)*1.65,.007,.31);
          float kind=bladeAge.z;
          vec2 soft=kind==0.?vec2(.106,.068):kind==1.?vec2(.54,.34):
                    kind==2.?vec2(.68,.51):vec2(.24,.63);
          vec2 rim=1.-smoothstep(1.-max(soft,aa),vec2(1.),a);
          float relief=rim.x*rim.y;
          float edge=smoothstep(.68,.95,a.x);
          float scratch=.84+.16*cos(48.*coord.x+bladeAge.w*7.+3.*coord.y);
          float weave=.94+.06*cos(62.*(coord.y+.17*coord.x)+bladeAge.w*4.);
          float shimmer=1.-.12*exp(-abs(coord.x+.27-.12*coord.y)*69.);
          if(kind==0.){
            float net=mix(scratch,1.,smoothstep(.032,.12,fwidth(coord.x)));
            relief*=net*weave*shimmer*(1.07-.29*coord.y+.12*edge);
          }else if(kind==1.){
            relief*=1.41-.57*a.x-.26*a.y-.22*coord.x;
          }else if(kind==2.){
            relief*=1.22-.61*a.y-.2*a.x;
          }else{
            relief*=.81+1.34*exp(-a.y*a.y*8.);
          }
          signalColor*=relief;
        }else if(bladePen.x>0.){

          vec4 edge=clamp(.55*fwidth(bladeAge),vec4(.005),vec4(.49));
          vec4 admit=smoothstep(-edge,edge,bladeAge);
          float gate0=min(min(admit.x,admit.y),min(admit.z,admit.w));
          if(gate0<=0.&&bladePen.x>=.99999)discard;
          vec4 narrow=1.-smoothstep(vec4(.008),edge*1.21+vec4(.112,.123,.221,.087),max(vec4(0.),bladeAge));
          float nib=max(max(narrow.x,narrow.y),max(narrow.z,.58*narrow.w));
          float d=min(reliefCut.x,reliefCut.y);
          float cover=1.-reliefCut.z*(1.-smoothstep(-.0075,.0075,d));
          if(cover<.999&&d>-.009)cover+=.12*smoothstep(-.009,-.003,d)*(1.-smoothstep(-.003,.006,d));
          signalColor*=mix(vec3(1.),(gate0*cover)*(vec3(1.)+nib*bladePen.y*vec3(.78,1.39,1.09)),bladePen.x);
        }
        if(size.w>.5)signalColor/=1.+.205*max(0.,signalColor.r-1.18);
        float feather=1.-smoothstep(.48,1.,abs(fadeEdge));
        if(courseClock.y>0.&&size.w==0.)feather=1.-smoothstep(.226,1.,abs(fadeEdge));
        frag=vec4(signalColor*.20*feather,1.);
      }`;
    const quad=`#version 300 es
      precision highp float;
      out vec2 uv;
      void main(){
        uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`;
    const blur=program(quad,`#version 300 es
      precision highp float;
      uniform sampler2D img;
      uniform vec2 shift;
      uniform float scatter;
      in vec2 uv;out vec4 frag;
      void main(){
        if(scatter>.5){

          vec2 d=vec2(0.,1.)/vec2(textureSize(img,0));
          vec3 h=vec3(0.);
          for(int j=-3;j<=3;j++){
            float q=float(j),w=.246*exp(-.182*q*q);
            vec2 p=uv+shift*q;
            h+=w*(texture(img,p+d*.77).rgb+texture(img,p-d*.77).rgb)*.5;
          }
          frag=vec4(h,1.);return;
        }
        vec3 c=texture(img,uv).rgb*.227027;
        c+=(texture(img,uv+shift*1.384615).rgb+texture(img,uv-shift*1.384615).rgb)*.316216;
        c+=(texture(img,uv+shift*3.230769).rgb+texture(img,uv-shift*3.230769).rgb)*.07027;
        frag=vec4(c,1.);
      }`);
    const composite=program(quad,`#version 300 es
      precision highp float;
      uniform sampler2D sharp;
      uniform sampler2D planeMap;
      uniform bool hasPlane;
      uniform sampler2D glow;
      uniform vec4 v;
      uniform vec4 fade;
      uniform float pump,ignite;
      uniform vec4 look,curve;
      uniform vec3 baseTone,highTone;
      uniform vec4 axis;
      in vec2 uv;out vec4 frag;

      uniform float transmission;
      uniform bool paper;
      uniform vec4 glass;
      uniform sampler2D scatterMap;
      uniform vec2 speechEcho;
      vec4 develop(vec2 p,vec3 core,vec3 bloom){
        vec2 px=1./vec2(textureSize(sharp,0));

        vec3 soft=(texture(sharp,uv+px*vec2(.92,.36)).rgb+
                   texture(sharp,uv-px*vec2(.92,.36)).rgb+
                   texture(sharp,uv+px*vec2(.36,-.92)).rgb+
                   texture(sharp,uv-px*vec2(.36,-.92)).rgb)*1.25;
        vec3 distant=texture(scatterMap,uv).rgb*5.;
        vec3 ach=mix(core,soft,.31);
        float r=length(p),t=glass.z,catchLight=.5+.5*cos(t*1.76);
        float q=length(p*vec2(1.017,.983))/max(.023,curve.w);
        float f=glass.w;
        float aperture=smoothstep(.041,.093,q);
        float inner=exp(-4.3*r),lift=glass.y;
        vec3 amber=vec3(1.,.365,.064);
        vec3 haze=bloom/(1.+.59*bloom.r);
        vec3 dust=distant/(1.+.94*distant.r);
        float clearAmt=transmission;
        vec3 c=ach*(.983-.103*clearAmt)+(haze*(1.023-.31*clearAmt)+dust*(.87-.68*clearAmt))*look.y;
        if(curve.z==0.){
          float ring=exp(-abs(q-.103)*57.);
          float sunset= .31*inner+.031*exp(-abs(r-.69)*4.7);
          float halo=sin(3.2*p.x+2.35*p.y+.87*t);
          sunset+=.057*exp(-r*r*2.31)*(.72+.26*halo);
          float irisShine=.22+.78*pow(.5+.5*sin(atan(p.y,p.x)+t*1.1),5.);
          float ghost=exp(-abs(p.y-.017*sin(1.88*t))*79.-abs(p.x)*4.05);
          c+=look.z*amber*lift*(sunset+.088*ghost+.24*dust.r)*(1.-.33*clearAmt);
          float contour=smoothstep(28.,51.,f)*(1.-smoothstep(320.,348.,f))+smoothstep(433.,486.,f);
          float crossing=smoothstep(131.,152.,f)*(1.-smoothstep(177.,194.,f));
          c*=mix(.51-.091*contour+.533*crossing,1.,aperture);
          c+=crossing*vec3(1.,.52,.11)*(.171*exp(-q*4.3)+.051*inner*dust.r);
          c+=lift*curve.x*vec3(1.,.57,.133)*(ring*irisShine*(.21+.055*catchLight)+.063*inner+.028*exp(-abs(q-.176)*46.));
          c+=amber*.048*fade.y*exp(-abs(r-(1.-fade.y)*1.1)*29.);
        }

        bool labRack=glass.x>1.5;
        if(f>328.&&f<432.&&curve.z==0.){
          float pulse=smoothstep(328.,348.,f)*(1.-smoothstep(405.,432.,f));
          float hot=smoothstep(345.,367.,f)*(1.-smoothstep(371.,390.,f));
          float blur=(1.-smoothstep(375.,387.,f))*pulse;
          float a=labRack?1.:.243;
          if(blur>.001){
            vec3 broad=vec3(0.);
            vec2 s=vec2(0.,1.),q=vec2(.80901699,.58778525);
            vec2 d0=vec2(textureSize(sharp,0));
            vec2 step0=vec2(d0.y/d0.x,1.)*(.0015+.0116*blur)*curve.w*.69;
            for(int j=0;j<10;j++){
              vec2 offset=s*step0;
              broad+=.06*texture(glow,uv+offset).rgb;
              broad+=.04*texture(glow,uv+offset*.59).rgb;
              s=vec2(s.x*q.x-s.y*q.y,s.x*q.y+s.y*q.x);
            }
            vec3 defocus=broad*5.;
            defocus=defocus*(.88+look.y*.66)/(1.+.21*defocus.r)+.589*haze+.61*dust;
            defocus+=pow(max(vec3(0.),defocus),vec3(2.))*.458;
            c=mix(c,defocus+vec3(1.,.263,.03)*(.09*inner+.049*dust.r),blur*a*.93);
          }
          c*=mix(vec3(1.),vec3(1.06,.847,.73)*(.97+.31*hot),pulse);
          c+=pulse*vec3(1.,.446,.083)*(.19+hot*.235)*exp(-7.2*length(p-vec2(.019,.156)));
          if(labRack){
            c*=.017+.72*smoothstep(342.,355.,f)+.316*smoothstep(349.,366.,f);
            c.gb*=mix(vec2(.64,.48),vec2(1.),smoothstep(351.,384.,f));
          }
        }
        float front=abs(r-(.065+1.75*speechEcho.x));
        c*=1.+speechEcho.y*1.37*exp(-front*12.);

        c += vec3(1.,.54,.142)*fade.x*(.6*exp(-r*10.) + .09*exp(-abs(r-.27-.26*fade.x)*38.));
        c*=look.x;
        c*=1.-smoothstep(.92,1.,max(abs(uv.x-.5),abs(uv.y-.5))*2.)*fade.w;
        if(curve.z<0.)c=vec3(0.);
        float L=max(0.,c.r);
        vec3 h=c/max(.0001,L);
        float alpha=pow(1.-exp(-1.38*L),curve.y);

        float opening=1.-smoothstep(.13,1.59,L);
        alpha*=1.-clearAmt*(.046+.411*opening);
        float shoulder=smoothstep(.15,1.85,L);
        float warmth=clamp(.051+.48*alpha+.239*shoulder+.74*(h.g-.55),0.,1.);
        vec3 calibrated=mix(baseTone,highTone,warmth);
        vec3 tint=mix(vec3(1.,clamp(h.g+.041,.224,.871),clamp(h.b,.026,.38)),calibrated,look.w);
        tint=mix(tint,vec3(1.,.87,.417),smoothstep(1.34,4.8,L)*.72);
        tint=mix(tint,vec3(1.,.963,.812),smoothstep(4.9,9.7,L)*.65);
        vec3 rgb=tint*alpha;
        return vec4(rgb,clamp(max(alpha,max(rgb.r,max(rgb.g,rgb.b))),0.,1.));
      }

      vec4 exposeOnPaper(vec4 ink,vec3 sharpLight,vec3 softLight){
        if(!paper||ink.a<.0001)return ink;
        float t=clamp(ink.a,0.,1.);
        float fine=smoothstep(.012,.59,sharpLight.r/(.04+softLight.r));
        float a=mix(t*.77,1.-pow(1.-t,2.52),fine)*smoothstep(.0,.02,t);
        vec3 copper=mix(vec3(.65,.259,.052),vec3(.86,.36,.019),smoothstep(.04,.78,t));
        vec3 gold=mix(copper,vec3(1.,.66,.09),smoothstep(.22,1.43,sharpLight.r));
        gold=mix(gold,vec3(1.,.947,.767),smoothstep(1.28,3.45,sharpLight.r));
        vec3 shade=mix(vec3(.984,.604,.173),gold,fine);
        return vec4(shade*a,a);
      }

      void main(){
        vec2 p=(uv-.5)*v.xy;
        float r=length(p);
        vec2 centered=p-vec2(0.,axis.w);
        float radial=length(vec3(centered,dot(centered,axis.xy)/max(.04,axis.z)));
        vec3 core=texture(sharp,uv).rgb*5.;
        vec3 bloom=texture(glow,uv).rgb*5.;
        if(glass.x>.5){
          frag=exposeOnPaper(develop(p,core,bloom),core,bloom);
          if(hasPlane){vec4 layer=texture(planeMap,vec2(uv.x,1.-uv.y));layer.rgb*=look.x;frag+=layer*(1.-frag);}
          return;
        }
        vec3 hot=mix(vec3(1.,.368,.055),vec3(1.,.52,.10),v.z);
        hot=mix(hot,vec3(1.,.32,.04),fade.z);
        float exposure=mix(.84,1.07,smoothstep(.105,.45,r));
        float halo=.008*exp(-24.*abs(r-1.));
        float center=.117*exp(-5.*r)+.027*exp(-abs(p.y)*108.-abs(p.x)*3.);

        vec3 haze=bloom/(1.+bloom.r*1.75);
        halo+=.010*exp(-4.4*abs(r-.61));
        halo*=smoothstep(.01,.28,core.r+bloom.r);
        vec3 c=core*1.12*exposure+haze*(1.36+.49*smoothstep(.14,.53,r))*look.y+hot*(center+halo)*look.z;
        c+=vec3(1.,.69,.19)*exp(-abs(radial-.096*curve.w)*48.)*.124*curve.x;
        c+=.018*hot*fade.y*exp(-abs(r-(1.-fade.y)*1.22)*31.);
        float aperture=radial*(1.+.14*pump)/max(.01,curve.w);
        c+=vec3(.14,.089,.019)*pump*exp(-14.*radial);
        c*=mix(.135+.115*pump,1.,smoothstep(.040,.085,aperture));
        c+=vec3(.041,.017,.003)*exp(-r*9.)*curve.x;
        c*=1.-smoothstep(2.3,2.6,r);
        c*=1.-smoothstep(.85,1.,max(abs(uv.x-.5),abs(uv.y-.5))*2.)*fade.w;
        if(curve.z>0.)c=core*1.12*exposure+haze*1.42*look.y;
        if(ignite<1.){

          float pin=1.-smoothstep(.135,.47,ignite);
          float surge=sin(3.14159265*smoothstep(.0,.41,ignite));
          float waist=.018+.024*surge;
          float spark=1.62*exp(-dot(p,p)/(waist*waist))+.23*exp(-8.*r/(.42+surge));
          float ray=exp(-abs(p.y)*192.-abs(p.x)*5.8/(.48+surge));
          float sweep=exp(-16.*abs(r-(ignite-.067)*1.62));
          c*=smoothstep(.085,.50,ignite)+.21*sweep*smoothstep(.17,.31,ignite)*(1.-smoothstep(.8,1.,ignite));
          c+=vec3(1.,.55,.129)*pin*(spark+(.47+.49*surge)*ray);
        }
        if(curve.z<0.)c=vec3(0.);
        c*=look.x; c/=1.+.28*max(0.,c.r-1.08);float L=c.r;
        float a=1.-exp(-1.75*L);
        vec3 hue=c/max(.0001,L);
        float shoulder=smoothstep(.07,1.34,L);
        vec3 tint=vec3(1.,clamp(hue.g*1.035+.039,.30,.813),clamp(hue.b,.035,.423));
        tint=mix(tint,vec3(1.,.796,.30),shoulder*.72);
        tint=mix(tint,vec3(1.,.882,.564),smoothstep(1.05,3.62,L)*.92);
        float warmth=clamp(.62*pow(max(.001,a),1.75)+.32*smoothstep(1.5,3.9,L)+.63*(hue.g-.55),0.,1.);
        vec3 film=mix(baseTone,highTone,warmth);
        tint=mix(tint,film,look.w);
        a=pow(max(0.,a),curve.y);
        vec3 lit=tint*a;
        frag=exposeOnPaper(vec4(lit,clamp(max(a,max(lit.r,max(lit.g,lit.b))),0.,1.)),core,bloom);
        if(hasPlane){
          vec4 layer=texture(planeMap,vec2(uv.x,1.-uv.y));
          layer.rgb*=look.x;
          frag=frag+layer*(1.-frag);
        }
      }`);

    function mesh(instanced=false){
      const vao=gl.createVertexArray(),buffer=gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      for(const [id,size,offset] of [[0,3,0],[1,4,3],[2,1,7],[3,3,8],[4,4,11]]){
       if(!instanced&&id>2)continue;
       gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,size,gl.FLOAT,false,instanced?64:32,offset*4);
       if(instanced)gl.vertexAttribDivisor(id,1);
      }
      gl.bindVertexArray(null);
      return {vao,buffer,count:0}
    }
    const wire=mesh(),dots=mesh(),film=mesh(),strong=mesh(true);
    const lookup=gl.createTexture(),data=new Float32Array(32*keys.length);
    gl.bindTexture(gl.TEXTURE_2D,lookup);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    const mixState=mixer();
    let actualVertices=0;

    const familyOf=(v,id)=>v>=23?2:v>22.965?6:v>22.79?5:
      v>=22?(id<0?8:4):v>=21?(id<0?7:3):1;
    function indexParts(m,part){
      m.spans=[];m.active=[];
      for(let a=0,b;a<m.count;a=b){
        const k=part[a*8+7];b=a+1;
        while(b<m.count&&part[b*8+7]===k&&familyOf(part[b*8+3],part[b*8+4])===familyOf(part[a*8+3],part[a*8+4]))b++;
        const v=part[a*8+3],family=familyOf(v,part[a*8+4]);
        m.spans.push({k,a,b,family})
      }
    }
    let families=0,currentModel=0;
    function refreshRanges(){
      actualVertices=0;
      families=0;
      for(const m of [wire,dots,film,strong]){
        m.active.length=0;
        for(const {k,a,b,family} of m.spans){
          if(!mixState.values[k])continue;
          const prev=m.active.at(-1);
          families|=1<<family;
          if(prev&&prev.b===a&&prev.family===family)prev.b=b;else m.active.push({a,b,family});
          actualVertices+=b-a
        }
      }
      notify({units:0,vertices:actualVertices})
    }
    function submit(m,kind){
      if(!m.active.length)return;
      gl.bindVertexArray(m.vao);
      for(const {a,b,family} of m.active){if(family!==currentModel)continue;
        if(m!==strong){gl.drawArrays(kind,a,b-a);continue}

        if(m.offset!==a){
          gl.bindBuffer(gl.ARRAY_BUFFER,m.buffer);
          for(const [i,n,start] of [[0,3,0],[1,4,3],[2,1,7],[3,3,8],[4,4,11]])gl.vertexAttribPointer(i,n,gl.FLOAT,false,64,a*32+start*4);
          m.offset=a
        }
        gl.drawArraysInstanced(kind,0,4,(b-a)/2)
      }
    }

    let mixed;
    function applyStyle(seconds){
      mixed=mixState.tick(phase,seconds);
      const g=project.global;
      if(generation!==meshRev){
        const scene=buildMesh(project,solo);
        [wire,dots,film,strong].forEach((m,i)=>{
          gl.bindBuffer(gl.ARRAY_BUFFER,m.buffer);
          gl.bufferData(gl.ARRAY_BUFFER,scene.parts[i],gl.DYNAMIC_DRAW);m.count=scene.parts[i].length/8;indexParts(m,scene.parts[i]);
        });
        generation=meshRev;
        mixed.redraw=true;
      }
      if(mixed.redraw)refreshRanges();
      gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,lookup);
      if(appearance!==lookRev||mixed.changed){
        let r=0;
        for(const id of keys){
          const p=project.layers[id],rad=Math.PI/180;
          data.set([p.radius,p.width,p.height,p.gain*mixState.values[r/32],p.tilt*rad,p.yaw*rad,p.roll*rad,p.drift*rad,
            p.relief,p.frequency,p.breathe,p.pulse,p.weight,p.dots,p.points,p.panels,
            p.x,p.y,p.offset,igniteAt[r/32],p.ink,p.hue,p.penGlow??1,p.shake*rad,
            p.src==='r1'?1:p.src==='r2'?2:0,p.rate,p.cascade??0,p.foil??(id==='arm'?1:0),
            (cineBow(p.src)?p.span:0)*rad,p.angle*rad,solo?1:0,p.tremor??1],r);r+=32;
        }
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,8,keys.length,0,gl.RGBA,gl.FLOAT,data);
        appearance=lookRev;
      }

    }
    const drive=activity(),plan=choreographer();
    let orbitA=-.36,orbitB=.63;
    const drift={x:0,y:0,z:0,h:0,tx:0,ty:0,tz:0,th:0};
    let previousStage=-3;
    function ribbonFollow(k,goal,seconds,snap){
      const a=1-Math.exp(-seconds*(k==='h'?10:4.2));
      const q='t'+k;
      drift[q]=snap?goal:drift[q]+(goal-drift[q])*a;
      drift[k]=snap?goal:drift[k]+(drift[q]-drift[k])*a
    }
    const motion={age:0,resp:0,dwell:0,azimuth:0,elevation:0,gimbalX:0,gimbalY:0,
      bearing:.9,heading:0,queued:0,destination:0,nSent:1e12,nBack:1e12,nChunks:1e12,lastScene:-1,
      packet:0,front:0,pressure:0,flight:1,strength:0,reverse:false,period:1,
      iris:0,motor:1,run:1,demand:0,torque:0,pace:.92,beatHz:.13,beat:0,travel:0,angle:.16,pitch:0,clock:0,turn:.16,flip:.13};
    const basis=new Float32Array(9),bandBasis=new Float32Array(9);
    const locations=(p,names)=>Object.fromEntries(names.split(' ').map(x=>[x,gl.getUniformLocation(p,x)]));
    const fieldKeys='reel[0] vane[0] horizons[0] intent ignite ribbon sweep tableTex sceneParams lighting strips resolution u e size aim standby materialFade form routes axis levels[0] lanes[0] motion grainPhase beatPhase collar rings bandRotation bandFace',B=locations(blur,'scatter shift img'),C=locations(composite,'paper speechEcho scatterMap glass transmission ignite planeMap hasPlane sharp glow v fade axis pump look curve baseTone highTone');
    const familiesGL=new Map();
    const materialJobs=new Map();
    const deferred=parallel&&host===self;
    const warmup=[1,3,4,7,8,5,6],released=new Float64Array(9);
    let warming=0;
    function prepared(key){
      if(familiesGL.has(key))return true;
      const job=materialJobs.get(key);
      return !!job&&(!deferred||gl.getProgramParameter(job.prog,parallel.COMPLETION_STATUS_KHR))
    }
    function issueModel(key){
      if(familiesGL.has(key)||materialJobs.has(key))return;
      const ring=key===3||key===7?1:key===4||key===8?2:0, model=ring?1:key;
      const code=vertexSource.replace('#version 300 es','#version 300 es\n#define MODEL '+model+'\n#define RING '+ring+'\n#define REVERSE '+(key>6?'true':'false'));
      materialJobs.set(key,issueProgram(code,fieldFragment));
    }
    function bindModel(key){
      if(!familiesGL.has(key)){
        const job=materialJobs.get(key);
        materialJobs.delete(key);
        const shaderProgram=finishProgram(job);
        familiesGL.set(key,{shaderProgram,F:locations(shaderProgram,fieldKeys)});
      }
      const {shaderProgram,F}=familiesGL.get(key);
      gl.useProgram(shaderProgram);
      currentModel=key;
      return F
    }
    gl.useProgram(composite);gl.uniform1i(C.glow,1);
    const makeTarget=()=>({tex:gl.createTexture(),fb:gl.createFramebuffer()});
    const scene=makeTarget(),xBlur=makeTarget(),bloom=makeTarget();
    const wideX=makeTarget(),wideY=makeTarget(),cuePack=new Float32Array(108),vanePack=new Float32Array(12*vaneTracks.length),irisPack=new Float32Array(4*shutterRows);
    function resize(target,w,h){
      target.w=w;target.h=h;
      gl.bindTexture(gl.TEXTURE_2D,target.tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.bindFramebuffer(gl.FRAMEBUFFER,target.fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,target.tex,0);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Render surface unavailable');
    }
    function bind(buf){
      gl.bindFramebuffer(gl.FRAMEBUFFER,buf?.fb??null);
      gl.viewport(0,0,buf?.w||width,buf?.h||height);
    }
    function pass(source,target,x,y){
      bind(target);
      gl.bindTexture(gl.TEXTURE_2D,source.tex);
      gl.uniform1f(B.scatter,project.global.cinema&&x!==0?1:0);gl.uniform2f(B.shift,x,y);gl.drawArrays(gl.TRIANGLES,0,3);

    }
    let tiltX=0,tiltY=0,dirty=true,contact=0;
    let thought=0,script=0,waiting=0,opening=0,zoom=0;
    function safeDraw(now){
      try{draw(now)}catch(err){console.error(err);if(!disposed)notify({error:String(err)})}
    }
    const queue=()=>{if(!disposed&&!frame&&!phase.away)frame=host.requestAnimationFrame(safeDraw)};
    function draw(now){
      frame=0;
      if(disposed||phase.away||!phase.size)return;
      const g=project.global;
      const resting=phase.still;
      if(resting||phase.frozen||phase.snapshot||phase.reduced)ignition=1;
      if(g.cinema)ignition=1;
      if(phase.lab)dirty=true;
      if(!dirty&&resting)return;
      const quiet=ignition===1&&phase.slow&&incoming<.03&&contact<.05&&failed<.03;
      if(!dirty && now-last<(quiet?(phase.reduced?89:61):quality<.7?31:19)){queue();return}

      if(pending){
        if(!phase.frozen&&!phase.snapshot&&gl.clientWaitSync(pending,0,0)===gl.TIMEOUT_EXPIRED&&waits++<6){queue();return}
        gl.deleteSync(pending);pending=null;waits=0;
      }
      const elapsed=prev&&!resting&&!phase.frozen?clamp((now-prev)/1000,0,.22):0;
      const seconds=Math.min(.1,elapsed);

      if(ignition<1)ignition=Math.min(1,ignition+seconds/1.32);

      const pace=phase.velocity??1, hz=phase.beats??.22;
      const sleepTarget=phase.scene===0&&phase.slow?1:0;
      if(motion.calm==null)motion.calm=sleepTarget;
      if(!resting)motion.calm+=(sleepTarget-motion.calm)*(1-Math.exp(-seconds*(sleepTarget?2.3:7.8)));
      const calm=motion.calm;
      const driftControl=plan.advance(elapsed,phase,calm);
      if(!resting&&!phase.frozen)motion.breath=(motion.breath||0)+seconds*(phase.reduced?.66:.93);
      const breath=Math.sin(motion.breath||0)*calm;
      if(!resting&&!phase.frozen){
        const advance=elapsed*calm*driftControl.restRate*(phase.reduced?.173:.222);
        motion.idleAngle=((motion.idleAngle||0)+advance)%(8*Math.PI);
      }
      const idleAngle=motion.idleAngle||0;
      const damping=phase.slow&&phase.reduced?.08:1-.69*calm;
      const dt=Math.min(.095,elapsed)*g.tempo*mixState.style[1]*damping*driftControl.speed;
      if(!resting&&dt>0){
        motion.pace+=(pace-motion.pace)*(1-Math.exp(-seconds*(pace>motion.pace?5.6:3.3)));
        motion.beatHz+=(hz-motion.beatHz)*(1-Math.exp(-seconds*(hz>motion.beatHz?8.1:4.3)));
        motion.beat+=dt*6.2831853*motion.beatHz;
      }
      const body=dt*(.46+.54*motion.pace);
      prev=last=now;
      if(!measure||quiet||ignition<1){measure=now;frames=0}
      if(!quiet&&!resting&&now-measure>=1400){
        const fps=frames*1000/(now-measure);
        if(!phase.lab&&fps<26&&quality>.69)quality=Math.max(.65,quality*(fps<28?.78:.89));
        notify({fps:Math.round(fps),edge:width});
        measure=now;frames=0;
      }
      frames++;dirty=false;
      const edge=phase.fullStill?2160:Math.max(80,Math.round(Math.min(g.quality,phase.size)*quality));
      const wide=Math.max(1,Math.round(edge*Math.min(1.92,phase.ratio)));
      if(edge!==height||wide!==width){
        canvas.width=width=wide;canvas.height=height=edge;
        resize(scene,width,height);
        const b=Math.ceil(edge/3);
        resize(xBlur,Math.ceil(wide/3),b);resize(bloom,Math.ceil(wide/3),b);
      }
      const snap=first||resting||phase.frozen;
      const ease=snap?1:1-Math.exp(-seconds*3.65);
      heat+=(phase.heat-heat)*ease;
      work+=(phase.work-work)*ease;
      textFlow+=(phase.textFlow-textFlow)*ease;
      const follow=snap?1:1-Math.exp(-seconds*3.35);
      thought+=(phase.thought-thought)*follow;
      script+=(phase.script-script)*follow;
      waiting+=(phase.waiting-waiting)*follow;
      opening+=(phase.opening-opening)*follow;
      zoom+=((phase.zoom?1:0)-zoom)*follow;
      tiltX+=(phase.x-tiltX)*ease;
      tiltY+=(phase.y-tiltY)*ease;
      const preview=project.plan.mode!=='auto'&&project.plan.mode!=='all';
      const stage=preview?stageIndex(phase):phase.scene;
      ribbonFollow('x',preview?+(stage===1):phase.thought,seconds,snap);
      ribbonFollow('y',preview?+(stage===3):phase.textFlow,seconds,snap);
      ribbonFollow('z',preview?+(stage===2):phase.script,seconds,snap);
      ribbonFollow('h',phase.hit||0,seconds,snap);
      if(!resting){
        grainPhase=(grainPhase+body*(.58+.42*motion.motor)*g.flow*(.39+.17*drift.y));

        drive.tick(dt,phase);
        const lift=drive.levels[1];
        conduct(motion,dt,phase,heat,thought,work,textFlow,waiting,lift);
        advanceBand(motion,body*motion.run,thought,work,textFlow,heat,waiting,incoming);

        orbitA+=body*motion.motor*(.16+.09*Math.sin(.45*starTime)+.27*thought+.23*heat+.33*lift);
        orbitB-=body*(.68+.32*motion.run)*(.14+.11*thought+.24*script+.18*textFlow+.28*lift);
        starTime+=body*(.72+.28*motion.motor)*(.59-.22*waiting+heat*.43+thought*.22+work*.34);
        incoming*=Math.exp(-dt*3.0);flash*=Math.exp(-dt*3.7);
        failed*=Math.exp(-dt*2.7);contact*=Math.exp(-dt*3.3);
      }

      const target=phase.voice||0, beat=phase.syllable||0;
      motion.voice=(motion.voice||0)+(target-(motion.voice||0))*(1-Math.exp(-seconds*(target>(motion.voice||0)?26:8.5)));
      motion.ring=Math.max((motion.ring||0)*Math.exp(-seconds*3.3),beat);
      const voice=motion.voice;
      const q0=motion.reelTick??146,local=cineFrame(q0);
      if(phase.slow){
        const exposure=clamp(Math.min((local-82)/7,(114-local)/7),0,1);
        const free=.61+.27*work+.23*textFlow+.22*thought+.23*voice;
        const coast=free*(1-exposure)+exposure/Math.max(.1,mixState.style[1]*g.tempo);
        motion.reelTick=q0+dt*cineFPS*coast*(1-calm);
      }else{
        motion.reelTick=q0+workingFrames(local,elapsed*g.tempo*driftControl.speed);
      }

      motion.echoAge=(motion.echoAge??1)+seconds;
      if(beat>.135&&motion.echoAge>.26){motion.echoLevel=Math.min(1,beat*1.45);motion.echoAge=0}
      const count=motion.reelTick+(phase.reduced?0:breath*.83),locked=phase.studying,time=count/cineFPS;
      const testPose=null;
      const charge=locked?.4:Math.min(1,.46*heat+.26*thought+.68*work+.54*textFlow);
      scorePack(cuePack,count,g.cinema,testPose,Math.min(1,charge+voice*.77),locked?0:Math.max(incoming,flash,contact,failed,motion.ring),stage,locked);
      if(!locked)plan.vary(cuePack,calm);
      bind(scene);
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      applyStyle(seconds);cuePack.set(mixState.cue,48);
      if(motion.detailClock==null||locked||phase.frozen||count<.001||!g.cinema)motion.detailClock=time;
      else if(!phase.frozen)motion.detailClock+=Math.max(-.1,Math.min(.17,time-(motion.detailPrev??time)))*
        (mixState.style[1]/.98);
      motion.detailPrev=time;
      cuePack[62]=locked?time:motion.detailClock;
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
      if(previousStage!==mixState.stage){previousStage=mixState.stage;notify({stage:previousStage})}
      const ax=tiltX+.065*Math.cos(starTime*.44),ay=tiltY+.047*Math.sin(starTime*.35);
      const rotatedZ=bandBasis[6]*Math.sin(ax)+bandBasis[8]*Math.cos(ax);
      const yaw=.55*Math.sin(tiltX)+.065*Math.cos(starTime*.44)+motion.gimbalX;
      const pan=yaw+.17*Math.sin(starTime*.8);
      const pitch=.52*Math.sin(tiltY)+.047*Math.sin(starTime*.35)+motion.gimbalY;
      const nx=-Math.sin(pan),ny=-Math.cos(pan)*Math.sin(pitch);
      const nz=Math.abs(Math.cos(pan)*Math.cos(pitch)),rise=0;
      const scale=(.745+.37*zoom)*(phase.reduced?1:1+.006*breath)*g.scale*(phase.camera||1)*(1.+voice*.036)*Math.min(1,width/height*(g.cinema?.902:1)),sx=scale*height/width,px=Math.min(g.cinema?4.5:1.88,height/538*(1+.29*zoom));
      if(deferred){
        if(first)issueModel(2);
        else if(warming<warmup.length)issueModel(warmup[warming++]);
        if(!prepared(2)){
          dirty=true;prev=last=0;measure=frames=0;gl.flush();queue();return;
        }
      }else{
        for(let key=0;key<=8;key++)if(families&(1<<key))issueModel(key);
      }
      for(let family=0;family<=8;family++){
        if(!(families&(1<<family))||!prepared(family))continue;
        const F=bindModel(family);
        if(!released[family])released[family]=now;
        const ramp=deferred&&family!==2?clamp((now-released[family])/285,0,1):1;
        gl.uniform1f(F.materialFade,ramp*ramp*(3-2*ramp));
      gl.uniform1i(F.tableTex,2);gl.activeTexture(gl.TEXTURE0);
      gl.uniform4f(F.sceneParams,g.perspective,g.aperture*(1+(phase.studying?0:motion.iris)-.37*voice),g.depth,g.signal);
      gl.uniform4f(F.lighting,g.faces,g.dots,g.thickness,g.grain*mixState.style[0]);
      gl.uniform2f(F.resolution,width,height);
      gl.uniform4fv(F['reel[0]'],cuePack);
      if(F['vane[0]'])gl.uniform4fv(F['vane[0]'],vaneSample(vanePack,cuePack[1]));
      if(F['horizons[0]']){outerScore(irisPack,cuePack);gl.uniform4fv(F['horizons[0]'],irisPack)}
      gl.uniform4f(F.u,starTime,heat,Math.max(work,.42*contact,.72*incoming),textFlow);
      gl.uniform4f(F.e,incoming,flash,Math.max(phase.fault,failed),phase.calls);
      gl.uniform2f(F.aim,tiltX+(phase.reduced?0:.018*breath),tiltY+(phase.reduced?0:.009*calm*Math.sin(.68*(motion.breath||0))));
      if(F.standby)gl.uniform3f(F.standby,.16*Math.sin(idleAngle)+driftControl.yaw,.111*(1-Math.cos(idleAngle))+driftControl.pitch,idleAngle);
      gl.uniform1f(F.grainPhase,grainPhase);
      gl.uniform1f(F.beatPhase,motion.beat);
      gl.uniform1f(F.ignite,ignition);
      gl.uniform4f(F.ribbon,drift.x,drift.y,drift.z,drift.h);
      gl.uniformMatrix3fv(F.bandRotation,false,bandFrame(motion.angle,bandBasis,motion.pitch));

      gl.uniform1f(F.bandFace,Math.abs(bandBasis[7]*Math.sin(ay)+rotatedZ*Math.cos(ay)));
      gl.uniformMatrix3fv(F.rings,false,ringFrame(starTime,tiltX,tiltY,thought,script,basis));
      gl.uniform2f(F.collar,yaw,pitch);
      gl.uniform4f(F.intent,motion.iris,motion.front,motion.packet,motion.heading);
      gl.uniform4f(F.axis,nx,ny,nz,rise);
      gl.uniform4f(F.form,thought,script,waiting,opening);
      gl.uniform2f(F.routes,phase.route,phase.reply);
      gl.uniform1fv(F['levels[0]'],drive.levels);
      gl.uniform4fv(F['lanes[0]'],drive.lanes);
      gl.uniform4f(F.motion,orbitA,orbitB,drive.arm,drive.bank);
      const travel=[motion.travel,motion.angle-.16,motion.pitch];
      gl.uniform4f(F.sweep,travel[0],travel[1],travel[2],1);
      if(locked){
        gl.uniform4f(F.u,time,.32,.04,.0);gl.uniform4f(F.e,0,0,0,0);
        gl.uniform4f(F.motion,.17*time,-.21*time,0,0);gl.uniform1f(F.grainPhase,.23*time);
        gl.uniform1f(F.beatPhase,1.7*time);
      }

      gl.uniform4f(F.size,sx,scale,px,-1);
      submit(film,gl.TRIANGLES);
      gl.uniform4f(F.size,sx,scale,px,0);
      submit(wire,gl.LINES);
      if(strong.active.length){
        gl.uniform1i(F.strips,1);gl.bindVertexArray(strong.vao);
        submit(strong,gl.TRIANGLE_STRIP);
        gl.uniform1i(F.strips,0);
      }
      gl.uniform4f(F.size,sx,scale,px,1);
      submit(dots,gl.POINTS);
      }
      gl.bindVertexArray(null);
      gl.disable(gl.BLEND);gl.useProgram(blur);
      const lightWidth=g.cinema?Math.max(3,2.78*height/1150):3;pass(scene,xBlur,lightWidth/width,0);pass(xBlur,bloom,0,lightWidth/height);
      if(g.cinema){
        const x=Math.ceil(width/9),y=Math.ceil(height/9);
        if(wideX.w!==x||wideX.h!==y){resize(wideX,x,y);resize(wideY,x,y)}
        pass(bloom,wideX,lightWidth*3.4/width,0);pass(wideX,wideY,0,lightWidth*3.4/height);
      }
      bind(null);gl.useProgram(composite);
      gl.bindTexture(gl.TEXTURE_2D,scene.tex);
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,bloom.tex);gl.activeTexture(gl.TEXTURE0);
      gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,g.cinema?wideY.tex:bloom.tex);gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(C.scatterMap,4);gl.uniform4f(C.glass,g.cinema?(phase.rack?2:1):0,cuePack[28],time,cuePack[1]);
      gl.uniform1f(C.transmission,g.cinema?g.transmission:0);
      gl.uniform1i(C.paper,phase.light?1:0);
      const noData=!actualVertices;
      const [pt,velocity,warm,light,bloomGain]=mixState.style;
      gl.uniform4f(C.look,g.brightness*light*(1+.32*voice+.067*breath),g.glow*bloomGain*(1+.26*voice+.082*breath),solo?0:g.veil,g.warmth);
      gl.uniform4f(C.curve,solo?0:g.focus,g.contrast,noData?-1:solo?1:0,g.aperture*(1+(locked?0:motion.iris)-.37*voice));
      const tone=(color,factor)=>{const rgb=rgb6(color);rgb[1]=Math.min(.91,rgb[1]*Math.exp(warm*factor));rgb[2]=Math.min(.83,rgb[2]*Math.exp(warm*1.3));return rgb};
      gl.uniform3fv(C.baseTone,tone(g.base,1.4));gl.uniform3fv(C.highTone,tone(g.peak,.77));
      gl.uniform1i(C.hasPlane,0);gl.uniform1i(C.planeMap,0);
      gl.uniform4f(C.axis,nx,ny,nz,rise);
      gl.uniform1f(C.ignite,ignition);
      gl.uniform1f(C.pump,.33*drive.levels[0]+.39*drive.levels[1]+.28*drive.levels[2]);
      gl.uniform4f(C.v,2/sx,2/scale,textFlow*.64,heat);
      gl.uniform2f(C.speechEcho,Math.min(.86,motion.echoAge),(motion.echoLevel||0)*Math.max(0,1-motion.echoAge/.72));
      gl.uniform4f(C.fade,voice,locked?0:Math.max(flash,motion.ring),Math.max(phase.fault,failed),zoom);
      gl.drawArrays(gl.TRIANGLES,0,3);
      if(!resting)pending=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
      if(phase.lab)notify({drawn:true});if(first){first=false;notify({ready:true,vertices:actualVertices})}
      if(!lit&&ignition>=.142){lit=true;notify({lit:true})}
      if(!resting)queue();
    }
    function update(s){
      if(disposed)return;
      drive.accept(phase,s);
      const change=s.turn===phase.turn&&s.serial>=phase.serial&&!s.still&&!phase.still;
      if(change){
        if(s.sent>phase.sent){contact=.76;flash=.48}
        if(s.back>phase.back){incoming=.66;flash=.61}
        if(s.errors>phase.errors){failed=.75;flash=.48}
        if(s.serial>phase.serial&&s.heat>0)flash=Math.min(.64,flash+.057);
      }else if(s.still||s.turn!==phase.turn||s.serial<phase.serial){
        contact=flash=incoming=failed=0;
      }
      const restart=phase.still!==s.still||phase.away!==s.away||phase.slow!==s.slow;
      if(restart){measure=frames=0;if(phase.still!==s.still||phase.away!==s.away)prev=0}
      dirty=dirty||restart||phase.scene!==s.scene||phase.zoom!==s.zoom||phase.size!==s.size||phase.ratio!==s.ratio||phase.light!==s.light||phase.fault!==s.fault||phase.turn!==s.turn;
      if(poseNext){
        ({starTime,orbitA,orbitB,grainPhase,contact,incoming,flash,failed}=poseNext);
        Object.assign(motion,poseNext.motion);drive.setState(poseNext.activity);poseNext=null
      }
      phase=s;
      if(s.away||s.still&&!dirty){
        if(frame)host.cancelAnimationFrame(frame);
        frame=0;return;
      }
      queue();
    }
    function stop(){
      if(disposed)return;
      disposed=true;
      if(frame)host.cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    canvas.addEventListener('webglcontextlost',()=>{if(!disposed)notify({error:'Context lost'})});
    let poseNext=null;
    function pose(){return {starTime,orbitA,orbitB,grainPhase,contact,incoming,flash,failed,motion:{...motion},activity:drive.getState()}}
    return {update,stop,pose,restore(d){poseNext=d}};
  }

 if(typeof expose==='function')return expose({render,buildMesh,project});
 let scene;
 const notify=m=>self.postMessage(m);
 self.onmessage=({data})=>{
  try{
    if(data.canvas){
      scene=render(data.canvas,notify,self);
    }else if(data.stop){
      scene?.stop();self.close();
    }else if(data.frame)scene?.update(data.frame);
  }catch(err){notify({error:String(err)})}
 };
}
