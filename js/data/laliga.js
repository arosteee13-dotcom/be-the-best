/* LaLiga: clubes, estadios y palmarés.
   st = estadio: tiers anillos · p forma (0 bowl, 2-4 esquinas redondas, 12 rectangular) · open esquinas abiertas
   roof lados cubiertos (N tribuna principal, S, W, E) · low lados bajos · wall lado con muro sin grada
   rs tipo de cubierta · rc color cubierta · fac color fachada · seats colores de asientos */
const LALIGA=[
{n:'FC Barcelona',s:'BAR',id:2817,str:93,c:['#a50044','#004d98'],city:'Barcelona',stad:'Spotify Camp Nou',cap:105000,pr:5,palm:'lal28 cdr32 sce16 ucl5 rec4 usc5 mun3',st:{tiers:3,p:0,roof:'NSWE',rs:'tension',rc:'#f2f4f6',fac:'#c9cdd3',seats:['#a50044','#004d98']}},
{n:'Real Madrid',s:'RMA',id:2829,str:94,c:['#f4f4f4','#00529f'],city:'Madrid',stad:'Santiago Bernabéu',cap:83186,pr:5,palm:'lal36 cdr20 sce13 ucl15 uel2 usc6 mun9',st:{tiers:4,p:3,roof:'NSWE',rs:'retract',rc:'#f4f6f8',fac:'#b8c0c9',metal:1,seats:['#14285a','#1c3878']}},
{n:'Atlético de Madrid',s:'ATM',id:2836,str:89,c:['#cb3524','#ffffff'],city:'Madrid',stad:'Riyadh Air Metropolitano',cap:70692,pr:5,palm:'lal11 cdr10 sce2 seg1 uel3 rec1 usc3 int1',st:{tiers:3,p:0,roof:'NSWE',rs:'wave',rc:'#f4f6f8',fac:'#eef0f2',seats:['#cb3524','#f2f2f2']}},
{n:'Real Betis',s:'BET',id:2816,str:81,c:['#0b9b4a','#ffffff'],city:'Sevilla',stad:'Benito Villamarín',cap:60721,pr:4,palm:'lal1 cdr3 seg7',st:{tiers:3,p:12,low:'N',roof:'N',rs:'flat',rc:'#dfe5e2',fac:'#2a6b47',seats:['#0b9b4a','#f2f2f2']}},
{n:'Sevilla FC',s:'SEV',id:2833,str:78,c:['#ffffff','#d8232a'],city:'Sevilla',stad:'Ramón Sánchez-Pizjuán',cap:43883,pr:4,palm:'lal1 cdr5 sce1 seg4 uel7 usc1',st:{tiers:2,p:12,roof:'N',rs:'flat',rc:'#f4f6f8',fac:'#c22026',seats:['#d8232a','#f2f2f2']}},
{n:'Real Sociedad',s:'RSO',id:2824,str:81,c:['#0067b1','#ffffff'],city:'San Sebastián',stad:'Reale Arena (Anoeta)',cap:39313,pr:3,palm:'lal2 cdr3 sce1 seg3',st:{tiers:2,p:4,roof:'NSWE',rs:'lattice',rc:'#dce9f7',rc2:'#0067b1',fac:'#0c4f8c',seats:['#0067b1','#f2f2f2']}},
{n:'Athletic Club',s:'ATH',id:2825,str:84,c:['#ee2523','#ffffff'],city:'Bilbao',stad:'San Mamés',cap:53331,pr:5,palm:'lal8 cdr24 sce3',st:{tiers:3,p:4,roof:'NSWE',rs:'flat',rc:'#f4f6f8',fac:'#eef0f2',seats:['#ee2523','#f2f2f2']}},
{n:'Villarreal CF',s:'VIL',id:2819,str:83,c:['#ffe014','#005187'],city:'Villarreal',stad:'Estadio de la Cerámica',cap:23008,pr:3,palm:'uel1',st:{tiers:2,p:12,roof:'NSWE',rs:'metal',rc:'#aeb6bf',fac:'#ffe014',seats:['#ffe014','#f0c800']}},
{n:'Deportivo Alavés',s:'ALA',id:2885,str:73,c:['#0761af','#ffffff'],city:'Vitoria',stad:'Mendizorroza',cap:19840,pr:3,palm:'seg4',st:{tiers:1,p:12,roof:'NSWE',rs:'flat',cols:1,rc:'#f4f6f8',fac:'#8d9aab',seats:['#0761af','#f2f2f2']}},
{n:'Racing de Santander',s:'RAC',id:2835,str:71,c:['#ffffff','#0b9b4a'],city:'Santander',stad:'El Sardinero',cap:22222,pr:3,palm:'seg2',st:{tiers:2,p:12,open:1,roof:'NSWE',rs:'flat',rc:'#f4f6f8',fac:'#aab4ae',seats:['#0b9b4a','#f2f2f2']}},
{n:'Deportivo de La Coruña',s:'DEP',id:2832,str:72,c:['#1f5fbf','#ffffff'],city:'A Coruña',stad:'Abanca-Riazor',cap:32490,pr:4,palm:'lal1 cdr2 sce3 seg5',st:{tiers:2,p:6,roof:'NSWE',rs:'wave',rc:'#e6eefb',rc2:'#1f5fbf',fac:'#1f5fbf',sea:1,seats:['#1f5fbf','#f2f2f2']}},
{n:'CA Osasuna',s:'OSA',id:2820,str:76,c:['#d91a21','#0a1a3a'],city:'Pamplona',stad:'El Sadar',cap:23576,pr:5,palm:'seg4',st:{tiers:3,p:12,roof:'NSWE',rs:'flat',rc:'#2b2226',rc2:'#d91a21',fac:'#23191c',seats:['#d91a21','#a81117']}},
{n:'RCD Espanyol',s:'ESP',id:2814,str:76,c:['#007fc8','#ffffff'],city:'Cornellà-El Prat',stad:'RCDE Stadium',cap:40000,pr:3,palm:'cdr4 seg2',st:{tiers:2,p:8,roof:'NSWE',rs:'flat',rc:'#d9dee5',fac:'#5d7f9e',seats:['#007fc8','#f2f2f2']}},
{n:'Rayo Vallecano',s:'RAY',id:2818,str:75,c:['#ffffff','#e53027'],city:'Madrid',stad:'Estadio de Vallecas',cap:14708,pr:4,palm:'seg1',st:{tiers:1,p:12,open:1,roof:'NS',wall:'E',rs:'flat',rc:'#c9ced6',fac:'#b23a33',seats:['#e53027','#f2f2f2']}},
{n:'Valencia CF',s:'VAL',id:2828,str:77,c:['#f4f4f4','#f08010'],city:'Valencia',stad:'Mestalla',cap:49430,pr:5,palm:'lal6 cdr8 sce1 seg2 uel1 fer2 rec1 usc2',st:{tiers:4,p:4,roof:'N',rs:'flat',rc:'#e9e4da',fac:'#a9a096',seats:['#f08010','#f2f2f2']}},
{n:'RC Celta de Vigo',s:'CEL',id:2821,str:77,c:['#8ac3ee','#ffffff'],city:'Vigo',stad:'Abanca-Balaídos',cap:24870,pr:3,palm:'seg1',st:{tiers:2,p:12,low:'E',roof:'NSW',rs:'wave',rc:'#8ac3ee',rc2:'#5f9fd0',fac:'#6f9dc0',seats:['#8ac3ee','#6aa9da']}},
{n:'Levante UD',s:'LEV',id:2849,str:72,c:['#b4053f','#004d98'],city:'Valencia',stad:'Ciutat de València',cap:26354,pr:3,palm:'seg2',st:{tiers:2,p:12,roof:'NSWE',rs:'tension',rc:'#f4f6f8',rc2:'#3f73bd',fac:'#274b85',seats:['#b4053f','#004d98']}},
{n:'Getafe CF',s:'GET',id:2859,str:74,c:['#004fa3','#ffffff'],city:'Getafe',stad:'Coliseum',cap:16500,pr:2,palm:'',st:{tiers:1,p:12,open:1,low:'SW',roof:'NE',rs:'flat',rc:'#c9d2de',fac:'#3d5f8f',seats:['#004fa3','#1c68bd']}},
{n:'Elche CF',s:'ELC',id:2846,str:72,c:['#ffffff','#05642c'],city:'Elche',stad:'Martínez Valero',cap:31388,pr:3,palm:'seg2',st:{tiers:2,p:0,roof:'N',rs:'flat',rc:'#f4f6f8',fac:'#bfb8aa',seats:['#05642c','#f2f2f2']}},
{n:'Málaga CF',s:'MAL',id:2830,str:71,c:['#3fa0e8','#ffffff'],city:'Málaga',stad:'La Rosaleda',cap:30044,pr:4,palm:'seg4',st:{tiers:2,p:12,roof:'NS',rs:'flat',rc:'#e4e9ee',fac:'#7f9ab3',seats:['#3fa0e8','#f2f2f2']}}
];
LALIGA.forEach((t,i)=>t.sid='es_'+i);
/* Plantillas reales: [nombre, dorsal, posiciones, media, país, peinado, barba, piel, pelo] */
LALIGA[0].squad=[
["Joan García",1,"POR",86,"es",2,7,1,1],
["Wojciech Szczęsny",25,"POR",79,"pl",7,7,0,2],
["Dominik Livaković",13,"POR",78,"hr",7,7,1,1],
["Pau Cubarsí",2,"DFC",86,"es",14,0,1,1],
["Jules Koundé",23,"LD / DFC / MD",85,"fr",10,7,5,0],
["Eric García",24,"DFC / LD / MCD",85,"es",14,7,1,1],
["João Cancelo",12,"LI / LD / MI / MD",83,"pt",2,7,1,1],
["Alejandro Balde",3,"LI / MI",81,"es",2,0,4,0],
["Gerard Martín",35,"DFC / LI",80,"es",14,0,1,1],
["Andreas Christensen",15,"DFC / MC / MCD",79,"dk",7,7,0,3],
["Xavi Espart",32,"LD / LI / MC",73,"es",11,0,1,1],
["Rodri",16,"MCD / MC",90,"es",7,7,1,1],
["Pedri",8,"MC / MCO / MCD",90,"es",13,0,1,1],
["Frenkie de Jong",21,"MC / MCD / DFC / MCO",86,"nl",14,0,0,3],
["Fermín López",16,"MCO / MC / MI",85,"es",2,0,1,1],
["Dani Olmo",20,"MCO / MC / MI / EI",84,"es",2,7,1,1],
["Gavi",6,"MC / MCD / MI / MCO",82,"es",14,0,1,1],
["Marc Bernal",28,"MCD / MC",78,"es",14,0,1,1],
["Brian Fariñas",36,"MC / MCD / LD / MCO",67,"es",11,0,1,1],
["Lamine Yamal",10,"ED / MD",90,"es",6,0,3,0],
["Raphinha",11,"DC / EI / ED / MCO",90,"br",10,7,3,0],
["Anthony Gordon",7,"EI / DC / MI",82,"en",14,0,0,3],
["Karim Adeyemi",27,"EI / ED / MCO / MI",82,"de",6,0,4,0],
["Gabriel Jesus",9,"DC / MCO",79,"br",2,7,3,0],
["Roony Bardghji",19,"ED / MD",74,"se",2,0,1,1],
["Jesse Bisiwu",38,"ED / DC / MI",67,"be",8,0,5,0],
["Hamza Abdelkarim",39,"DC",65,"eg",2,0,2,0]
];
LALIGA[1].squad=[
["Thibaut Courtois",1,"POR",90,"be",7,7,0,2],
["Andriy Lunin",13,"POR",80,"ua",14,0,0,3],
["Sergio Mestre",26,"POR",61,"es",11,0,1,1],
["Marc Cucurella",3,"LI",86,"es",6,7,1,1],
["Ibrahima Konaté",5,"DFC",84,"fr",8,7,5,0],
["Éder Militão",3,"DFC",84,"br",2,7,3,0],
["Trent Alexander-Arnold",12,"LD / MD",83,"en",8,7,3,0],
["Denzel Dumfries",2,"LD / MD",83,"nl",8,7,5,0],
["Antonio Rüdiger",22,"DFC",83,"de",13,6,5,0],
["Dean Huijsen",24,"DFC",82,"es",14,0,0,3],
["Álvaro Carreras",18,"LI / DFC / MI",81,"es",14,0,1,1],
["Ferland Mendy",23,"LI",79,"fr",2,7,5,0],
["Raúl Asencio",35,"DFC / LD",78,"es",2,7,1,1],
["Jesús Fortea",38,"LD / MD",63,"es",11,0,1,1],
["Jude Bellingham",5,"MCO / MC / MI / DC",90,"en",2,7,3,0],
["Federico Valverde",8,"MC / LD / MD / MCD",87,"uy",2,7,1,1],
["Arda Güler",15,"MI / MC / MCO / ED",85,"tr",14,0,1,1],
["Aurélien Tchouaméni",14,"MCD / MC / DFC",84,"fr",2,7,4,0],
["Bernardo Silva",20,"MC / MCD / MD / ED",84,"pt",7,6,1,1],
["Eduardo Camavinga",6,"MC / MCD / LI",81,"fr",3,0,5,0],
["Brahim Díaz",21,"MI / MC / DC / ED",81,"ma",2,7,2,0],
["Thiago Pitarch",36,"MC / MCD / MCO",70,"es",11,0,1,1],
["Sergio Martínez",40,"MCD / MC",64,"es",11,0,1,1],
["Jorge Cestero",42,"MC / MCD",64,"es",0,0,1,1],
["Kylian Mbappé",9,"DC / EI",91,"fr",2,7,3,0],
["Vinícius Júnior",7,"EI / DC / MI",88,"br",2,7,5,0],
["Yan Diomande",19,"ED / EI / MD / MI",84,"ci",8,0,5,0],
["Rodrygo",11,"EI / ED / DC / MI",84,"br",2,7,3,0],
["Endrick",16,"DC / ED / MCO / MD",79,"br",2,0,4,0],
["Carlos Espí",29,"DC",77,"es",14,0,1,1],
["Alexis Ciria",34,"EI / MI",65,"es",11,0,1,1],
["Daniel Yáñez",39,"ED / MD",64,"es",11,0,1,1]
];
/* Entrenadores 2026/27: [nombre, formación, profundidad, construcción], en el orden de LALIGA */
[
["Hansi Flick", "4-2-3-1", "85 / Muy Alta", "Posesión / Presión tras pérdida"],
["Xabi Alonso", "4-3-3 contención", "72 / Alta", "Equilibrado / Transiciones rápidas"],
["Diego Simeone", "5-3-2 / 4-4-2", "48 / Media-Baja", "Contragolpe / Bloque compacto"],
["Manuel Pellegrini", "4-2-3-1", "62 / Media-Alta", "Posesión / Pases cortos"],
["Matías Almeyda", "4-2-3-1", "70 / Alta", "Presión intensa / Vertical"],
["Sergio Francisco", "4-3-3 contención", "74 / Alta", "Posesión / Salida elaborada"],
["Ernesto Valverde", "4-2-3-1", "75 / Alta", "Presión alta / Transiciones rápidas"],
["Marcelino García Toral", "4-4-2", "55 / Media", "Equilibrado / Contragolpe rápido"],
["Eduardo Coudet", "4-2-3-1", "68 / Alta", "Presión alta / Directo por bandas"],
["José Alberto López", "4-2-3-1", "65 / Media-Alta", "Equilibrado / Vertical"],
["Antonio Hidalgo", "4-2-3-1", "60 / Media-Alta", "Equilibrado / Pases cortos"],
["Alessio Lisci", "4-3-3 ofensivo", "64 / Media-Alta", "Equilibrado / Centros al área"],
["Manolo González", "4-4-2", "46 / Media-Baja", "Directo / Contragolpe"],
["Íñigo Pérez", "4-2-3-1", "78 / Alta", "Presión muy alta / Vertical"],
["Carlos Corberán", "4-2-3-1", "62 / Media-Alta", "Equilibrado / Presión organizada"],
["Claudio Giráldez", "3-4-2-1", "72 / Alta", "Posesión / Juego asociativo"],
["Julián Calero", "4-4-2", "50 / Media", "Equilibrado / Transiciones rápidas"],
["José Bordalás", "4-4-2", "42 / Media-Baja", "Directo / Balones largos"],
["Eder Sarabia", "4-3-3 contención", "75 / Alta", "Posesión / Salida desde atrás"],
["Sergio Pellicer", "4-2-3-1", "54 / Media", "Equilibrado / Bloque compacto"]
].forEach(([n,form,depth,build],i)=>LALIGA[i].coach={n,form,depth,build});
const LALIGA_LOGO='https://img.sofascore.com/api/v1/unique-tournament/8/image';
function lalCal(L){
 const n=(L||LALIGA).length,a=[...Array(n).keys()],half=[];
 for(let r=0;r<n-1;r++){
  const rd=[];for(let i=0;i<n/2;i++){const x=a[i],y=a[n-1-i];rd.push((i?i+r:r)%2?[y,x]:[x,y])}
  half.push(rd);a.splice(1,0,a.pop());
 }
 return half.concat(half.map(rd=>rd.map(([h,v])=>[v,h])));
}
const LALIGA_CAL=lalCal();
function lalScore(season,r,h,a,L){
 L=L||LALIGA;
 let s=(season*1000003+r*7919+h*104729+a*1299709+12345+(L===LALIGA?0:777))>>>0;
 const rnd=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 rnd();const po=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=rnd()}while(p>L);return Math.min(7,k-1)};
 const d=(L[h].str-L[a].str)/26;
 return[po(1.45*Math.exp(d)),po(1.1*Math.exp(-d))];
}
function lalTable(season,rounds,L,CAL){
 L=L||LALIGA;CAL=CAL||LALIGA_CAL;
 const t=L.map((c,i)=>({i,n:c.n,id:c.id,pj:0,w:0,d:0,l:0,gf:0,gc:0,pts:0}));
 for(let r=0;r<Math.min(rounds,CAL.length);r++)for(const[h,a]of CAL[r]){
  const[x,y]=lalScore(season,r,h,a,L),H=t[h],A=t[a];
  H.pj++;A.pj++;H.gf+=x;H.gc+=y;A.gf+=y;A.gc+=x;
  if(x>y){H.w++;A.l++;H.pts+=3}else if(x<y){A.w++;H.l++;A.pts+=3}else{H.d++;A.d++;H.pts++;A.pts++}
 }
 return t.sort((p,q)=>q.pts-p.pts||(q.gf-q.gc)-(p.gf-p.gc)||q.gf-p.gf||p.n.localeCompare(q.n));
}

