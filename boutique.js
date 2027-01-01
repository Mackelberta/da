"use strict";
// Boutique de Kè : des tenues payées avec les points gagnés. Chargé avant la page, qui appelle habit() pour dessiner Kè.
// Tout est dans S.bout, un champ en plus : { o: { tenue: [prix payé, date] }, p: [tête, cou, corps, date], r: { j: jour, n: { activité: nombre de fois aujourd'hui } } }
document.head.insertAdjacentHTML("beforeend",`<style>
.accroche:has(.cote-ke){margin-top:28px}.cote-ke{flex:1;min-width:0;margin-bottom:12px}.cote-ke .dit-ke{margin-bottom:12px;width:fit-content}
.vers-b{position:relative;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:6px 14px;border:2px solid var(--trait);border-radius:22px;background:var(--clair);color:var(--encre);font:inherit;font-size:16px;font-weight:700;box-shadow:0 3px 0 var(--trait)}.vers-b:active{transform:translateY(3px);box-shadow:none}.vers-b svg,.essai .prix svg,.piece svg.et{width:20px;height:20px;flex:none}
.retour-b{border:0;background:none;color:#fff;width:44px;height:44px;margin:0 -4px 0 -10px;padding:10px}.retour-b svg{display:block;width:24px;height:24px}
.essai{position:sticky;top:calc(84px + env(safe-area-inset-top));z-index:2;display:flex;align-items:flex-end;gap:6px;background:#ffc629;border-radius:22px;box-shadow:0 5px 0 #cf9408,0 -14px 0 2px var(--fond);padding:14px 6px 0 18px;margin-top:30px;overflow:hidden}
.essai>div{flex:1;min-width:0;align-self:center;padding-bottom:14px}.essai h2{margin:0;font-size:22px;font-weight:800;line-height:1.2}.essai p{margin:4px 0 0;font-weight:600;font-size:15px;line-height:1.35}.essai .btn{margin-top:10px;padding:10px 14px;width:100%;max-width:240px}.essai .ke{width:136px;margin-bottom:-6px}
.pieces{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 10px;margin-top:12px}
.piece{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:8px 4px 10px;border:2px solid var(--trait);border-radius:18px;background:var(--clair);color:var(--encre);font:inherit;text-align:center;box-shadow:0 4px 0 var(--trait)}.piece[hidden]{display:none}.piece:active{transform:translateY(3px);box-shadow:none}
.piece .ke{width:100%;max-width:104px}.piece .ke,.piece .ke *{animation:none}.piece b{font-size:15px;font-weight:700;line-height:1.2}.piece small{font-size:13px;line-height:1.25;color:var(--doux);font-weight:500}.piece .et-p{margin-top:auto;padding-top:4px;display:inline-flex;align-items:center;gap:4px;font-size:15px;font-weight:800}
.piece.vue{border-color:var(--rouge);background:#ffdf85}.piece.mise{border-color:var(--vert)}.piece.mise .et-p,.piece.acq .et-p{color:var(--vert)}.piece .et-p svg{width:16px;height:16px;flex:none}
.hors{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.regle-b{margin-top:30px}.regle-b li{margin:6px 0}
@media(max-width:360px){.pieces{gap:10px 7px}.piece b{font-size:14px}.essai{padding-left:14px}.essai .ke{width:112px}.essai h2{font-size:20px}.vers-b{font-size:15px;padding:6px 12px}}
@media(max-height:700px){.essai{padding-top:8px;margin-top:26px}.essai .ke{width:98px}.essai>div{padding-bottom:10px}.essai .btn{min-height:44px;margin-top:6px;padding:8px 12px}.essai p{font-size:14px}}
</style>`);
// ---------- Les pièces : t = tête, c = cou, k = corps. Chaque dessin se pose sur Kè sans le changer
const FLEUR5=(x,y,r,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${r})"><g fill="#ffcf2e" stroke="#b87400" stroke-width="1.300">${[0,72,144,216,288].map(d=>`<path d="M0 0C-7 -4 -6 -13 0 -13S7 -4 0 0Z" transform="rotate(${d})"/>`).join("")}</g><circle r="3" fill="#d9541e"/></g>`;
const RAN=c=>`<g stroke="${c}" stroke-linejoin="round"><path d="M92 140L108 144L104 172L88 168Z" fill="#fff" stroke-width="3"/><path d="M96 142L92.500 168M102.500 143L99 170M91 149L107 153M89.500 158L105.500 162" stroke-width="3" fill="none"/><path d="M45 124Q80 146 115 124L117 137Q80 160 43 137Z" fill="#fff" stroke-width="3"/><path d="M55 130L53 143M66 134L65 147M77 136V149M88 135.500L89 148M99 132L101 145M44 131Q80 153 116 131" fill="none" stroke-width="3"/></g>`;
// Manche : elle suit le bras jusqu'à la part f, sous la main
const manche=([x1,y1,x2,y2],f,c,b,l=15)=>{const x=(x1+(x2-x1)*f).toFixed(1),y=(y1+(y2-y1)*f).toFixed(1),d=`M${x1} ${y1}L${x} ${y}`;return`<path d="${d}" stroke="${b}" stroke-width="${l+7}" stroke-linecap="butt"/><path d="${d}" stroke="${c}" stroke-width="${l}" stroke-linecap="butt"/><path d="M${x1} ${y1}h.1" stroke="${c}" stroke-width="${l}" stroke-linecap="round"/>`};
const TORSE="M62 124Q50 132 46 156L44 177Q60 185 80 185Q100 185 116 177L114 156Q110 132 98 124Q80 142 62 124Z";
const haut=(c,b,dedans="")=>`<path d="${TORSE}" fill="${c}"/>${dedans}<path d="${TORSE}" fill="none" stroke="${b}" stroke-width="3.500" stroke-linejoin="round"/>`;
// Petites fleurs d'un tissu imprimé
const SEMIS=(c,d)=>[[56,150],[69,158],[92,152],[105,160],[55,170],[80,172],[100,174],[80,148]].map(([x,y])=>`<g transform="translate(${x} ${y})"><g fill="${c}">${[0,90,180,270].map(a=>`<circle cx="0" cy="-3" r="2.300" transform="rotate(${a})"/>`).join("")}</g><circle r="1.500" fill="${d}"/></g>`).join("");
const PIECES={
"non-la":{s:"t",n:"Nón lá",f:"Chapeau conique",prix:0},
"rien-t":{s:"t",n:"",f:"Tête nue",prix:0,d:()=>""},
"sen":{s:"t",n:"Bông sen",f:"Fleur de lotus",prix:60,d:()=>`<g transform="translate(112 40) rotate(16) scale(.62) translate(-50 -66)" stroke="#a3345f" stroke-width="4.500" stroke-linejoin="round"><path d="M50 82C30 92 12 88 2 76C20 68 38 70 50 82C62 70 80 68 98 76C88 88 70 92 50 82Z" fill="#3f9a52" stroke="#1c5a34"/><path d="M50 78C22 78 8 62 4 44C22 42 36 50 50 78C64 50 78 42 96 44C92 62 78 78 50 78Z" fill="#f47fa6"/><path d="M50 78C30 64 24 44 28 28C42 34 50 50 50 78C50 50 58 34 72 28C76 44 70 64 50 78Z" fill="#fbaac4"/><path d="M50 78C38 58 38 36 50 18C62 36 62 58 50 78Z" fill="#ffd9e5"/></g>`},
"casque":{s:"t",n:"Nón bảo hiểm",f:"Casque de scooter",prix:120,d:()=>`<path d="M20 60C13 80 24 93 41 106C50 116 54 125 66 131M140 60C147 80 136 93 119 106C110 116 106 125 94 131" fill="none" stroke="#2b2b33" stroke-width="4.500" stroke-linecap="round"/><path d="M22 49C18 18 46 2 80 2S142 18 138 49Q80 60 22 49Z" fill="#cf2a1e" stroke="#7d130c" stroke-width="3.500" stroke-linejoin="round"/><path d="M66 3.500C59 17 57 36 58 54Q80 57 102 54C103 36 101 17 94 3.500Q80 1 66 3.500Z" fill="#ffc629"/><path d="M36 33C38 21 46 14 55 10" fill="none" stroke="#ff8f7a" stroke-width="5" stroke-linecap="round"/><path d="M14 47Q80 64 146 47Q148 54 138 56Q80 69 22 56Q12 54 14 47Z" fill="#2b2b33" stroke="#17171c" stroke-width="2" stroke-linejoin="round"/>`},
"non-mai":{s:"t",n:"Nón lá bông mai",f:"Chapeau fleuri du Têt",prix:150,d:o=>`${o}<path d="M88 50Q108 40 118 22M108 36Q120 36 128 30M98 45Q92 36 94 26" fill="none" stroke="#6b3a1c" stroke-width="3" stroke-linecap="round"/><g fill="#8cc63f" stroke="#3f7d23" stroke-width="1.500"><ellipse cx="93" cy="25" rx="3.500" ry="5"/><ellipse cx="131" cy="29" rx="5" ry="3.500"/></g>${FLEUR5(100,43,1,10)}${FLEUR5(119,41,.8,40)}${FLEUR5(118,20,.9,-10)}`},
"khan-dong":{s:"t",n:"Khăn đóng",f:"Turban de fête",prix:200,d:()=>`<ellipse cx="80" cy="25" rx="47" ry="13" fill="#1b2650" stroke="#101834" stroke-width="3"/><path d="M80 48C104 48 120 40 127 25" fill="none"/><path d="M33 24C22 32 19 44 21 55Q50 66 80 47Q110 66 139 55C141 44 138 32 127 24Q106 38 80 38T33 24Z" fill="#34488f" stroke="#101834" stroke-width="3.500" stroke-linejoin="round"/><path d="M28 31Q54 48 80 42Q106 48 132 31M23 39Q54 56 80 44Q106 56 137 39M21 47Q52 62 80 46Q108 62 139 47" fill="none" stroke="#8fa3ea" stroke-width="2" stroke-linecap="round"/>`},
"khan-ran":{s:"c",n:"Khăn rằn",f:"Foulard à carreaux",prix:0},
"rien-c":{s:"c",n:"",f:"Cou nu",prix:0,d:()=>""},
"ran-do":{s:"c",n:"Khăn rằn đỏ",f:"Foulard à carreaux rouge",prix:30,d:()=>RAN("#c4261c")},
"rien-k":{s:"k",n:"",f:"Sans habit",prix:0,d:()=>""},
"ao-mua":{s:"k",n:"Áo mưa",f:"Cape de pluie",prix:100,nu:1,d:(o,g,d,mains)=>{const w=(a,s)=>{const x=a[0]+(a[2]-a[0])*.8,y=a[1]+(a[3]-a[1])*.8;return[x,y,s]},[lx,ly]=w(g),[rx,ry]=w(d),B="#155f7a",
 lh=ly<140,rh=ry<140,G=lh?`L${lx-4} ${ly-7}Q${lx-8} ${ly+6} ${lx-2} ${ly+12}Q36 160 36 184`:`Q34 146 28 184`,D=rh?`Q124 160 ${rx+2} ${ry+12}Q${rx+8} ${ry+6} ${rx+4} ${ry-7}L`:`Q126 146 `;
 return`<path d="M58 124${G}Q58 193 80 187Q102 193 ${rh?124:132} 184${D}102 124Q80 138 58 124Z" fill="#58c0dc" stroke="${B}" stroke-width="3.500" stroke-linejoin="round"/><path d="M80 142V184M58 148Q52 166 52 184M102 148Q108 166 108 184" fill="none" stroke="#a9e6f5" stroke-width="3.500" stroke-linecap="round"/><path d="M52 121Q80 140 108 121L111 134Q80 154 49 134Z" fill="#8adcf0" stroke="${B}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="80" cy="152" r="2.800" fill="${B}"/><circle cx="80" cy="165" r="2.800" fill="${B}"/>${mains}`},m:(o,g,d)=>""},
"ba-ba":{s:"k",n:"Áo bà ba",f:"Chemise du Mékong",prix:250,m:(o,g,d)=>manche(g,.72,"#8d4fa8","#4d2163")+manche(d,.72,"#8d4fa8","#4d2163"),d:()=>`<path d="M62 124Q50 132 46 156L42 180Q48 184 54 183L56 176L58 184Q80 188 102 184L104 176L106 183Q112 184 118 180L114 156Q110 132 98 124Q80 152 62 124Z" fill="#8d4fa8" stroke="#4d2163" stroke-width="3.500" stroke-linejoin="round"/><path d="M80 139V185" stroke="#4d2163" stroke-width="2.500"/><g fill="#fffaf0" stroke="#4d2163" stroke-width="1"><circle cx="84" cy="148" r="2.300"/><circle cx="84" cy="158" r="2.300"/><circle cx="84" cy="168" r="2.300"/><circle cx="84" cy="178" r="2.300"/></g><path d="M53 163H72V176Q62 179 54 176ZM91 163H107L106 176Q98 179 91 176Z" fill="#a56bbf" stroke="#4d2163" stroke-width="2.200" stroke-linejoin="round"/>`},
"ao-dai":{s:"k",n:"Áo dài Tết",f:"Tunique du Têt",prix:400,nu:1,m:(o,g,d)=>manche(g,.8,"#d92f22","#7d130c",13)+manche(d,.8,"#d92f22","#7d130c",13),d:()=>`<path d="M50 166Q46 180 50 190Q80 196 110 190Q114 180 110 166Z" fill="#fffaf0" stroke="#8a7a62" stroke-width="3" stroke-linejoin="round"/><path d="M62 126Q50 134 47 154Q46 164 50 172L56 170L54 190Q80 196 106 190L104 170L110 172Q114 164 113 154Q110 134 98 126Z" fill="#d92f22" stroke="#7d130c" stroke-width="3.500" stroke-linejoin="round"/><path d="M84 141Q98 146 109 158" fill="none" stroke="#7d130c" stroke-width="2.200"/><g fill="#ffcf2e" stroke="#7d130c" stroke-width="1"><circle cx="90" cy="143.500" r="2.200"/><circle cx="99" cy="148.500" r="2.200"/><circle cx="106.500" cy="155.500" r="2.200"/></g><path d="M62 124Q80 136 98 124L100 135Q80 148 60 135Z" fill="#d92f22" stroke="#7d130c" stroke-width="3" stroke-linejoin="round"/><path d="M61.500 132Q80 144 98.500 132" fill="none" stroke="#ffc629" stroke-width="2.200"/>${FLEUR5(68,154,.55,12)}${FLEUR5(86,167,.68,-14)}${FLEUR5(68,178,.7,30)}${FLEUR5(93,183,.48,6)}<path d="M72 160Q78 162 82 163M74 175Q80 172 83 170" fill="none" stroke="#ffc629" stroke-width="1.800" stroke-linecap="round"/>`},
"non-ket":{s:"t",n:"Nón kết",f:"Casquette",prix:80,d:()=>`<path d="M26 53C22 24 48 8 80 8S138 24 134 53Q80 66 26 53Z" fill="#2f78c4" stroke="#163f6e" stroke-width="3.500" stroke-linejoin="round"/><path d="M80 8C66 20 60 40 60 58M80 8C94 20 100 40 100 58" fill="none" stroke="#163f6e" stroke-width="2"/><circle cx="80" cy="8" r="4" fill="#ffc629" stroke="#163f6e" stroke-width="2"/><path d="M34 52Q80 38 126 52Q150 58 152 66Q118 62 80 64T8 66Q10 58 34 52Z" fill="#ffc629" stroke="#9c6a08" stroke-width="3.500" stroke-linejoin="round"/><path d="M80 22L83.500 30L92 31L85.500 36.500L87.500 45L80 40.500L72.500 45L74.500 36.500L68 31L76.500 30Z" fill="none"/><text x="80" y="40" font-family="Bungee,sans-serif" font-size="21" text-anchor="middle" fill="#fffaf0">Dạ</text>`},
"kieng":{s:"t",n:"Kiếng mát",f:"Lunettes de soleil",prix:90,d:()=>`<path d="M26 50L36 40M134 50L124 40" stroke="#17171c" stroke-width="5" stroke-linecap="round"/><path d="M34 32Q54 24 75 32Q77 52 58 54Q38 54 34 32ZM85 32Q106 24 126 32Q122 54 102 54Q83 52 85 32Z" fill="#2b2b33" stroke="#cf2a1e" stroke-width="4" stroke-linejoin="round"/><path d="M74 34Q80 30 86 34" fill="none" stroke="#cf2a1e" stroke-width="4.500"/><path d="M42 36L50 47M49 34L57 45M93 36L101 47M100 34L108 45" stroke="#7f8fa8" stroke-width="3" stroke-linecap="round"/>`},
"da-banh":{s:"k",n:"Áo đá banh",f:"Maillot de foot",prix:160,nu:1,m:(o,g,d)=>manche(g,.5,"#1f8a6d","#0c4436")+manche(d,.5,"#1f8a6d","#0c4436"),d:()=>haut("#1f8a6d","#0c4436",`<path d="M56 128L50 180M104 128L110 180" stroke="#fffaf0" stroke-width="4"/><text x="80" y="176" font-family="Bungee,sans-serif" font-size="27" text-anchor="middle" fill="#fffaf0" stroke="#0c4436" stroke-width="1">10</text>`)},
"do-bo":{s:"k",n:"Đồ bộ bông",f:"Ensemble à fleurs",prix:180,nu:1,m:(o,g,d)=>manche(g,.5,"#f7a1bd","#9c2f5b")+manche(d,.5,"#f7a1bd","#9c2f5b"),d:()=>`<path d="M48 168Q46 184 52 191H74L80 184L86 191H108Q114 184 112 168Z" fill="#f7a1bd" stroke="#9c2f5b" stroke-width="3.500" stroke-linejoin="round"/>`+haut("#f7a1bd","#9c2f5b",SEMIS("#fffaf0","#ffc629")+`<path d="M80 139V185" stroke="#9c2f5b" stroke-width="2"/>`)}};
// Variantes : le même dessin, d'autres couleurs, environ un tiers du prix. Visible et en vente seulement quand la tenue d'origine est achetée
const teindre=(k,P,o)=>{const p=PIECES[k],t=s=>{for(const[a,b]of P)s=s.split(a).join(b);return s};return{...p,...o,de:k,d:(...a)=>t(p.d(...a)),...(p.m?{m:(...a)=>t(p.m(...a))}:{})}};
Object.assign(PIECES,{
"ran-xanh":teindre("ran-do",[["#c4261c","#1f5fa8"]],{n:"Khăn rằn xanh dương",f:"Foulard à carreaux bleu",prix:10}),
"sen-vang":teindre("sen",[["#f47fa6","#f2a81d"],["#fbaac4","#ffcf4a"],["#ffd9e5","#fff0b0"],["#a3345f","#8a5206"]],{n:"Bông sen vàng",f:"Lotus jaune",prix:20}),
"mua-vang":teindre("ao-mua",[["#58c0dc","#ffc629"],["#8adcf0","#ffdf85"],["#a9e6f5","#fff0b8"],["#155f7a","#8a5a06"]],{n:"Áo mưa vàng",f:"Cape jaune",prix:35}),
"casque-xanh":teindre("casque",[["#cf2a1e","#1d8a70"],["#7d130c","#0c4436"],["#ffc629","#fffaf0"],["#ff8f7a","#8fe0c8"]],{n:"Nón bảo hiểm xanh lá",f:"Casque vert",prix:40}),
"ba-ba-nau":teindre("ba-ba",[["#8d4fa8","#a8713f"],["#4d2163","#553011"],["#a56bbf","#c08a55"]],{n:"Áo bà ba nâu",f:"Chemise brune",prix:85}),
"ba-ba-xanh":teindre("ba-ba",[["#8d4fa8","#3f8fcc"],["#4d2163","#173f63"],["#a56bbf","#6fb0e0"]],{n:"Áo bà ba xanh dương",f:"Chemise bleue",prix:85}),
"dai-xanh":teindre("ao-dai",[["#d92f22","#1f6fb5"],["#7d130c","#0f3557"]],{n:"Áo dài xanh dương",f:"Tunique bleue",prix:135}),
"dai-hong":teindre("ao-dai",[["#d92f22","#ec6f9a"],["#7d130c","#7a1f45"]],{n:"Áo dài hồng",f:"Tunique rose",prix:135})});
// Dans chaque partie : du moins cher au plus cher, les couleurs juste après leur tenue
const rangP=k=>PIECES[PIECES[k].de||k].prix+(PIECES[k].de?.5:0);
const BASE_T=["non-la","khan-ran","rien-k"],PLACES=[["t","Tête"],["c","Cou"],["k","Corps"]];
// Appelée par ke() à chaque couche : t = tête, c = cou, k = corps, m = manches. « o » est le dessin de base
const habit=(T,quoi,o,...a)=>{const p=PIECES[T["tckm".indexOf(quoi)]??T[2]];return quoi==="m"?p.m?p.m(o,...a):"":p.d?p.d(o,...a):o};
// ---------- Porte-monnaie
const entier=n=>Number.isSafeInteger(n)&&n>0?n:0,objet=o=>o&&typeof o==="object"&&!Array.isArray(o)?o:{};
function propreB(o){o=objet(o);const P=Array.isArray(o.p)?o.p:[],r=objet(o.r);
 return{o:Object.fromEntries(Object.entries(objet(o.o)).filter(([,v])=>Array.isArray(v)&&entier(v[0])).map(([k,v])=>[k,[v[0],entier(v[1])]])),
  p:[...PLACES.map(([s],i)=>PIECES[P[i]]?.s===s?P[i]:BASE_T[i]),entier(P[3])],r:{j:typeof r.j==="string"?r.j:"",n:Object.fromEntries(Object.entries(objet(r.n)).filter(([,v])=>entier(v)))}}}
