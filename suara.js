// Efek suara (dibuat langsung oleh browser, tanpa file audio) + efek heal
(()=>{
const VOLUME=.5; // 0 sampai 1
let ac;
const siap=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume()};
addEventListener('keydown',siap,true);addEventListener('pointerdown',siap,true);
function nada(jenis,dari,ke,lama,keras=1,tunda=0){
 if(!ac)return;
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+tunda;
 o.type=jenis;o.frequency.setValueAtTime(dari,t);o.frequency.exponentialRampToValueAtTime(ke,t+lama);
 g.gain.setValueAtTime(VOLUME*keras,t);g.gain.exponentialRampToValueAtTime(.001,t+lama);
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+lama);
}
const SFX={
 pukul:()=>{nada('square',180,40,.12,.6);nada('sawtooth',90,30,.16,.5)},
 tangkis:()=>nada('triangle',900,500,.08,.6),
 dodge:()=>nada('sine',300,1200,.18,.4),
 ulti:()=>{nada('sawtooth',80,900,.8,.5);nada('square',40,450,.8,.3)},
 ko:()=>{nada('sawtooth',400,40,1.1,.7);nada('square',120,30,1.1,.5)},
 heal:()=>[523,659,784,1047].forEach((n,i)=>nada('sine',n,n,.22,.35,i*.07))
};

let butir=[];
const updLama=upd,drawLama=draw;
upd=function(dt){
 const game=G,st=G.st,cin=G.cin,ko=G.ko>0,awal=G.p.map(f=>({hp:f.hp,dg:f.dg>0}));
 updLama(dt);
 if(G!==game)return;
 if(G.cin&&!cin)SFX.ulti();
 if(G.ko>0&&!ko)SFX.ko();
 butir.forEach(b=>{b.t+=dt;b.y-=60*dt});butir=butir.filter(b=>b.t<.9);
 G.p.forEach((f,i)=>{
  const beda=f.hp-awal[i].hp;
  f.jedaHeal=Math.max(0,(f.jedaHeal||0)-dt);
  f.sedangHeal=Math.max(0,(f.sedangHeal||0)-dt);
  if(st!='fight')return;
  if(f.dg>0&&!awal[i].dg)SFX.dodge();
  if(beda<-3)(f.blk?SFX.tangkis:SFX.pukul)();
  if(beda>.05){
   f.sedangHeal=.3;f.totalHeal=(f.totalHeal||0)+beda;
   if(f.jedaHeal<=0){
    f.jedaHeal=1;SFX.heal();
    butir.push({x:f.x,y:f.y-170,t:0,s:'+'+Math.max(1,Math.round(f.totalHeal))+' HP',u:24});f.totalHeal=0;
   }
   if(Math.random()<dt*14)butir.push({x:f.x+(Math.random()-.5)*90,y:f.y-Math.random()*110,t:0,s:'+',u:18+Math.random()*14});
  }
 });
};
draw=function(){
 drawLama();
 if(G.st=='intro'||G.cin){return}
 x.save();x.setTransform(2,0,0,2,0,0);x.textAlign='center';
 G.p.forEach(f=>{
  if(!(f.sedangHeal>0))return;
  const g=x.createRadialGradient(f.x,f.y-70,10,f.x,f.y-70,100);
  g.addColorStop(0,'rgba(80,255,140,.4)');g.addColorStop(1,'rgba(80,255,140,0)');
  x.fillStyle=g;x.fillRect(f.x-100,f.y-170,200,200);
 });
 butir.forEach(b=>{
  x.globalAlpha=Math.max(0,1-b.t/.9);x.font='900 '+b.u+'px sans-serif';x.lineWidth=4;x.strokeStyle='#063';
  x.strokeText(b.s,b.x,b.y);x.fillStyle='#6dff9c';x.fillText(b.s,b.x,b.y);
 });
 x.restore();
};
})();
