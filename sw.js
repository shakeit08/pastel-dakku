/* 화면은 새 버전을 먼저 찾고, 그림과 글꼴은 저장해 둔 것을 먼저 쓴다 */
const C='dakku-1',ST=["0_1.webp", "0_10.webp", "0_11.webp", "0_2.webp", "0_3.webp", "0_4.webp", "0_5.webp", "0_6.webp", "0_7.webp", "0_8.webp", "10_0.webp", "10_6.webp", "11_0.webp", "11_1.webp", "11_4.webp", "11_5.webp", "11_8.webp", "1_0.webp", "1_1.webp", "1_10.webp", "1_12.webp", "1_13.webp", "1_15.webp", "1_2.webp", "1_6.webp", "1_8.webp", "2_12.webp", "2_8.webp", "3_0.webp", "3_1.webp", "3_12.webp", "3_14.webp", "3_5.webp", "3_6.webp", "3_7.webp", "3_9.webp", "4_1.webp", "4_11.webp", "4_2.webp", "4_4.webp", "4_5.webp", "4_6.webp", "4_7.webp", "4_8.webp", "4_9.webp", "5_0.webp", "5_1.webp", "5_2.webp", "5_5.webp", "5_6.webp", "6_0.webp", "6_1.webp", "6_2.webp", "6_3.webp", "6_5.webp", "6_6.webp", "7_1.webp", "7_2.webp", "7_3.webp", "7_4.webp", "7_7.webp", "7_8.webp", "8_0.webp", "8_12.webp", "8_13.webp", "8_2.webp", "8_4.webp", "9_11.webp", "9_13.webp", "9_14.webp", "9_2.webp", "9_6.webp", "9_7.webp", "r0_0.webp", "r1_0.webp", "r1_1.webp", "r2_0.webp", "r2_1.webp", "r2_11.webp", "r2_12.webp", "r2_3.webp", "r2_6.webp", "r2_7.webp", "r2_8.webp", "r3_0.webp", "r3_1.webp", "r3_10.webp", "r3_11.webp", "r3_12.webp", "r3_15.webp", "r3_2.webp", "r3_3.webp", "r3_6.webp", "r3_8.webp", "r3_9.webp"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...ST.map(n=>'st/'+n)])))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dakku-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const r=e.request;if(r.method!='GET'||!r.url.startsWith('http'))return;
  const keep=s=>{if(s.ok||s.type=='opaque'){const k=s.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return s};
  if(r.mode=='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)));
});