// Deux appareils ou deux onglets : les achats s'ajoutent, une tenue achetée des deux côtés n'est payée qu'une fois, au prix du premier achat
// Rend un morceau de sauvegarde : rien du tout tant que personne n'a ouvert la boutique
function fusB(a,b){if(!a&&!b)return{};if(!a||!b)return{bout:a||b};a=propreB(a);b=propreB(b);const o={...a.o},max=(x,y)=>Object.fromEntries([...new Set([...Object.keys(x),...Object.keys(y)])].map(k=>[k,Math.max(x[k]||0,y[k]||0)]));
 for(const k in b.o)if(!o[k]||b.o[k][1]<o[k][1]||b.o[k][1]===o[k][1]&&b.o[k][0]<o[k][0])o[k]=b.o[k];
 return{bout:{o,p:b.p[3]>a.p[3]?b.p:a.p,r:a.r.j===b.r.j?{j:a.r.j,n:max(a.r.n,b.r.n)}:a.r.j>b.r.j?a.r:b.r}}}
// Le même objet tant que rien ne l'a remplacé : on peut le modifier sur place
let bVu=null;const bourse=()=>S.bout&&S.bout===bVu?bVu:bVu=S.bout=propreB(S.bout);
// Solde = total gagné moins prix payés. Le total ne baisse jamais. Il peut manquer des points si deux appareils ont acheté chacun de leur côté : on affiche alors 0
const reste_=()=>S.xp-Object.values(bourse().o).reduce((x,v)=>x+v[0],0),solde=()=>Math.max(0,reste_());
const aMoi=k=>!PIECES[k].prix||!!S.bout?.o?.[k],enVente=k=>!PIECES[k].de||aMoi(PIECES[k].de)||aMoi(k);
const porte=()=>{const P=S.bout?.p;return BASE_T.map((b,i)=>P&&PIECES[P[i]]?.s===PLACES[i][0]&&aMoi(P[i])?P[i]:b)};
// Une tunique ou une cape cache le foulard : il est retiré, on peut le remettre ensuite
const avec=(T,k)=>{const p=PIECES[k],R=[...T];R[PLACES.findIndex(([s])=>s===p.s)]=k;if(p.nu)R[1]="rien-c";return R};
function acheter(k){relire();const B=bourse(),p=PIECES[k];if(!aMoi(k)){if(!enVente(k)||reste_()<p.prix)return false;B.o[k]=[p.prix,Date.now()]}B.p=[...avec(porte(),k),Date.now()];save();return true}
const mettre=T=>{relire();bourse().p=[...T,Date.now()];save()};
// ---------- Gains, sauf l'onglet Mots qui a sa propre règle : la même chose facile refaite le même jour rapporte la moitié, puis 2. Demain, tout repart
const faitJour=(k,ajout=0)=>{relire();const B=bourse(),j=jour();if(B.r.j!==j)B.r={j,n:{}};const n=B.r.n[k]||0;if(ajout)B.r.n[k]=n+ajout;return n};
let reduit=false;
const reduire=(gain,k,pleins)=>{const n=faitJour(k,1);reduit=n>=pleins;return n<pleins?gain:n===pleins?Math.ceil(gain/2):2};
// Leçon, « Répète après Kè » et « M'entraîner » ; une révision et une conversation restent toujours pleines
const gainFin=gain=>{reduit=false;return ses.l?reduire(gain,"l-"+ses.l.id,1):ses.phr?reduire(gain,"phrases",2):ses.parle&&ses.fait?reduire(gain,"parler",2):gain};
const motReduit=()=>reduit?"<br>Déjà fait aujourd'hui : moins de points.":"";
// Une phrase vraiment dite au micro : 1 point, une fois par phrase, 10 par jour. Sans compter la journée pour la série
function voixDite(){const e=ses?.file[0];if(!e||e.dit||faitJour("voix")>=10)return;e.dit=1;faitJour("voix",1);gagner(1,false);$("#res")?.insertAdjacentHTML("beforeend",`<p style="margin-top:4px"><b>+1 point</b> pour l'avoir dit.</p>`)}
// ---------- « M'entraîner » dans l'onglet Phrases : les phrases apprises vues il y a le plus longtemps
const apprises=()=>PHR.filter(x=>S.srs[cle(x)]);
const boutonPhrases=()=>{const n=Math.min(10,apprises().length);return n>2?`<button class="btn" id="entr" style="width:100%;margin-top:30px">M'entraîner sur ${n} phrases</button>`:""};
function entrainer(){const v=mel(apprises().sort((a,b)=>(S.srs[cle(a)].t||0)-(S.srs[cle(b)].t||0)).slice(0,18)).slice(0,10);if(!v.length)return;ses={l:null,phr:1,file:v.map(auHasard),fait:0,err:0};montrer()}
// ---------- Écran
const ETO=()=>`<svg class="et" viewBox="0 0 24 24" aria-hidden="true">${ETOILE}</svg>`,OUI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500L9.500 18L20 6.500" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const points=n=>`${n}&nbsp;point${n>1?"s":""}`;
const boutonTenues=()=>`<button class="vers-b" id="vers-b">Tenues ${ETO()}<span>${solde()}<span class="hors"> point${solde()>1?"s":""} à dépenser</span></span></button>`;
let essai=null;
const nomP=k=>{const p=PIECES[k];return p.n?`<span lang="vi">${p.n}</span>`:p.f},CADRE={t:"4 -6 152 142",c:"24 66 112 105",k:"8 100 146 100"};
function boutique(){
 retenir();taire();relire();ecran="boutique";ses=null;essai=null;
 app.innerHTML=`<div class="page"><header class="haut"><button class="retour-b" id="rb" aria-label="Retour aux leçons"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 class="nom titre">Tenues</h1><span class="stat">${ETO()}<b id="sb"></b> <span id="sbt"></span></span></header>
 <section class="essai" aria-label="Kè essaie"><div><div id="et" role="status"></div><button class="btn" id="ab"></button></div><span id="ek"></span></section>
 ${PLACES.map(([s,t],i)=>`<section class="partie"><h2>${t}</h2><div class="pieces">${Object.keys(PIECES).filter(k=>PIECES[k].s===s).sort((a,b)=>rangP(a)-rangP(b)).map(k=>`<button class="piece" data-t="${k}">${ke("","",avec(["rien-t","rien-c","rien-k"],k)).replace(/viewBox="[^"]*"/,`viewBox="${CADRE[s]}"`)}<b>${nomP(k)}</b>${PIECES[k].n?`<small>${PIECES[k].f}</small>`:""}<span class="et-p"></span></button>`).join("")}</div></section>`).join("")}
 <p style="text-align:center;margin-top:28px"><button class="btn sec" id="tb">Remettre la tenue de base</button></p>
 <details class="pli carte regle-b"><summary>Comment gagner des points${CHEVRON}</summary><ul><li>Leçon : 10 à 15</li><li>Révision, partie de Mots ou entraînement de phrases : 5 à 10</li><li>Répète après Kè, ou une conversation : 10</li><li>Phrase dite au micro : 1 de plus, 10 par jour au plus</li></ul><p>La même chose refaite le même jour rapporte moins. Les mêmes mots comptent une fois par jour. Acheter ne baisse ni ton total, ni ton objectif du jour, ni ta série.</p></details></div>${onglets()}`;
 $("#rb").onclick=()=>{if(pret())accueil("ici")};
 app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{if(!pret())return;const k=b.dataset.t;if(aMoi(k)){essai=null;mettre(avec(porte(),k))}else essai=essai===k?null:k;peindreB()});
 $("#tb").onclick=()=>{if(!pret())return;essai=null;mettre(BASE_T);peindreB("C'est sa tenue de base.")};
 $("#ab").onclick=confirmer;peindreB();change();scrollTo(0,0)}
