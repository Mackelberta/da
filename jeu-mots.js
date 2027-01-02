"use strict";
// Onglet Mots : apprendre des mots toujours dans une phrase. Les phrases viennent de mots.js (outils/mots.py), un son par phrase dans mots-NN.mp3.
// Chargé après index.html, dont il reprend l'écran d'exercice (cadre, reagir, appuyer). Progression à part, dans « da-mots ».
document.head.insertAdjacentHTML("beforeend",`<style>
.mz{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px;margin:12px auto 0}
.quart{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:0;border:0;background:none;border-radius:8px}.quart:active{filter:brightness(.94)}
.place{display:block;aspect-ratio:1;border-radius:5px;background:#f3d58a;box-shadow:inset 0 0 0 1.500px var(--trait);padding:0;border:0;overflow:hidden}
.place svg{display:block;width:100%;height:100%}.place.pose{box-shadow:0 2px 0 #a5452f}
.quart.grand{grid-template-columns:repeat(5,1fr);gap:6px;max-width:340px;margin:12px auto 0}.grand .place{border-radius:14px}.grand .place.pose{box-shadow:0 3px 0 #a5452f}
.grand .place.vu{outline:3px solid var(--rouge);outline-offset:2px}
.place.neuf svg{animation:pose .35s calc(.25s + var(--k)*.18s) backwards}
.compte-m{text-align:center;font-weight:700;margin-top:14px}.compte-m small{display:block;color:var(--doux);font-weight:500;font-size:15px}
.ph-m{padding:14px 0;border-bottom:2px solid #f0dcae}.ph-m:last-child{border:0}.ph-m p{margin:0}.ph-m .vi-m{font-weight:700;font-size:19px}.ph-m .son{margin:8px 6px 0 0;padding:7px 12px;font-size:16px}.ph-m .mel{margin:4px 0}
.vi-m mark,.enonce mark,.fr-m mark{background:#ffd257;color:inherit;border-radius:7px;padding:1px 6px;margin:0 -2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.qui-m{display:block;font-size:15px;font-weight:600;color:var(--doux);margin-bottom:3px}
.lecon .enonce.m{margin-bottom:0}.vide-m{display:inline-block;min-width:3.2em;border-bottom:3px solid var(--rouge);line-height:1.05;text-align:center}.vide-m.plein{border:0;color:var(--vert);font-weight:800;min-width:0}
.fr-m{font-size:19px;font-weight:600;line-height:1.4;margin:0 0 18px}.lecon .a-qui.m{margin-top:auto;margin-bottom:14px;padding:0}
.lecon .a-qui.m .son{padding:7px 12px;font-size:15px}.pied .fr-m{margin:2px 0;font-size:17px}
.voix-m{display:grid;grid-template-columns:auto 1fr;gap:12px;margin:auto 0}.voix-m .opt{min-height:62px;font-size:16px;line-height:1.3;padding:8px 12px}.voix-m .v{display:flex;align-items:center;justify-content:center;width:70px;padding:0;color:var(--rouge)}.voix-m .v .ic{width:30px;height:30px}.voix-m .opt.pris{opacity:1;border-color:var(--vert);background:#dcefd0}
.fin .quart.grand{width:230px;gap:5px;margin:auto}.fin .place{border-radius:10px}.phrases-m{width:100%;text-align:left;margin-top:26px}
@media(max-width:360px){.onglets button{padding:4px 0;letter-spacing:-.01em}.a-qui.m [data-ml] span{display:none}}
.fin .quart.grand{margin-top:16px}#fm{scroll-margin:92px 0 96px}#paquets{width:100%;min-height:48px;font:inherit;font-size:17px;font-weight:600;color:inherit;padding:10px 12px;margin-bottom:12px;border:2px solid var(--trait);border-radius:14px;background:var(--clair)}
@media(max-height:700px){.fr-m{font-size:17px;margin-bottom:10px}.lecon .a-qui.m{margin-bottom:8px}.lecon .a-qui.m .enonce{font-size:20px}.lecon .a-qui.m .son{margin-top:6px;padding:4px 10px}.pied .mel{display:none}.pied .fr-m{font-size:16px}.fin .quart.grand{width:180px;margin-top:10px}.voix-m{gap:9px}.voix-m .opt{min-height:54px;font-size:15px}}
@media(max-width:360px){.ph-m .son{padding:8px 9px;gap:5px;font-size:15.5px;margin-right:4px}}
@media(max-width:360px) and (max-height:700px){.lecon .a-qui.m{gap:12px;margin-bottom:6px}.lecon .a-qui.m>.ke,.lecon .a-qui.m>.visage{width:56px}.lecon .a-qui.m>.visage{height:56px}.lecon .a-qui.m>div:last-child{padding:7px 12px}.lecon .a-qui.m .enonce{font-size:18px;line-height:1.35}.scene>.fr-m{font-size:16px;line-height:1.35;margin-bottom:8px}.scene:has(.a-qui.m)>.consigne{font-size:18px;margin:-10px 0 6px}.scene:has(.a-qui.m,[data-m])>.choix:not(.deux){gap:7px}.scene:has(.a-qui.m,[data-m])>.choix:not(.deux) .opt{min-height:44px;padding:7px 14px;line-height:1.35}}
/* dessin-mots 2 : les carreaux gagnés tombent un par un, avec un éclat */
.place.neuf{overflow:visible;position:relative;z-index:1;animation:ombreM .01s calc(.55s + var(--k)*.38s) backwards}.place.neuf svg{border-radius:inherit;animation:tombeM .42s calc(.3s + var(--k)*.38s) cubic-bezier(.3,1.5,.5,1) backwards}
.place.neuf::after{content:"";position:absolute;inset:-3px;border:3px solid var(--rouge);border-radius:13px;opacity:0;animation:eclatM .5s calc(.58s + var(--k)*.38s) ease-out}
@keyframes tombeM{from{transform:translateY(-46px) scale(1.7) rotate(-10deg);opacity:0}55%{opacity:1}}@keyframes ombreM{from{box-shadow:inset 0 0 0 1.5px var(--trait)}}@keyframes eclatM{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.45)}}
/* fin 2 */
/* dessin-mots 4 : le compte des mots passe au-dessus de la mosaïque, visible sans défiler */
#mz{display:flex;flex-direction:column}#mz>.compte-m{order:-1;text-align:left;margin:2px 0 0}#mz>.mz{width:100%}#mz>#aide{align-self:center}
/* fin 4 */
/* dessin-mots 5 : fin de partie : titre sur une ligne, de l'air au-dessus des carreaux */
.fin:has(>.quart) h1{font-size:32px;text-wrap:balance}.fin:has(>.quart)>p{text-wrap:balance}.fin>.quart.grand{margin:auto;padding:18px 0 6px;box-sizing:content-box}@media(max-height:700px){.fin:has(>.quart) h1{font-size:26px}.fin>.quart.grand{padding:12px 0 4px}}
/* fin 5 */
/* dessin-mots 6 : trois voix : le même numéro sur la voix et sur son sens une fois reliés */
.voix-m .opt.pris{position:relative}.voix-m .opt.pris::after{content:attr(data-n);position:absolute;right:-7px;top:-9px;width:24px;height:24px;border-radius:50%;background:var(--vert);color:#fff;font-size:14px;font-weight:800;line-height:24px;text-align:center}
/* fin 6 */
/* dessin-mots 8 : cinq onglets à 320 px : les noms ne se touchent plus */
@media(max-width:360px){.onglets button{font-size:12px}}
/* fin 8 */
/* v14 : « Devine le mot surligné » : la phrase française attend derrière ce bouton */
.indice{align-self:flex-start;min-height:44px;margin:0 0 18px;padding:8px 18px;border:2px solid var(--trait);border-radius:16px;background:var(--clair);color:var(--encre);font-size:17px;font-weight:600}.indice:active{filter:brightness(.94)}@media(max-height:700px){.indice{margin-bottom:10px;font-size:16px}}
/* fin v14 */
</style>`);
// « Qui es-tu ? » : pour elle, qui parle à qui et quelques accords changent (jamais le vietnamien ni son son)
if(QUI_ES==="f")(window.PAQUETS||[]).forEach(p=>p.m.forEach(w=>w.p.forEach(x=>{const{n,...e}=x.el||{};Object.assign(x,e);if(n)w.n=n})));
const PQ=window.PAQUETS||[],MOTM=new Map(PQ.flatMap(p=>p.m.map((w,k)=>[w.i,{...w,pq:p,k}])));
// ---------- Progression : m = { id du mot : [force 0 à 5, jour de révision, date] }, p = partie en cours
const CLM="da-mots",propreM=o=>({m:Object.fromEntries(Object.entries(o?.m&&typeof o.m==="object"?o.m:{}).filter(([,v])=>Array.isArray(v)&&v[0]>=0&&v[0]<=5&&/^\d{4}-\d\d-\d\d$/.test(v[1]))),p:o?.p?.file?.length&&o.p.file.every(e=>(e.k==="voixm"?e.w:[e.i]).every(i=>MOTM.has(i)))?o.p:null});
let M=propreM(),ecritM="";
// Un mot connu des deux côtés n'est gardé qu'une fois : la réponse la plus récente gagne
const unirM=b=>{for(const i in b)if(!M.m[i]||(b[i][2]||0)>(M.m[i][2]||0))M.m[i]=b[i]};
// Un autre onglet a enregistré depuis notre dernière écriture : on réunit au lieu d'écraser
const relireM=()=>{try{const v=localStorage.getItem(CLM);if(!v||v===ecritM)return;const o=propreM(JSON.parse(v));unirM(o.m);if(!ses?.mots)M.p=o.p;ecritM=v}catch{}};
relireM();
// Réglage changé : les choix déjà tirés de la partie en cours se refont, la bonne réponse a pu s'accorder
window.motsQui=()=>{relireM();if(M.p){M.p.file.forEach(e=>delete e.o);sauverM()}};
const sauverM=()=>{relireM();try{localStorage.setItem(CLM,ecritM=JSON.stringify(M))}catch{garde=false}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ecran==="mots"&&localStorage.getItem(CLM)!==ecritM)mots()});
// Appelées par « Copier » et « Restaurer » des réglages : l'ancienne appli ignore « mots », une ancienne sauvegarde n'en a pas
window.motsSauve=s=>relireM()||Object.keys(M.m).length?{...s,mots:{m:M.m}}:s;
window.motsRestaure=o=>{unirM(propreM(o.mots).m);sauverM()};
// Juste alors que le mot n'était plus à revoir (déjà fait ailleurs, ou partie pour le plaisir) : rien ne monte
const noterM=(i,ok)=>{relireM();if(ok&&M.m[i]?.[1]>jour()){M.m[i][2]=Date.now();return}const n=ok?Math.min((M.m[i]?.[0]??0)+1,5):0;M.m[i]=[n,jour(DELAI[n]),Date.now()]};
const deLecon=()=>new Set(L.filter(l=>S.fait[l.id]).flatMap(l=>l.w).map(x=>net(x.vi)));
const connus=()=>{const s=deLecon();for(const i in M.m)if(MOTM.has(i))s.add(net(MOTM.get(i).m));return s.size};
const dusM=()=>Object.keys(M.m).filter(i=>MOTM.has(i)&&M.m[i][1]<=jour()).sort((a,b)=>M.m[a][0]-M.m[b][0]||M.m[a][2]-M.m[b][2]);
const paquetEnCours=()=>PQ.find(p=>p.m.some(w=>!M.m[w.i]))||PQ.at(-1);
// ---------- Sons : un fichier par paquet, chargé à l'ouverture de l'onglet, gardé hors ligne par sw.js
const BANQUE={};let urlM="";
const chargerM=p=>!p.son?Promise.resolve(false):BANQUE[p.n]?.attente||(BANQUE[p.n]={attente:fetch(p.son).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>{BANQUE[p.n].b=b;return true}).catch(()=>{delete BANQUE[p.n];return false})}).attente;
const phr=(i,j)=>MOTM.get(i).p[j],aSonM=(i,j)=>!!(phr(i,j).o&&BANQUE[MOTM.get(i).pq.n]?.b);
function direM(i,j,lent){taire();if(!aSonM(i,j))return;const[o,n]=phr(i,j).o;URL.revokeObjectURL(urlM);urlM=URL.createObjectURL(new Blob([BANQUE[MOTM.get(i).pq.n].b.slice(o,o+n)],{type:"audio/mpeg"}));
 lecteur.src=urlM;lecteur.defaultPlaybackRate=lecteur.playbackRate=lent?.6:1;lecteur.play().catch(()=>{})}
