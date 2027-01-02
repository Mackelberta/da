// Décors : un paysage par chapitre (dans l'ordre de UNITES), un lieu pour les exercices, un objet par leçon. Aucune animation.
// Couleurs : ciel, lointain, milieu, sol, accent, clair
const FPAL=[
["#ffe7a3","#f8d184","#eda95c","#d9853f","#cf4a2c","#fff6dc"],
["#e9efbf","#cfdf98","#aac873","#84ad55","#e9b13a","#fbf8d6"],
["#ffd3bd","#f7b09a","#e58a7c","#b9606a","#cf2a1e","#fff0d8"],
["#e3eebf","#c3da93","#93b964","#6c9a4b","#d9653a","#fff8dc"],
["#ffe3a6","#f3cb7b","#b9bd62","#84994a","#c9482c","#fff6dc"],
["#cfe9dc","#a9d6c6","#7dbfb0","#4f9f98","#e0702f","#fff6dc"],
["#fbeab0","#dddb8c","#b6c56a","#8fab50","#b5552f","#fff8dc"],
["#d6e9e2","#b4d3c9","#e0b98a","#c08c62","#d1452b","#fff6dc"],
["#ffddb0","#f6bd84","#e58f58","#c56b3d","#1d7a45","#fff3d6"],
["#f6cfc4","#e3a5a4","#b9788b","#8b5570","#ffc629","#fff0d0"],
["#ffe08a","#ffc95a","#f2a03c","#d9702c","#cf2a1e","#fff4cf"],
["#ffd0a0","#f5aa78","#d57d60","#a3524c","#ffc629","#fff0d0"],
// lieux : entrée, salon, cuisine, repas, chambre, classe, resto, salle de bain, terrain, pluie
["#ffe3ae","#f6cd86","#dba05a","#b8743f","#1d7a45","#fff6dc"],
["#fbdcae","#f3c284","#d98a55","#b06a44","#cf2a1e","#fff4da"],
["#dcebcf","#b9d6ac","#8fb98a","#b98a55","#d9552f","#fffaf0"],
["#ffe0a6","#f8c878","#d9924a","#a9623a","#cf2a1e","#fff8e4"],
["#e6dcee","#cdbddd","#a78fbf","#8a6f9f","#f0b02a","#fff8ee"],
["#e2ecc8","#c6d9a2","#4f8a63","#b58a52","#d9552f","#fffaf0"],
["#ffd9b4","#f9b98a","#dd8455","#a85a3e","#cf2a1e","#fff6dc"],
["#d3ebe8","#b0d8d4","#7fb9b6","#6d9fa3","#e0702f","#fffdf6"],
["#dcefc6","#b9dd9a","#8fc274","#6aa456","#cf4a2c","#fffdf0"],
["#d5e2e8","#b6c9d4","#8ea9b8","#708d9e","#e0a02a","#f6fbfb"]];
const FS=(()=>{
const P=(c,d)=>`<path class="p${c}" d="${d}"/>`,R=(c,x,y,w,h,r=0)=>`<rect class="p${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:""}/>`,C=(c,x,y,r)=>`<circle class="p${c}" cx="${x}" cy="${y}" r="${r}"/>`,L=(c,d,w=2)=>`<path class="l${c}" d="${d}" stroke-width="${w}"/>`,G=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const sol=(c,y,a=8)=>P(c,`M0 ${y}C65 ${y-a} 130 ${y-a} 195 ${y}S325 ${y+a} 390 ${y}V262H0Z`);
const nuage=(x,y,s)=>G(x,y,s,P("n","M6 24A10 10 0 0 1 9 5A15 15 0 0 1 37 2A12 12 0 0 1 55 10A7.500 7.500 0 0 1 54 24Z"));
const palmier=(x,y,h,p=10,t=3,f=2)=>L(t,`M${x} ${y}Q${x+p*.1} ${y-h*.6} ${x+p} ${y-h}`,4.5)+G(x+p,y-h,h/95,[[-1,0],[1,0]].map(([s])=>`<g transform="scale(${s} 1)">${P(f,"M0 0C14 -20 34 -18 44 4C32 -6 18 -6 0 0Z")+P(f,"M0 0C18 -6 34 6 36 26C26 12 14 6 0 0Z")+P(f,"M0 0C4 -22 20 -34 34 -28C22 -24 10 -14 0 0Z")}</g>`).join("")+C(4,-4,6,4.5)+C(4,5,7,4.5));
const arbre=(x,y,s,f=2,t=3)=>G(x,y,s,P(t,"M-4.500 0L-2.500 -36H2.500L4.500 0Z")+P(f,"M-26 -36Q-31 -50 -17 -54Q-14 -69 2 -67Q18 -69 20 -54Q32 -50 26 -37Q14 -27 0 -31Q-14 -27 -26 -36Z"));
// maison tube : étages, balcon, toit ou terrasse
const tube=(x,y,w,h,c,toit)=>R(c,x,y-h,w,h)+(toit?P(4,`M${x-4} ${y-h}L${x+w/2} ${y-h-15}L${x+w+4} ${y-h}Z`):R(3,x-2,y-h-5,w+4,6)+R(3,x+w*.55,y-h-16,10,11))+rep(Math.floor((h-30)/28),i=>{const k=y-h+9+i*28;return R(5,x+6,k,w/2-9,13,2)+R(5,x+w/2+3,k,w/2-9,13,2)+L(3,`M${x+3} ${k+18}H${x+w-3}`,2.5)})+R(3,x+7,y-20,w-14,20,2)+P(4,`M${x+2} ${y-25}H${x+w-2}L${x+w+2} ${y-17}H${x-2}Z`);
const toit=(x,y,w,h,m)=>R(m??5,x+10,y-h*.5,w-20,h*.5)+P(4,`M${x-4} ${y-h*.48}Q${x+14} ${y-h*.6} ${x+22} ${y-h}H${x+w-22}Q${x+w-14} ${y-h*.6} ${x+w+4} ${y-h*.48}Z`)+R(3,x+w/2-8,y-h*.34,16,h*.34)+R(3,x+20,y-h*.34,12,10,1)+R(3,x+w-32,y-h*.34,12,10,1);
const barque=(x,y,s,c=3)=>G(x,y,s,P(c,"M-44 -8Q0 8 44 -10Q34 12 18 12H-20Q-36 10 -44 -8Z")+C(4,-14,-5,6)+C(2,-3,-6,6)+C(4,8,-5,6)+C(5,-8,-13,5.500)+C(4,2,-14,5.500)+L(c,"M26 -6V-58",2.5)+C(5,26,-50,5)+C(4,26,-60,4.500));

const lampion=(x,y,s,c=4)=>G(x,y,s,L(3,"M0 -16V-10M0 10V19",2)+`<ellipse class="p${c}" cx="0" cy="0" rx="12" ry="10"/>`+R(5,-5,-12,10,3)+R(5,-5,9,10,3));
const oiseaux=(x,y)=>L(3,`M${x} ${y}q5 -6 9 0q5 -6 9 0M${x+24} ${y+9}q4 -5 7 0q4 -5 7 0`,1.800);
const parasol=(x,y,s,c=4)=>G(x,y,s,L(3,"M0 0V-44",3)+P(c,"M-30 -36Q-22 -60 0 -62Q22 -60 30 -36Z")+P(5,"M-10 -36Q-8 -58 0 -62Q8 -58 10 -36Z"));
const etal=(x,y,w,c)=>R(5,x+4,y-46,w-8,46)+R(3,x+2,y-20,w-4,20,2)+rep(Math.floor((w-8)/11),i=>C(i%2?4:2,x+10+i*11,y-23,5.5))+rep(6,i=>P(i%2?5:c,`M${x-3+i*(w+6)/6} ${y-60}h${(w+6)/6}v14a${(w+6)/12} 6 0 0 1 -${(w+6)/6} 0Z`));
const fleur=(x,y,r)=>rep(5,i=>{const a=i*1.2566-1.57;return C(5,+(x+Math.cos(a)*r).toFixed(1),+(y+Math.sin(a)*r).toFixed(1),r*.78)})+C(4,x,y,r*.5);
const lotus=(x,y,s)=>G(x,y,s,P(5,"M0 0C-20 0 -26 -12 -26 -18C-12 -18 -4 -10 0 0C4 -10 12 -18 26 -18C26 -12 20 0 0 0Z")+P(4,"M0 0C-12 -10 -10 -24 0 -32C10 -24 12 -10 0 0Z"));
const feuilleEau=(x,y,r)=>`<ellipse class="p3" cx="${x}" cy="${y}" rx="${r}" ry="${r*.3}"/>`;
// Personnages entiers : tête avec visage, bras, jambes, chaussures. f = cheveux longs, sac, haut = bras levé, chap = nón lá, mi = assis derrière une table (sans jambes)
const gens=(x,y,s,c=4,{f,sac,haut,chap,mi}={})=>G(x,y,s,(sac?R(3,-15,-39,30,19,5):"")+(f?P("k","M-10.500 -52Q-13 -38 -10 -33H10Q13 -38 10.500 -52Z"):"")+(mi?"":P("k","M-8 -19H8L7 -3H1L0 -13L-1 -3H-7Z")+P(5,"M-9 0Q-9 -4.500 -4 -4.500H-.8V0ZM9 0Q9 -4.500 4 -4.500H.8V0Z"))+L("t","M-9 -33L-13 -22",4)+L(c,"M-8 -34L-11 -27",5.500)+(haut?L("t","M9 -34L15.500 -45",4)+L(c,"M8 -34L12 -40",5.500):L("t","M9 -33L13 -22",4)+L(c,"M8 -34L11 -27",5.500))+P(c,"M-9 -16V-32Q-9 -39.500 0 -39.500T9 -32V-16Z")+R("t",-2.500,-42,5,5,2)+C("t",0,-50,10)+P("k","M-10.500 -49Q-12 -62 0 -62T10.500 -49Q7 -57 0 -57T-10.500 -49Z")+C("k",-3.800,-49,1.400)+C("k",3.800,-49,1.400)+L("k","M-3 -45Q0 -42.500 3 -45",1.300)+(chap?P(5,"M-18 -56L0 -73L18 -56Q0 -51 -18 -56Z")+L(3,"M-10 -60Q0 -57 10 -60",1.200):""));
// Hauteur d'un fil « M0 a Q98 b 195 c T390 d » à l'endroit x : ce qu'on y accroche le touche vraiment
const fil=(a,b,c,d)=>x=>{const g=x<195,t=(g?x:x-195)/195,[p,q,r]=g?[a,b,c]:[c,2*c-b,d];return+((1-t)**2*p+2*t*(1-t)*q+t*t*r).toFixed(1)};
// Scooter vu de côté, avec son conducteur
const scooter=(x,y,s,c=5)=>G(x,y,s,C(5,18,-12,12)+C(3,18,-12,4.500)+C(5,86,-12,12)+C(3,86,-12,4.500)+P(4,"M4 -18Q6 -38 26 -38H52L58 -22H66L74 -56H83L92 -26Q101 -24 101 -14H98Q94 -27 84 -25Q75 -23 72 -12H32Q29 -26 17 -26Q8 -26 4 -18Z")+L(5,"M78 -54L72 -64H64",4)+L("k","M36 -41L56 -41L59 -22",8)+P(c,"M25 -38Q22 -70 40 -71Q51 -69 49 -38Z")+L("t","M42 -62L54 -54L66 -62",5)+C("t",43,-82,11)+P(4,"M30.500 -81Q29 -97 43 -97Q57 -97 57 -84Q44 -88 30.500 -81Z")+C("k",50,-80,1.700));
const bol=(x,y,s,c=5)=>G(x,y,s,P(c,"M-18 -12H18Q16 2 7 3V6H-7V3Q-16 2 -18 -12Z")+`<ellipse class="p4" cx="0" cy="-12" rx="15" ry="4"/>`),vapeur=(x,y)=>L(5,`M${x-7} ${y}q-6 -8 0 -15t0 -14M${x+7} ${y}q-6 -8 0 -15t0 -14`,3);
const scene=[
// 0 ruelle de maisons tubes, fils électriques
rep(7,i=>R(1,i*58-10,92+(i*37%40),46,140))+nuage(40,30,1)+nuage(290,52,.8)+sol(3,232,2)+tube(6,234,44,120,2)+tube(54,234,40,88,1,1)+tube(98,234,46,136,2,0)+tube(262,234,42,104,2,1)+tube(308,234,38,142,1)+tube(349,234,38,96,2,1)+L(3,"M0 118Q70 142 150 112M240 116Q310 146 390 118M0 126Q70 152 150 118M240 122Q310 154 390 126",1.600)+L(3,"M150 234V100M143 108H157M240 234V104M233 112H247",4)+R(3,0,233,390,30)+gens(176,252,.95,4,{haut:1})+gens(214,252,.95,5,{f:1})+G(0,-22,1,P(5,"M160 176H190A5 5 0 0 1 195 181V192A5 5 0 0 1 190 197H180L174 204V197H160A5 5 0 0 1 155 192V181A5 5 0 0 1 160 176Z")+C(4,167,187,2)+C(4,175,187,2)+C(4,183,187,2)),
// 1 rizières en terrasses : les courbes des tons
C("n",300,62,24)+nuage(50,36,1)+nuage(226,84,.7)+P(1,"M0 150L56 92L104 136L168 70L244 142L306 104L390 150V262H0Z")+sol(1,164,14)+sol(2,182,-12)+L(5,"M0 186C65 198 130 198 195 186S325 174 390 186",2.500)+sol(1,202,12)+L(5,"M0 205C65 193 130 193 195 205S325 217 390 205",2.500)+sol(2,222,-10)+L(5,"M0 226C65 236 130 236 195 226S325 216 390 226",2.500)+sol(3,242,8)+gens(64,222,.8,4,{chap:1})+gens(100,228,.8,2,{chap:1,f:1})+palmier(340,224,74,-8)+palmier(362,228,54,10),
// 2 soir sur l'eau : lune, pont, lotus
C("n",84,60,28)+nuage(250,44,1)+P(1,"M0 168Q60 130 120 160T250 150T390 168V262H0Z")+R(2,0,188,390,74)+P(3,"M-2 190Q195 112 392 190V200Q195 128 -2 200Z")+gens(292,162,.8,4)+gens(315,167,.8,5,{f:1})+rep(9,i=>{const x=24+i*43,y=188-60*(1-((x-195)/195)**2)*.62;return L(3,`M${x} ${y+6}V${y-14}`,2.500)})+L(3,"M-2 174Q195 96 392 174",2.500)+[67,131,259,323].map((x,i)=>lampion(x,[178,157,157,178][i],.62)).join("")+L(5,"M20 212H40M120 222H150M262 214H300M190 236H230",2.500)+feuilleEau(54,234,26)+feuilleEau(104,246,20)+feuilleEau(330,236,28)+feuilleEau(282,248,20)+lotus(56,232,.7)+lotus(334,234,.85),
// 3 jardin : aréquiers, bananiers, maison
nuage(38,40,1)+nuage(286,30,.9)+P(1,"M0 160Q50 120 100 150T210 140T310 150T390 160V262H0Z")+sol(2,204,6)+toit(112,218,130,84)+palmier(40,222,128,-6)+palmier(74,222,98,10)+palmier(330,222,136,8)+sol(3,226,4)+rep(13,i=>L(5,`M${i*31+8} 232V216M${i*31+3} 222H${i*31+34}`,3))+gens(238,252,.9,4)+gens(263,252,.86,5,{f:1})+gens(286,253,.6,4)+gens(308,252,.86,2,{f:1,haut:1})+gens(334,252,.9,5)+[22,96,150,366].map(x=>fleur(x,240,4.5)).join(""),
// 4 maison sur pilotis du delta, portail, cocotiers
C("n",72,58,24)+nuage(228,36,1)+P(1,"M0 166C60 140 120 156 195 150S330 138 390 166V262H0Z")+palmier(252,214,112,12)+palmier(366,218,136,-14)+palmier(22,218,104,12)+sol(2,206,4)+toit(74,200,150,92)+rep(5,i=>L(3,`M${92+i*29} 200V226`,5))+R(3,80,197,138,6)+L(3,"M204 200L232 228M218 200L246 228M209 205H223M215 211H229M221 217H235M227 223H241",3)+sol(3,226,3)+G(304,226,1,R(5,-34,-46,9,46)+R(5,25,-46,9,46)+P(4,"M-44 -44L-34 -60H34L44 -44Z")+[-24,-10,4,18].map(x=>R(3,x-1,-34,3.5,34)).join(""))+L(5,"M30 240H74M130 246H176M320 244H360",2.500)+gens(262,250,.95,4,{haut:1}),
// 5 à table : grande tablée dehors, marmite, rivière
C("n",316,58,26)+nuage(44,34,1)+P(1,"M0 156Q60 134 120 150T250 144T390 156V200H0Z")+R(2,0,164,390,40)+L(5,"M10 182H30",2.500)+barque(58,184,.6)+palmier(26,206,112,10,3,2)+palmier(372,206,96,-12,3,2)+P(4,"M76 104L196 74L316 104L310 112H82Z")+L(3,"M90 110V222M302 110V222",5)+lampion(140,118,.8)+lampion(196,112,.9)+lampion(252,118,.8)+R(3,0,214,390,48)+gens(122,207,.98,4,{mi:1})+gens(164,207,.94,5,{mi:1,f:1})+gens(228,207,.94,3,{mi:1,f:1})+gens(270,207,.98,4,{mi:1})+R(5,92,192,208,9,4)+L(5,"M110 200L104 240M282 200L288 240",6)+bol(122,188,.62)+bol(160,189,.6)+`<ellipse class="p5" cx="196" cy="188" rx="22" ry="4.500"/>`+P(4,"M180 187Q186 178 197 181T212 184L218 180V190L211 187Q197 192 180 187Z")+C(5,186,185,1.200)+bol(234,189,.6)+bol(270,188,.62)+[128,196,264].map(x=>R(2,x-13,226,26,7,3)+L(2,`M${x-9} 232V246M${x+9} 232V246`,3.500)).join("")+G(346,232,1,R(2,-22,-8,44,18,3)+R(4,-18,-34,36,26,5)+R(5,-23,-37,46,5,2))+vapeur(346,190),
// 6 parler de toi : école, terrain de foot, élèves
C("n",70,54,24)+nuage(216,36,1)+P(1,"M0 166Q70 120 140 152T290 140T390 166V262H0Z")+arbre(20,216,1.300)+arbre(376,214,1.200)+G(110,33,.85,R(5,60,128,182,92)+P(4,"M50 130L66 104H236L252 130Z")+R(5,126,92,50,128)+P(4,"M118 94L151 68L184 94Z")+C(3,151,106,10)+C(5,151,106,7)+L(3,"M151 106V101M151 106H155",1.800)+rep(2,i=>rep(2,j=>R(2,70+i*27,140+j*32,18,20,2)+R(2,186+i*27,140+j*32,18,20,2)))+R(3,139,184,24,36,2))+sol(3,218,2)+G(-246,0,1,rep(5,i=>L(5,`M${282+i*15} 178V220`,1.200))+rep(3,i=>L(5,`M276 ${190+i*11}H350`,1.200))+L(5,"M274 224V174H352V224",5)+C(5,312,236,7)+C(3,312,236,2.500))+gens(176,252,.9,4,{sac:1})+gens(262,250,.9,2,{f:1,haut:1})+gens(296,252,.9,4,{sac:1})+L(5,"M20 254H56M206 255H236M330 250H366",2.500),
// 7 carrefour : marché à l'horloge, panneaux
nuage(34,44,1)+nuage(296,34,.9)+rep(6,i=>R(1,i*70-14,120+(i*29%36),54,120))+R(2,92,166,206,62)+P(4,"M84 168L104 148H286L306 168Z")+R(5,170,104,50,124)+P(4,"M162 106L195 80L228 106Z")+C(4,195,126,13)+C(5,195,126,10)+L(3,"M195 126V119M195 126H200",2)+P(3,"M178 228V196A17 17 0 0 1 212 196V228Z")+[108,136,232,260].map(x=>P(3,`M${x} 228V198A10 10 0 0 1 ${x+20} 198V228Z`)).join("")+G(44,232,1,L(3,"M0 0V-92",5)+P(4,"M-24 -90H22L32 -80L22 -70H-24Z")+P(5,"M24 -62H-22L-32 -53L-22 -44H24Z"))+arbre(346,232,1.200,2)+R(3,0,228,390,34)+rep(7,i=>R(5,i*58+10,244,30,5,2))+parasol(308,230,.6)+gens(104,236,.9,4,{sac:1})+gens(284,236,.85,5,{f:1,haut:1}),
// 8 marché, étals et auvents
nuage(56,36,1)+nuage(262,54,.9)+rep(7,i=>R(1,i*58-6,112+(i*41%38),48,130))+L(3,"M0 96Q98 138 195 104T390 96",1.600)+rep(12,i=>{const x=14+i*33,y=fil(96,138,104,96)(x);return P(i%2?5:4,`M${x-7} ${y}H${x+7}L${x} ${y+15}Z`)})+R(3,0,228,390,34)+etal(4,234,92,4)+etal(112,234,76,2)+parasol(212,234,1.100)+etal(238,234,70,2)+etal(318,234,68,4)+gens(216,241,.86,5,{f:1})+rep(10,i=>C(i%2?2:5,i*41+12,248,3)),
// 9 terrasse de café, guirlandes, immeubles
C("n",330,54,22)+nuage(40,40,1)+rep(8,i=>R(1,i*50-4,90+(i*53%56),42,150))+rep(8,i=>rep(3,k=>R(5,i*50+5,106+(i*53%56)+k*18,7,8,1)+R(5,i*50+21,106+(i*53%56)+k*18,7,8,1)))+R(3,0,226,390,36)+tube(8,230,52,92,2)+tube(330,230,52,104,2,1)+L(3,"M0 104Q98 156 195 116T390 104",1.800)+rep(13,i=>C(4,15+i*30,fil(104,156,116,104)(15+i*30)+4,4.5))+parasol(118,232,1.200)+parasol(266,232,1.200)+[118,266].map(x=>R(5,x-16,210,32,4,2)+R(3,x-30,218,14,4,1)+L(3,`M${x-28} 220V234M${x-18} 220V234M${x+18} 220V234M${x+28} 220V234`,2)+R(3,x+16,218,14,4,1)).join("")+P(5,"M128 210L126 200H136L134 210ZM254 210L252 200H262L260 210Z")+gens(182,250,.95,4)+gens(208,250,.92,5,{f:1}),
// 10 Tết : lampions, abricotier, pétards
L(3,"M0 34Q98 76 195 42T390 34",1.800)+[40,92,146,244,298,350].map((x,i)=>lampion(x,fil(34,76,42,34)(x)+(i%2?15:18),i%2?1:1.200)).join("")+P(1,"M0 176Q60 140 130 166T270 160T390 176V262H0Z")+toit(122,226,146,98)+L(3,"M40 236Q46 190 34 150M40 200Q60 176 74 160M43 190Q22 168 14 146M350 236Q342 188 356 142M347 200Q326 178 316 156M348 192Q370 168 380 150",5)+[[34,146],[76,158],[14,142],[54,178],[24,164],[62,140],[44,124],[356,138],[316,152],[380,148],[336,172],[366,164],[332,132],[372,122]].map(([x,y])=>fleur(x,y,6.5)).join("")+R(3,0,230,390,32)+G(40,240,1,P(4,"M-17 -18H17L12 8H-12Z"))+G(350,240,1,P(4,"M-17 -18H17L12 8H-12Z"))+lampion(171,184,.7)+lampion(219,184,.7)+gens(268,243,.9,4,{f:1,haut:1})+gens(294,243,.62,5)+rep(12,i=>C(i%3?5:4,i*34+10,250-(i%2)*6,2.500)),
// 11 Saïgon : tours et scooters
C("n",196,96,40)+rep(9,i=>R(1,i*46-10,118+(i*47%44),40,140))+P(2,"M74 232V92Q76 52 102 34Q118 64 118 110V232Z")+P(5,"M112 92Q134 90 136 98Q128 106 112 104Z")+L(5,"M84 110H110M84 126H110M84 142H110M84 158H110M84 174H110M84 190H110",2)+R(2,262,132,58,100)+R(2,270,100,42,40)+R(2,278,68,26,40)+R(2,285,44,12,30)+L(2,"M291 46V22",3)+rep(7,i=>L(5,`M${i<2?282:i<3?275:268} ${84+i*20}H${i<2?300:i<3?307:314}`,2))+R(2,146,160,50,80)+R(2,204,146,46,90)+R(2,20,150,44,90)+R(2,338,140,44,100)+rep(5,i=>R(5,26+i*0,160+i*14,32,4,1)+R(5,152,170+i*13,38,4,1)+R(5,210,156+i*14,34,4,1)+R(5,344,150+i*15,32,4,1))+arbre(66,234,.7,3)+arbre(330,234,.7,3)+arbre(198,234,.6,3)+R(3,0,232,390,30)+rep(7,i=>R(5,i*58+14,254,28,3,1))+scooter(24,250,.52)+scooter(162,252,.52)+scooter(286,250,.52)];
// Lieux des exercices. Carrelage de ciment au sol, meubles au fond
const carreaux=y=>R(3,0,y,390,262-y)+R(2,0,y-7,390,7)+rep(10,i=>P(2,`M${i*43-4} ${y+20}l21 -11l21 11l-21 11Z`)+C(5,i*43+17,y+20,3)),cadre_=(x,y,w,h,c=5)=>R(4,x-4,y-4,w+8,h+8,3)+R(c,x,y,w,h,1),fenetre=(x,y,w,h)=>R(5,x-5,y-5,w+10,h+10,3)+R(1,x,y,w,h)+L(5,`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,4),plante=(x,y,s)=>G(x,y,s,P(2,"M0 -20Q-30 -34 -26 -64Q-4 -50 0 -20ZM0 -20Q30 -34 26 -64Q4 -50 0 -20ZM0 -20Q-12 -56 2 -84Q14 -54 0 -20Z")+P(4,"M-16 -24H16L11 0H-11Z")),lampe=(x,y,w=26)=>L(3,`M${x} 0V${y}`,2)+P(4,`M${x-w} ${y+16}Q${x-w*.8} ${y-6} ${x} ${y-8}Q${x+w*.8} ${y-6} ${x+w} ${y+16}Z`)+C(5,x,y+18,6),chaise=(x,y,c=4)=>R(c,x-13,y-26,26,6,2)+L(c,`M${x-10} ${y-22}L${x-13} ${y}M${x+10} ${y-22}L${x+13} ${y}`,4);
scene.push(
// 12 entrée : façade, porte ouverte, chaussures, sonnette
R(1,0,76,390,150)+P(4,"M-10 78L20 44H370L400 78Z")+R(3,134,98,124,124,3)+R(5,142,106,108,116)+R(1,176,112,40,110)+P(2,"M142 106L170 116V222H142ZM250 106L222 116V222H250Z")+C(5,164,168,3.500)+C(5,228,168,3.500)+lampion(112,112,1.100,4)+lampion(280,112,1.100,4)+fenetre(304,118,54,52)+fenetre(32,118,54,52)+plante(282,226,.9)+plante(362,226,1)+plante(24,226,1)+carreaux(222)+G(286,238,1,P(4,"M0 0Q2 -8 12 -6L22 -2V4H0ZM28 2Q30 -6 40 -4L50 0V6H28Z"))+R(2,150,224,92,10,3),
// 13 salon : canapé, photos de famille, ventilateur, plante
L(3,"M200 0V40",4)+P(2,"M200 38L128 32Q124 44 134 46ZM200 38L272 32Q276 44 266 46ZM200 38L214 58Q200 64 194 56Z")+C(3,200,40,8)+cadre_(138,76,48,36)+gens(152,121,.56,4,{mi:1})+gens(172,121,.56,2,{mi:1,f:1})+cadre_(202,82,30,30)+G(217,100,.55,P(4,"M0 14C-22 -2 -16 -16 -8 -16Q0 -16 0 -8Q0 -16 8 -16C16 -16 22 -2 0 14Z"))+fenetre(262,68,72,64)+carreaux(222)+R(4,116,150,178,50,16)+R(4,102,170,30,50,12)+R(4,278,170,30,50,12)+R(3,128,186,154,24,8)+R(5,146,160,32,28,6)+R(5,234,160,32,28,6)+L(3,"M116 218V228M294 218V228",5)+plante(346,226,1.300)+plante(56,226,1.100),
// 14 cuisine : plan de travail, cuisinière, marmite, étagère, fenêtre
rep(9,i=>rep(3,j=>R((i+j)%2?1:5,i*44-3,132+j*22,42,20,1)))+fenetre(146,62,62,50)+R(3,236,92,128,6,2)+[250,274,298].map((x,i)=>R([4,2,5][i],x-8,72,17,20,4)).join("")+bol(336,86,.9)+R(3,24,88,84,6,2)+L(3,"M36 94V104M58 94V104M80 94V104",2.500)+R(2,30,104,12,20,5)+C(4,58,114,10)+C(2,80,114,9)+carreaux(226)+R(3,0,182,390,8,2)+R(5,0,190,390,38)+rep(6,i=>R(1,i*66+5,196,56,27,3)+R(3,i*66+27,201,12,3,1))+R(3,222,182,96,46,3)+R(1,232,198,76,24,3)+L(4,"M232 190H240M250 190H258M268 190H276",3)+R(4,232,150,48,30,5)+R(3,226,148,60,6,3)+R(3,250,142,12,7,3)+vapeur(256,138)+P(3,"M288 170H316Q314 181 302 181Q290 181 288 170ZM314 172L342 166V170L314 176Z")+R(4,126,174,52,8,3)+C(4,140,166,8)+P(2,"M152 168Q150 148 170 152Q174 162 164 168Z")+G(366,182,.9,R(5,-15,-32,30,32,6)+R(4,-15,-22,30,6)+R(3,-6,-37,12,6,3)),
// 15 repas : table basse garnie, lampe, calendrier, autel
lampe(204,70,40)+cadre_(292,74,46,54)+R(4,292,74,46,14)+`<text class="p3" x="315" y="119" text-anchor="middle" font-size="26" font-weight="800">8</text>`+fenetre(66,72,60,58)+carreaux(214)+chaise(112,224)+chaise(300,224)+plante(366,218,1.100)+R(3,104,176,202,10,4)+L(3,"M124 186L114 236M286 186L296 236",7)+`<ellipse class="p5" cx="205" cy="174" rx="34" ry="6"/>`+P(4,"M178 172Q186 160 204 164T232 170L240 163V177L230 173Q204 180 178 172Z")+C(5,187,169,1.600)+bol(140,170,.85)+bol(266,170,.85)+bol(168,172,.55)+vapeur(140,154)+vapeur(266,154)+L(3,"M282 172L304 158M286 174L308 161",2.500)+R(2,108,152,10,24,3)+R(4,110,146,6,7,1),
// 16 chambre le soir : lit, lune, lampe de chevet
R(5,135,61,86,70,3)+R(2,140,66,76,60)+C(5,188,86,11)+`<circle class="p2" cx="182" cy="83" r="9"/>`+C(5,156,80,2)+C(5,164,106,2)+C(5,204,112,2)+P(4,"M128 56H150Q152 100 132 136H128ZM228 56H206Q204 100 224 136H228Z")+cadre_(260,78,36,28)+G(278,94,.55,P(4,"M0 14C-22 -2 -16 -16 -8 -16Q0 -16 0 -8Q0 -16 8 -16C16 -16 22 -2 0 14Z"))+carreaux(228)+R(3,352,138,14,92,5)+R(3,122,160,12,70,5)+R(3,126,212,232,10,3)+R(5,128,186,232,28,8)+R(5,304,166,46,24,10)+C("t",314,172,11)+P("k","M304 164Q310 157 320 161Q329 168 324 180Q321 185 315 183Q320 172 304 164Z")+L("k","M306 173q2.500 2 5 0M307 179q2 1 4 0",1.300)+P(4,"M128 184Q150 172 190 178T300 178L306 188V214H128Z")+rep(5,i=>C(5,150+i*32,200,4))+R(3,70,186,42,44,4)+R(5,76,196,30,10,2)+L(3,"M91 186V166",4)+P(4,"M74 168L82 146H100L108 168Z")+`<text class="p2" x="322" y="150" font-size="22" font-weight="800">z</text><text class="p2" x="338" y="132" font-size="16" font-weight="800">z</text>`,
// 17 classe : tableau, bureaux, étagère
R(3,120,66,178,92,4)+R(2,127,73,164,78,2)+`<text class="p5" x="146" y="108" font-size="26" font-weight="800">a á à ả ạ</text>`+L(5,"M146 128H226M146 140H200",3)+C(5,334,92,20)+C(3,334,92,20).replace('class="p3"','class="l3" stroke-width="4"')+L(3,"M334 92V80M334 92L342 97",3)+carreaux(226)+R(3,324,138,60,90,3)+R(5,330,144,48,22)+R(5,330,172,48,22)+R(5,330,200,48,22)+[0,1,2].map(j=>rep(5,i=>R([4,2,1][(i+j)%3],333+i*9,148+j*28+(i%2)*3,7,18-(i%2)*3,1))).join("")+[150,254].map(x=>R(3,x-38,186,76,8,3)+L(3,`M${x-30} 194V230M${x+30} 194V230`,5)+R(5,x-22,178,26,8,2)+R(4,x+8,174,16,12,2)).join("")+plante(44,226,1),
// 18 resto de phở : comptoir, marmite, menu, tabourets
P(4,"M0 50H390V76"+"a19.500 9 0 0 1 -39 0".repeat(10)+"Z")+rep(5,i=>P(5,`M${i*78} 50h39v26a19.500 9 0 0 1 -39 0Z`))+R(3,254,100,112,54,3)+`<text class="p5" x="310" y="136" text-anchor="middle" font-size="30" font-weight="800">PHỞ</text>`+R(5,20,104,62,48,3)+L(3,"M30 116H72M30 127H64M30 138H70",3)+carreaux(226)+R(3,96,168,214,9,3)+R(5,102,177,202,50)+rep(5,i=>P(4,`M${122+i*40} 190l12 12l-12 12l-12 -12Z`))+R(2,116,128,54,40,6)+R(3,110,125,66,7,3)+vapeur(142,120)+bol(196,164,.9)+vapeur(196,146)+bol(234,164,.9)+vapeur(234,146)+R(5,266,146,6,22,2)+R(4,278,152,12,16,3)+L(3,"M281 152L278 138M285 152L287 137",2)+[126,176,240,350].map(x=>chaise(x,246)).join(""),
// 19 salle de bain : lavabo, miroir, toilettes, serviette
R(1,0,108,390,120)+L(5,"M0 108H390M0 138H390M0 168H390M0 198H390"+rep(9,i=>`M${i*44+20} 108V228`),1.600)+R(3,140,68,66,72,30)+R(5,146,74,54,60,25)+L(1,"M158 104L178 84M166 114L190 90",4)+carreaux(226)+P(5,"M128 164H218Q214 188 190 190V228H156V190Q132 188 128 164Z")+L(3,"M173 164V150H186V156",5)+R(3,122,160,102,6,3)+R(5,284,146,54,40,6)+R(3,280,142,62,7,3)+P(5,"M276 190H346Q344 214 326 216V228H296V216Q278 214 276 190Z")+R(4,272,184,78,8,4)+L(3,"M236 106H272",4)+P(4,"M240 106H268V150H240Z")+R(5,240,136,28,5)+R(5,352,170,22,20,9)+C(3,363,180,4),
// 20 terrain : but, ballon, arbres
nuage(70,64,1)+nuage(260,52,1.100)+P(1,"M0 160Q60 120 130 150T270 142T390 156V262H0Z")+arbre(40,206,1.300,2)+arbre(108,202,1,2)+arbre(366,206,1.400,2)+sol(2,200,4)+R(3,0,218,390,44)+rep(9,i=>L(5,`M${190+i*16} 126V206`,1.300))+rep(5,i=>L(5,`M180 ${140+i*15}H330`,1.300))+L(5,"M178 210V120H332V210",6)+L(5,"M0 228H390",3)+C(5,150,212,13)+P(3,"M150 205l6.500 5l-2.500 7.500h-8l-2.500 -7.500Z")+L(3,"M150 205V199M156.500 210L162 208M154 217.500L158 222M146 217.500L142 222M143.500 210L138 208",1.800)+gens(118,238,.95,4)+gens(72,236,.9,5,{haut:1}),
// 21 pluie : nuages, ruelle mouillée, parapluie
rep(7,i=>R(1,i*58-10,116+(i*37%36),48,120))+G(40,66,1.700,P(2,"M6 24A10 10 0 0 1 9 5A15 15 0 0 1 37 2A12 12 0 0 1 55 10A7.500 7.500 0 0 1 54 24Z"))+G(168,58,2.100,P(2,"M6 24A10 10 0 0 1 9 5A15 15 0 0 1 37 2A12 12 0 0 1 55 10A7.500 7.500 0 0 1 54 24Z"))+G(300,70,1.500,P(2,"M6 24A10 10 0 0 1 9 5A15 15 0 0 1 37 2A12 12 0 0 1 55 10A7.500 7.500 0 0 1 54 24Z"))+tube(330,226,48,92,2)+tube(14,226,50,98,2,1)+rep(26,i=>{const x=(i*61)%380+8,y=116+(i*43)%92;return L(5,`M${x} ${y}l-5 14`,2.500)})+R(3,0,226,390,36)+parasol(226,210,1.200,4)+arbre(290,226,.9,2)+[90,200,310].map(x=>`<ellipse class="p2" cx="${x}" cy="244" rx="36" ry="5"/>`).join("")+gens(211,246,.95,4,{haut:1}));
const semis=[nuage(0,10,.85).replace("pn","p5"),L(3,"M4 20q9 -12 18 0q9 -12 18 0M22 36q5 -7 10 0q5 -7 10 0",2.500)];
return{scene,semis}})();
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${FS.semis.map((h,i)=>`<symbol id="fe${i}" viewBox="0 0 48 48">${h}</symbol>`).join("")}</svg>`);
// Le soir (de 19 h à 5 h), la route ouverte prend les mêmes dessins avec une palette de nuit : les clairs deviennent des fenêtres allumées
const soir=()=>{const h=new Date().getHours();return h>=19||h<5},versNuit=(c,k,n)=>"#"+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-k)+parseInt(n.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join(""),
 CIELS=["#3a3a78","#2c4a78","#50376f","#28506a","#33407c","#2a4677","#3b4379","#2d4f78","#4a3a72","#3d3168","#46306a","#37346f"],
 PSOIR=CIELS.map((n,i)=>{const p=FPAL[i];return[n,versNuit(p[1],.72,n),versNuit(p[2],.56,n),versNuit(versNuit(p[3],.5,n),.35,"#1a1838"),versNuit(p[4],.06,n),"#ffd97e"]});
const fvars=(i,s)=>(s?PSOIR:FPAL)[i].map((c,k)=>`--p${k}:${c}`).join(";");
// Chaque paysage devient une image de fond, fabriquée à la première demande : bien plus léger que des centaines de formes dans la page.
// Sur grand écran elle se répète, ses bords se raccordent. mode : o = route, f = chapitre fermé, e = exercice
const SABLE=["","#f9dc92","#f3d083","#ebc272","#e9bb66","#fdeebb"],feuilleFonds=document.head.appendChild(document.createElement("style")),faits=new Set;
const paysage=(i,mode="e")=>{const c=`ps${i}${mode}`;if(!faits.has(c)){faits.add(c);const p=mode==="f"?SABLE:mode==="s"?PSOIR[i]:FPAL[i],t=mode==="f"?["#f8e0a0","#dfb15c"]:["#e9a977","#4a2420"];
 const css=[1,2,3,4,5].map(k=>`.p${k}{fill:${p[k]}}.l${k}{stroke:${p[k]}}`).join("")+`.pn{fill:${mode==="e"?p[5]:"none"}}.pt{fill:${t[0]}}.lt{stroke:${t[0]}}.pk{fill:${t[1]}}.lk{stroke:${t[1]}}.lk,.l1,.l2,.l3,.l4,.l5,.lt{fill:none;stroke-linecap:round;stroke-linejoin:round}text{font-family:system-ui,sans-serif}`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="390" height="262" viewBox="0 0 390 262"><style>${css}</style>${FS.scene[i]}</svg>`;
 feuilleFonds.append(`.paysage.${c}{background-image:url("data:image/svg+xml,${encodeURIComponent(svg)}")}`)}
 return`<div class="paysage ${c}" aria-hidden="true"></div>`};
// Un objet par leçon, dans le style des anciens décors (classes da db dc dt). Un nombre = dessin déjà dans DECOR
const A=(d)=>`<path class="da" d="${d}"/>`,B=d=>`<path class="db" d="${d}"/>`,CR=d=>`<path class="dc" d="${d}"/>`,T=d=>`<path class="dt" d="${d}"/>`,RO=(c,x,y,r)=>`<circle class="d${c}" cx="${x}" cy="${y}" r="${r}"/>`,CARRE=(c,x,y,w,h,r=4)=>`<rect class="d${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,COE=(x,y,s,c="a")=>`<path class="d${c}" transform="translate(${x} ${y}) scale(${s})" d="M0 26C-34 2 -26 -24 -12 -24C-4 -24 0 -18 0 -12C0 -18 4 -24 12 -24C26 -24 34 2 0 26Z"/>`;
const NOIR=d=>`<path style="fill:var(--dt)" d="${d}"/>`,POINT=(x,y,r=2.400)=>`<circle style="fill:var(--dt)" cx="${x}" cy="${y}" r="${r}"/>`,TXT=(x,y,t,k)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${k}" font-weight="800" style="fill:var(--dt);font-style:normal">${t}</text>`;
// Un visage : peau, cheveux, yeux, sourire. f = cheveux longs
const VIS=(x,y,r,f)=>{const q=k=>+(k*r).toFixed(1);return(f?NOIR(`M${x-q(1.15)} ${y}Q${x-q(1.2)} ${y+q(1.2)} ${x-q(.8)} ${y+q(1.3)}H${x+q(.8)}Q${x+q(1.2)} ${y+q(1.2)} ${x+q(1.15)} ${y}Z`):"")+RO("c",x,y,r)+NOIR(`M${x-r} ${y}Q${x-q(1.15)} ${y-q(1.1)} ${x} ${y-q(1.1)}T${x+r} ${y}Q${x+q(.55)} ${y-q(.55)} ${x} ${y-q(.5)}T${x-r} ${y}Z`)+POINT(x-q(.36),y+q(.15),q(.14))+POINT(x+q(.36),y+q(.15),q(.14))+`<path class="dt" style="stroke-width:${Math.min(3,q(.16))}" d="M${x-q(.3)} ${y+q(.48)}Q${x} ${y+q(.74)} ${x+q(.3)} ${y+q(.48)}"/>`};
const OBJET={
"0-0":B("M34 92C22 80 12 62 10 54C8 46 16 44 20 50L28 60V24C28 16 38 16 39 24V16C39 8 50 8 50 16V22C50 14 61 14 61 23V30C61 23 72 23 72 31V66C72 80 66 92 56 92Z")+T("M39 24V46M50 20V46M61 28V48M80 14Q90 20 90 32M76 26Q81 29 81 36"),
"0-1":12,
"0-2":A("M24 4H38L56 30H44ZM76 4H62L44 30H56Z")+CARRE("c",18,34,64,60,9)+CARRE("b",40,24,20,15,4)+B("M32 82Q32 66 50 66T68 82Z")+VIS(50,58,9)+T("M36 88.500H64"),
"0-3":0,"1-0":1,
"1-1":A("M14 36V72Q14 88 50 88T86 72V36Z")+`<ellipse class="dc" cx="50" cy="38" rx="36" ry="13"/>`+T("M15 54L32 84L50 52L68 84L85 54M40 36L16 14M60 36L84 14")+RO("b",14,12,6)+RO("b",86,12,6),
"1-2":`<g transform="rotate(14 50 50)"><circle class="dc" cx="50" cy="78" r="19.500"/><circle class="da" style="fill-opacity:.42;stroke-width:3.800" cx="50" cy="78" r="19.500"/><path class="dt" style="stroke-width:1.400" d="M48.300 60L46 89M51.700 60L54 89"/><path class="dt" style="stroke-width:2.400" d="M43 65H57M42.500 71H57.500"/><path style="fill:var(--dt)" d="M46 10H54V57L55.500 61H44.500L46 57Z"/><path style="fill:none;stroke:var(--da);stroke-width:2.800;stroke-linecap:round" d="M43 29H57M43 38H57M43 46H57M43 53H57"/><path style="fill:none;stroke:var(--dc);stroke-width:1.300" d="M48.300 61V16.500M51.700 61V21.500"/><path class="da" style="stroke-width:2.500" d="M45 11Q44.500 6 42 2.500Q50 -.5 58 2.500Q55.500 6 55 11Z"/><path class="da" style="stroke-width:1.800" d="M49 15.800L28.500 14V19L49 17.200Z"/><path class="da" style="stroke-width:1.800" d="M51 20.800L71.500 19V24L51 22.200Z"/><path d="M40 92.500Q41 89.500 45 89.300L46 86.500H54L55 89.300Q59 89.500 60 92.500Z" style="fill:var(--dt)"/></g><path class="dt" style="stroke-width:1.400" d="M60 30Q65 31 69 35"/><path class="dt" style="stroke-width:1.800;fill:var(--bl,#35a7cf)" d="M69 35C66 41 65 46 65 52H71C71 46 71 41 69 35C71 41 74 46 77 50L82 46.500C77 42 73 38 69 35Z"/>`,
"2-0":COE(36,42,1.1)+COE(68,66,.85,"b"),
"2-1":T("M50 54V96")+B("M50 86Q30 86 22 64Q46 62 50 86ZM50 94Q52 74 76 70Q74 92 50 94Z")+A("M50 58C26 58 20 34 28 14L40 24L50 8L60 24L72 14C80 34 74 58 50 58Z")+T("M40 24Q42 40 50 42Q58 40 60 24"),
"2-2":CARRE("a",24,6,52,88,11)+CARRE("c",31,18,38,60,3)+T("M45 12H55M46 86H54")+COE(50,46,.55,"b"),
"2-3":B("M64 12A40 40 0 1 0 90 66A34 34 0 0 1 64 12Z")+T("M78 20V34M71 27H85M90 42V50M86 46H94"),
"3-0":T("M36 12L50 3L64 12")+CARRE("b",6,12,88,80,7)+CARRE("c",15,21,70,62,3)+A("M19 83V76Q19 60 34 60T49 76V83ZM51 83V76Q51 60 66 60T81 76V83Z")+VIS(34,46,11)+VIS(66,46,11,1)+B("M39 83Q39 76 50 76T61 83Z")+VIS(50,67,7.500),
"3-1":T("M24 50C2 44 4 80 28 78")+CR("M66 74Q78 70 80 50Q81 40 92 38L95 45Q89 48 89 56Q88 78 68 86Z")+A("M26 46H68Q80 58 74 76Q70 90 60 90H34Q24 90 20 76Q14 58 26 46Z")+B("M25 46Q28 34 47 34T69 46Z")+RO("c",47,29,5.500)+T("M36 20Q31 14 36 6M56 20Q51 14 56 6M32 68Q40 76 52 74"),
"3-2":A("M6 94V80Q6 60 29 60T52 80V94Z")+VIS(29,38,18)+B("M50 94V86Q50 70 71 70T92 86V94Z")+VIS(71,54,14,1),
"3-3":`<path class="da" d="M43 96L46 62H54L57 96Z"/>`+B("M14 62C2 52 6 34 20 34C20 14 42 4 54 14C70 6 88 18 84 36C98 42 94 62 80 64C64 74 30 74 14 62Z")+VIS(28,47,9.500,1)+VIS(50,29,9.500)+VIS(72,47,9.500)+VIS(50,58,8.500,1),
"4-0":4,
"4-1":CARRE("a",14,44,72,48,5)+CARRE("b",8,30,84,18,5)+CARRE("c",43,30,14,62,1)+B("M50 30C30 30 24 8 36 8C46 8 50 20 50 30C50 20 54 8 64 8C76 8 70 30 50 30Z"),
"4-2":`<g transform="rotate(-12 32 50)">`+A("M18 30C18 6 46 6 46 30C46 46 42 54 43 70C44 96 20 96 21 70C22 54 18 46 18 30Z")+T("M32 26V34M32 34Q22 38 20 50M32 34Q42 38 44 50")+`</g><g transform="rotate(12 70 54)">`+B("M56 34C56 10 84 10 84 34C84 50 80 58 81 74C82 100 58 100 59 74C60 58 56 50 56 34Z")+T("M70 30V38M70 38Q60 42 58 54M70 38Q80 42 82 54")+"</g>",
"4-3":RO("c",44,54,38)+RO("c",44,54,24)+`<g transform="rotate(-18 62 46)">`+CARRE("b",40,34,46,13,4)+CARRE("a",40,47,46,17,4)+`</g>`+RO("c",24,34,8)+RO("c",37,24,5)+RO("c",82,80,8)+RO("c",68,86,5)+T("M20 66Q24 76 34 80"),
"4-4":RO("a",28,42,15)+RO("b",52,32,16)+RO("a",74,44,13)+B("M52 16Q54 4 70 5Q68 17 52 16Z")+T("M28 27V21")+B("M8 54H92L82 92H18Z")+T("M12 66H88M15 79H85M34 55L38 91M50 55V91M66 55L62 91"),
"5-0":T("M58 34L82 4M68 38L94 11")+CR("M18 50C18 18 82 18 82 50Z")+A("M8 50H92C90 76 76 84 64 86V93H36V86C24 84 10 76 8 50Z")+T("M34 37H36M48 31H50M62 39H64M47 42H49M22 62H78"),
"5-1":A("M16 42H84V80A10 10 0 0 1 74 90H26A10 10 0 0 1 16 80Z")+CARRE("b",10,34,80,11,5)+RO("c",50,27,6)+T("M4 56H16M84 56H96M34 20Q28 13 34 4M66 20Q60 13 66 4M30 62V74"),
"5-2":CR("M10 56C12 30 66 30 70 56Z")+A("M4 56H76C74 78 62 85 52 87V94H28V87C18 85 6 78 4 56Z")+T("M24 46H26M38 41H40M50 47H52M16 67H64")+RO("b",76,24,20)+T("M76 14V34M66 24H86"),
"5-3":B("M34 34Q48 14 62 36ZM42 68Q50 84 60 66Z")+A("M6 52Q30 20 66 43L92 26Q86 51 92 76L66 60Q30 84 6 52Z")+RO("c",24,48,5.500)+POINT(24,48,2)+T("M38 37Q46 52 38 67M50 46Q55 52 50 58M60 48Q64 52 60 56M78 44L72 50M78 60L72 55"),
"5-4":5,"6-0":6,
"6-1":RO("b",42,56,36)+`<ellipse class="dt" cx="42" cy="56" rx="15" ry="36"/>`+T("M6 56H78M12 38Q42 46 72 38M12 74Q42 66 72 74M42 92V97M24 97H60")+A("M76 54C58 34 60 8 77 8S96 34 76 54Z")+RO("c",77,26,6),
"6-2":CARRE("c",12,16,76,74,8)+CARRE("a",12,16,76,20,7)+T("M30 8V24M70 8V24")+`<text x="50" y="76" text-anchor="middle" font-size="36" font-weight="800" style="fill:var(--dt);font-style:normal">20</text>`,
"6-3":`<g transform="translate(-1 6) scale(.92)">`+RO("c",34,64,29)+NOIR("M34 51L46.500 60L41.500 74H26.500L21.500 60Z")+T("M34 51V36M46.500 60L61 55M41.500 74L50 87M26.500 74L18 87M21.500 60L7 55")+"</g>"+T("M66 44V12L92 7V38")+T("M66 21L92 16")+`<ellipse class="da" cx="60" cy="45" rx="7" ry="5.500"/><ellipse class="da" cx="86" cy="39" rx="7" ry="5.500"/>`,
"7-0":B("M20 8H80A12 12 0 0 1 92 20V58A12 12 0 0 1 80 70H52L32 90V70H20A12 12 0 0 1 8 58V20A12 12 0 0 1 20 8Z")+T("M38 30Q38 20 50 20T62 31Q62 39 50 43V48M50 58V59"),
"7-1":A("M22 8H80V78H24Q14 78 14 86V16Q14 8 22 8Z")+CR("M24 78H80V92H24Q14 92 14 85T24 78Z")+CARRE("b",30,20,38,24,4)+T("M37 32H61M30 56H56"),
"7-2":B("M30 4H46L58 36H44ZM70 4H54L42 36H56Z")+RO("a",50,62,30)+RO("c",50,62,20)+T("M50 50V74M44 54L50 50"),
"7-3":7,
"8-0":`<g transform="rotate(-10 34 64)">`+CARRE("c",7,38,50,50,9)+[[20,51],[44,51],[32,63],[20,75],[44,75]].map(([x,y])=>POINT(x,y,4.500)).join("")+`</g><g transform="rotate(12 72 28)">`+CARRE("a",52,8,40,40,8)+POINT(63,19,4.500)+POINT(81,37,4.500)+"</g>",
"8-1":8,
"8-2":CARRE("b",16,18,78,42,6)+CARRE("c",6,32,78,44,6)+RO("a",45,54,14)+TXT(45,60.5,"đ",19)+T("M15 42H19M15 66H19")+RO("b",78,76,16)+`<circle class="dt" style="stroke-width:2.500" cx="78" cy="76" r="9.500"/>`,
"9-0":9,
"9-1":`<g transform="rotate(-14 50 50)">`+A("M6 28H94V42A8 8 0 0 0 94 58V72H6V58A8 8 0 0 0 6 42Z")+T("M68 32V38M68 46V52M68 60V66")+COE(38,50,.6,"c")+"</g>",
"9-2":`<ellipse class="dc" cx="50" cy="88" rx="30" ry="8"/>`+A("M50 88C18 54 18 6 50 6S82 54 50 88Z")+RO("c",50,38,19)+COE(50,38,.42,"b"),"10-0":10,
"10-1":CARRE("a",14,50,72,40,6)+CR("M14 56A6 6 0 0 1 20 48H80A6 6 0 0 1 86 56Q86 66 77 66T68 60Q66 70 59 70T50 60Q48 70 41 70T32 60Q31 66 23 66T14 56Z")+T("M6 92H94M34 48V30M50 48V30M66 48V30")+B("M34 28Q27 20 34 10Q41 20 34 28ZM50 28Q43 20 50 10Q57 20 50 28ZM66 28Q59 20 66 10Q73 20 66 28Z"),
"11-0":B("M18 12H82A12 12 0 0 1 94 24V58A12 12 0 0 1 82 70H52L30 90V70H18A12 12 0 0 1 6 58V24A12 12 0 0 1 18 12Z")+TXT(50,52,"nha",34),
"11-1":B("M50 12L94 62Q50 82 6 62Z")+T("M50 12Q34 40 30 70M50 12Q66 40 70 70M28 38Q50 46 72 38M18 50Q50 62 82 50M26 72Q34 96 50 96T74 72"),
"11-2":RO("b",72,26,16)+T("M72 2V4M94 26H97M88 9L91 6")+A("M8 56C10 30 30 20 46 20S82 30 84 56Q76 48 66 56Q56 48 46 56Q36 48 26 56Q17 48 8 56Z")+T("M46 14V20M46 54V82Q46 92 37 92T28 84M68 68L64 78M82 72L78 82M16 68L12 78")};
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(OBJET).map(([k,h])=>+h===h?"":`<symbol id="ob${k}" viewBox="0 0 100 100">${h}</symbol>`).join("")}</svg>`);
// L'objet en face de sa tuile ; près d'une tuile centrale, un nuage ou des oiseaux de l'autre côté. Kè prend la place de l'objet
const semer=(i,ls,X,H,suiv)=>ls.map((l,k)=>{const c=X(k)===160,d=c?(k/2+i)%2:X(k)<160,la=l===suiv,o=OBJET[l.id],P=(x,y,w,h,v,cl)=>`<svg class="${cl}" viewBox="0 0 ${v} ${v}" aria-hidden="true" style="left:${x}px;top:${k*H+y}px;width:${w}px;height:${w}px" data-y="${k},${y}"><use href="#${h}"/></svg>`;
 return(la||o===undefined?"":P(c?(d?236:2):d?212:24,6,82,+o===o?"dc"+o:"ob"+l.id,100,"decor"))+(c?P(la||d?12:262,la?24:44,42,"fe"+(k/2+i)%2,48,"semis"):"")}).join("");
// ---------- Le lieu de chaque exercice
const LIEU={entree:12,salon:13,cuisine:14,repas:15,chambre:16,classe:17,resto:18,bain:19,terrain:20,pluie:21,ruelle:0,pont:2,jardin:3,place:7,marche:8,terrasse:9,fete:10,ville:11};
// Par leçon ; une liste = un lieu par réplique du dialogue. Sans ligne ici : le paysage du chapitre
const LIEULEC={"0-1":"salon","0-3":"entree","2-2":"chambre","2-3":"chambre repas chambre","3-0":"salon","3-2":"salon","4-0":"entree","4-1":"salon","4-2":"entree","4-3":"cuisine","4-4":"entree entree salon salon","5-0":"repas","5-1":"cuisine","5-2":"repas","5-3":"cuisine","5-4":"repas","6-0":"classe","6-2":"salon","6-3":"salon","7-0":"classe","7-1":"classe","7-2":"classe","7-3":"place","9-0":"resto","9-2":"pont resto terrasse"};
// Mots qui changent de lieu, dans l'ordre de priorité
const MOTLIEU=[["bain","vệ sinh"],["chambre","ngủ"],["pluie","mưa"],["terrain","đá banh|đá bóng"],["resto","phở|bánh mì|tính tiền"],["terrasse","cà phê"],["fete","tết|lì xì|năm mới|sinh nhật"],["cuisine","nấu|rửa|thịt|cá|rau|canh|nước mắm|muỗng|chén"],["repas","ăn|cơm|no|uống|ngon|món"],["classe","học|trường|sinh viên|tiếng việt|tiếng pháp"],["marche","tiền|mắc|rẻ|ngàn|trăm"],["salon","nhạc|phim|game"]];
const lieuMot=vi=>{const t=` ${vi.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ")} `;return MOTLIEU.find(([,m])=>m.split("|").some(w=>t.includes(` ${w.normalize("NFC")} `)))?.[0]};
// Le décor ne souffle pas la réponse. Français déjà à l'écran : lieu du mot, sinon de la leçon. Sens à deviner : paysage du chapitre, le même pour toutes
// ces questions, et rien en révision. Un dialogue suit le numéro de la réplique, jamais son texte.
const fondDe=e=>{if(!e)return-1;const x=e.x,l=ses.l||x&&L.find(z=>z.w?.includes(x)||z.p?.includes(x));if(!l)return-1;
 const n=(LIEULEC[l.id]||"").split(" "),lieu=c=>c in LIEU?LIEU[c]:l.u;if(e.k==="dia")return lieu(n[Math.min(e.i/2|0,n.length-1)]);
 const su=x&&(["ordre","ecrire","trou","voix"].includes(e.k)||e.k==="carte"&&!(x.phr&&!e.vu)||e.k==="qcm"&&e.sens==="fv");
 return su?lieu(lieuMot(x.vi)||n[0]):ses.l?l.u:-1};
const fondStyle=()=>{const f=fondDe(ses.file[0]);return f<0?"":` data-fond="${f}" style="${fvars(f)}"`};
const fondImage=()=>{const e=ses.file[0],f=fondDe(e);return f<0?"":`<div class="fond${e.k==="dia"?" bas":""}" aria-hidden="true"><div>${paysage(f)}<i class="terre"></i></div></div>`};
document.head.insertAdjacentHTML("beforeend",`<style>
.pn{fill:var(--pn,var(--p5))}.p1{fill:var(--p1)}.p2{fill:var(--p2)}.p3{fill:var(--p3)}.p4{fill:var(--p4)}.p5{fill:var(--p5)}
.l1,.l2,.l3,.l4,.l5{fill:none;stroke-linecap:round;stroke-linejoin:round}.l1{stroke:var(--p1)}.l2{stroke:var(--p2)}.l3{stroke:var(--p3)}.l4{stroke:var(--p4)}.l5{stroke:var(--p5)}
.unite{position:relative;overflow:hidden;background:var(--p0);padding-bottom:96px}
.unite.ferme{--p0:#ffe7a3!important;--p1:#f9dc92!important;--p2:#f3d083!important;--p3:#ebc272!important;--p4:#e9bb66!important;--p5:#fdeebb!important}
.unite.ferme:nth-of-type(even){--p0:#fde0a0!important}
.unite>.panneau,.unite>.chemin{position:relative;z-index:1}
/* Étoiles : les ombres d'un seul point. Une image répétée faisait tomber le défilement de 60 à 38 images par seconde dans Safari */
.unite.soir::before{content:"";position:absolute;left:0;top:0;width:3px;height:3px;border-radius:50%;pointer-events:none;box-shadow:9vw 40px 0 .3px #fff3c9,37vw 87px 0 -.2px #fff3c9,64vw 134px 0 -.4px #fff3c9,88vw 181px 0 .3px #fff3c9,21vw 228px 0 -.2px #fff3c9,76vw 275px 0 -.4px #fff3c9,47vw 322px 0 .3px #fff3c9,9vw 369px 0 -.2px #fff3c9,37vw 416px 0 -.4px #fff3c9,64vw 463px 0 .3px #fff3c9,88vw 510px 0 -.2px #fff3c9,21vw 557px 0 -.4px #fff3c9,76vw 604px 0 .3px #fff3c9,47vw 651px 0 -.2px #fff3c9,9vw 698px 0 -.4px #fff3c9,37vw 745px 0 .3px #fff3c9,64vw 792px 0 -.2px #fff3c9,88vw 839px 0 -.4px #fff3c9,21vw 886px 0 .3px #fff3c9,76vw 933px 0 -.2px #fff3c9,47vw 980px 0 -.4px #fff3c9,9vw 1027px 0 .3px #fff3c9,37vw 1074px 0 -.2px #fff3c9,64vw 1121px 0 -.4px #fff3c9,88vw 1168px 0 .3px #fff3c9,21vw 1215px 0 -.2px #fff3c9,76vw 1262px 0 -.4px #fff3c9,47vw 1309px 0 .3px #fff3c9,9vw 1356px 0 -.2px #fff3c9,37vw 1403px 0 -.4px #fff3c9,64vw 1450px 0 .3px #fff3c9,88vw 1497px 0 -.2px #fff3c9,21vw 1544px 0 -.4px #fff3c9}
.unite.soir:first-of-type{background:linear-gradient(#ffe7a3,#f7b183 50px,#b56b86 130px,var(--p0) 250px)}.unite.soir:first-of-type::before{top:200px}
.unite.soir .chemin{--p3:#9a92cc}.unite.soir .trace.ok{stroke:#ffc629}.unite.soir .trace:not(.ok){stroke:#ffffff70}.unite.soir use[href="#fe0"]{--p5:#7f83b8}
.paysage{position:absolute;left:0;right:0;bottom:0;height:262px;background:center bottom/390px 262px repeat-x;pointer-events:none}
.chemin>.semis{inset:auto;width:44px;height:44px}
.dalle span{background:#fffaf0e6;display:inline;padding:1px 7px;border-radius:9px;-webkit-box-decoration-break:clone;box-decoration-break:clone}.unite.ferme .dalle span{background:#fff3cfe6}
.lecon[data-fond]{--fond:var(--p0);--doux:#6b2f20;position:relative;isolation:isolate}
.fond{position:fixed;inset:0;z-index:-1;background:var(--p0);overflow:hidden;pointer-events:none}
.fond>div{position:absolute;inset:0;opacity:.34}
.fond .paysage{bottom:auto;top:calc(31dvh - 205px)}.fond .terre{position:absolute;left:0;right:0;top:calc(31dvh + 56px);bottom:0;background:linear-gradient(var(--p3),var(--p1) 42%)}
/* dialogue : le décor descend sous les bulles */
.fond.bas>div{opacity:.5;transform:translateY(92px)}
@media(max-height:700px){.lecon[data-fond="2"] .fond:not(.bas)>div{transform:translateY(30px)}.lecon[data-fond="2"] .fond:not(.bas) .paysage{clip-path:inset(95px 0 0)}}
.lecon[data-fond] .barre .jauge{background:#fffaf0;box-shadow:inset 0 0 0 2px #3b121322}
</style>`);
