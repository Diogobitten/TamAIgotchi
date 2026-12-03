import {test} from 'node:test';
import assert from 'node:assert/strict';
import {init,advance,act,mood} from './state.js';
test('quatro barras iniciam em 50',()=>assert.deepEqual(init(0),{fome:50,energia:50,saude:50,afeto:50,updated:0,sleepUntil:0}));
test('alimentar, remédio e carinho afetam só a barra esperada',()=>{assert.equal(act(init(0),'feed',0).fome,74);assert.equal(act(init(0),'med',0).saude,80);assert.equal(act(init(0),'pet',0).afeto,66);assert.equal(act({...init(0),afeto:95},'pet',0).afeto,100)});
test('sono termina e recupera energia uma única vez',()=>{const p=act(init(0),'sleep',0);assert.equal(mood(p),'dormindo');const q=advance(p,5500);assert.equal(q.energia,86);assert.equal(advance(q,5501).energia,86)});
test('necessidades caem de forma limitada e segura',()=>{const p=advance(init(0),5*60*1000*10);assert.equal(p.fome,20);assert.equal(mood(p),'com fome');assert.equal(advance(p,5*60*1000*100).fome,0)});
test('saúde perde o mesmo em dez ciclos pequenos ou um lote',()=>{const start=init(0);const step=5*60*1000;let realtime=start;for(let j=1;j<=10;j++)realtime=advance(realtime,j*step);assert.deepEqual(advance(start,10*step),realtime)});