/* Equipaciones 2026/27: [local, visitante, tercera, portero]. k(camiseta, detalle, pantalón, medias, extra) */
(function(){
 const k=(c1,c2,sh,so,x)=>Object.assign({c1,c2,short:sh||c1,sock:so||c1},x||{});
 const g=(c1,c2)=>k(c1,c2,c1,c1,{long:1});
 const st=(a,b,sh,so,x)=>k(a,b,sh,so,Object.assign({d:2,ma:a,m2:a,cu:b},x||{}));
 const wd=(a,b,sh,so,x)=>k(a,b,sh,so,Object.assign({d:16,ma:a,m2:a,cu:b},x||{}));
 const sa=(a,b,sh,so)=>k(a,b,sh,so,{d:9,ma:a,m2:a,cu:a,sleeve:a});
 const W='#f4f4f4',N='#111114',M='#101c42',R_='#d8232a',G='#d9b44a';
 const D=[
 ['Nike',[wd('#0b2a6b','#8a0f35','#0b2a6b','#0b2a6b',{cuello:'#e8c33a',esc:'#e8c33a'}),k(N,'#a50044',N,N,{esc:'#004d98'}),k('#9fe8d8',M),g('#ff7a14',N)]],
 ['adidas',[k(W,N,W,W,{hom:N,esc:G}),k('#0e1a3d','#8ac3ee',null,null,{hom:W}),k('#34373d',W,null,null,{hom:W,d:7,c2:'#44484f',cuello:W,esc:W,ma:'#34373d',m2:'#34373d',cu:W}),k('#22b573',W,null,null,{long:1,hom:W})]],
 ['Nike',[st('#cb3524',W,M,'#cb3524'),k(M,R_,null,null,{esc:W}),k('#54cfe0','#e0447c',null,null,{esc:M}),g('#f5d21f',N)]],
 ['hummel',[st('#0b9b4a',W,W,'#0b9b4a',{esc:G}),k('#0f3d26',G,null,null,{esc:'#a6e22e'}),k(N,'#2bff6b'),g('#1f4fd0',W)]],
 ['Castore',[k(W,R_,W,W),k(R_,W),k(N,R_,null,null,{esc:G}),g('#0f4a2c',W)]],
 ['Macron',[st('#1451c4',W,W,'#1451c4'),k(N,'#6ec6f0',null,null,{esc:W}),k('#6e1029',G),g('#ff7a14',N)]],
 ['Castore',[st('#ee2523',W,N,'#ee2523',{cuello:N}),k('#3d72b8',R_,M,M,{esc:W}),k('#10482c',W,null,null,{esc:R_}),g(N,'#c5c9d1')]],
 ['Joma',[k('#ffe014',M),k(M,'#ffe014'),k('#7a1220','#ffe014'),g('#8fe08a',M)]],
 ['Puma',[st('#1451c4',W,'#1451c4',W),k(N,'#2b6fe0',null,null,{esc:W}),k(R_,W,null,null,{esc:'#1451c4'}),g('#f5d21f',N)]],
 ['Austral',[k(W,'#0b9b4a',N,W),k('#0b9b4a',W,null,null,{esc:N}),k(N,'#0b9b4a',null,null,{esc:W}),g('#ff7a14',N)]],
 ['Kappa',[st('#1451c4',W,'#1451c4','#1451c4',{cuello:R_,esc:R_}),k(R_,M,null,null,{esc:W}),sa(W,'#5cb8ea',W,W),g('#1f9d4a',W)]],
 ['Macron',[k('#d91a21',M,M,M),k(W,'#d91a21',W,W,{esc:M}),k(M,'#d91a21',null,null,{esc:G}),g('#a6e22e',N)]],
 ['Kelme',[wd('#1451c4',W,'#1451c4',W),k(R_,W,null,null,{esc:'#1451c4'}),k(N,'#1451c4',null,null,{esc:W}),g('#f5d21f',M)]],
 ['Umbro',[sa(W,'#e53027',W,W),sa(N,'#e53027',N,N),sa('#e53027',W,'#e53027','#e53027'),g('#1f9d4a',W)]],
 ['Puma',[k(W,N,N,W),k(N,'#f08010'),k('#f08010',N),g('#6ec6f0',N)]],
 ['hummel',[k('#8ac3ee',W),k('#0e1a3d','#8ac3ee'),k(W,'#8ac3ee',W,W,{esc:R_}),g('#e0339b',N)]],
 ['Macron',[wd(M,'#9b1038',M,M),k(W,'#b4053f',W,W,{esc:'#004d98'}),k(N,G,null,null,{esc:'#b4053f'}),g('#f5d21f',N)]],
 ['Joma',[k('#1451c4',W),k(R_,W),k(W,'#1451c4'),g('#ff7a14',N)]],
 ['Nike',[k(W,'#05642c',W,W,{d:12,ma:'#05642c',m2:'#05642c',cu:'#05642c',sleeve:W}),k('#0b4023',W,null,null,{esc:G}),k(N,'#0b8f3e',null,null,{esc:W}),g('#1f5fd0',W)]],
 ['hummel',[st('#3fa0e8',W,W,'#3fa0e8'),k(N,'#3fa0e8',null,null,{esc:W}),k('#5b2a86','#1f9d4a','#5b2a86','#5b2a86',{split:true,left:'#5b2a86',right:'#1f9d4a',cuello:W,esc:W}),g('#ff7a14',N)]]
 ];
 LALIGA.forEach((t,i)=>{t.marca=D[i][0];t.kits=D[i][1]});
})();

