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
{n:'Athletic Club',s:'ATH',id:2825,str:84,c:['#ee2523','#ffffff'],city:'Bilbao',stad:'San Mamés',cap:53289,pr:5,palm:'lal8 cdr24 sce3',st:{tiers:3,p:4,roof:'NSWE',rs:'flat',rc:'#f4f6f8',fac:'#eef0f2',seats:['#ee2523','#f2f2f2']}},
{n:'Villarreal CF',s:'VIL',id:2819,str:83,c:['#ffe014','#005187'],city:'Villarreal',stad:'Estadio de la Cerámica',cap:23500,pr:3,palm:'uel1',st:{tiers:2,p:12,roof:'NSWE',rs:'metal',rc:'#aeb6bf',fac:'#ffe014',seats:['#ffe014','#f0c800']}},
{n:'Deportivo Alavés',s:'ALA',id:2885,str:73,c:['#0761af','#ffffff'],city:'Vitoria',stad:'Mendizorroza',cap:19840,pr:3,palm:'seg4',st:{tiers:1,p:12,roof:'NSWE',rs:'flat',cols:1,rc:'#f4f6f8',fac:'#8d9aab',seats:['#0761af','#f2f2f2']}},
{n:'Racing de Santander',s:'RAC',id:2835,str:71,c:['#ffffff','#0b9b4a'],city:'Santander',stad:'El Sardinero',cap:22222,pr:3,palm:'seg2',st:{tiers:2,p:12,open:1,roof:'NSWE',rs:'flat',rc:'#f4f6f8',fac:'#aab4ae',seats:['#0b9b4a','#f2f2f2']}},
{n:'Deportivo de La Coruña',s:'DEP',id:2832,str:72,c:['#1f5fbf','#ffffff'],city:'A Coruña',stad:'Abanca-Riazor',cap:32490,pr:4,palm:'lal1 cdr2 sce3 seg5',st:{tiers:2,p:6,roof:'NSWE',rs:'wave',rc:'#e6eefb',rc2:'#1f5fbf',fac:'#1f5fbf',sea:1,seats:['#1f5fbf','#f2f2f2']}},
{n:'CA Osasuna',s:'OSA',id:2820,str:76,c:['#d91a21','#0a1a3a'],city:'Pamplona',stad:'El Sadar',cap:23576,pr:5,palm:'seg4',st:{tiers:3,p:12,roof:'NSWE',rs:'flat',rc:'#2b2226',rc2:'#d91a21',fac:'#23191c',seats:['#d91a21','#a81117']}},
{n:'RCD Espanyol',s:'ESP',id:2814,str:76,c:['#007fc8','#ffffff'],city:'Cornellà-El Prat',stad:'RCDE Stadium',cap:40500,pr:3,palm:'cdr4 seg2',st:{tiers:2,p:8,roof:'NSWE',rs:'flat',rc:'#d9dee5',fac:'#5d7f9e',seats:['#007fc8','#f2f2f2']}},
{n:'Rayo Vallecano',s:'RAY',id:2818,str:75,c:['#ffffff','#e53027'],city:'Madrid',stad:'Estadio de Vallecas',cap:14708,pr:4,palm:'seg1',st:{tiers:1,p:12,open:1,roof:'NS',wall:'E',rs:'flat',rc:'#c9ced6',fac:'#b23a33',seats:['#e53027','#f2f2f2']}},
{n:'Valencia CF',s:'VAL',id:2828,str:77,c:['#f4f4f4','#f08010'],city:'Valencia',stad:'Mestalla',cap:49430,pr:5,palm:'lal6 cdr8 sce1 seg2 uel1 fer2 rec1 usc2',st:{tiers:4,p:4,roof:'N',rs:'flat',rc:'#e9e4da',fac:'#a9a096',seats:['#f08010','#f2f2f2']}},
{n:'RC Celta de Vigo',s:'CEL',id:2821,str:77,c:['#8ac3ee','#ffffff'],city:'Vigo',stad:'Abanca-Balaídos',cap:24870,pr:3,palm:'seg1',st:{tiers:2,p:12,low:'E',roof:'NSW',rs:'wave',rc:'#8ac3ee',rc2:'#5f9fd0',fac:'#6f9dc0',seats:['#8ac3ee','#6aa9da']}},
{n:'Levante UD',s:'LEV',id:2849,str:72,c:['#b4053f','#004d98'],city:'Valencia',stad:'Ciutat de València',cap:26354,pr:3,palm:'seg2',st:{tiers:2,p:12,roof:'NSWE',rs:'tension',rc:'#f4f6f8',rc2:'#3f73bd',fac:'#274b85',seats:['#b4053f','#004d98']}},
{n:'Getafe CF',s:'GET',id:2859,str:74,c:['#004fa3','#ffffff'],city:'Getafe',stad:'Coliseum',cap:16500,pr:2,palm:'',st:{tiers:1,p:12,open:1,low:'SW',roof:'NE',rs:'flat',rc:'#c9d2de',fac:'#3d5f8f',seats:['#004fa3','#1c68bd']}},
{n:'Elche CF',s:'ELC',id:2846,str:72,c:['#ffffff','#05642c'],city:'Elche',stad:'Martínez Valero',cap:31388,pr:3,palm:'seg2',st:{tiers:2,p:0,roof:'N',rs:'flat',rc:'#f4f6f8',fac:'#bfb8aa',seats:['#05642c','#f2f2f2']}},
{n:'Málaga CF',s:'MAL',id:2830,str:71,c:['#3fa0e8','#ffffff'],city:'Málaga',stad:'La Rosaleda',cap:30044,pr:4,palm:'seg4',st:{tiers:2,p:12,roof:'NS',rs:'flat',rc:'#e4e9ee',fac:'#7f9ab3',seats:['#3fa0e8','#f2f2f2']}}
];
LALIGA.forEach((t,i)=>t.sid='es_'+i);
const LALIGA_LOGO='https://img.sofascore.com/api/v1/unique-tournament/8/image';
function lalCal(){
 const n=LALIGA.length,a=[...Array(n).keys()],half=[];
 for(let r=0;r<n-1;r++){
  const rd=[];for(let i=0;i<n/2;i++){const x=a[i],y=a[n-1-i];rd.push((i?i+r:r)%2?[y,x]:[x,y])}
  half.push(rd);a.splice(1,0,a.pop());
 }
 return half.concat(half.map(rd=>rd.map(([h,v])=>[v,h])));
}
const LALIGA_CAL=lalCal();
function lalScore(season,r,h,a){
 let s=(season*1000003+r*7919+h*104729+a*1299709+12345)>>>0;
 const rnd=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 rnd();const po=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=rnd()}while(p>L);return Math.min(7,k-1)};
 const d=(LALIGA[h].str-LALIGA[a].str)/26;
 return[po(1.45*Math.exp(d)),po(1.1*Math.exp(-d))];
}
function lalTable(season,rounds){
 const t=LALIGA.map((c,i)=>({i,n:c.n,id:c.id,pj:0,w:0,d:0,l:0,gf:0,gc:0,pts:0}));
 for(let r=0;r<Math.min(rounds,38);r++)for(const[h,a]of LALIGA_CAL[r]){
  const[x,y]=lalScore(season,r,h,a),H=t[h],A=t[a];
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
'Joan García,es|Jules Koundé,fr|Pedri,es|Lamine Yamal,es|Raphinha,br|Ferran Torres,es',
'Thibaut Courtois,be|Trent Alexander-Arnold,gb|Jude Bellingham,gb|Vinícius Júnior,br|Kylian Mbappé,fr|Arda Güler,tr',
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
function lalStatsFrom(ms){
 const POS=['POR','DFC','MC','ED','DC','EI'],WG=[0,7,14,26,38,21],WA=[1,10,32,34,12,28],out={},sq={};
 LALIGA_STARS.forEach((s,i)=>{sq[LALIGA[i].n]=s.split('|').map((x,j)=>{const[name,nat]=x.split(','),r={name,nat,pos:POS[j],team:LALIGA[i].n,gk:j===0,pj:0,g:0,pg:0,ast:0,ga:0,cs:0,yc:0,rc:0,rtS:0,rtN:0,min:0};out[i+':'+j]=r;return r})});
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
/* Segunda (LaLiga Hypermotion) 2026/27: participa en la Copa */
const SEGUNDA=[
['CD Castellón',5067,66,'#1b1b1b'],['UD Almería',2858,69,'#e30613'],['Granada CF',33779,68,'#c8102e'],['Girona FC',24264,70,'#cd2534'],
['RCD Mallorca',2826,70,'#e20613'],['Burgos CF',2854,64,'#2b2b2b'],['SD Eibar',2839,65,'#9b1b30'],['Córdoba CF',2850,64,'#00843d'],
['UD Las Palmas',6577,67,'#e8c400'],['Real Valladolid',2831,66,'#5c2d91'],['Real Oviedo',2851,69,'#0046ad'],['Sporting de Gijón',2852,65,'#e2001a'],
['CD Tenerife',2822,63,'#1d4f9c'],['CE Sabadell',24335,60,'#1f5fa8'],['CD Eldense',47321,60,'#b5121b'],['FC Andorra',324871,62,'#1b3e93'],
['CD Leganés',2845,65,'#1c4fa1'],['Albacete Balompié',2848,62,'#8d8d8d'],['Celta Fortuna',24336,58,'#6aa9da'],['Real Sociedad B',24360,58,'#0067b1'],
['Cádiz CF',4488,64,'#d9b800'],['AD Ceuta FC',2869,58,'#333333']
].map(([n,id,str,col])=>({n,id,str,c:[col,'#ffffff']}));
function esTeamOf(n){return LALIGA.find(t=>t.n===n)||SEGUNDA.find(t=>t.n===n)||null}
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
 {k:'r1',short:'1ª ronda',date:89,note:'Partido único'},
 {k:'r32',short:'Dieciseisavos',date:138,note:'Partido único'},
 {k:'r16',short:'Octavos',date:167,note:'Partido único'},
 {k:'qf',short:'Cuartos',date:187,note:'Partido único'},
 {k:'sf',short:'Semifinales',date:194,date2:215,note:'Ida y vuelta'},
 {k:'final',short:'Final',date:267,note:'Partido único · campo neutral'}
];
const ES_SUPER={semi1:159,semi2:160,final:163,venue:'King Abdullah Sports City · Yeda'};
const ES_COMP_NAMES={liga:'LaLiga',cdr:'Copa del Rey',sce:'Supercopa de España'};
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
 const seg=SEGUNDA.slice().sort((x,y)=>y.str-x.str).map(t=>t.n),key=(k,i)=>`cdr${season}:${k}:${i}`;
 const host=(x,y)=>esIs1(x)===esIs1(y)?(R()<.5?[x,y]:[y,x]):(esIs1(x)?[y,x]:[x,y]);
 const play=(k,pairs)=>pairs.map(([x,y],i)=>{const[h,a]=host(x,y);return esSingle(key(k,i),h,a,false)});
 const pairUp=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
 const rounds={};
 rounds.r1=play('r1',pairUp(esShuffle(seg.slice(2),R)));
 const rest=LALIGA.map(t=>t.n).filter(n=>!ex.includes(n)).concat(seg.slice(0,2),rounds.r1.map(m=>m.win));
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
