import * as T from 'three';
export function create(container){
 let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{return null}
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(33,2,.1,40);
 camera.position.set(0,1.02,5.65);camera.lookAt(0,.4,0);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setClearAlpha(0);container.prepend(renderer.domElement);
 scene.add(new T.HemisphereLight(0xfff5e5,0x846887,2.45));
 const key=new T.DirectionalLight(0xfff1df,2.5);key.position.set(-3,5,4);scene.add(key);
 const rim=new T.DirectionalLight(0xffd8da,1.5);rim.position.set(3,2,-3);scene.add(rim);
 const root=new T.Group();scene.add(root);
 const shade=new T.Mesh(new T.CircleGeometry(.57,32),new T.MeshBasicMaterial({color:0x6b6760,transparent:true,opacity:.18,depthWrite:false}));
 shade.rotation.x=-Math.PI/2;shade.position.y=-.7;shade.scale.set(1.25,.83,1);scene.add(shade);
 const geo=new T.SphereGeometry(1,24,16), mats=new Map(), models=new Map();
 const mat=(c)=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.56}));return mats.get(c)};
 const blob=(p,c,x,y,z,sx,sy,sz,rz=0)=>{
  const m=new T.Mesh(geo,mat(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.rotation.z=rz;p.add(m);return m;
 };
 const black=0x33243a;
 function make(id){
  const p=new T.Group(),head=new T.Group(),tail=new T.Group(),eyes=[],arms=[];
  p.add(head,tail);const chu=id==='pikachu',bulb=id==='bulbasaur',skin=chu?0xffcf35:bulb?0x68c4a0:0xff984b;
  head.position.set(0,bulb?.2:.47,bulb?.4:.09);
  blob(p,skin,0,-.24,-.1,bulb?.6:.44,.48,bulb?.66:.38);
  if(!chu&&!bulb)blob(p,0xffdfa6,0,-.28,.2,.32,.41,.16);
  blob(head,skin,0,.02,.03,.56,bulb?.41:.48,.42);
  for(const s of [-1,1]){
   const e=blob(head,black,s*.206,.055,.385,.079,.104,.039);eyes.push(e);
   const shine=blob(head,0xffffff,s*.206-.023,.09,.419,.023,.029,.012);eyes.push(shine);
   if(chu){blob(head,0xe94d62,s*.36,-.105,.336,.103,.072,.046);
    blob(head,skin,s*.34,.55,-.02,.12,.43,.112,-s*.36);
    blob(head,black,s*.445,.8,-.02,.107,.152,.106,-s*.36);
   }
   if(bulb){blob(head,skin,s*.36,.31,-.02,.155,.22,.13,-s*.5);blob(head,0x2c967a,s*.35,-.02,.355,.097,.057,.025,-s*.35)}
   const arm=blob(p,skin,s*.38,-.34,bulb?.36:.13,.141,.24,.16,s*.35);arms.push(arm);
   blob(p,skin,s*.31,-.63,bulb?-.49:.05,.169,.092,.233);
  }
  const mouth=blob(head,black,0,-.135,.429,.072,.026,.028);
  if(chu){
   tail.position.set(.35,-.24,-.26); const a=new T.Shape();a.moveTo(0,0);a.lineTo(.32,.22);a.lineTo(.21,.34);a.lineTo(.64,.72);a.lineTo(.89,.43);a.lineTo(.44,.30);a.lineTo(.57,.14);a.lineTo(.04,-.11);a.closePath();
   tail.add(new T.Mesh(new T.ExtrudeGeometry(a,{depth:.105,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,steps:1}),mat(skin)));
  }else if(bulb){
   for(let i=0;i<6;i++){const a=i*Math.PI/3;
    const l=blob(p,i%2?0x469c55:0x60af5d,Math.cos(a)*.23,.265,-.48+Math.sin(a)*.24,.24,.48,.23);
    l.rotation.z=Math.cos(a)*.42;l.rotation.x=Math.sin(a)*.42}
   blob(p,0x478d43,0,.63,-.5,.105,.19,.11);
  }else{
   tail.position.set(.21,-.35,-.3);
   const c=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(.39,-.12,-.19),new T.Vector3(.68,.02,-.15),new T.Vector3(.79,.28,-.07)]);
   tail.add(new T.Mesh(new T.TubeGeometry(c,18,.097,10,false),mat(skin)));
   blob(tail,0xf7563e,.79,.4,-.07,.135,.239,.123,-.25);
   blob(tail,0xffcd4b,.81,.355,.027,.075,.148,.066,-.32);
  }
  return {p,head,tail,eyes,arms,mouth};
 }
 let current=null, attitude='tranquilo', moment=null;
 const resize=new ResizeObserver(()=>{const w=container.clientWidth,h=container.clientHeight;if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}});resize.observe(container);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function draw(ms){
  if(!current||document.hidden)return;
  const t=ms*.001, a=reduced.matches?0:1, b=Math.sin(t*2),phase=t%23;
  const {p,head,tail,eyes,arms,mouth}=current;
  let sleepy=attitude==='dormindo',blink=sleepy?.17:(t%4.2>4.02?.14:1);
  if(attitude==='com sono'||attitude==='doente')blink=Math.min(blink,.54);
  p.position.y=(sleepy?-.14:.03*b)*a;p.rotation.y=.19+a*(.12*Math.sin(t*1.1)+(!sleepy&&phase>16&&phase<18?2*Math.PI*(phase-16)/2:0));
  p.rotation.z=a*(sleepy?-.24:attitude==='doente'?.12:0);
  p.scale.setScalar(1+.022*b*a);head.rotation.z=a*.13*Math.sin(t*.9);head.rotation.x=a*(attitude==='com fome'?.16:0);
  tail.rotation.y=.2*b*a; for(let i=0;i<eyes.length;i++)eyes[i].scale.y=(i%2===0?.104:.029)*blink;
  for(let i=0;i<arms.length;i++)arms[i].rotation.z=(i===0?-1:1)*(.35+.08*b*a);
  if(!sleepy&&phase>9&&phase<11){arms[1].rotation.z=-.38+.37*Math.sin(30*t)*a;arms[1].position.y=-.21}else arms[1].position.y=-.34;
  mouth.scale.y=attitude==='com sono'?.047:.026;
  if(moment){const d=(ms-moment.at)/900;if(d>1)moment=null;else{
    const pulse=Math.sin(d*Math.PI);if(moment.type==='feed'){mouth.scale.y=.03+.065*pulse;head.rotation.x=.2*Math.sin(d*25)*a}
    if(moment.type==='pet'||moment.type==='med'){p.position.y+=.27*pulse*a;head.rotation.z=-.22*pulse*a}
   }}
  renderer.render(scene,camera);
 }
 renderer.setAnimationLoop(draw);
 return {select(id){root.clear();if(!id){current=null;return}if(!models.has(id))models.set(id,make(id));current=models.get(id);root.add(current.p)},mood(value){attitude=value},react(type){moment={type,at:performance.now()}}};
}