/* Jugadores destacados para simular las estadísticas hasta que estén las plantillas. POR DEF MC EXT DC */
const LALIGA_STARS=[
'Joan García,es|Pau Cubarsí,es|Pedri,es|Lamine Yamal,es|Raphinha,br|Anthony Gordon,en',
'Thibaut Courtois,be|Éder Militão,br|Jude Bellingham,en|Yan Diomande,ci|Kylian Mbappé,fr|Vinícius Júnior,br',
'Jan Oblak,si|Robin Le Normand,es|Pablo Barrios,es|Álex Baena,es|Julián Alvarez,ar|Alexander Sørloth,no',
'Álvaro Valles,es|Marc Bartra,es|Pablo Fornals,es|Antony,br|Cucho Hernández,co|Isco,es',
'Odysseas Vlachodimos,gr|Kike Salas,es|Djibril Sow,ch|Rubén Vargas,ch|Akor Adams,ng|Isaac Romero,es',
'Álex Remiro,es|Igor Zubeldia,es|Carlos Soler,es|Takefusa Kubo,jp|Mikel Oyarzabal,es|Ander Barrenetxea,es',
'Unai Simón,es|Dani Vivian,es|Oihan Sancet,es|Nico Williams,es|Gorka Guruzeta,es|Iñaki Williams,gh',
'Luiz Júnior,br|Juan Foyth,ar|Santi Comesaña,es|Nicolas Pépé,ci|Georges Mikautadze,ge|Ayoze Pérez,es',
'Antonio Sivera,es|Nahuel Tenaglia,ar|Antonio Blanco,es|Carlos Vicente,es|Lucas Boyé,ar|Toni Martínez,es',
'Jokin Ezkieta,es|Javi Castro,es|Íñigo Vicente,es|Andrés Martín,es|Juan Carlos Arana,es|Asier Villalibre,es',
'Germán Parreño,es|Ximo Navarro,es|Mario Soriano,es|David Mella,es|Yeremay Hernández,es|Zakaria Eddahchouri,nl',
'Sergio Herrera,es|Alejandro Catena,es|Aimar Oroz,es|Víctor Muñoz,es|Ante Budimir,hr|Raúl García de Haro,es',
'Marko Dmitrović,rs|Leandro Cabrera,uy|Edu Expósito,es|Javi Puado,es|Roberto Fernández,es|Kike García,es',
'Augusto Batalla,ar|Florian Lejeune,fr|Isi Palazón,es|Álvaro García,es|Jorge de Frutos,es|Sergio Camello,es',
'Julen Agirrezabala,es|César Tárrega,es|Javi Guerra,es|Diego López,es|Hugo Duro,es|Arnaut Danjuma,nl',
'Ionuț Radu,ro|Javi Rodríguez,es|Ilaix Moriba,gn|Williot Swedberg,se|Borja Iglesias,es|Iago Aspas,es',
'Mathew Ryan,au|Matías Moreno,ar|Pablo Martínez,es|Roger Brugué,es|Etta Eyong,cm|Iván Romero,es',
'David Soria,es|Djené,tg|Luis Milla,es|Coba da Costa,pt|Borja Mayoral,es|Adrián Liso,es',
'Iñaki Peña,es|David Affengruber,at|Aleix Febas,es|Germán Valera,es|André Silva,pt|Rafa Mir,es',
'Alfonso Herrero,es|Einar Galilea,es|David Larrubia,es|Joaquín Muñoz,es|Chupe,es|Adrián Niño,es'
];
function lalStatsFrom(ms,L,STARS){
 L=L||LALIGA;STARS=STARS||LALIGA_STARS;
 const POS=['POR','DFC','MC','ED','DC','EI'],WG=[0,7,14,26,38,21],WA=[1,10,32,34,12,28],out={},sq={};
 STARS.forEach((s,i)=>{sq[L[i].n]=s.split('|').map((x,j)=>{const[name,nat]=x.split(','),r={name,nat,pos:POS[j],team:L[i].n,gk:j===0,pj:0,g:0,pg:0,ast:0,ga:0,cs:0,yc:0,rc:0,rtS:0,rtN:0,min:0};out[i+':'+j]=r;return r})});
 for(const m of ms){
  const rnd=esRand('st:'+m.key);
  [m.h,m.a].forEach((tm,e)=>{
   if(!sq[tm])return;
   const on=sq[tm].filter((p,j)=>!j||rnd()<.88),gf=e?m.ga:m.gh,ga=e?m.gh:m.ga,ev=new Map();
   const pick=(W,ex)=>{const c=on.filter(p=>p!==ex);let t=c.reduce((s,p)=>s+W[POS.indexOf(p.pos)],0),x=rnd()*t;for(const p of c){x-=W[POS.indexOf(p.pos)];if(x<0)return p}return null};
   for(let q=0;q<gf;q++){
    if(rnd()<.18)continue;
    const p=pick(WG,null);if(!p)continue;
    p.g++;ev.set(p,(ev.get(p)||0)+.8);
    if(rnd()<.09)p.pg++;
    else if(rnd()<.72){const s=pick(WA,p);if(s){s.ast++;ev.set(s,(ev.get(s)||0)+.45)}}
   }
   for(const p of on){
    p.pj++;p.min+=90;
    if(p.gk){p.ga+=ga;if(!ga)p.cs++}
    if(rnd()<(p.gk?.04:.17))p.yc++;
    if(!p.gk&&rnd()<.012)p.rc++;
    p.rtS+=Math.max(4.5,Math.min(10,6.2+(ev.get(p)||0)+(gf>ga?.35:gf<ga?-.3:0)+(p.gk?(ga?-.18*ga:.7):0)+rnd()*.9));p.rtN++;
   }
  });
 }
 return out;
}
/* ---------- Copa del Rey y Supercopa de España ---------- */
function esTeamOf(n){return LALIGA.find(t=>t.n===n)||LAL2_ALL.find(t=>t.n===n)||null}
const esIs1=n=>LALIGA.some(t=>t.n===n);
function esRand(key){
 let z=2166136261;for(let i=0;i<key.length;i++){z^=key.charCodeAt(i);z=Math.imul(z,16777619)}z>>>=0;
 return()=>{z=(z+0x6D2B79F5)>>>0;let t=z;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
}
function esShuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const k=r()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a}
function esGoals(r,h,a,neutral,f){
 const d=(esTeamOf(h).str-esTeamOf(a).str)/26,b=neutral?[1.25,1.25]:[1.45,1.1];
 const po=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=r()}while(p>L);return Math.min(7,k-1)};
 return[po(f*b[0]*Math.exp(d)),po(f*b[1]*Math.exp(-d))];
}
function esPens(r){let a,b;do{a=2+(r()*4|0);b=2+(r()*4|0)}while(a===b);return[a,b]}
function esSingle(key,h,a,neutral){
 const r=esRand(key),[gh,ga]=esGoals(r,h,a,neutral,1),m={h,a,gh,ga,key};
 if(gh===ga){const[x,y]=esGoals(r,h,a,neutral,.3);m.gh+=x;m.ga+=y;m.et=true;if(m.gh===m.ga)[m.ph,m.pa]=esPens(r)}
 m.win=m.ph!=null?(m.ph>m.pa?h:a):(m.gh>m.ga?h:a);return m;
}
function esTie(key,a,b){
 const r=esRand(key),x=esGoals(r,a,b,false,1),y=esGoals(r,b,a,false,1);
 const leg1={h:a,a:b,gh:x[0],ga:x[1],key:key+':1'},leg2={h:b,a:a,gh:y[0],ga:y[1],key:key+':2'},t={a,b,leg1,leg2};
 let A=leg1.gh+leg2.ga,B=leg1.ga+leg2.gh;
 if(A===B){const[p,q]=esGoals(r,b,a,false,.3);leg2.gh+=p;leg2.ga+=q;leg2.et=true;A+=q;B+=p;if(A===B)[t.ph,t.pa]=esPens(r)}
 t.agg=[A,B];t.win=t.ph!=null?(t.ph>t.pa?a:b):(A>B?a:b);return t;
}
/* dias desde el 31 de julio */
const ES_COPA_ROUNDS=[
 {k:'r1',short:'Ronda previa',date:89,note:'Partido único'},
 {k:'r32',short:'Dieciseisavos',date:138,note:'Partido único'},
 {k:'r16',short:'Octavos',date:167,note:'Partido único'},
 {k:'qf',short:'Cuartos',date:187,note:'Partido único'},
 {k:'sf',short:'Semifinales',date:194,date2:215,note:'Ida y vuelta'},
 {k:'final',short:'Final',date:267,note:'Partido único · campo neutral'}
];
const ES_SUPER={semi1:159,semi2:160,final:163,venue:'King Abdullah Sports City · Yeda'};
const ES_COMP_NAMES={liga:'LaLiga',liga2:'LaLiga 2',cdr:'Copa del Rey',sce:'Supercopa de España'};
const esCopaMemo={},esSuperMemo={};
function esSuperTeams(season){
 if(season<=0)return{ligaC:'FC Barcelona',ligaS:'Real Madrid',copaC:'Atlético de Madrid',copaS:'Athletic Club'};
 const tb=lalTable(season-1,38).map(r=>r.n),cp=esCopa(season-1),ligaC=tb[0],ligaS=tb[1],used=new Set([ligaC,ligaS]);
 const take=n=>{if(!esIs1(n)||used.has(n))return null;used.add(n);return n};
 let copaC=take(cp.champion),copaS=take(cp.runner);
 const next=()=>take(tb.find(t=>!used.has(t)));
 if(!copaC)copaC=next();if(!copaS)copaS=next();
 return{ligaC,ligaS,copaC,copaS};
}
function esCopa(season){
 if(esCopaMemo[season])return esCopaMemo[season];
 const T=esSuperTeams(season),ex=[T.ligaC,T.ligaS,T.copaC,T.copaS],R=esRand('copa'+season);
 const Z=lal2Of(season),low0=Z.L.concat(Z.PF).filter(t=>!t.fil).map(t=>t.n),key=(k,i)=>`cdr${season}:${k}:${i}`;
 const host=(x,y)=>esIs1(x)===esIs1(y)?(R()<.5?[x,y]:[y,x]):(esIs1(x)?[y,x]:[x,y]);
 const play=(k,pairs)=>pairs.map(([x,y],i)=>{const[h,a]=host(x,y);return esSingle(key(k,i),h,a,false)});
 const pairUp=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
 const rounds={};
 rounds.r1=play('r1',pairUp(esShuffle(low0,R)));
 const rest=LALIGA.map(t=>t.n).filter(n=>!ex.includes(n)).concat(rounds.r1.map(m=>m.win));
 const low=esShuffle(rest.filter(n=>!esIs1(n)),R),high=esShuffle(rest.filter(esIs1),R),pairs=ex.map(n=>[n,low.shift()]);
 while(low.length&&high.length)pairs.push([high.shift(),low.shift()]);
 pairs.push(...pairUp(high.concat(low)));
 rounds.r32=play('r32',esShuffle(pairs,R));
 rounds.r16=play('r16',pairUp(esShuffle(rounds.r32.map(m=>m.win),R)));
 rounds.qf=play('qf',pairUp(esShuffle(rounds.r16.map(m=>m.win),R)));
 rounds.sf=pairUp(esShuffle(rounds.qf.map(m=>m.win),R)).map(([x,y],i)=>{const[h,a]=host(x,y);return esTie(key('sf',i),h,a)});
 rounds.final=[esSingle(key('final',0),rounds.sf[0].win,rounds.sf[1].win,true)];
 const f=rounds.final[0];
 return esCopaMemo[season]={rounds,exempt:ex,champion:f.win,runner:f.win===f.h?f.a:f.h};
}
function esSuper(season){
 if(esSuperMemo[season])return esSuperMemo[season];
 const T=esSuperTeams(season),s1=esSingle(`sce${season}:1`,T.copaC,T.ligaS,true),s2=esSingle(`sce${season}:2`,T.ligaC,T.copaS,true),fin=esSingle(`sce${season}:f`,s1.win,s2.win,true);
 return esSuperMemo[season]={T,s1,s2,fin,champion:fin.win};
}
function esPlayedMatches(season,id,round,day){
 const out=[];
 if(id==='liga'){
  for(let k=0;k<Math.min(round,38);k++)for(const[h,a]of LALIGA_CAL[k]){const[gh,ga]=lalScore(season,k,h,a);out.push({h:LALIGA[h].n,a:LALIGA[a].n,gh,ga,key:`l${season}:${k}:${h}:${a}`})}
 }else if(id==='liga2'){
  const L2=lal2Of(season).L;
  for(let k=0;k<lal2Played(round);k++)for(const[h,a]of LALIGA2_CAL[k]){const[gh,ga]=lalScore(season,k,h,a,L2);out.push({h:L2[h].n,a:L2[a].n,gh,ga,key:`m${season}:${k}:${h}:${a}`})}
 }else if(id==='cdr'){
  const c=esCopa(season);
  for(const R of ES_COPA_ROUNDS){
   if(R.k==='sf')c.rounds.sf.forEach(t=>{if(day>=R.date)out.push(t.leg1);if(day>=R.date2)out.push(t.leg2)});
   else if(day>=R.date)out.push(...c.rounds[R.k]);
  }
 }else if(id==='sce'){
  const s=esSuper(season);
  if(day>=ES_SUPER.semi1)out.push(s.s1);if(day>=ES_SUPER.semi2)out.push(s.s2);if(day>=ES_SUPER.final)out.push(s.fin);
 }
 return out;
}

