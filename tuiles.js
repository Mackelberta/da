// Lot 2 : tuiles « objet encadré » et petits détails du paysage sur les côtés. Se charge après fonds.js (OBJET, couleurs --p0 à --p5)
const objetTuile=(l,x,y,w)=>{const o=OBJET[l.id];return`<use href="#${+o===o?"dc"+o:"ob"+l.id}" x="${x}" y="${y}" width="${w}" height="${w}"/>`};
// Une leçon sans objet garde le carreau d'avant. etat : fait, ouvert, ferme
const faceTuile=(l,u,etat)=>{if(OBJET[l.id]===undefined)return dalle(u,etat);
 const f=etat==="ferme",[a,b,c]=f?["#f3d58a","#eac670","#f8e1a4"]:etat==="ouvert"?POSE:COUL[u%COUL.length];
 return`<svg class="cx ${etat}" viewBox="0 0 100 100" aria-hidden="true" style="--ta:${a};--tb:${b};--tc:${c}"><use href="#cx${u%MOTIF.length}"/><rect x="12" y="12" width="76" height="76" rx="20" fill="${f?"#fbe8b6":"#fffaf0"}" stroke="${f?"#dfb45c":"#3b1213"}" stroke-opacity="${f?1:.18}" stroke-width="2.5"/>${objetTuile(l,17,16.5,66)}</svg>`};
// Détails : tons du paysage seulement, pour rester derrière les tuiles. Cadre de 64
const DETAIL=(()=>{const P=(k,d)=>`<path class="p${k}" d="${d}"/>`,L=(k,d,w=3)=>`<path class="l${k}" stroke-width="${w}" d="${d}"/>`,C=(k,x,y,r)=>`<circle class="p${k}" cx="${x}" cy="${y}" r="${r}"/>`;return{
 pot:P(2,"M32 44C14 42 6 30 5 18C21 20 30 30 32 44ZM32 44C34 30 43 20 59 18C58 30 50 42 32 44ZM32 44C23 30 24 14 32 3C40 14 41 30 32 44Z")+L(3,"M32 42V16M29 38Q24 29 15 25M35 38Q40 29 49 25",1.500)+P(3,"M15 42H49V48H46L43 61H21L18 48H15Z"),
 lampadaire:P(3,"M18 62Q18 56 24 55H30Q36 56 36 62Z")+L(3,"M27 58V14Q27 5 36 5H42V12",3.500)+P(5,"M34 20H50L53 27Q42 33 31 27Z")+P(3,"M37 11H47L53 21H31Z"),
 bambou:L(3,"M20 62V4M36 62V16M50 62V28",5)+L(1,"M17 24H23M17 44H23M33 32H39M33 48H39M47 44H53",2)+P(2,"M21 16Q34 4 44 8Q36 18 21 16ZM37 28Q48 16 60 20Q52 32 37 28ZM19 36Q8 26 2 32Q8 42 19 36Z"),
 cerfvolant:P(4,"M36 1L56 20L32 42L16 15Z")+P(5,"M36 1L32 42L16 15Z")+L(3,"M36 1L32 42M16 15L56 20",1.500)+L(3,"M32 42Q20 46 26 53T16 62",2)+P(4,"M25 48L18 44V52ZM25 48L33 46L31 54Z"),
 lanterne:L(3,"M32 2V12M32 48V62",2.5)+P(4,"M32 12C56 12 56 48 32 48S8 12 32 12Z")+L(5,"M32 13V47M22 15Q14 30 22 45M42 15Q50 30 42 45",2)+P(3,"M23 9H41V14H23ZM23 46H41V51H23Z"),
 papillon:P(4,"M31 30C22 8 4 10 6 24C7 34 20 36 31 32ZM33 30C42 8 60 10 58 24C57 34 44 36 33 32Z")+P(2,"M31 33C18 35 12 46 20 52C27 56 32 46 31 33ZM33 33C46 35 52 46 44 52C37 56 32 46 33 33Z")+C(5,16,21,3.500)+C(5,48,21,3.500)+L(3,"M32 24V46",4)+L(3,"M32 23L26 13M32 23L38 13",2),
 arbre:P(3,"M28 36H36V62H28Z")+P(2,"M32 4C48 4 58 16 54 28C58 40 46 46 32 46S6 40 10 28C6 16 16 4 32 4Z")+C(1,24,20,6)+C(1,40,28,5),
 lotus:P(4,"M32 46C12 46 4 34 2 24C14 22 24 30 32 46C40 30 50 22 62 24C60 34 52 46 32 46Z")+P(5,"M32 46C20 34 20 18 32 8C44 18 44 34 32 46Z")+L(3,"M8 54H56M20 60H44",2.5),
 barque:P(3,"M2 36Q32 46 62 32Q56 50 40 50H20Q8 50 2 36Z")+P(4,"M18 38Q32 12 46 37Z")+L(2,"M4 57H26M34 60H58",2.5),
 banane:P(3,"M29 62Q32 44 30 26H35Q38 44 37 62Z")+P(2,"M32 28C24 12 10 12 3 26C14 22 24 24 32 28ZM32 28C40 12 54 12 61 26C50 22 40 24 32 28ZM32 28C18 24 6 32 6 46C14 36 24 32 32 28ZM32 28C46 24 58 32 58 46C50 36 40 32 32 28ZM32 28C26 16 30 6 40 2C40 12 38 22 32 28Z")+C(4,29,31,4)+C(4,37,32,4),
 avion:P(5,"M4 30L60 6L44 52L30 38Z")+P(3,"M60 6L30 38L28 54L22 36Z")+L(3,"M4 58Q12 60 18 54",2.5),
 velo:`<circle class="l3" stroke-width="3.5" cx="15" cy="44" r="12"/><circle class="l3" stroke-width="3.5" cx="49" cy="44" r="12"/>`+L(4,"M15 44L25 24H43L31 44H15M31 44L23 18M49 44L41 14",3.5)+L(3,"M17 18H29M34 14H42",3.5),
 fanions:P(4,"M5 17L19 22L10 36ZM45 22L59 17L54 36Z")+P(5,"M24 23.500H40L32 41Z")+L(3,"M2 14Q32 32 62 14",2.500),
 ballons:L(3,"M22 32Q24 48 32 62M44 26Q42 48 32 62",2)+P(4,"M22 4C34 4 36 20 22 32C8 20 10 4 22 4Z")+P(2,"M44 0C55 0 57 15 44 26C31 15 33 0 44 0Z"),
 branche:L(3,"M4 60Q20 44 36 34T57 10M28 39L50 38M18 49L12 30",3.5)+[[12,28],[36,32],[52,38],[55,12],[46,20]].map(([x,y])=>[0,72,144,216,288].map(a=>`<circle class="p5" cx="${x}" cy="${y-5}" r="4" transform="rotate(${a} ${x} ${y})"/>`).join("")+C(4,x,y,2.5)).join("")}})();
