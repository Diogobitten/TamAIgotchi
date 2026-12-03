export const ids=['pikachu','bulbasaur','charmander'];
export const fields=['fome','energia','saude','afeto'];
export const clamp=(x)=>Math.min(100,Math.max(0,x));
const interval=5*60*1000;
export function init(now){return {fome:50,energia:50,saude:50,afeto:50,updated:now,sleepUntil:0}}
export function advance(pet,now){
 const slept=pet.sleepUntil>0&&now>=pet.sleepUntil;
 const elapsed=Math.max(0,Math.floor((now-pet.updated)/interval));
 const ticks=Math.min(30,elapsed);
 const p={...pet};
 if(slept){p.energia=clamp(p.energia+36);p.sleepUntil=0}
 if(ticks){const healthyTicks=Math.max(0,Math.floor((p.fome-25)/3)+1);p.fome=clamp(p.fome-3*ticks);p.energia=clamp(p.energia-ticks);p.afeto=clamp(p.afeto-ticks);p.saude=clamp(p.saude-Math.max(0,ticks-healthyTicks));p.updated+=elapsed*interval}
 return p;
}
export function act(pet,action,now){const p=advance(pet,now);
 if(action==='feed')p.fome=clamp(p.fome+24);
 if(action==='med')p.saude=clamp(p.saude+30);
 if(action==='pet')p.afeto=clamp(p.afeto+16);
 if(action==='sleep'&&!p.sleepUntil)p.sleepUntil=now+5500;
 return p;
}
export function mood(p){return p.sleepUntil?'dormindo':p.saude<30?'doente':p.energia<30?'com sono':p.fome<30?'com fome':p.afeto>68?'feliz':'tranquilo'}