// Tout se met à jour sur place : VoiceOver garde l'endroit où il est
const couleurs=k=>Object.keys(PIECES).filter(x=>PIECES[x].de===k&&!aMoi(x)).length;
function peindreB(dit="",joie=false,n=0){
 const P=porte(),T=essai?avec(P,essai):P,s=solde(),dette=-reste_(),p=essai&&PIECES[essai],manque=p?p.prix-reste_():0;
 $("#sb").textContent=s;$("#sbt").textContent=s>1?"points":"point";$("#ek").innerHTML=ke(joie?"joie":"","",T);
 $("#et").innerHTML=p?`<h2>${nomP(essai)}</h2><p>${p.f}, ${points(p.prix)}.${manque>0?` Il t'en manque ${manque}.`:""}</p>`:`<h2>${dit&&joie?dit:"Kè est prêt"}</h2><p>${dit&&!joie?dit:dette>0?`Deux achats faits en même temps sur deux appareils. Tes ${points(dette)} suivants les finissent de payer.`:n?`Nouveau : ${n>1?n+" autres couleurs":"une autre couleur"}, à côté.`:"Touche une tenue pour l'essayer."}</p>`;
 const b=$("#ab");b.hidden=!p||manque>0;b.textContent="Acheter";
 app.querySelectorAll("[data-t]").forEach(c=>{const k=c.dataset.t,mis=T.includes(k),moi=aMoi(k),vu=k===essai;c.hidden=!enVente(k);c.classList.toggle("vue",vu);c.classList.toggle("mise",mis&&!vu);c.classList.toggle("acq",moi);c.setAttribute("aria-pressed",mis);
  c.querySelector(".et-p").innerHTML=vu?"Essayée":mis?`${OUI}Portée`:moi?PIECES[k].prix?"À toi":"Gratuit":`${ETO()}${PIECES[k].prix}<span class="hors"> points</span>`})}
function confirmer(){if(!pret()||!essai)return;const k=essai,p=PIECES[k],d=document.createElement("dialog");relire();
 d.setAttribute("aria-labelledby","dq");d.innerHTML=`<b id="dq">Acheter ${nomP(k)}&nbsp;?</b><br>${points(p.prix)}. Il t'en restera ${solde()-p.prix}.<div><button class="btn" id="oui-b">Acheter</button><button class="btn sec" id="non-b">Pas maintenant</button></div>`;
 app.append(d);d.onclose=()=>{d.remove();change()};d.showModal();d.querySelector("#non-b").onclick=()=>d.close();
 d.querySelector("#oui-b").onclick=()=>{d.close();if(essai!==k)return;const ok=acheter(k);essai=ok?null:k;if(ok)bruit("fin");peindreB(ok?`${nomP(k)}, c'est à lui&nbsp;!`:"",ok,ok&&couleurs(k));const c=$(`[data-t="${k}"]`);c?.focus({preventScroll:true})}}
document.addEventListener("click",e=>{if(e.target.closest("#vers-b")&&pret())boutique();else if(e.target.closest("#entr")&&pret())entrainer()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ecran==="boutique"){relire();if(essai&&aMoi(essai))essai=null;peindreB()}});