const DETAILS=["lampadaire pot","cerfvolant bambou","papillon lanterne","arbre papillon","banane pot","barque lotus","avion arbre","velo lampadaire","fanions ballons","pot lanterne","branche fanions","cerfvolant velo"].map(s=>s.split(" "));
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(DETAIL).map(([k,h])=>`<symbol id="dt${k}" viewBox="0 0 64 64">${h}</symbol>`).join("")}</svg>`);
// Un détail en face de chaque tuile ; tuile au centre : nuage ou oiseaux de l'autre côté. Kè garde sa place
const border=(i,ls,X,H,suiv)=>ls.map((l,k)=>{const c=X(k)===160,d=c?(k/2+i)%2:X(k)<160,la=l===suiv,P=(x,y,w,h,v)=>`<svg class="semis" viewBox="0 0 ${v} ${v}" aria-hidden="true" style="left:${x}px;top:${k*H+y}px;width:${w}px;height:${w}px" data-y="${k},${y}"><use href="#${h}"/></svg>`;
 return(la?"":P(c?(d?250:8):d?226:32,k%2?8:20,62,"dt"+(DETAILS[i]||DETAILS[0])[k%2],64))+(c?P(la||d?12:262,la?24:50,42,"fe"+(k/2+i)%2,48):"")}).join("");
document.head.insertAdjacentHTML("beforeend",`<style>
.chemin .dalle>i,.chemin .dalle:not(.close)>i>.cx{width:92px;height:92px}.chemin .dalle.close>i>.cx{width:80px;height:80px}
.chemin .dalle:not(.close):not(.or):not(:active)>i{box-shadow:0 9px 0 var(--o),0 0 0 4px var(--clair),0 9px 0 4px #3b121326}
.chemin .dalle>i>.cadenas{left:auto;top:auto;right:-7px;bottom:-5px;width:32px;height:32px;padding:7px;box-shadow:0 0 0 2px #d9a94d}
.carreau{--da:#f28a55;--db:#ffc629;--dc:#fffaf0;--dt:#a5452f}
.chemin .dalle.close{--da:#ecc36c;--db:#f0cd7f;--dc:#fdf0cd;--dt:#a87a30;--bl:#ecc36c}
</style>`);