/* ---------- LaLiga 2 (2026/27) ---------- */
const LALIGA2_LOGO='https://img.sofascore.com/api/v1/unique-tournament/54/image';
const LALIGA2=(function(){
 const k=(c1,c2,sh,so,x)=>Object.assign({c1,c2,short:sh||c1,sock:so||c1},x||{});
 const g=(c1,c2)=>k(c1,c2,c1,c1,{long:1});
 const p=(d,a,b,sh,so,x)=>k(a,b,sh,so,Object.assign({d,ma:a,m2:a,cu:b},x||{}));
 const st=(a,b,sh,so,x)=>p(2,a,b,sh,so,x);
 const W='#f4f4f4',N='#111114',M='#101c42',R_='#d8232a',G='#d9b44a',B='#1451c4',Y='#f5d21f',V='#1f9d4a',O='#ff7a14',L_='#a6e22e',GR='#7a1230',P_='#5b2a86';
 const e=(c)=>k(c[0],c[1],null,null,c[2]?{esc:c[2]}:null);
 const roof='#f1f3f5';
 const T=(n,s,id,str,c,city,stad,cap,pr,palm,st_,kits,x)=>Object.assign({n,s,id,str,c,city,stad,cap,pr,palm,st:st_,kits,marca:'',d2:1},x||{});
 const Q=(tiers,rf,seats,fac,x)=>Object.assign({tiers,p:12,roof:rf,rs:'flat',rc:roof,fac,seats},x||{});
 return [
 T('CD Castellón','CAS',5067,66,['#1b1b1b',W],'Castellón','Estadio Municipal de Castalia',15500,3,'seg2 pf2 sf7',Q(2,'NSWE',[W,N],'#c7c9cc'),[st(W,N,N,W),e([O,N]),e([M,W]),g(V,W)]),
 T('UD Almería','ALM',2858,69,['#e30613',W],'Almería','UD Almería Stadium',18331,3,'seg2 pf1 sf2',Q(2,'NS',[R_,W],'#b9bec6',{rs:'wave',rc2:'#d5dae1'}),[st(R_,W,R_,W),e([M,R_]),e([N,R_]),g(Y,N)]),
 T('Granada CF','GRA',33779,68,['#c8102e',W],'Granada','Nuevo Los Cármenes',19336,3,'seg4 pf3 sf3',Q(2,'NSWE',[R_,W],'#c0b9b0'),[p(4,R_,W,M,R_),e(['#0f2a5c',W]),e([V,W]),g(O,N)]),
 T('Girona FC','GIR',24264,70,['#cd2534',W],'Girona','Estadi Municipal de Montilivi',14624,3,'pf1 sf5',Q(1,'N',[R_,W],'#a9adb4',{open:1}),[st(R_,W,R_,W),e([Y,M]),e([N,'#f07ab5']),g(L_,N)]),
 T('RCD Mallorca','MLL',2826,70,['#e20613','#111114'],'Palma','Estadi Mallorca Son Moix',26020,4,'cdr1 sce1 seg2 pf2 sf6',Q(2,'NSWE',[R_,N],'#8f2a2e'),[k(R_,N,N,N),e([W,R_]),e([N,G]),g('#6ec6f0',N)]),
 T('Burgos CF','BUR',2854,64,['#2b2b2b',W],'Burgos','Estadio Municipal de El Plantío',11500,2,'pf2 sf8',Q(1,'NSW',[W,N],'#9da2aa'),[k(W,N,N,W),e([N,W]),e(['#8a1a4f',W]),g(Y,N)]),
 T('SD Eibar','EIB',2839,65,['#9b1b30',M],'Eibar','Estadio Municipal de Ipurua',8164,3,'seg1 pf3 sf7',Q(1,'NSWE',[M,GR],'#7d6a72',{env:'tall'}),[st(M,GR,M,M),e([W,GR,M]),e([V,N]),g(O,N)]),
 T('Córdoba CF','COR',2850,64,['#00843d',W],'Córdoba','Estadio Nuevo Arcángel',21822,3,'pf2 sf1',Q(2,'NSW',[V,W],'#b4bdb6',{open:1}),[st('#0b9b4a',W,W,'#0b9b4a'),e([N,V]),e([R_,W]),g(Y,N)]),
 T('UD Las Palmas','LPA',6577,67,['#e8c400',B],'Las Palmas','Estadio de Gran Canaria',32400,4,'seg4 pf2',Q(2,'NSWE',[Y,B],'#aebbd0',{p:4}),[k(Y,B,B,Y),e([M,Y]),e([W,B]),g(V,W)]),
 T('Real Valladolid','VLL',2831,66,['#5c2d91',W],'Valladolid','Estadio José Zorrilla',27618,4,'seg3 sf4 cli1',Q(2,'NSWE',[P_,W],'#b5adbf',{p:4}),[st(P_,W,P_,W),e(['#35195a',W]),e([N,'#9a63d8']),g(O,N)]),
 T('Real Oviedo','OVI',2851,69,['#0046ad',W],'Oviedo','Estadio Carlos Tartiere',30500,4,'seg5 pf1 sf4',Q(2,'NSWE',[B,'#2b6fe0'],'#8fa1bd'),[k(B,W,W,B),e([W,B]),e([N,G]),g(V,W)]),
 T('Sporting de Gijón','SPO',2852,65,['#e2001a',W],'Gijón','El Molinón-Enrique Castro Quini',29371,4,'seg5',Q(2,'NSWE',[R_,W],'#b9433f'),[st(R_,W,B,B),e([M,W]),e([W,N]),g(Y,N)]),
 T('CD Tenerife','TEN',2822,63,['#1d4f9c',W],'Santa Cruz de Tenerife','Heliodoro Rodríguez López',22824,3,'seg1 pf2 sf1',Q(2,'NS',[B,W],'#a9b7cc',{rs:'wave',rc2:'#d5dde9'}),[k(W,B,B,W),e([B,W]),e(['#f07ab5',N]),g(V,W)]),
 T('CE Sabadell','SAB',24335,60,['#1f5fa8',W],'Sabadell','Estadi de la Nova Creu Alta',11908,2,'seg2 pf2 sf4',Q(1,'N',[B,W],'#a6a39c',{open:1}),[p(6,B,W,W,B),e([N,G]),e([R_,W]),g(Y,N)]),
 T('CD Eldense','ELD',47321,60,['#b5121b',M],'Elda','Nuevo Pepico Amat',5776,1,'pf1 sf12',Q(1,'N',[M,GR],'#8d8791',{open:1,low:'SWE'}),[st(M,GR,M,M),e([W,GR,M]),e([Y,N]),g(V,W)]),
 T('FC Andorra','AND',324871,62,['#1b3e93',Y],'Andorra','Estadi Nacional / Nou Estadi Encamp',5108,1,'pf1 sf1',Q(1,'N',[B,Y,R_],'#8e959c',{open:1,low:'SWE',env:'mount'}),[k(B,Y,B,B,{d:14,ma:R_,m2:R_,cu:Y}),k(W,B,W,W,{d:12,ma:Y,m2:R_,cu:B}),e([N,Y]),g(L_,N)]),
 T('CD Leganés','LEG',2845,65,['#1c4fa1',W],'Leganés','Estadio Municipal de Butarque',13089,3,'seg1 pf1 sf1',Q(1,'N',[B,W],'#8fa3c2',{open:1}),[st(B,W,B,W),e(['#3f7d2c',W]),e([P_,N]),g(O,N)]),
 T('Albacete Balompié','ALB',2848,62,['#8d8d8d',W],'Albacete','Estadio Carlos Belmonte',17524,3,'seg2 pf2 sf8',Q(2,'N',[W,N],'#b9bdc2',{p:6,open:1}),[k(W,N,W,W,{esc:R_}),e([N,W]),e([R_,W]),g(B,W)]),
 T('RC Celta Fortuna','CFO',24336,58,['#6aa9da',W],'Vigo','Estadio Municipal de Barreiro',4500,1,'pf1 sf4',Q(1,'N',['#8ac3ee','#6aa9da'],'#8aa0b0',{open:1,low:'SWE'}),[k('#8ac3ee',W),e(['#0e1a3d','#8ac3ee']),e([W,'#8ac3ee']),g('#f07ab5',N)],{fil:1}),
 T('Real Sociedad B','RSB',24360,58,['#0067b1',W],'San Sebastián','Zubieta (Campo José Luis Orbegozo)',2500,1,'pf1 sf6',Q(1,'N',[B,W],'#7fa06e',{open:1,low:'SWE',env:'hills'}),[st(B,W,W,B),e([N,'#8ac3ee']),e([GR,W]),g(O,N)],{fil:1}),
 T('Cádiz CF','CAD',4488,64,['#d9b800',B],'Cádiz','Estadio Nuevo Mirandilla',21094,4,'seg1 pf4 sf2',Q(2,'NSWE',[Y,B],'#b7ab62'),[k(Y,B,B,Y),e([M,Y]),e([N,Y]),g(V,W)]),
 T('AD Ceuta FC','CEU',2869,58,['#333333',W],'Ceuta','Estadio Municipal Alfonso Murube',6500,2,'pf1 sf2',Q(1,'N',[W,N],'#a9a8a2',{open:1,low:'SWE'}),[k(W,N,W,W),e([N,W]),e([R_,W]),g(Y,N)])
 ];
})();
/* Primera Federación: suben a LaLiga 2 por los cuatro descendidos de cada temporada */
const ES_PF=(function(){
 const k=(c1,c2,sh,so,x)=>Object.assign({c1,c2,short:sh||c1,sock:so||c1},x||{}),g=(c1,c2)=>k(c1,c2,c1,c1,{long:1});
 const W='#f4f4f4',N='#111114',M='#101c42',R_='#d8232a',G='#d9b44a',B='#1451c4',GA='#8d1230';
 const T=(n,s,id,str,c,city,stad,cap,pr,palm,q,kits)=>({n,s,id,str,c,city,stad,cap,pr,palm,st:Object.assign({p:12,rs:'flat',rc:'#f1f3f5'},q),kits,marca:'',d2:1});
 return [
 T('Real Murcia CF','MUR',4487,57,[R_,W],'Murcia','Estadio Enrique Roca de Murcia',31179,3,'seg8 pf3 sf6',{tiers:2,roof:'NSWE',seats:[R_,W],fac:'#b9555a'},[k(R_,W),k(W,R_),k(N,G),g('#1f9d4a',W)]),
 T('Hércules CF','HER',2877,56,[B,W],'Alicante','Estadio José Rico Pérez',29500,3,'seg3 pf2 sf5',{tiers:2,low:'SWE',roof:'N',open:1,seats:[B,W],fac:'#9fb0cc'},[k(B,W,N,B,{d:2,ma:B,m2:B,cu:W}),k(N,B,null,null,{esc:W}),k(R_,'#f5d21f'),g('#ff7a14',N)]),
 T('Gimnàstic de Tarragona','NAS',2840,56,[GA,W],'Tarragona','Nou Estadi Costa Daurada',14591,2,'pf1 sf7',{tiers:1,low:'SWE',roof:'N',open:1,seats:[GA,W],fac:'#a08a8e'},[k(GA,W,W,GA),k(W,GA),k(N,G),g('#f5d21f',N)]),
 T('FC Cartagena','CAR',24329,55,['#1b1b1b',W],'Cartagena','Estadio Municipal Cartagonova',15105,2,'pf4 sf2',{tiers:1,roof:'NSWE',seats:[W,N],fac:'#c7c9cc'},[k(W,N,N,W,{d:2,ma:W,m2:W,cu:N}),k(R_,W),k(M,G),g('#1f9d4a',W)])
 ];
})();
const LAL2_ALL=LALIGA2.concat(ES_PF);
LAL2_ALL.forEach((t,i)=>t.sid='es_'+(LALIGA.length+i));
const LALIGA2_CAL=lalCal(LALIGA2);
/* Entrenadores 2026/27, en el orden de LAL2_ALL */
[
["Johan Plat", "3-4-2-1", "82 / Muy Alta", "Posesión / Presión agresiva"],
["Rubi", "4-2-3-1", "66 / Media-Alta", "Posesión / Juego ofensivo"],
["Pacheta", "4-2-3-1", "68 / Alta", "Equilibrado / Centros y presión alta"],
["Míchel Sánchez", "4-2-3-1", "76 / Alta", "Posesión / Salida elaborada"],
["Jagoba Arrasate", "4-2-3-1", "62 / Media-Alta", "Equilibrado / Vertical"],
["Luis Miguel Ramis", "4-4-2", "48 / Media-Baja", "Equilibrado / Bloque sólido"],
["Beñat San José", "4-2-3-1", "65 / Media-Alta", "Posesión / Presión tras pérdida"],
["Iván Ania", "4-2-3-1", "72 / Alta", "Posesión / Juego asociativo"],
["Luis García", "4-3-3 contención", "74 / Alta", "Posesión / Pases cortos"],
["Guillermo Almada", "4-2-3-1", "75 / Alta", "Presión muy alta / Vertical"],
["Veljko Paunović", "4-2-3-1", "60 / Media-Alta", "Equilibrado / Transiciones rápidas"],
["Asier Garitano", "4-4-2", "46 / Media-Baja", "Directo / Orden defensivo"],
["Álvaro Cervera", "4-4-2", "42 / Media-Baja", "Contragolpe / Balones largos"],
["Ferran Costa", "4-2-3-1", "62 / Media-Alta", "Equilibrado / Presión organizada"],
["José Luis Oltra", "4-2-3-1", "55 / Media", "Equilibrado / Juego por bandas"],
["Ibai Gómez", "4-3-3 contención", "74 / Alta", "Posesión / Salida desde atrás"],
["Paco López", "4-4-2", "58 / Media", "Equilibrado / Transiciones rápidas"],
["Alberto González", "4-2-3-1", "56 / Media", "Equilibrado / Pases cortos"],
["Fredi Álvarez", "3-4-2-1", "70 / Alta", "Posesión / Cantera asociativa"],
["Ion Ansotegi", "4-3-3 contención", "72 / Alta", "Posesión / Presión tras pérdida"],
["Gaizka Garitano", "4-4-2", "48 / Media-Baja", "Directo / Centros laterales"],
["José Juan Romero", "4-2-3-1", "68 / Alta", "Posesión / Juego valiente"],
["Joseba Etxeberria", "4-2-3-1", "65 / Media-Alta", "Equilibrado / Vertical"],
["Rubén Torrecilla", "4-2-3-1", "60 / Media-Alta", "Equilibrado / Juego directo"],
["Luis César Sampedro", "4-2-3-1", "56 / Media", "Equilibrado / Pases cortos"],
["Javi Rey", "4-2-3-1", "58 / Media", "Equilibrado / Bloque compacto"]
].forEach(([n,form,depth,build],i)=>LAL2_ALL[i].coach={n,form,depth,build});
/* Plantel de cada temporada: bajan los cuatro últimos y suben los cuatro de Primera Federación */
const lal2Memo=[{L:LALIGA2,PF:ES_PF}];
function lal2Of(season){
 for(let s=lal2Memo.length;s<=season;s++){
  const p=lal2Memo[s-1],down=lalTable(s-1,42,p.L,LALIGA2_CAL).slice(-4).map(r=>p.L[r.i]);
  lal2Memo.push({L:p.L.filter(t=>!down.includes(t)).concat(p.PF),PF:down});
 }
 return lal2Memo[Math.max(0,season)];
}
/* La liga tiene 42 jornadas: avanza en proporción a las 38 del calendario del jugador */
function lal2Played(round){return Math.min(42,Math.round((round||0)*42/38))}
const LALIGA2_STARS=(function(){
 const F='Álex,Dani,Sergio,Pablo,Javi,David,Iker,Marcos,Rubén,Adrián,Hugo,Mario,Raúl,Diego,Iván,Álvaro,Carlos,Jorge,Víctor,Unai,Nico,Óscar,Borja,Samuel'.split(','),
  A='García,López,Martínez,Sánchez,Pérez,Gómez,Ruiz,Díaz,Moreno,Álvarez,Romero,Navarro,Torres,Gil,Serrano,Blanco,Molina,Ortega,Delgado,Castro,Ortiz,Rubio,Marín,Sanz,Iglesias,Medina,Garrido,Cortés,Vidal,Lozano'.split(',');
 const R=esRand('laliga2-nombres'),used=new Set();
 return LAL2_ALL.map(()=>Array.from({length:6},()=>{let n;do{n=F[R()*F.length|0]+' '+A[R()*A.length|0]}while(used.has(n));used.add(n);return n+',es'}).join('|'));
})();