const sonsM=(i,j)=>aSonM(i,j)?`<button class="son" data-m="${i}/${j}">${ic("son")}Écouter</button><button class="son" data-ml="${i}/${j}" aria-label="Lentement">${ic("lent")}<span>Lentement</span></button>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-m],[data-ml]");if(b){const[i,j]=(b.dataset.m||b.dataset.ml).split("/");direM(i,+j,!!b.dataset.ml)}});
// ---------- La mosaïque : un tapis de carreaux de 10 sur 10, en quatre quarts de 25 mots
const tapis=k=>{const q=k/25|0,j=k%25,c=q%2*5+j%5,l=(q>1?5:0)+(j/5|0),m=Math.min(l,9-l),n=Math.min(c,9-c),r=Math.min(m,n);return!r?m===n?[0,3]:[6,6]:m===4&&n===4?[10,5]:(m+n)%2?[9,2]:[3,r%2?0:3]};
const carreauM=k=>{const[m,c]=tapis(k),[a,b,d]=COUL[c];return`<svg viewBox="0 0 100 100" aria-hidden="true" style="--ta:${a};--tb:${b};--tc:${d}"><use href="#cx${m}"/></svg>`};
const poses=(p,q)=>p.m.slice(q*25,q*25+25).filter(w=>M.m[w.i]).length;
const colorer=t=>esc(t).replace(/\[(.*?)\]/g,"<mark>$1</mark>"),plat_=t=>t.replace(/[[\]]/g,"");
const fiche=(i,j)=>{const p=phr(i,j);return`<div class="ph-m"><p class="vi-m" lang="vi">${colorer(p.v)}</p>${melodie(plat_(p.v))}<p class="fr-m" style="font-size:17px;font-weight:500">${colorer(lie(p.f))}</p>${sonsM(i,j)}</div>`};
let vuP=null,vuQ=-1;
function mots(){
 ecran="mots";ses=null;relireM();const p=PQ.find(z=>z.n===vuP)||paquetEnCours(),nv=nouveauxM().length,rv=Math.min(dusM().length,8-nv),n=p.m.filter(w=>M.m[w.i]).length;
 const quoi=M.p?"Ta partie t'attend au même endroit.":nv?`${nv} mot${nv>1?"s":""} nouveau${nv>1?"x":""}${rv?`, ${rv} à revoir`:""}. Trois minutes.`:rv?`${rv} mot${rv>1?"s":""} à revoir.`:"Tout est à jour. Rejoue pour le plaisir.";
 app.innerHTML=`<div class="page">${entete("Mots")}
 <section class="vedette"><div><h2>Un mot, une&nbsp;phrase</h2><p>${quoi}</p><button class="btn" id="jouer">${M.p?"Reprendre":"Jouer"}</button></div>${ke(n&&!nv?"joie":"")}</section><p class="note" id="sans" role="status" hidden>Les voix ne sont pas encore chargées. Ouvre cet onglet une fois avec internet. En attendant, tu peux jouer en lisant.</p>
 <section class="partie"><h2>Ta mosaïque</h2>${PQ.length>1?`<select id="paquets" aria-label="Partie de la mosaïque">${PQ.map((z,k)=>{const a=PQ.slice(0,k).reduce((t,y)=>t+y.m.length,0);return`<option value="${z.n}"${z===p?" selected":""}>Mots ${a+1} à ${a+z.m.length}</option>`}).join("")}</select>`:""}<div id="mz"></div></section></div>${onglets()}`;
 mosaique(p);scrollTo(0,0);
 if($("#paquets"))$("#paquets").onchange=e=>{vuP=+e.target.value;vuQ=-1;const y=scrollY;mots();scrollTo(0,y)};
 const b=$("#jouer"),pj=M.p?MOTM.get(M.p.file[0].i||M.p.file[0].w[0]).pq:paquetEnCours();chargerM(pj).then(ok=>{if(pj.son&&!ok&&$("#sans"))$("#sans").hidden=false});[...new Set(dusM().slice(0,4).map(i=>MOTM.get(i).pq))].forEach(chargerM);
 // Les sons arrivent d'abord : sinon l'iPhone refuserait de jouer la première phrase. Sans internet la première fois, on joue sans eux
 b.onclick=async()=>{if(!pret()||b.disabled)return;if(pj.son&&!BANQUE[pj.n]?.b){b.disabled=true;b.textContent="Je charge les sons…";await Promise.race([chargerM(pj),new Promise(r=>setTimeout(r,8000))]);if(!b.isConnected)return}commencerM()}}
function mosaique(p){
 const z=$("#mz"),n=p.m.filter(w=>M.m[w.i]).length,Q=Math.ceil(p.m.length/25);
 const pied=`<p class="compte-m">${n?`${n} mot${n>1?"s":""} posé${n>1?"s":""} sur ${p.m.length}`:"Chaque mot appris pose un carreau."}<small>Un carreau = un mot vu dans deux phrases. Avec les leçons, tu en connais ${connus()} sur 1500.</small></p>`;
 if(vuQ<0){z.innerHTML=`<div class="mz">${Array.from({length:Q},(_,q)=>`<button class="quart" data-q="${q}" aria-label="Mots ${q*25+1} à ${Math.min(q*25+25,p.m.length)}, ${poses(p,q)} posés">${p.m.slice(q*25,q*25+25).map((w,j)=>`<i class="place${M.m[w.i]?" pose":""}">${M.m[w.i]?carreauM(q*25+j):""}</i>`).join("")}</button>`).join("")}</div>${pied}`;
  z.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{vuQ=+b.dataset.q;mosaique(p)});return}
 z.innerHTML=`<div class="quart grand">${p.m.slice(vuQ*25,vuQ*25+25).map((w,j)=>M.m[w.i]?`<button class="place pose" data-w="${w.i}" aria-label="${esc(plat_(w.p[0].v))}">${carreauM(vuQ*25+j)}</button>`:`<i class="place"></i>`).join("")}</div><p class="note" id="aide" style="text-align:center;margin-top:12px">${poses(p,vuQ)?"Touche un carreau pour revoir ses phrases.":"Joue pour poser des carreaux ici."}</p><div id="fm" role="status"></div><p style="text-align:center;margin-top:14px"><button class="btn sec" id="tout">Toute la mosaïque</button></p>`;
 $("#tout").onclick=()=>{vuQ=-1;mosaique(p)};
 z.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{z.querySelectorAll(".vu").forEach(c=>c.classList.remove("vu"));b.classList.add("vu");$("#aide").hidden=true;const w=MOTM.get(b.dataset.w);
  $("#fm").innerHTML=`<div class="carte liste" style="margin-top:14px">${w.p.map((_,j)=>fiche(w.i,j)).join("")}${w.n?`<p class="note" style="padding:10px 0">${esc(lie(w.n))}</p>`:""}</div>`;direM(w.i,0);$("#fm").scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})})}
const jourDe=t=>{const d=new Date(t||0);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// ---------- Une partie : 4 mots nouveaux et 4 à revoir (2 et 6 quand plus de 12 attendent), et trois voix à reconnaître
const nouveauxM=()=>{const p=paquetEnCours();return p?p.m.filter(w=>!M.m[w.i]).slice(0,dusM().length>12?2:4):[]};
function fabriquerM(){
 const deja=deLecon(),N=nouveauxM().map(w=>w.i),R=dusM().slice(0,8-N.length),W=N.length||R.length?[...N,...R]:mel(Object.keys(M.m).filter(i=>MOTM.has(i))).slice(0,6);
 const libre=!N.length&&!R.length?W:R,so=(i,j)=>aSonM(i,j);
 const D=N.map(i=>deja.has(net(MOTM.get(i).m))?null:{k:"devine",i,j:0}),T=N.map(i=>({k:"trouM",i,j:1})),O=N.map((i,n)=>{const j=D[n]?Math.random()*2|0:0;return so(i,j)?{k:"oreille",i,j}:D[n]?null:{k:"trouM",i,j}}); // un mot déjà vu en leçon passe aussi par ses deux phrases
 const V=libre.map((i,n)=>{const j=Math.random()*2|0;return so(i,j)&&n%2?{k:"oreille",i,j,rev:1}:{k:"trouM",i,j,rev:1}});
 const f=[D[0],D[1],T[0],V[0],D[2],T[1],O[0],D[3],V[1],T[2],O[1],T[3],V[2],O[2],V[3],O[3],...V.slice(4)].filter(Boolean);
 const F=mel(W).filter(i=>so(i,0)).slice(0,3);if(F.length===3)f.push({k:"voixm",w:F,j:F.map(i=>so(i,1)?Math.random()*2|0:0)});
 // Refaire en boucle des mots déjà travaillés aujourd'hui ne donne pas de points
 const hier=i=>jourDe(M.m[i][2])!==jour(),pts=N.length>0||(R.length?R.some(hier):W.every(hier));
 return{file:f,fait:0,err:0,neufs:N,rates:[],pts}}
function commencerM(){relireM();const p=M.p||fabriquerM();ses={l:null,mots:1,...p,j:jour()};montrerM()}
const garderM=(file=ses.file,fait=ses.fait)=>{M.p=file.length?{file,fait,err:ses.err,neufs:ses.neufs,rates:ses.rates,pts:ses.pts}:M.p;sauverM()};
function suiteM(){ses.fait++;ses.file.shift();if(ses.file.length){garderM();montrerM()}else finM()}
const QUI={"ta copine":["Em","Ta copine te dit :"],"ton copain":["Anh","Ton copain te dit :"],"sa mère":["Cô","Sa mère te dit :"],"son père":["Chú","Son père te dit :"],"sa grand-mère":["Sa grand-mère","Sa grand-mère te dit :"],"son grand-père":["Son grand-père","Son grand-père te dit :"]};
function bulleM(i,j,html,son){const q=phr(i,j).q,[a,b]=q.split(" → "),t=QUI[a],n=t?t[1]:b?`Tu dis à ${b} :`:q==="toi, au café ou au marché"?"Au café ou au marché :":q[0].toUpperCase()+q.slice(1)+" :";
 return`<div class="a-qui m">${t?visage(t[0]):ke()}<div><span class="qui-m">${esc(lie(n))}</span><p class="enonce m" lang="vi">${html}</p><span id="so">${son?sonsM(i,j):""}</span></div></div>`}
const trouer=t=>esc(t).replace(/\[(.*?)\]/g,`<span class="vide-m" role="img" aria-label="mot manquant">&nbsp;</span>`);
const remplir=(el,t)=>{const m=[...t.matchAll(/\[(.*?)\]/g)];el.querySelectorAll(".vide-m").forEach((s,k)=>{s.textContent=m[k][1];s.removeAttribute("role");s.removeAttribute("aria-label");s.classList.add("plein")})};
const groupeM=t=>[...t.matchAll(/\[(.*?)\]/g)].map(m=>m[1]).join(" … ");
function choixM(liste,bon,cb,cls=""){
 setTimeout(()=>{let sel=null;const bs=[...app.querySelectorAll(".scene>.choix .opt")];bs.forEach((b,i)=>b.onclick=()=>{sel=i;bs.forEach(c=>{c.classList.toggle("sel",c===b);c.setAttribute("aria-pressed",c===b)});$("#ok").disabled=false});
  valider=()=>{if(sel===null)return;bs.forEach((b,i)=>{b.disabled=true;b.classList.remove("sel");if(liste[i]===bon)b.classList.add("bon");else if(i===sel)b.classList.add("faux")});cb(liste[sel]===bon)}});
 return`<div class="choix ${cls}">${liste.map(o=>`<button class="opt">${esc(o)}</button>`).join("")}</div>`}
function verdictM(ok,e,html){
 if(!ok){if(!e.bis)ses.err++;if(!ses.rates.includes(e.i))ses.rates.push(e.i);const{o,...r}=e;ses.file.push({...r,bis:1})}
 if(e.rev&&!e.bis)noterM(e.i,ok);
 // Les voix restent pour la fin
 if(!ok){const v=ses.file.findIndex((z,n)=>n&&z.k==="voixm");if(v>0)ses.file.push(...ses.file.splice(v,1))}
 reagir(ok);garderM(ses.file.slice(1),ses.fait+1);
 $("#retour").innerHTML=`<strong>${ok?bravo():"Pas tout à fait."}</strong>${html}`;$("#ok").textContent="Continuer";$("#ok").disabled=false;$("#ok").focus({preventScroll:true});valider=suiteM;montrerChoix();direM(e.i,e.j)}
function quitterM(){taire();ses=null;mots()}
function montrerM(){
 ecran="jeu";valider=null;const e=ses.file[0],w=e.i&&MOTM.get(e.i),p=w&&w.p[e.j],note=w?.n?`<p class="note">${esc(lie(w.n))}</p>`:"";
 // Sens en deux morceaux (« Ne … pas ») : impossible à imiter dans les choix, le même mot est demandé en « Quel mot manque ? ». Vaut aussi pour une partie déjà commencée
 if(e.k==="devine"&&p.f.split("[").length>2){e.k="trouM";delete e.o}
 if(e.k==="devine"){const bon=groupeM(lie(p.f));const C=[bon,...p.lf.map(lie)];if(e.o?.length!==C.length||!C.every(x=>e.o.includes(x)))e.o=mel(C); // choix tirés par une ancienne version : à refaire
  cadre(`<p class="consigne">Devine le mot surligné</p>${bulleM(e.i,e.j,colorer(p.v),1)}<button class="indice" id="indice">Un indice</button><p class="fr-m" id="fr" tabindex="-1" hidden>${trouer(lie(p.f))}</p>`+choixM(e.o,bon,ok=>{$("#indice")?.remove();$("#fr").hidden=false;remplir($("#fr"),lie(p.f));verdictM(ok,e,`<p class="fr-m">${colorer(lie(p.f))}</p>${note}`)}));
  // Le bouton laisse sa place à la phrase : le clavier et le lecteur d'écran y vont aussi
  $("#indice").onclick=()=>{$("#fr").hidden=false;$("#fr").focus({preventScroll:true});$("#indice").remove()};direM(e.i,e.j)}
 else if(e.k==="trouM"){const bon=groupeM(p.v),maj=/^\p{Lu}/u.test(bon);e.o??=mel([bon,...p.lv.map(x=>maj?x[0].toUpperCase()+x.slice(1):x)]);
  cadre(`<p class="consigne">Quel mot manque&nbsp;?</p>${bulleM(e.i,e.j,trouer(p.v),0)}<p class="fr-m">${colorer(lie(p.f))}</p>`+choixM(e.o,bon,ok=>{remplir($(".enonce.m"),p.v);if(innerHeight>700)$("#so").innerHTML=sonsM(e.i,e.j);verdictM(ok,e,`${melodie(plat_(p.v))}${note}`)},"deux"))}
 else if(e.k==="oreille"){const bon=plat_(lie(p.f));if(!e.o?.includes(bon))e.o=mel([bon,...mel(w.pq.m.filter(z=>z.i!==e.i).flatMap(z=>z.p)).filter(z=>Math.abs(z.f.length-p.f.length)<22&&!groupeM(z.f).split(" ").some(t=>t.length>3&&bon.includes(t))).slice(0,2).map(z=>plat_(lie(z.f)))]);
  cadre(`<p class="consigne">Écoute. Que veut dire la phrase&nbsp;?</p><div class="ecoute">${sonsM(e.i,e.j)}</div>`+choixM(e.o,bon,ok=>verdictM(ok,e,`<p class="vi-m" lang="vi">${colorer(p.v)}</p>${melodie(plat_(p.v))}`)));direM(e.i,e.j)}
 else voixM(e);
 $("#quit").setAttribute("aria-label","Quitter la partie");
 $("#quit").onclick=()=>{if(!ses.fait)return quitterM();const d=document.createElement("dialog");d.innerHTML=`<b>Quitter la partie ?</b><br>Tu la reprendras ici.<div><button class="btn" id="rester">Continuer</button><button class="btn sec" id="partir">Quitter</button></div>`;app.append(d);d.onclose=()=>d.remove();d.showModal();d.querySelector("#rester").onclick=()=>d.close();d.querySelector("#partir").onclick=quitterM}}
// Trois voix, trois sens : aucune fin de partie punitive, une erreur ne compte qu'une fois
function voixM(e){
 e.d??=mel([0,1,2]);const f=k=>phr(e.w[k],e.j[k]);let sel=null,n=0,rate=0;
 cadre(`<p class="consigne">Trois voix, trois sens. Relie‑les.</p><div class="voix-m">${[0,1,2].map(r=>`<button class="opt v" data-v="${r}" aria-label="Voix ${r+1}">${ic("son")}</button><button class="opt" data-f="${e.d[r]}">${esc(plat_(lie(f(e.d[r]).f)))}</button>`).join("")}</div>`,"Continuer");
 const net_=()=>app.querySelectorAll(".voix-m .faux").forEach(z=>z.classList.remove("faux"));
 app.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{net_();const k=+b.dataset.v;direM(e.w[k],e.j[k]);if(b.classList.contains("pris"))return;app.querySelectorAll("[data-v]").forEach(z=>{z.classList.toggle("sel",z===b);z.setAttribute("aria-pressed",z===b)});sel=k});
 app.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{net_();if(b.classList.contains("pris"))return;if(sel===null){app.querySelectorAll("[data-v]:not(.pris)").forEach(z=>z.classList.add("faux"));return}
  const v=$(`[data-v="${sel}"]`);v.classList.remove("sel");if(+b.dataset.f===sel){[v,b].forEach(z=>{z.classList.add("pris");z.dataset.n=n+1});if(++n===3){reagir(!rate);$("#retour").innerHTML=`<strong>${rate?"Tout est relié.":bravo()}</strong>`;$("#ok").disabled=false;valider=suiteM;$("#ok").focus({preventScroll:true})}}else{[v,b].forEach(z=>z.classList.add("faux"));if(!rate){rate=1;ses.err++}}sel=null})}
function finM(){
 const{neufs,rates,err}=ses,gain=ses.pts===false?0:5+(err?0:5),avant=pointsJour();neufs.forEach(i=>{if(!M.m[i])noterM(i,!rates.includes(i))});M.p=null;sauverM();gagner(gain);if(distant){clearTimeout(minuterie);minuterie=0;envoyer()}
 ecran="finm";ses=null;const w=neufs.length&&MOTM.get(neufs[0]),q=w?w.k/25|0:-1,p=w?.pq,plein=w&&poses(p,q)===p.m.slice(q*25,q*25+25).length,obj=avant<BUT&&avant+gain>=BUT;
 app.innerHTML=`<div class="page fin${w?"":" sans"}">${plein?confettis():""}<h1>${w?neufs.length>1?`${neufs.length} carreaux de plus !`:"Un carreau de plus !":"Bien revu !"}</h1><p>${obj?"Objectif du jour atteint. Giỏi quá !":plein?"Un quart de la mosaïque est fini. Giỏi quá !":rates.length?"Les mots ratés reviendront dans la prochaine partie.":"Sans faute. Giỏi quá !"}</p>
 ${w?`<div class="quart grand" role="img" aria-label="${poses(p,q)} carreaux posés sur ${Math.min(25,p.m.length-q*25)} dans ce quart">${p.m.slice(q*25,q*25+25).map((z,j)=>{const k=neufs.indexOf(z.i);return`<i class="place${M.m[z.i]?" pose":""}${k<0?"":" neuf"}"${k<0?"":` style="--k:${k}"`}>${M.m[z.i]?carreauM(q*25+j):""}</i>`}).join("")}</div>`:`<div class="trophee">${ke("joie")}</div>`}
 <div class="gain"><b>${gain?`+${gain} points`:"Pour le plaisir"}</b><p>${gain?"":"Ces mots ont déjà compté aujourd'hui.<br>"}${serie()} jour${serie()>1?"s":""} de suite</p></div><button class="btn" id="ok">Continuer</button><button class="btn sec" id="encore">Encore une partie</button>
 ${w?`<div class="phrases-m carte liste">${neufs.map(i=>fiche(i,0)).join("")}</div>`:""}</div>`;bruit("fin");
 const cf=$(".confetti");if(cf){const h=$(".fin>p").getBoundingClientRect().bottom+4,b=$(".gain b").getBoundingClientRect().top-10-h;cf.style.top=h+scrollY+"px";cf.style.height=b+"px";cf.style.setProperty("--h",b+"px")}
 vuP=null;vuQ=-1;valider=mots;$("#ok").onclick=appuyer;$("#encore").onclick=()=>{if(pret())commencerM()};change();scrollTo(0,0);$("#ok").focus({preventScroll:true})}
// Ke vivant 7 : à la fin d'une partie, Kè va d'un carreau gagné à l'autre et les pose, puis reste à côté de la mosaïque
document.head.insertAdjacentHTML("beforeend",`<style>.fin>.quart.grand.ke-pose{position:relative}.fin .ke-pose>.ke{position:absolute;margin:0;z-index:2;pointer-events:none}
.ke-pose .place.neuf{animation-delay:calc(.75s + var(--k)*.65s)}.ke-pose .place.neuf svg{animation:poseKe .3s calc(.6s + var(--k)*.65s) ease-out backwards}.ke-pose .place.neuf::after{animation-delay:calc(.8s + var(--k)*.65s)}@keyframes poseKe{from{transform:translate(var(--d),-16px) scale(.6) rotate(-8deg);opacity:0}30%{opacity:1}}</style>`);
finM=(f=>()=>{f();const g=$(".fin>.quart.grand"),C=g?[...g.querySelectorAll(".place.neuf")].sort((a,b)=>a.style.getPropertyValue("--k")-b.style.getPropertyValue("--k")):[];if(!C.length)return;
 g.classList.add("ke-pose");g.insertAdjacentHTML("beforeend",ke("joie"));const k=g.lastElementChild,G=g.getBoundingClientRect(),w=Math.max(44,Math.min(62,innerWidth-10-G.right)),h=w*200/166,x0=Math.min(G.width+2,innerWidth-8-w-G.left),y0=g.querySelector(".place:last-of-type").getBoundingClientRect().bottom-G.top-h+3;
 k.style.cssText=`width:${w}px;left:${x0}px;top:${y0}px;animation:none`;
 const P=C.map(c=>{const r=c.getBoundingClientRect(),gauche=r.left+r.width/2>G.left+G.width/2;c.style.setProperty("--d",gauche?"-24px":"24px");return[(gauche?r.left-G.left-w*.8:r.right-G.left-w*.2)-x0,r.bottom-G.top-h+4-y0]});
 if(matchMedia("(prefers-reduced-motion:reduce)").matches||!k.animate)return;
 // Un saut de .3 s vers chaque carreau, puis .35 s pour le poser ; à la fin, retour à sa place
 const T=300+C.length*650+350,F=[{transform:"translate(0,0)",offset:0}];let a=[0,0];
 [...P,[0,0]].forEach((b,i)=>{const t=300+i*650,at=d=>Math.min(1,(t+d)/T),z=([x,y],s="")=>`translate(${x}px,${y}px)${s}`;F.push({transform:z(a),offset:at(0)},{transform:z([(a[0]+b[0])/2,Math.min(a[1],b[1])-16]," rotate(-6deg)"),offset:at(150)},{transform:z(b),offset:at(300)});if(i<P.length)F.push({transform:z([b[0],b[1]+3]),offset:at(420)},{transform:z(b),offset:at(520)});a=b});
 k.animate(F,{duration:T,easing:"linear"})})(finM);
// fin Ke 7
