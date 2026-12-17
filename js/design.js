/* Render de personajes y aspecto de entrenadores. */
(function(){
const $=id=>document.getElementById(id);
const SK6=['#f6d5b8','#e8b78f','#c68a5d','#8d5a3b','#5d3a24','#3a2416'],HR6=['#14100c','#3b2a1c','#7a4a2a','#c9a24a','#b4b4b4','#b25a22','#fcf0e0','#fa75ca','#e8741c'],BT6=['#111111','#ffffff','#e0231c','#1f6fd6','#f2c230','#27c46a'];
/* nacionalidades: sk/hr = pesos de tono de piel (claro→oscuro) y de color de pelo; sur = apellidos */
const NACS={
 ENG:{n:'Inglaterra',sk:[28,38,14,10,7,3],hr:[22,34,22,16,2,4],sur:['Smith','Jones','Taylor','Brown','Wilson','Evans','Walker','Wright','Hall','Green','Wood','Clarke','Hughes','Lewis','Baker','Hill','Ward','Cook','Bell','Parker','Cole','Mason','Reid','Fox']},
 IRL:{n:'Irlanda',sk:[55,35,8,1,1,0],hr:[15,25,25,15,2,18],sur:['Murphy','Kelly','Walsh','Byrne','Ryan','Doyle','Brennan','Quigley','Nolan','Dunne','Kavanagh','Burke','Daly','Fitzgerald','Gallagher','Lynch']},
 ESP:{n:'España',sk:[22,55,20,3,0,0],hr:[40,40,12,6,1,1],sur:['García','Martínez','López','Sánchez','Pérez','Gómez','Fernández','Ruiz','Díaz','Moreno','Álvarez','Romero','Navarro','Torres','Ortega','Vega']},
 FRA:{n:'Francia',sk:[22,38,18,12,8,2],hr:[30,38,15,14,1,2],sur:['Martin','Bernard','Dubois','Moreau','Laurent','Simon','Michel','Lefèvre','Leroy','Roux','Fontaine','Girard','Mercier','Blanc','Diallo','Traoré']},
 POR:{n:'Portugal',sk:[18,52,24,5,1,0],hr:[40,40,12,6,1,1],sur:['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Sousa','Fernandes','Gonçalves','Carvalho','Almeida','Ribeiro','Pinto','Teixeira']},
 ITA:{n:'Italia',sk:[22,55,19,3,1,0],hr:[42,38,12,6,1,1],sur:['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Costa','Giordano']},
 GER:{n:'Alemania',sk:[40,40,12,5,3,0],hr:[18,32,20,26,2,2],sur:['Müller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Schulz','Hoffmann','Koch','Richter','Klein','Wolf','Neumann','Braun']},
 NGA:{n:'Nigeria',sk:[0,0,2,18,50,30],hr:[96,4,0,0,0,0],sur:['Okafor','Adeyemi','Okonkwo','Eze','Balogun','Ogunleye','Nwosu','Ibrahim','Abubakar','Olawale','Chukwu','Obi','Adebayo','Uche','Musa','Danjuma']},
 GHA:{n:'Ghana',sk:[0,0,2,22,48,28],hr:[96,4,0,0,0,0],sur:['Mensah','Osei','Boateng','Owusu','Asante','Appiah','Addo','Tetteh','Annan','Ansah','Agyeman','Kwarteng','Amoah','Darko','Yeboah','Acheampong']},
 JAM:{n:'Jamaica',sk:[0,1,6,28,45,20],hr:[92,8,0,0,0,0],sur:['Campbell','Brown','Williams','Henry','Clarke','Reid','Morgan','Bailey','Thompson','Grant','Barnes','Powell','Gordon','Francis','McKenzie','Pryce']},
 BRA:{n:'Brasil',sk:[8,28,30,22,10,2],hr:[45,35,10,8,1,1],sur:['Silva','Souza','Oliveira','Santos','Lima','Pereira','Costa','Ribeiro','Alves','Barbosa','Rocha','Moreira','Nascimento','Araújo','Cardoso','Lopes']},
 ARG:{n:'Argentina',sk:[28,50,18,3,1,0],hr:[40,40,12,6,1,1],sur:['González','Rodríguez','Fernández','López','Díaz','Martínez','Pérez','Romero','Sosa','Acosta','Benítez','Medina','Herrera','Suárez','Aguirre','Molina']}
};
const NACK=Object.keys(NACS);
const GRP={an:NACS.ENG,ib:NACS.ESP,fr:NACS.FRA,ge:NACS.GER,it:NACS.ITA,ao:NACS.NGA,ca:NACS.JAM,
 la:{sk:[8,30,34,20,7,1],hr:[50,35,10,3,1,1],sur:['García','Rodríguez','Hernández','Gómez','Ramírez','Torres','Flores','Rojas','Mendoza','Vargas','Castillo','Morales','Ortiz','Silva','Cruz','Herrera']},
 es:{sk:[28,50,18,3,1,0],hr:[18,40,25,12,2,3],sur:['Novak','Kowalski','Horvat','Popescu','Ivanov','Petrov','Nagy','Kovač','Jovanović','Dimitrov','Marković','Wiśniewski','Kozlov','Bondar','Stoica','Varga']},
 no:{sk:[45,40,10,3,2,0],hr:[8,25,22,40,2,3],sur:['Hansen','Johansson','Andersen','Nilsen','Larsen','Eriksson','Olsen','Lindberg','Berg','Jensen','Karlsson','Nyberg','Dahl','Lund','Sørensen','Virtanen']},
 ar:{sk:[10,40,38,10,2,0],hr:[75,22,2,0,0,1],sur:['Hassan','Mansour','Haddad','Khalil','Nasser','Saleh','Farouk','Barakat','Ziani','Benali','Amrani','Slimani','Khoury','Aziz','Rahman','Said']},
 ae:{sk:[0,0,2,15,50,33],hr:[96,4,0,0,0,0],sur:['Mwangi','Kamau','Otieno','Mbeki','Dlamini','Nkosi','Tesfaye','Abebe','Mutua','Banda','Moyo','Phiri','Sithole','Ndlovu','Kiprono','Mugisha']},
 sa:{sk:[0,4,40,40,14,2],hr:[90,9,1,0,0,0],sur:['Patel','Singh','Khan','Sharma','Kumar','Ali','Ahmed','Das','Gupta','Reddy','Hussain','Rahman','Iyer','Chowdhury','Malik','Verma']},
 ea:{sk:[22,60,16,2,0,0],hr:[93,6,1,0,0,0],sur:['Wang','Li','Zhang','Tanaka','Suzuki','Kim','Park','Nguyen','Tran','Sato','Lee','Chen','Yamamoto','Lim','Wong','Tan']},
 tp:{sk:[10,45,35,8,2,0],hr:[70,25,4,0,0,1],sur:['Yilmaz','Kaya','Demir','Şahin','Çelik','Aydın','Hosseini','Rezaei','Karimi','Ahmadi','Nazarov','Rakhimov','Aliyev','Mammadov','Karimov','Özdemir']},
 oc:{sk:[10,25,30,25,8,2],hr:[50,35,8,5,1,1],sur:['Smith','Williams','Tui','Wilson','Moana','Ioane','Tupou','Vaka','Matagi','Kauri','Rangi','Havili','Toala','Brown']}};
function nacData(c){const p=typeof PAISES!=='undefined'&&PAISES.find(q=>q.c===c);return NACS[c]||(p&&GRP[p.g])||NACS.ENG;}

function rng(s){let a=s>>>0;return ()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=(t+Math.imul(t^t>>>7,61|t))^t;return ((t^t>>>14)>>>0)/4294967296;};}
function hash(s){let h=7;for(let i=0;i<String(s).length;i++)h=(h*31+String(s).charCodeAt(i))|0;return Math.abs(h);}
function pesos(r,w){const t=w.reduce((a,b)=>a+b,0);let x=r()*t;for(let i=0;i<w.length;i++){x-=w[i];if(x<0)return i;}return w.length-1;}
function genCara(nac,seed){
 const N=nacData(nac),r=rng(seed|0);
 const s=pesos(r,N.sk),L=s>=3?[0,2,4,4,8,8,9,10,12,12,5,11]:s===2?[0,1,6,6,7,10,11,2,8,12]:[0,0,1,1,2,3,5,6,6,7,7,11],st=L[(r()*L.length)|0];
 return {s,h:pesos(r,N.hr),st,b:r()<0.22?[1,2,3,5,6,7][(r()*6)|0]:0};
}
function caraOk(c){return c&&typeof c==='object'&&c.s>=0&&c.s<6&&c.h>=0&&c.h<9&&c.st>=0&&c.st<16&&(c.bc==null||(c.bc>=0&&c.bc<9));}
function caraDe(p){return caraOk(p.cara)?p.cara:genCara(p.nac||'ENG',hash(p.n+'|'+(p.id||0)));}
function lookDe(p){const c=caraDe(p),r=rng(hash(p.n)+7);return {cara:c,skin:SK6[c.s],hair:HR6[c.h],hstyle:c.st,beard:c.b?(c.bc!=null?HR6[c.bc]:1):0,boots:BT6[r()<0.6?0:(r()*6)|0]};}
function conLook(p){return Object.assign({},p,{lk:lookDe(p)});}
window.MPLOOK=conLook;
function genNombre(nac,r){const N=nacData(nac);return INI[(r()*INI.length)|0]+' '+N.sur[(r()*N.sur.length)|0];}
const PEIN=['Corto','Raya','Rapado','Largo','Afro','Calvo','Rizos','Despeinado','Afro bajo','Trenzas','Afro alto','Flequillo','Rastas','Largo abierto','Caído al lado','Corto de lado'];
const BARB=['Sin barba','Laterales','Perilla','Larga','Perilla corta','Candado','Lateral y bigote','Normal','Bigote'];
const BARBORD=[0,7,1,2,4,8,3,5,6];
const F32=(function(){
const BASE=(function(){
const SK6=['#f6d5b8','#e8b78f','#c68a5d','#8d5a3b','#5d3a24','#3a2416'],HR6=['#14100c','#3b2a1c','#7a4a2a','#c9a24a','#b4b4b4','#b25a22','#fcf0e0','#fa75ca','#e8741c'];
function hx(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];}
function mix(a,b,t){const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
const N=32;
function newGrid(){return Array.from({length:N},()=>Array(N).fill(null));}
function put(g,x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&x<N&&y>=0&&y<N&&c)g[y][x]=c;}
function rect(g,x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(g,x+i,y+j,c);}
/* forma de cara única: ovalada */
const SHP=[{W:9,top:3.5,bot:24.5,k:.98,tp:.34,pw:1.7,en:6}];
let SHI=0;function setShape(i){SHI=0;}
function headHW(y){
 const s=SHP[SHI];if(y<s.top||y>s.bot)return 0;
 if(y<=13){const t=(13-y)/(13-s.top);return s.W*Math.sqrt(Math.max(0,1-t*t*s.k));}
 const t=(y-13)/(s.bot-13);return s.W*(1-s.tp*Math.pow(t,s.pw))*Math.sqrt(Math.max(0,1-Math.pow(t,s.en)));
}
function baseFace(g,sk,hr,shirt){
 const sh=mix(sk,'#000000',.2),sh2=mix(sk,'#000000',.34),hi=mix(sk,'#ffffff',.16),lip=mix(sk,'#8a2a2a',.55),lipd=mix(sk,'#4a1414',.5);
 const sd=mix(shirt,'#000000',.28),sl=mix(shirt,'#ffffff',.14);
 /* camiseta/hombros */
 for(let y=24;y<N;y++){const hw=Math.min(15.5,8+(y-24)*2.3);for(let x=0;x<N;x++)if(Math.abs(x-15.5)<=hw)put(g,x,y,x>15.5?sd:(y===24?sl:shirt));}
 /* cuello */
 for(let y=20;y<=26;y++)for(let x=12;x<=19;x++)put(g,x,y,x>=17?sh:sk);
 for(let x=12;x<=19;x++){put(g,x,23,sh);put(g,x,24,sh2);}
 const co=mix(shirt,'#000000',.42);
 for(let x=11;x<=20;x++)put(g,x,25,co);for(let x=12;x<=19;x++)put(g,x,26,co);
 for(let x=13;x<=18;x++)put(g,x,25,x>=17?sh2:sh);for(let x=14;x<=17;x++)put(g,x,26,sh2);
 /* orejas */
 const eL=Math.round(15.5-SHP[SHI].W-0.5),eR=Math.round(15.5+SHP[SHI].W+0.5);
 for(let y=11;y<=17;y++){put(g,eL+1,y,sk);put(g,eL+2,y,sk);put(g,eR-1,y,sh);put(g,eR-2,y,sh);}
 for(let y=12;y<=14;y++){put(g,eL,y,sk);put(g,eR,y,sh);}
 put(g,eL+1,13,sh);put(g,eL+1,14,sh2);put(g,eR-1,13,sh2);put(g,eR-1,14,sh2);
 /* cabeza */
 for(let y=2;y<=26;y++){const hw=headHW(y);for(let x=0;x<N;x++){const dx=x-15.5;if(Math.abs(dx)<=hw){let c=sk;if(dx>hw-2.2&&y>6)c=sh;if(dx>hw-1.1&&y>6)c=sh2;if(dx<-hw+1.5&&y>=8&&y<=17)c=hi;if(y>=22&&dx>2)c=sh;put(g,x,y,c);}}}
 /* mentón */
 {const cy=Math.floor(SHP[SHI].bot);for(let x=14;x<=17;x++)put(g,x,cy,sh);}
 /* cejas */
 const bro=mix(hr,'#000000',.1);
 for(let i=0;i<5;i++){put(g,10+i,10,bro);put(g,17+i,10,bro);}
 put(g,10,11,bro);put(g,21,11,bro);put(g,12,9,bro);put(g,13,9,bro);put(g,18,9,bro);put(g,19,9,bro);
 /* ojos */
 for(const ox of [11,18]){
  rect(g,ox,12,4,2,'#f2efe8');put(g,ox,12,mix(sk,'#000000',.25));put(g,ox+3,12,mix(sk,'#000000',.25));
  rect(g,ox+1,12,2,2,'#2a1a10');put(g,ox+1,12,'#3b2616');put(g,ox+2,12,'#3b2616');put(g,ox+1,13,'#120a06');put(g,ox+2,13,'#120a06');
  for(let i=0;i<4;i++)put(g,ox+i,11,sh2);
  for(let i=0;i<4;i++)put(g,ox+i,14,sh);
 }
 /* nariz */
 for(let y=12;y<=16;y++){put(g,15,y,hi);put(g,17,y,sh);}
 put(g,14,17,sh2);put(g,15,17,sh);put(g,16,17,sh);put(g,17,17,sh2);put(g,16,16,sh);put(g,14,16,sh);
 /* boca */
 for(let x=13;x<=18;x++){put(g,x,20,lipd);}
 for(let x=14;x<=17;x++){put(g,x,19,lip);put(g,x,21,lip);}
 put(g,13,21,sh);put(g,18,21,sh);put(g,15,22,sh);put(g,16,22,sh);
 /* pómulos / ojeras sutiles */
 put(g,11,15,hi);put(g,12,15,hi);put(g,19,15,sh);put(g,20,15,sh);
}
function svg32(g,cls){let s='';for(let y=0;y<N;y++){let x=0;while(x<N){const c=g[y][x];let e=x;while(e<N&&g[y][e]===c)e++;if(c)s+='<rect x="'+x+'" y="'+y+'" width="'+(e-x)+'" height="1" fill="'+c+'"/>';x=e;}}return '<svg class="'+(cls||'fc')+'" viewBox="0 0 32 32" shape-rendering="crispEdges">'+s+'</svg>';}
return {baseFace,newGrid,svg32,SK6,HR6,mix,put,rect,headHW,setShape};

})();
const HAIR=(function(){
const {mix,put,headHW}=BASE;const N=32;
/* pinta pelo donde pred(x,y,dx) sea cierto, con luces, sombras y textura */
function paint(g,pred,hr,o){
 o=o||{};const dk=mix(hr,'#000000',.32),lt=mix(hr,'#ffffff',.2),md=mix(hr,'#000000',.14);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-15.5;if(!pred(x,y,dx))continue;
  let c=hr;const t=(x*5+(y>>1)*7)%17,u=(x*3+(y>>1)*11)%19;
  if(dx>3&&y>2)c=md;if(dx>6.5)c=dk;
  if(o.tex!==false){if(t===0)c=lt;else if(u===0)c=dk;}
  if(y<=5&&dx<0&&dx>-7&&(x+y)%7===0)c=lt;
  if(o.edge&&o.edge(x,y,dx))c=dk;
  if(o.col){const r=o.col(x,y,dx,{hr,dk,lt,md});if(r)c=r;}
  put(g,x,y,c);}
}
const hw=y=>headHW(y);
const inHead=(y,dx,e)=>y<=8?((dx/(9.2+(e||0)))**2+((y-13)/(11.2+(e||0)*0.8))**2<=1):Math.abs(dx)<=hw(y)+(e||0);
const STY={
 /* 0 Corto */
 0:(g,hr)=>paint(g,(x,y,dx)=>{if(y<2)return false;const hl=7+(Math.abs(dx)>5.5?3:0)+(Math.abs(dx)>8?1:0)-(Math.abs(dx)<2.5&&y===7?0:0);return y<=hl&&inHead(y,dx,1.3)&&true;},hr),
 /* 1 Raya */
 1:(g,hr)=>paint(g,(x,y,dx)=>{if(y<2)return false;const left=dx<-4.5;const hl=left?10:(Math.abs(dx)>6?10:7);return y<=hl&&inHead(y,dx,1.4)&&!(y>5&&y<=hl&&dx<-4&&dx>-5.6&&y>8);},hr,{edge:(x,y)=>x===11&&y>=3&&y<=7}),
 /* 2 Rapado */
 2:(g,hr)=>{const f=mix(hr,'#c8a890',.55);paint(g,(x,y,dx)=>y>=3&&y<=6&&inHead(y,dx,.6),f,{tex:true});paint(g,(x,y,dx)=>Math.abs(dx)>7&&y>=7&&y<=10&&inHead(y,dx,.6),mix(hr,'#c8a890',.72),{tex:false});},
 /* 3 Largo */
 3:(g,hr)=>{paint(g,(x,y,dx)=>y>=2&&y<=7&&inHead(y,dx,1.3),hr);
  paint(g,(x,y,dx)=>y>=8&&y<=29&&Math.abs(dx)>=hw(Math.min(y,22))-1.5&&Math.abs(dx)<=hw(Math.min(y,22))+3.2&&!(y>=8&&y<=9&&false),hr);
  paint(g,(x,y,dx)=>y>=8&&y<=9&&Math.abs(dx)>5&&inHead(y,dx,1.3),hr);},
 /* 4 Afro (micrófono): bola grande y redonda alrededor de la cabeza */
 4:(g,hr)=>paint(g,(x,y,dx)=>{const ad=Math.abs(dx),e=(dx/13.7)**2+((y-9.6)/11.8)**2;if(e>1||y<0||y>17)return false;
   if(ad<=hw(y)-0.4&&y>7+(ad>5?4:0))return false;return true;},hr,
   {tex:false,col:(x,y,dx,c)=>((x*3+y*2)%7===0?c.lt:((x*5+y*7)%6===0?c.dk:(dx>5?c.md:null)))}),
 /* 5 Calvo */
 5:()=>{},
 /* 6 Rizos */
 6:(g,hr)=>{const face=(x,y,dx)=>y>8+((x*2)%3===0?1:0)+(Math.abs(dx)>5.2?3:0)&&Math.abs(dx)<=hw(y)-0.6;
  paint(g,(x,y,dx)=>{const e=(dx/11.6)**2+((y-9.5)/9.8)**2<=1;if(e&&!face(x,y,dx)&&y<=14)return true;
   return y>=9&&y<=18&&Math.abs(dx)>hw(y)-1&&Math.abs(dx)<=hw(y)+2.6&&((y+(dx>0?1:0))%3!==2||Math.abs(dx)<hw(y)+1.4);},hr,
   {col:(x,y,dx,c)=>((x+y*2)%4===0?c.dk:((x*2+y)%7===0?c.lt:null))});},
 /* 7 Despeinado */
 7:(g,hr)=>paint(g,(x,y,dx)=>{const ad=Math.abs(dx);if(y<0||y>10)return false;
   const ex=(dx/10.4)**2+((y-3.3)/4.7)**2;
   if(ex<=1&&y<=4&&ad<=9.8&&(y>=1||((x*5)%7<2&&ad<6.5)))return true;
   if(y===0&&ad<=7&&(x*5)%7<2)return true;
   const fl=[6,7,8,6,7,5,8,7][(x>>1)%8]+(dx<0?0:-1)-(ad>4.5?1:0);
   if(ad<=6.8&&y>=2&&y<=Math.min(fl,8))return true;
   if(y>=2&&y<=8&&ad>5&&inHead(y,dx,1.3))return true;
   return y>=9&&y<=10&&ad>hw(y)-0.8&&ad<=hw(y)+1&&(x+y)%3!==0;},hr,
   {tex:false,col:(x,y,dx,c)=>(((x+y)%3===0&&y>=3)?c.dk:(((x*2-y)%7===0&&y<=5)?c.lt:(y<=4&&dx<0?c.md:null)))}),
 /* 8 Afro bajo: casi rapado, una capa finísima pegada al cráneo */
 8:(g,hr)=>paint(g,(x,y,dx)=>{const ad=Math.abs(dx),hl=5+Math.max(0,ad-5.4)*1.1;return y>=2&&y<=Math.min(Math.round(hl),9)&&inHead(y,dx,0.45);},mix(hr,'#6a5040',.25),
   {tex:false,col:(x,y,dx,c)=>((x*7+y*5)%9===0?c.lt:((x*3+y*2+(x>>1))%4===0?c.dk:(dx>3?c.md:null)))}),
 /* 9 Trenzas */
 9:(g,hr)=>{const tw=(x,y,dx,c)=>(((y+x)>>1)%2===0?c.dk:(((y+x)>>1)%4===1?c.lt:null));
  paint(g,(x,y,dx)=>{const ad=Math.abs(dx);return y>=2&&y<=(ad>6?11:(ad>4?6:5))&&inHead(y,dx,1.2);},hr,{tex:false,col:(x,y,dx,c)=>(x===15||x===16)&&y<=6?c.dk:((x+(y>>1))%3===0?c.dk:(y<=3&&x%2?c.lt:null))});
  paint(g,(x,y,dx)=>{const ad=Math.abs(dx),e=hw(Math.min(y,22));if(y<8||y>30||ad<e-0.8||ad>e+4.2)return false;const k=Math.round(ad-e+0.8);
   if(k%3===2&&y>11)return false;const L=[29,26][(k/3)|0]-(dx>0?1:0)-((x*7)%3)*(k>2?2:1);return y<=L;},hr,{tex:false,col:tw});},
 /* 10 Afro alto: laterales casi rapados como el afro bajo y volumen rizado solo arriba */
 10:(g,hr)=>{
  paint(g,(x,y,dx)=>{const ad=Math.abs(dx),hl=5+Math.max(0,ad-5.4)*1.1;return y>=2&&y<=Math.min(Math.round(hl),9)&&inHead(y,dx,0.45);},mix(hr,'#6a5040',.25),
   {tex:false,col:(x,y,dx,c)=>((x*7+y*5)%9===0?c.lt:((x*3+y*2+(x>>1))%4===0?c.dk:(dx>3?c.md:null)))});
  paint(g,(x,y,dx)=>{if(y<0||y>6)return false;const ad=Math.abs(dx),n=((x*7+y*3)%5)*0.012,e=(dx/(8.7+n*10))**2+((y-5.2)/(5.7+n*8))**2;if(e>1)return false;
   return y<=Math.round(5.2+Math.max(0,ad-4.4)*0.5);},hr,
   {tex:false,col:(x,y,dx,c)=>((x*3+y*2)%7===0?c.lt:((x*5+y*7)%5===0?c.dk:(dx>3?c.md:null)))});
 },
 /* 11 Flequillo */
 11:(g,hr)=>paint(g,(x,y,dx)=>{const hl=8-(x%3===0?1:0)-(x%5===0?1:0);if(Math.abs(dx)>7)return y>=3&&y<=10&&inHead(y,dx,1.2);return y>=2&&y<=hl&&inHead(y,dx,1.3);},hr,
   {col:(x,y,dx,c)=>Math.abs(dx)>7.6&&y>8?mix(hr,'#7a5a40',.45):null}),
 /* 12 Rastas: casquete corto como el afro bajo, con líneas de twists hacia atrás y un mechón fino colgando a cada lado hasta el cuello */
 12:(g,hr)=>{const dk=mix(hr,'#000000',.5),lt=mix(hr,'#ffffff',.16),md=mix(hr,'#000000',.12);
  const P=(x,y,c)=>{if(x>=0&&x<N&&y>=0&&y<N)put(g,x,y,c);};
  for(let x=0;x<N;x++)for(let y=1;y<=9;y++){const dx=x-15.5,ad=Math.abs(dx);
   const hl=5.4+Math.max(0,ad-5.4)*1.1,s=Math.round(dx*(1+Math.max(0,8-y)*0.05)),sm=((s%3)+3)%3;
   const yb=Math.min(Math.round(hl),9)-(((s%5)+5)%5===0&&ad<7?1:0);
   if(y>yb||!inHead(y,dx,1.35))continue;
   let c;if(sm===0)c=dk;else if(sm===1)c=((y+s)%4===0)?lt:(dx>3?md:hr);else c=((y+s)%4===2)?md:(dx>3?md:hr);
   if(y===yb&&sm!==0)c=mix(hr,'#000000',.3);
   P(x,y,c);}
  for(const sg of [-1,1]){
   for(let y=9;y<=22;y++){const h=hw(Math.min(y,15)),xa=Math.round(15.5+sg*(h+0.9)-0.5),tip=y>=21;
    P(xa,y,y===22?dk:(y%3===1?lt:(y%3===2?dk:hr)));P(xa+sg,y,y===22?dk:(tip?md:(y%3===2?dk:md)));}
  }
 },
 /* 13 Largo abierto: raya al medio, melena abierta que cae a los lados hasta la mandíbula */
 13:(g,hr)=>{
  paint(g,(x,y,dx)=>{const ad=Math.abs(dx);if(y<1||y>9)return false;const hl=3.4+ad*0.6;return y<=Math.min(Math.round(hl),(ad>5.6?9:8))&&inHead(y,dx,1.4);},hr,
   {tex:false,col:(x,y,dx,c)=>(x===15||x===16)&&y<=5?c.dk:((x+(y>>1))%3===0?c.dk:(y<=4&&x%2?c.lt:null))});
  paint(g,(x,y,dx)=>{const ad=Math.abs(dx),e=hw(Math.min(y,20));if(y<8||y>22)return false;const tp=y>=20?1:0;return ad>=e-0.9+tp&&ad<=e+3.2-tp*1.2;},hr,
   {tex:false,col:(x,y,dx,c)=>(((x+(y>>2))%3===0)?c.dk:(((x*2+y)%7===0)?c.lt:(dx>3?c.md:null)))});
 },
 /* 14 Caído al lado: flequillo hacia delante barrido hacia un lado */
 14:(g,hr)=>paint(g,(x,y,dx)=>{const ad=Math.abs(dx);if(y<0||y>9)return false;
   const ex=(dx/10.4)**2+((y-3.2)/4.8)**2;
   if(ex<=1&&y<=4&&ad<=9.8&&(y>=1||((x*5)%7<3&&ad<6.5)))return true;
   const fl=Math.min(8,Math.round(5.4+(dx+7)*0.26)+(((x*3)%5)<1?1:0));
   if(ad<=7.4&&y>=2&&y<=fl)return true;
   return y>=3&&y<=10&&(y<=8?ad>=5.2:ad>=hw(y)-1.1)&&ad<=hw(y)+1.2;},hr,
   {tex:false,col:(x,y,dx,c)=>(((x+y)%3===0&&y>=3)?c.dk:(((x+y)%3===1&&y<=4&&x%2)?c.lt:(dx<0&&y<=4?c.md:null)))}),
 /* 15 Corto de lado: raya lateral, parte superior peinada hacia un lado y laterales cortos */
 15:(g,hr)=>paint(g,(x,y,dx)=>{const ad=Math.abs(dx);if(y<2||y>8)return false;
   const ex=(dx/9.6)**2+((y-4.4)/3.6)**2;
   if(ex<=1&&y<=4&&ad<=8.8)return true;
   const fl=dx<-3?4:(dx<3?5:5+(((x*5)%4)<1?1:0));
   if(ad<=6.8&&y>=2&&y<=fl)return true;
   return y>=3&&y<=9&&(y<=7?ad>=5.4:ad>=hw(y)-1.1)&&ad<=hw(y)+0.9;},hr,
   {tex:false,col:(x,y,dx,c)=>(x===12&&y<=5?c.dk:(((x-y)%3===0&&y<=4)?c.lt:((x+y)%4===0&&y>=3?c.dk:(Math.abs(dx)>5.6?(y>=8?mix(hr,'#c8a890',.45):c.md):null))))}),

};
function hairLayer(g,st,hr){const f=STY[st];if(f)f(g,hr);}
return {hairLayer,paint,STY};

})();
const BEARD=(function(){
const {mix,headHW}=BASE;const {paint}=HAIR;
const hw=headHW;
const lip=(x,y)=>x>=13&&x<=18&&y>=19&&y<=21;
const inH=(y,dx,e)=>Math.abs(dx)<=hw(y)+(e||0);
const BN=['Sin barba','Laterales',  'Perilla','Larga','Perilla corta','Candado','Lateral y bigote','Normal'];
function bp(g,pred,hr,o){paint(g,(x,y,dx)=>!lip(x,y)&&pred(x,y,dx),mix(hr,'#000000',.06),Object.assign({tex:true},o||{}));}
const B={
 1:(g,hr)=>bp(g,(x,y,dx)=>(y>=17&&y<=24&&Math.abs(dx)>=hw(y)-2.2&&inH(y,dx,.4))||(y>=22&&y<=25&&inH(y,dx,.4)),hr),
 2:(g,hr)=>bp(g,(x,y,dx)=>(y===18&&Math.abs(dx)<=4.6)||(y===19&&Math.abs(dx)>=3.6&&Math.abs(dx)<=4.6)||(y>=22&&y<=23&&Math.abs(dx)<=3)||(y>=24&&y<=25&&Math.abs(dx)<=2.2),hr),
 3:(g,hr)=>bp(g,(x,y,dx)=>(y>=15&&y<=18&&Math.abs(dx)>=hw(y)-3.4&&inH(y,dx,.4))||(y===18&&Math.abs(dx)<=3.2)||(y>=19&&y<=24&&inH(y,dx,.4))||(y>=25&&y<=28&&Math.abs(dx)<=Math.max(5,hw(24)+2.4)-(y-25)*0.6-(y===28?0.8:0)),hr),
 4:(g,hr)=>bp(g,(x,y,dx)=>(y>=22&&y<=23&&Math.abs(dx)<=2.6)||(y>=24&&y<=25&&Math.abs(dx)<=1.8),hr),
 8:(g,hr)=>bp(g,(x,y,dx)=>(y===18&&Math.abs(dx)<=4.2)||(y===19&&Math.abs(dx)>=3&&Math.abs(dx)<=4.6),hr),
 5:(g,hr)=>bp(g,(x,y,dx)=>(y===18&&Math.abs(dx)<=4.6)||(y>=19&&y<=21&&Math.abs(dx)>=3.6&&Math.abs(dx)<=4.6)||(y>=22&&y<=24&&Math.abs(dx)<=4.6)||(y===25&&Math.abs(dx)<=2.6),hr),
 6:(g,hr)=>bp(g,(x,y,dx)=>(y>=17&&y<=24&&Math.abs(dx)>=hw(y)-1.8&&inH(y,dx,.4))||(y>=23&&y<=25&&inH(y,dx,.4))||(y===18&&Math.abs(dx)<=3.6),hr),
 7:(g,hr)=>bp(g,(x,y,dx)=>(y>=17&&y<=24&&Math.abs(dx)>=hw(y)-2.2&&inH(y,dx,.4))||(y>=22&&y<=25&&inH(y,dx,.4))||((y===18&&Math.abs(dx)<=3.2)||(y===19&&Math.abs(dx)>2.6&&Math.abs(dx)<=4.7)||(y===20&&Math.abs(dx)>4.2&&Math.abs(dx)<=5.9)),hr)
};
function beardLayer(g,b,hr){const f=B[b|0];if(f)f(g,hr);}
return {beardLayer,BN};

})();
return {BASE,HAIR,BEARD};
})();
const PF = (() => {
  const W = 32, H = 32, OX = 3, OY = 1;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const h2r = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const r2h = a => '#' + a.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  const mul = (c, f) => r2h(h2r(c).map(v => v * f));
  const mix = (a, b, t) => { const A = h2r(a), B = h2r(b); return r2h(A.map((v, i) => v + (B[i] - v) * t)); };
  const lum = c => { const [r, g, b] = h2r(c); return 0.3 * r + 0.59 * g + 0.11 * b; };

  const KOL = '#141416';          /* contorno */
  const WHITE = '#e7e8ec';        /* blanco del ojo */

  /* La piel se oscurece suavemente hacia abajo (valores medidos en la referencia) */
  const rowF = r => r <= 9 ? 1.04 : r === 10 ? 1.01 : r === 11 ? 1.015 : r === 12 ? 1.0 : r === 13 ? 0.987 : r === 14 ? 0.978
    : r === 15 ? 0.96 : r === 16 ? 0.952 : r === 17 ? 0.94 : r === 18 ? 0.93 : r === 19 ? 0.92 : r === 20 ? 0.918 : 0.91;

  /* Cabeza: columnas [desde, hasta] de piel por fila (referencia) */
  const SKIN = {
    4: [10, 14], 5: [8, 16], 6: [7, 17], 7: [7, 17], 8: [7, 17], 9: [7, 17], 10: [7, 17], 11: [7, 17],
    12: [6, 18], 13: [6, 18], 14: [6, 18], 15: [7, 17], 16: [8, 16], 17: [8, 16], 18: [9, 15], 19: [9, 15], 20: [10, 14]
  };
  /* Camiseta / hombros: interior y contorno por fila */
  const SH = { 21: [[7, 9], [15, 17]], 22: [[5, 19]], 23: [[5, 19]], 24: [[3, 21]], 25: [[2, 22]] };
  for (let r = 26; r <= 30; r++) SH[r] = [[1, 23]];
  const OLN = { 20: [[7, 9], [15, 17]], 21: [[4, 6], [18, 20], [10, 14]], 22: [[3, 4], [20, 21]], 23: [[3, 4], [20, 21]], 24: [[2, 2], [22, 22]], 25: [[1, 1], [23, 23]] };
  for (let r = 26; r <= 30; r++) OLN[r] = [[0, 0], [24, 24]];

  /* Ánimo: cejas (fila de cada pixel: izq. exterior, medio, interior) y boca */
  const MOODS = {
    euforico: { brow: [10, 10, 10], mouth: 'euforico' },
    contento: { brow: [11, 11, 11], mouth: 'contento' },
    normal:   { brow: [11, 11, 11], mouth: 'normal' },
    serio:    { brow: [11, 11, 12], mouth: 'normal' },
    triste:   { brow: [11, 11, 10], mouth: 'triste' }
  };
  const MOOD_KEYS = ['euforico', 'contento', 'normal', 'serio', 'triste'];
  const moodFromMoral = m => m >= 85 ? 'euforico' : m >= 65 ? 'contento' : m >= 40 ? 'normal' : m >= 20 ? 'serio' : 'triste';

  const DEF = {
    piel: '#e8b29c', pelo: 'despeinado', peloColor: '#654531', mechaColor: null, cintaColor: '#9aa6bc',
    barba: 'ninguna', barbaColor: null,
    ojosColor: '#182c55', cejasColor: null,
    camiseta: '#c8312f', camiseta2: null
  };
  const HAIRS = ['calvo', 'despeinado', 'corto', 'caido', 'twists', 'rizado', 'largo', 'atras', 'volumen', 'lado', 'afro', 'arriba', 'modric', 'rabiot', 'pulisic', 'rizoscortos', 'cresta', 'cortotenido', 'cinta', 'flequillo', 'entradas', 'afrobajo', 'afroredondo', 'degradado', 'rastas', 'mono'];
  const BEARDS = ['ninguna', 'bigote', 'candado', 'barba', 'abierta', 'larga', 'perilla', 'barbilla', 'lateral', 'completa', 'bigoteperilla'];

  const toneHash = (c, r) => (((c * 7 + r * 13) % 5) === 0) ? 'L' : (((c * 5 + r * 11) % 7) === 0) ? 'D' : 'A';

  /* Peinados: cada uno dibuja celdas A (base), D (oscuro), L (claro) y K (contorno explícito) */
  const HAIR = {
    calvo() {},
    despeinado(seg) {            /* píxel a píxel de la referencia */
      seg(3, 10, 'KKKKK');
      seg(4, 8, 'KKAAAAAKK');
      seg(5, 7, 'KAAAADDAAAK');
      seg(6, 6, 'KDDAADDADADDK');
      seg(7, 6, 'KDDDALDADKKDK');
      seg(8, 6, 'KD..DDDKK..DK');
      seg(9, 6, 'KK.........KK');
    },
    corto(seg) {
      seg(4, 10, 'ALLLA'); seg(5, 8, 'ALLLLLLLA'); seg(6, 7, 'ALDAALLAADA'); seg(7, 7, 'AADAAADAAAA');
      seg(8, 7, 'DDADAAAADDD'); seg(9, 7, 'D'); seg(9, 17, 'D');
    },
    caido(seg) {
      seg(4, 10, 'ALLLA'); seg(5, 8, 'ALLLLLAAA'); seg(6, 7, 'ALDADLLAAAA'); seg(7, 7, 'AADADAADAAA'); seg(8, 7, 'AAADADAADAA');
      seg(9, 7, 'A'); seg(9, 12, 'DDAAAA'); seg(10, 7, 'A'); seg(10, 15, 'DAA');
    },
    twists(seg, span, s) {
      span(4, 9, 15); span(5, 8, 16); for (let r = 6; r <= 8; r++) span(r, 7, 17);
      s(7, 9, 'D'); s(17, 9, 'D');
      [[8, 2], [10, 3], [12, 4], [14, 3], [16, 2], [9, 1], [11, 2], [13, 2], [15, 1]].forEach(([c, h]) => {
        for (let r = 4 - h; r <= 3; r++) s(c, r, c % 2 === 0 ? 'A' : 'D');
      });
    },
    rizado(seg, span, s) {
      span(1, 9, 15); span(2, 7, 17); span(3, 6, 18);
      for (let r = 4; r <= 7; r++) span(r, 5, 19);
      span(8, 6, 18);
      [8, 9, 11, 12, 13, 15, 16].forEach(c => s(c, 9));
      [6, 7, 17, 18].forEach(c => s(c, 9));
    },
    atras(seg, span, s) {        /* tirado hacia atrás (Haaland) */
      span(3, 9, 15); span(4, 8, 16); span(5, 7, 17); span(6, 7, 17); span(7, 7, 17);
      [9, 11, 13, 15].forEach(c => { for (let r = 4; r <= 6; r++) s(c, r, 'L'); });
      [10, 12, 14].forEach(c => { for (let r = 5; r <= 7; r++) s(c, r, 'D'); });
      [7, 8, 16, 17].forEach(c => s(c, 8, 'D'));
    },
    volumen(seg, span, s) {      /* con volumen (Bruno Fernandes) - copiado de la referencia pixel a pixel */
      seg(2, 8, 'KKKKKKKKK');
      seg(3, 7, 'KADLADDDAAK');
      seg(4, 6, 'KAADLDAAADAAK');
      seg(5, 6, 'KALDAALLAADAK');
      seg(6, 5, 'KKLDALLLDALDLDK');
      seg(7, 5, 'KKLAADDDALLDADK');
      seg(8, 5, 'KAAAAKAALKDLADK');
      seg(9, 5, 'KADKKKDDD'); seg(9, 16, 'DDAK');
      seg(10, 5, 'KD'); seg(10, 11, 'AA'); seg(10, 18, 'DK');
      seg(11, 5, 'KD'); seg(11, 18, 'DK');
      s(5, 12, 'K'); s(19, 12, 'K'); s(5, 13, 'K'); s(19, 13, 'K'); s(5, 14, 'K'); s(19, 14, 'K');
    },
    lado(seg, span, s) {         /* de lado con raya (Dias) - copiado de la referencia pixel a pixel */
      seg(3, 10, 'AAAAA');
      seg(4, 8, 'AAADDDAD');
      seg(5, 7, 'AAAALLLDDLA');
      seg(6, 6, 'DAADLAAAADLAA');
      seg(7, 6, 'ADDLADDDDDLAA');
      seg(8, 6, 'DAAADDDDDDDAD');
      seg(9, 6, 'DDDA'); seg(9, 17, 'AD');
      s(6, 10, 'D'); s(18, 10, 'A'); s(6, 11, 'D'); s(18, 11, 'A');
    },
    afro(seg, span, s) {         /* afro corto hacia arriba (Isak) */
      span(2, 9, 15); span(3, 8, 16); span(4, 7, 17); for (let r = 5; r <= 7; r++) span(r, 7, 17);
      s(7, 8, 'D'); s(8, 8, 'D'); s(16, 8, 'D'); s(17, 8, 'D');
      for (let r = 2; r <= 7; r++) for (let c = 7; c <= 17; c++) { if (((c * 3 + r * 7) % 6) === 0) s(c, r, 'D'); }
    },
    arriba(seg, span, s) {       /* hacia arriba en punta (Courtois) - copiado de la referencia pixel a pixel */
      seg(2, 10, 'DADA');
      seg(3, 9, 'DAADAD');
      seg(4, 8, 'DDADADAD');
      seg(5, 8, 'ADADADAAD');
      seg(6, 7, 'DADADAAAADD');
      seg(7, 7, 'DDDDADADADD');
      seg(8, 7, 'AADDDDADDAA');
      seg(9, 9, 'DDDDDDD'); s(7, 9, 'D'); s(17, 9, 'D');
    },
    modric(seg, span, s) {       /* melena lisa (Modric) - copiada de la referencia pixel a pixel */
      seg(4, 9, 'ALDKAAA');
      seg(5, 7, 'AADDADADDLL');
      seg(6, 7, 'ADAADDDAADA');
      seg(7, 6, 'LDAAAADLAAADL');
      seg(8, 6, 'LDAAKKKKKAADL');
      seg(9, 5, 'ADKKK'); seg(9, 15, 'KKKAD');
      seg(10, 5, 'AA'); seg(10, 18, 'AA');
      seg(11, 5, 'AA'); seg(11, 18, 'AA');
      seg(12, 5, 'DD'); seg(12, 18, 'DD');
      s(5, 13, 'D'); seg(13, 19, 'D'); s(19, 14, 'D');
      s(6, 16, 'L'); s(6, 17, 'A'); s(18, 16, 'L'); s(18, 17, 'L');
      seg(18, 4, 'DLDA'); seg(18, 17, 'AD' + 'A');
      seg(19, 6, 'AA'); seg(19, 17, 'AA');
    },
    rabiot(seg, span, s) {       /* ondulado rizado (Rabiot) - copiado de la referencia pixel a pixel */
      seg(3, 9, 'AADKDAA');
      seg(4, 7, 'DADDADADDAD');
      seg(5, 6, 'AADADDDDDDAAAA');
      seg(6, 5, 'AADADDDDDAADDAD');
      seg(7, 5, 'DDADDADDDDADDDAD');
      seg(8, 4, 'DAD'); seg(8, 7, 'KKKKKKAKKKK'); seg(8, 18, 'DDA');
      seg(9, 3, 'DADL'); s(13, 9, 'K'); seg(9, 18, 'LDD');
      seg(10, 2, 'DADDL'); seg(10, 18, 'LDDD');
      seg(11, 2, 'DAAADA'); seg(11, 17, 'ADADAD');
      seg(12, 4, 'ADK'); seg(12, 18, 'DDAAD');
      seg(13, 3, 'ADD'); seg(13, 19, 'DD');
      seg(14, 4, 'DD'); seg(14, 19, 'DDA');
      seg(15, 4, 'DD'); seg(15, 18, 'DDAD');
      seg(16, 4, 'AAD'); seg(16, 18, 'DAD');
      seg(17, 5, 'DD'); seg(17, 18, 'DA');
      s(6, 18, 'A'); s(18, 18, 'A');
    },
    pulisic(seg, span, s) {      /* corto con entradas (Pulisic) - copiado de la referencia pixel a pixel */
      seg(4, 8, 'AAADDAAA');
      seg(5, 8, 'ADDAADAAA');
      seg(6, 7, 'AAAADALAADD');
      seg(7, 6, 'DDDAAADADADDA');
      seg(8, 6, 'ADKKKADAKKDAD');
      seg(9, 6, 'AK'); seg(9, 11, 'KKK'); seg(9, 16, 'LKA');
      s(6, 10, 'L'); s(18, 10, 'L'); s(18, 11, 'L');
    },
    rizoscortos(seg, span, s) {  /* corto con la parte de arriba teñida en puntas (Díaz, Bayern) - copiado de la referencia pixel a pixel */
      s(10, 2, 'a'); s(15, 2, 'a');
      seg(3, 5, 'KKKK'); seg(3, 9, 'aaadKdad'); seg(3, 17, 'KKK');
      seg(4, 5, 'aaaaaaaaaaaad'); seg(4, 18, 'K');
      seg(5, 5, 'KdaadaadaaaaaaK');
      seg(6, 5, 'DddDddddDdddDddD');
      seg(7, 4, 'KAADAAAAAADAAADAK');
      seg(8, 4, 'KADAAAKAAKDALDAAK');
      seg(9, 4, 'KADKKKKAK'); seg(9, 15, 'DKKAAK');
      seg(10, 4, 'KAA'); s(11, 10, 'K'); seg(10, 18, 'LAK');
      seg(11, 4, 'KDD'); seg(11, 18, 'LDK');
      seg(12, 4, 'KD'); seg(12, 19, 'AK');
      s(5, 13, 'K'); s(5, 14, 'K'); s(19, 13, 'K'); s(19, 14, 'K');
    },
    cresta(seg, span, s) {       /* cresta teñida con laterales rapados (Anton) */
      s(12, 0, 'l'); span(1, 11, 13, true); span(2, 10, 14, true); span(3, 10, 14, true); span(4, 10, 14, true); span(5, 10, 14, true);
      span(6, 11, 13, true);
      [[11, 1], [13, 2], [11, 3], [14, 3], [12, 4], [10, 5], [14, 5], [13, 6], [11, 4]].forEach(([c, r]) => s(c, r, 'd'));
      [[12, 1], [11, 2], [12, 3], [13, 4], [11, 5], [13, 5], [10, 3], [14, 2], [12, 6]].forEach(([c, r]) => s(c, r, 'l'));
      seg(5, 8, 'DD'); seg(5, 15, 'DD'); seg(6, 7, 'DDD'); seg(6, 15, 'DDD'); seg(7, 7, 'DD'); seg(7, 16, 'DD');
      s(7, 8, 'D'); s(17, 8, 'D'); s(7, 9, 'D'); s(17, 9, 'D');
    },
    cortotenido(seg, span, s) {  /* corto: mechas arriba y laterales en el color original */
      seg(2, 10, 'llllll');
      seg(3, 7, 'aalllddalaa');
      seg(4, 7, 'allladaaala');
      seg(5, 7, 'daladdaddad');
      seg(6, 7, 'DDAAdDAADDD');
      seg(7, 9, 'DDDDDDD');
      seg(4, 7, 'A'); seg(4, 17, 'A'); seg(5, 7, 'D'); seg(5, 17, 'D');
      seg(6, 7, 'DA'); seg(6, 16, 'AD'); seg(7, 7, 'AD'); seg(7, 16, 'DA'); seg(8, 7, 'DA'); seg(8, 16, 'AD'); s(7, 9, 'D'); s(17, 9, 'D');
    },
    cinta(seg, span, s) {        /* melena larga negra con cinta - copiada de la referencia pixel a pixel */
      seg(3, 9, 'KKKKKKK');
      seg(4, 7, 'KKAAADAAAKK');
      seg(5, 5, 'KKALDAAAAAALLK');
      seg(6, 5, 'KAAAAAAAAALAAK');
      seg(7, 5, 'KLAAAAAAALAAALK');
      seg(8, 5, 'KLLLLALAAALLALK');
      seg(9, 4, 'KAL'); seg(9, 7, 'ccccccccccc'); seg(9, 18, 'LAK');
      seg(10, 4, 'KAL'); seg(10, 7, 'xxxxxxxxxxx'); seg(10, 18, 'LAK');
      seg(11, 4, 'KAA'); seg(11, 18, 'AAK');
      seg(12, 4, 'KAA'); seg(12, 18, 'AAK');
      seg(13, 4, 'KA'); seg(13, 19, 'AK');
      seg(14, 5, 'K'); seg(14, 19, 'K');
      seg(15, 5, 'KAA'); seg(15, 17, 'LAK');
      seg(16, 5, 'KLD'); seg(16, 17, 'ALK');
      seg(17, 5, 'KAA'); seg(17, 17, 'DLK');
      seg(18, 4, 'KLAAA'); seg(18, 16, 'AAAAK');
      seg(19, 5, 'KAAD'); seg(19, 16, 'AAAK');
      seg(20, 6, 'KKKK'); seg(20, 15, 'KKKK');
      seg(21, 4, 'KKK'); seg(21, 18, 'KKK');
    },
    /* ---- peinados traídos del editor de avatar ---- */
    flequillo(seg, span, s) {
      span(3, 10, 14); span(4, 8, 16); span(5, 7, 17); span(6, 7, 17); span(7, 7, 17); span(8, 7, 17);
      span(9, 7, 14); span(10, 7, 11); s(17, 9); s(17, 10); s(7, 11);
      seg(8, 13, 'DD'); seg(9, 11, 'DD'); seg(10, 9, 'DD');
    },
    entradas(seg, span, s) {
      span(4, 10, 14); span(5, 9, 15); span(6, 10, 14); span(7, 11, 13);
      for (let r = 6; r <= 11; r++) { span(r, 7, r < 8 ? 8 : 7); span(r, r < 8 ? 16 : 17, 17); }
      s(8, 5); s(16, 5);
    },
    afrobajo(seg, span) {        /* prácticamente rapado */
      span(4, 10, 14); span(5, 8, 16); span(6, 7, 17); span(7, 7, 17);
      for (let r = 8; r <= 11; r++) { span(r, 7, 7); span(r, 17, 17); }
    },
    afroredondo(seg, span) {     /* redondo alrededor de la cabeza */
      span(0, 9, 15); span(1, 7, 17); span(2, 5, 19); span(3, 4, 20);
      for (let r = 4; r <= 7; r++) span(r, 3, 21);
      span(8, 3, 8); span(8, 9, 15); span(8, 16, 21);
      for (let r = 9; r <= 12; r++) { span(r, 3, 7); span(r, 17, 21); }
      span(13, 4, 5); span(13, 19, 20);
    },
    degradado(seg, span, s, fade) {  /* laterales degradados de la oreja hacia arriba */
      span(3, 10, 14); span(4, 8, 16); span(5, 7, 17); span(6, 7, 17); span(7, 8, 16);
      for (let r = 7; r <= 12; r++) { const t = r <= 8 ? .75 : r <= 10 ? .5 : .28; fade(7, r, t); fade(17, r, t); if (r <= 8) { fade(8, r, t); fade(16, r, t); } }
    },
    rastas(seg, span, s) {       /* afro bajo con líneas y un mechón a cada lado del cuello */
      HAIR.afrobajo(seg, span, s);
      [9, 11, 13, 15].forEach(c => { for (let r = 4; r <= 7; r++) s(c, r, 'D'); });
      for (let r = 15; r <= 22; r++) { seg(r, 4, r % 3 ? 'AD' : 'DA'); seg(r, 19, r % 3 ? 'DA' : 'AD'); }
    },
    mono(seg, span, s) {
      span(0, 11, 13); span(1, 10, 14); span(2, 10, 14); seg(3, 10, 'DDDDD');
      span(4, 9, 15); span(5, 8, 16); span(6, 7, 17); span(7, 7, 17); span(8, 7, 8); span(8, 16, 17);
      s(7, 9); s(17, 9); s(7, 10); s(17, 10);
    },
    largo(seg, span, s) {
      span(4, 10, 14); span(5, 8, 16); span(6, 6, 18); span(7, 5, 19); span(8, 5, 19);
      span(9, 4, 9); span(9, 15, 20); span(10, 4, 8); span(10, 16, 20); span(11, 4, 7); span(11, 17, 20);
      [[9, 5], [12, 5], [15, 6], [8, 7], [11, 6], [16, 8]].forEach(([c, r]) => s(c, r, 'D'));
      [[10, 4], [13, 5], [9, 6], [14, 7]].forEach(([c, r]) => s(c, r, 'L'));
      for (let r = 12; r <= 25; r++) {
        const sh = (r >> 1) & 1;
        span(r, 4 - sh, 7); span(r, 17, 20 + sh);
      }
    }
  };

  function render(cfgIn, moodKey) {
    const cfg = Object.assign({}, DEF, cfgIn || {});
    const mood = MOODS[moodKey] || MOODS.normal;
    const buf = new Array(W * H).fill(null), tag = new Array(W * H).fill('');
    const P = (c, r, col, t) => {
      const x = c + OX, y = r + OY;
      if (x < 0 || x >= W || y < 0 || y >= H || !col) return;
      buf[y * W + x] = col; tag[y * W + x] = t || 'f';
    };
    const skin = r => mul(cfg.piel, rowF(r));

    /* ---- camiseta y hombros ---- */
    if(!cfg.noShirt){
    const sh1 = cfg.camiseta, sh2 = cfg.camiseta2 || null;
    const collar = lum(sh1) > 150 ? mul(sh1, 0.7) : mix(sh1, '#ffffff', 0.8);
    const kit = cfg.kit;
    for (const r in SH) SH[r].forEach(([a, b]) => { for (let c = a; c <= b; c++) P(c, +r, kit ? (Math.abs(c - 12) > 7 ? kit.mangas : KITS.torso(kit, c - 12, +r - 22)) : (sh2 && ((c >> 1) & 1)) ? sh2 : sh1, 'sh'); });
    for (let c = 9; c <= 15; c++) P(c, 22, kit ? kit.vivo : collar, 'sh');
    for (const r in OLN) OLN[r].forEach(([a, b]) => { for (let c = a; c <= b; c++) P(c, +r, KOL, 'ol'); });

    }
    /* ---- cabeza ---- */
    for (const r in SKIN) { const [a, b] = SKIN[r]; for (let c = a; c <= b; c++) P(c, +r, skin(+r), 'f'); }
    for (let r = 12; r <= 14; r++) { P(6, r, mul(skin(r), 0.78), 'f'); P(18, r, mul(skin(r), 0.78), 'f'); }
    for (let r = 20; r <= 20; r++) for (let c = 7; c <= 9; c++) { P(c, r, KOL, 'ol'); P(24 - c, r, KOL, 'ol'); }
    /* nariz */
    P(11, 16, mul(skin(16), 0.79), 'f'); P(13, 16, mul(skin(16), 0.79), 'f');
    /* ojos (en L) */
    const iris = cfg.ojosColor;
    [[8, 13, WHITE], [9, 13, WHITE], [10, 13, iris], [9, 14, WHITE], [10, 14, iris]].forEach(([c, r, col]) => { P(c, r, col, 'f'); P(24 - c, r, col, 'f'); });
    /* cejas */
    const hairBase = cfg.peloColor, hairD = mul(hairBase, 0.69), hairL = mul(hairBase, 1.26);
    const browC = cfg.cejasColor || hairD;
    mood.brow.forEach((r, i) => { P(8 + i, r, browC, 'f'); P(16 - i, r, browC, 'f'); });

    /* ---- barba ---- */
    const beardC = cfg.barbaColor || hairBase, beardD = mul(beardC, 0.69);
    const B = (c, r, d) => P(c, r, d ? beardD : beardC, 'f');
    if (cfg.barba === 'bigote') {
      for (let c = 10; c <= 14; c++) B(c, 17);
    } else if (cfg.barba === 'candado') {
      for (let c = 10; c <= 14; c++) B(c, 17);
      B(10, 18); B(14, 18);
      for (let c = 10; c <= 14; c++) B(c, 19);
      for (let c = 11; c <= 13; c++) B(c, 20, true);
    } else if (cfg.barba === 'abierta') {
      /* barba con el bigote suelto (no se une a los laterales) - copiada de la referencia pixel a pixel */
      B(12, 16, true);
      for (let c = 10; c <= 14; c++) B(c, 17, true);
      B(8, 17); B(16, 17);
      B(8, 18, true); B(16, 18);
      B(9, 19); B(12, 19); B(15, 19);
      for (let c = 10; c <= 14; c++) B(c, 20);
    } else if (cfg.barba === 'larga') {
      /* barba larga: maciza desde la mejilla y colgando sobre la camiseta */
      const filas = { 15: [[7, 7], [17, 17]], 16: [[7, 8], [16, 17]], 17: [[8, 16]], 18: [[8, 16]], 19: [[8, 16]], 20: [[8, 16]], 21: [[9, 15]], 22: [[9, 15]], 23: [[10, 14]], 24: [[11, 13]] };
      for (const r in filas) filas[r].forEach(([a, b]) => { for (let c = a; c <= b; c++) B(c, +r, +r >= 19 && (c + (+r >> 1)) % 3 === 0); P(a - (+r >= 20 ? 1 : 0), +r, +r >= 20 ? KOL : null, 'ol'); P(b + 1, +r, +r >= 20 ? KOL : null, 'ol'); });
      for (let c = 11; c <= 13; c++) P(c, 25, KOL, 'ol');
    } else if (cfg.barba === 'bigoteperilla') {
      /* bigote y barbilla separados, sin cerrar como el candado */
      for (let c = 10; c <= 14; c++) B(c, 17);
      for (let c = 11; c <= 13; c++) { B(c, 20); B(c, 21, true); }
      B(12, 19);
    } else if (cfg.barba === 'perilla') {
      /* perilla: solo la barbilla - copiada de la referencia pixel a pixel */
      B(12, 19); B(11, 20); B(12, 20, true); B(13, 20);
    } else if (cfg.barba === 'barbilla') {
      /* sombra por la mandíbula, barbilla marcada y bigote suave */
      const soft = (c, r) => P(c, r, mix(skin(r), beardC, 0.4), 'f');
      [[7, 15], [7, 16], [8, 17], [8, 18]].forEach(([c, r]) => { soft(c, r); soft(24 - c, r); });
      for (let c = 10; c <= 14; c++) soft(c, 17);
      for (let c = 9; c <= 15; c++) B(c, 19);
      for (let c = 10; c <= 14; c++) B(c, 20, true);
    } else if (cfg.barba === 'lateral' || cfg.barba === 'completa') {
      [[7, 14], [7, 15], [7, 16], [8, 17], [8, 18], [9, 19]].forEach(([c, r]) => { B(c, r); B(24 - c, r); });
      for (let c = 10; c <= 14; c++) { B(c, 17); B(c, 19); B(c, 20, true); }
      if (cfg.barba === 'completa') [[9, 17], [9, 18], [10, 18]].forEach(([c, r]) => { B(c, r); B(24 - c, r); });
    } else if (cfg.barba === 'barba') {
      B(8, 16); B(16, 16);
      for (let c = 8; c <= 16; c++) B(c, 17);
      [9, 10, 14, 15].forEach(c => B(c, 18));
      for (let c = 9; c <= 15; c++) B(c, 19, true);
    }

    /* ---- boca ---- */
    const mc = mul(skin(18), 0.76), mdark = mul(skin(18), 0.55);
    switch (mood.mouth) {
      case 'euforico':
        P(10, 18, mdark, 'f'); P(14, 18, mdark, 'f');
        for (let c = 11; c <= 13; c++) { P(c, 18, '#f7f4ee', 'f'); P(c, 19, mul('#a03a3a', rowF(19)), 'f'); }
        break;
      case 'contento': P(11, 18, mc, 'f'); P(12, 19, mc, 'f'); P(13, 18, mc, 'f'); break;
      case 'triste': P(11, 19, mc, 'f'); P(12, 18, mc, 'f'); P(13, 19, mc, 'f'); break;
      default: for (let c = 11; c <= 13; c++) P(c, 18, mc, 'f');
    }

    /* ---- pelo ---- */
    const fn = HAIR[cfg.pelo] || HAIR.calvo;
    const mB = cfg.mechaColor || hairBase, mD = mul(mB, 0.69), mL = mul(mB, 1.26);
    const colOf = ch => ch === 'A' ? hairBase : ch === 'D' ? hairD : ch === 'L' ? hairL
      : ch === 'a' ? mB : ch === 'd' ? mD : ch === 'l' ? mL
      : ch === 'c' ? cfg.cintaColor : ch === 'x' ? mul(cfg.cintaColor, 0.35) : null;
    const seg = (r, c0, str) => { for (let i = 0; i < str.length; i++) { const ch = str[i]; if (ch === '.') continue; if (ch === 'K') P(c0 + i, r, KOL, 'ol'); else P(c0 + i, r, colOf(ch), 'h'); } };
    const s = (c, r, ch) => P(c, r, colOf(ch || toneHash(c, r)), 'h');
    const span = (r, c0, c1, m) => { for (let c = c0; c <= c1; c++) { const ch = toneHash(c, r); P(c, r, colOf(m ? ch.toLowerCase() : ch), 'h'); } };
    const fade = (c, r, t) => P(c, r, mix(skin(r), hairBase, t), 'f');
    fn(seg, span, s, fade);

    /* ---- contorno automático alrededor de lo que no es contorno explícito ---- */
    const out = buf.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (buf[y * W + x]) continue;
      for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
        if (buf[ny * W + nx] && tag[ny * W + nx] !== 'ol') { out[y * W + x] = KOL; break; }
      }
    }
    return out;
  }

  function draw(ctx, cfg, mood, x0, y0, scale) {
    const px = render(cfg, mood);
    for (let i = 0; i < px.length; i++) {
      if (!px[i]) continue;
      ctx.fillStyle = px[i];
      ctx.fillRect(x0 + (i % W) * scale, y0 + ((i / W) | 0) * scale, scale, scale);
    }
  }

  const SKINS = ['#f3c7b0', '#e8b29c', '#d49a72', '#b57a52', '#8d5a3a', '#5e3b26'];
  const HAIRC = ['#17120f', '#3b2a1f', '#654531', '#a9551e', '#d9b45a', '#FCF0E0', '#9a9a9a', '#FA75CA'];
  const EYEC = ['#182c55', '#4a7a4a', '#5a3b24', '#6a7a82', '#2b2b2b', '#7a5a2a'];
  const pick = a => a[(Math.random() * a.length) | 0];
  const random = () => ({
    piel: pick(SKINS), pelo: pick(HAIRS), peloColor: pick(HAIRC.slice(0, 7)), barba: pick(BEARDS), barbaColor: null,
    ojosColor: pick(EYEC), cejasColor: null, camiseta: DEF.camiseta, camiseta2: null
  });

  return { render, draw, random, moodFromMoral, MOODS, MOOD_KEYS, HAIRS, BEARDS, SKINS, HAIRC, EYEC, DEF, W, H };
})();
/* cara del juego {s,h,st,b,bc} -> aspecto PF */
const PFST=['corto','lado','degradado','largo','afro','calvo','rizado','despeinado','afrobajo','twists','afroredondo','flequillo','rastas','modric','caido','pulisic'],
PFB=['ninguna','lateral','bigoteperilla','larga','perilla','candado','completa','barba','bigote'],PFG=new Map();
function pfGrid(c,shirt,mood){
 c=caraOk(c)?c:{s:1,h:1,st:0,b:0,f:0};const key=[c.s,c.h,c.st,c.b|0,c.bc,shirt||'',mood||''].join('|');let g=PFG.get(key);
 if(!g){const px=PF.render({piel:SK6[c.s],pelo:PFST[c.st]||'corto',peloColor:HR6[c.h],cejasColor:c.h>=6?'#3b2a1c':null,barba:PFB[c.b|0]||'ninguna',barbaColor:HR6[c.bc==null?c.h:c.bc],ojosColor:c.s>=3?'#3a2416':PF.EYEC[(c.h*3+c.st+c.s)%PF.EYEC.length],camiseta:shirt||'#444455',noShirt:!shirt},mood||'normal');
  g=[];for(let y=0;y<32;y++)g.push(px.slice(y*32,y*32+32));PFG.set(key,g);}
 return g;
}
const HKITS={torso:(k,dx,row)=>{const u=(dx+7)/15,q=Math.floor(row/5);const d=k.d;
 if(d===12)return (row>=9&&row<=12)?(dx<-5?k.c2:dx<5?(k.ma||k.c2):(k.m2||k.c2)):k.camiseta;
 if(d===13){const v=Math.round(6-(row-1)*.65);return (row>=1&&row<=10&&Math.abs(dx)===v)?k.c2:k.camiseta;}
 if(d===14){if(dx<=-6)return k.ma||k.c1;if(dx>=6)return k.m2||k.c2;return (Math.floor(u*7)%2)?k.c2:k.camiseta;}
 if(d===15){const dist=Math.hypot(dx,row-11);return (Math.abs(dist-6)<.8||Math.abs(dist-10)<.8)?k.c2:k.camiseta;}
 return (d===1?u>=.42:d===2?Math.floor(u*7)%2:d===3?q===1||q===2:d===4?q%2:d===5?u>.38&&u<.62:d===6?(Math.floor(u*5)+q)%2:d===7?((row%4===0)||(((dx+30+(Math.floor(row/4)%2)*2)%4)===0)):d===8?(row>=9&&row<=12):d===9?(Math.abs((dx+15)-row)<5):d===10?(Math.abs(dx)<=2||(row>=8&&row<=12)):d===11?(dx>=-9&&dx<=-7):k.split?u>=.5:0)?k.c2:k.camiseta;}};
const PFBody = (() => {
  const W = 32, H = 74, Y0 = 22;            /* Y0 = primera fila de camiseta (la cabeza ocupa las filas 0-21) */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const h2r = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const r2h = a => '#' + a.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  const mul = (c, f) => r2h(h2r(c).map(v => v * f));
  const mix = (a, b, t) => { const A = h2r(a), B = h2r(b); return r2h(A.map((v, i) => v + (B[i] - v) * t)); };
  const lum = c => { const [r, g, b] = h2r(c); return 0.3 * r + 0.59 * g + 0.11 * b; };
  const KOL = '#141416', CREST = '#3a3037';

  /* digitos 3x5 */
  const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001',
    5: '111100111001111', 6: '111100111101111', 7: '111001001010010', 8: '111101111101111', 9: '111101111001111' };

  /* Altura: cfg.altura en filas, de -4 (bajito) a +8 (alto), 0 = la referencia. Reparte el cambio entre torso (T) y piernas (dl);
     el personaje queda apoyado en el suelo (abajo del lienzo) y la cabeza sube o baja segun su altura. */
  const AMIN = -4, AMAX = 8;
  let lastShift = 0;
  function render(cfgIn, mood) {
    const cfg = Object.assign({}, PF.DEF, cfgIn || {});
    const alt = clamp(Math.round(+cfg.altura || 0), AMIN, AMAX);
    const T = clamp(Math.round(alt / 3), -1, 2), dl = alt - T;
    const HB = 90;
    const head = PF.render(Object.assign({}, cfg, {kit: null}), mood);                      /* 32x32 */
    const buf = new Array(W * HB).fill(null), tag = new Array(W * HB).fill('');
    const P = (x, y, col, t) => { if (x < 0 || x >= W || y < 0 || y >= HB || !col) return; buf[y * W + x] = col; tag[y * W + x] = t || 'f'; };
    const Pm = (x, y, col, t) => { P(x, y, col, t); P(30 - x, y, col, t); };         /* simetrico */
    const spanM = (y, a, b, col, t) => { for (let x = a; x <= b; x++) Pm(x, y, col, t); };

    const sh1 = cfg.camiseta, sh2 = cfg.camiseta2 || null;
    const pant = cfg.pantalon || (sh2 && lum(sh2) < 215 ? sh2 : '#7fa8d8');
    const kit = cfg.kit || null;
    const sock = cfg.medias || pant, boot = cfg.botas || sh1, slv = kit ? kit.mangas : sh2 || sh1;
    const skin = mul(cfg.piel, 0.91), skinD = mul(cfg.piel, 0.76);

    const top = 44 + T;                                      /* primera fila del pantalon */
    const legTop = top + 8;
    const skinRows = dl >= -2 ? 2 + dl : 0;
    const sockRows = (dl < -2 ? 3 + dl + 2 : 3) + (dl >= 3 ? 1 : 0);
    const bt = legTop + skinRows + sockRows;                 /* fila del cuello de la bota */

    /* ---- piernas, medias y botas (o sentado) ---- */
    const sockT = mix(sock, '#ffffff', .38), sockD = mul(sock, .78);
    let lastRow;
    if (cfg.pose === 'seat') {
      /* sentado: muslos hacia delante, espinillas cortas y pies al suelo */
      const hip = top + 2;
      /* muslos proyectados hacia delante: bloque ancho */
      for (let y = hip; y <= hip + 4; y++) spanM(y, 5, 15, pant);
      spanM(hip, 5, 15, mul(pant, .86));
      Pm(5, hip + 1, mul(pant, .78)); Pm(15, hip + 1, mul(pant, .78));
      /* rodillas */
      for (let y = hip + 5; y <= hip + 7; y++) spanM(y, 8, 13, y === hip + 5 ? mul(skin, .96) : skin);
      Pm(8, hip + 6, skinD); Pm(13, hip + 6, skinD);
      /* espinillas */
      for (let y = hip + 8; y <= hip + 9; y++) spanM(y, 8, 13, y === hip + 8 ? sockT : sock);
      /* botas */
      for (let y = hip + 10; y <= hip + 12; y++) spanM(y, 7, 14, boot);
      Pm(7, hip + 10, mix(boot, '#ffffff', .35)); Pm(14, hip + 11, mul(boot, .72));
      spanM(hip + 13, 6, 14, '#17120f', 'f');
      spanM(hip + 14, 5, 14, '#17120f', 'f');
      lastRow = hip + 14;
    } else {
      for (let i = 0; i < skinRows; i++) { const y = legTop + i; spanM(y, 7, 11, skin); Pm(7, y, skinD); Pm(11, y, mix(skin, '#ffffff', .1)); if (i === skinRows - 1) Pm(8, y, skinD); }
      for (let i = 0; i < sockRows; i++) {
        const y = legTop + skinRows + i;
        spanM(y, 7, 11, i === 0 ? sockT : sock);
        if (i > 0) Pm(7, y, sockD);
        if (i === sockRows - 1) Pm(11, y, sockD);
      }
      /* bota: cuello (tobillo), laterales, puntera clara, cordon y suela con tacos */
      spanM(bt, 6, 10, mul(boot, .8));
      for (let y = bt + 1; y <= bt + 3; y++) spanM(y, 5, 10, boot);
      Pm(5, bt + 1, mix(boot, '#ffffff', .3)); Pm(5, bt + 2, mix(boot, '#ffffff', .3)); Pm(6, bt + 2, mix(boot, '#ffffff', .22)); Pm(5, bt + 3, mix(boot, '#ffffff', .15));
      Pm(8, bt + 1, mix(boot, '#ffffff', .5));
      for (let y = bt + 2; y <= bt + 3; y++) Pm(10, y, mul(boot, .7));
      spanM(bt + 4, 4, 10, '#17120f', 'f');
      spanM(bt + 5, 3, 10, '#17120f', 'f');
      [3, 5, 7, 9].forEach(x => Pm(x, bt + 6, '#17120f', 'f'));
      lastRow = bt + 6;
    }

    /* ---- pantalon: dos perneras y hueco en la entrepierna ---- */
    for (let y = top; y <= top + (cfg.pose === 'seat' ? 2 : 7); y++) {
      spanM(y, 7, 15, pant);
      if (y >= top + 5 && cfg.pose !== 'seat') {
        const g = y === top + 5 ? [14, 16] : [13, 17];
        for (let x = g[0]; x <= g[1]; x++) buf[y * W + x] = null, tag[y * W + x] = '';
      }
    }
    for (let x = 7; x <= 23; x++) P(x, top, mul(pant, .86));
    for (let y = top + 3; y <= top + 7; y++) { P(11, y, mul(pant, .76)); P(12, y, mul(pant, .76)); }
    if (cfg.numero != null && cfg.numero !== '') {
      /* dorsal 3x5 centrado en la pernera derecha; color con el mayor contraste frente al pantalon */
      const s = String(cfg.numero).replace(/\D/g, '').slice(0, 2) || '0', x0 = s.length === 1 ? 18 : 16, y0 = s.length === 1 ? top + 1 : top;
      const cells = [];
      for (let i = 0; i < s.length; i++) { const g = DIG[s[i]]; for (let k = 0; k < 15; k++) if (g[k] === '1') cells.push([x0 + i * 4 + (k % 3), y0 + ((k / 3) | 0)]); }
      const white = '#f6f3ea', dark = '#17151c', lp = lum(pant);
      const dc = Math.abs(lp - lum(white)) >= Math.abs(lp - lum(dark)) ? white : dark;
      cells.forEach(([x, y]) => P(x, y, dc, 'ol'));
    }

    /* ---- torso con rayas anchas ---- */
    for (let y = Y0; y <= top - 1; y++) {
      for (let x = 8; x <= 22; x++) {
        const stripe = sh2 && ((x >= 11 && x <= 13) || (x >= 17 && x <= 19)) && y <= top - 2;
        P(x, y, kit ? (y <= top - 2 ? HKITS.torso(kit, x - 15, y - Y0) : kit.camiseta) : stripe ? sh2 : sh1, 'sh');
      }
      if (y >= 25) [8, 22].forEach(x => P(x, y, mul(kit ? HKITS.torso(kit, x - 15, y - Y0) : sh1, .82), 'sh'));
    }
    for (let x = 8; x <= 22; x++) P(x, top - 1, mul(kit ? kit.camiseta : sh1, .8), 'sh');


    if (cfg.up) {
      for (let y = 22; y <= 27; y++) spanM(y, 4, 7, slv, 'sh');
      for (let y = 17; y <= 23; y++) spanM(y, 2, 5, slv, 'sh');
      for (let y = 9; y <= 16; y++) { spanM(y, 1, 4, skin); Pm(4, y, skinD); }
      for (let y = 4; y <= 8; y++) spanM(y, 1, 4, cfg.guantes ? cfg.guante1 || '#e6e0cd' : skin);
      for (let y = 24; y <= top - 1; y++) Pm(7, y, KOL, 'ol');
    } else {
    /* ---- mangas ---- */
    const slvRows = { 22: [7, 7], 23: [5, 7], 24: [4, 7] };
    for (let y = 22; y <= 32; y++) { const r = slvRows[y] || [4, 7]; for (let x = r[0]; x <= r[1]; x++) Pm(x, y, slv, 'sh'); }
    for (let y = 26; y <= 32; y++) Pm(4, y, mul(slv, .85), 'sh');
    spanM(33, 4, 7, kit ? kit.vivo : pant, 'sh');
    for (let y = 24; y <= 33; y++) Pm(7, y, KOL, 'ol');

    /* ---- brazos y manos (mas cortos: la mano llega a la mitad del pantalon) ---- */
    const armW = y => y <= 36 ? [4, 6] : y <= 40 ? [3, 6] : [2, 6];
    for (let y = 34; y <= top - 1; y++) { const [a, b] = armW(y); for (let x = a; x <= b; x++) Pm(x, y, (x === b || (x === a && y > 40)) ? skinD : skin, 'f'); }
    const glv = !!cfg.guantes;
    if (glv) {
      /* ---- guantes de portero: manopla más ancha que la mano, con puño ---- */
      const hCol = cfg.guante1 || '#e6e0cd';
      const hDk = cfg.guante2 || '#1f2429';
      const hl = mix(hCol, '#ffffff', .45);
      /* puño elástico sobre la última fila del antebrazo */
      for (let x = 2; x <= 6; x++) Pm(x, top - 1, hDk, 'f');
      Pm(3, top - 1, mul(hDk, 1.5), 'f');
      /* cuerpo: cae recto desde la muñeca y se cierra en la yema */
      const rows = { 0: [2, 6], 1: [2, 6], 2: [2, 6], 3: [2, 6], 4: [2, 5], 5: [2, 4] };
      for (const i in rows) {
        const y = top + +i, a = rows[i][0], b = rows[i][1];
        for (let x = a; x <= b; x++) Pm(x, y, hCol, 'f');
      }
      /* brillo del dorso */
      Pm(3, top + 1, hl); Pm(3, top + 2, hl); Pm(3, top + 3, hl);
      /* dedos: una raya oscura separa el índice del resto */
      Pm(5, top + 1, hDk); Pm(5, top + 2, hDk); Pm(5, top + 3, hDk);
      /* pulgar, por dentro */
      Pm(2, top + 4, hDk); Pm(6, top + 3, mul(hCol, .88), 'f');
      /* yema y borde inferior */
      Pm(4, top + 5, mul(hCol, .92), 'f');
      Pm(2, top + 5, hDk);
      Pm(5, top + 4, mul(hCol, .82), 'f');
    } else {
      const hand = { 0: [3, 5], 1: [2, 5], 2: [2, 5], 3: [2, 5], 4: [3, 5], 5: [3, 4] };
      for (const i in hand) { const y = top + +i, [a, b] = hand[i]; for (let x = a; x <= b; x++) Pm(x, y, (x === b && i < 1) ? skinD : skin, 'f'); }
      const hl = mix(skin, '#ffffff', .12);
      Pm(2, top + 1, hl); Pm(3, top + 1, hl); Pm(3, top + 2, hl);
      Pm(5, top + 1, skinD); Pm(5, top + 2, skinD);            /* pulgar */
      Pm(4, top + 3, skinD); Pm(4, top + 4, skinD);            /* hueco entre dedos */
      Pm(2, top + 3, skinD); Pm(3, top + 5, skinD);
    }
    for (let y = 34; y <= top - 1; y++) Pm(7, y, KOL, 'ol');
    for (let y = top; y <= top + 5; y++) Pm(6, y, KOL, 'ol');

    }

    /* ---- cuello y escote en V ---- */
    for (let i = 0; i < 4; i++) {
      const y = Y0 + i;
      for (let x = 11; x <= 19; x++) P(x, y, null);
      const l = 11 + i, r = 19 - i;
      P(l, y, kit ? kit.vivo : pant, 'sh'); P(r, y, kit ? kit.vivo : pant, 'sh');
      for (let x = l + 1; x <= r - 1; x++) P(x, y, mul(cfg.piel, .88), 'f');
    }
    P(14, Y0 + 4, pant, 'sh'); P(15, Y0 + 4, pant, 'sh'); P(16, Y0 + 4, pant, 'sh');
    P(15, Y0 - 1, mul(cfg.piel, .86), 'f');

    /* ---- cabeza encima (filas 0-21) ---- */
    for (let y = 0; y < Y0; y++) for (let x = 0; x < W; x++) { const c = head[y * 32 + x]; if (c) { buf[y * W + x] = c; tag[y * W + x] = c === KOL ? 'ol' : 'f'; } }
    if (cfg.back) {
      for (let y = 7; y <= 21; y++) for (let x = 7; x <= 23; x++) if (head[y * 32 + x] && head[y * 32 + x] !== KOL) buf[y * W + x] = y <= 16 ? mul(cfg.pelo_c, (x * 7 + y * 3) % 5 ? 1 : .82) : skinD;
      for (let y = Y0; y <= Y0 + 5; y++) for (let x = 11; x <= 19; x++) P(x, y, kit ? kit.camiseta : sh1, 'sh');
      const s = String(cfg.dorsal || '').slice(0, 2), x0 = s.length === 1 ? 14 : 12;
      for (let i = 0; i < s.length; i++) { const g = DIG[s[i]]; for (let k = 0; g && k < 15; k++) if (g[k] === '1') P(x0 + i * 4 + (k % 3), Y0 + 7 + ((k / 3) | 0), cfg.numColor, 'ol'); }
    } else if (cfg.escudo) {
      for (let y = 28; y <= 30; y++) for (let x = 18; x <= 20; x++) P(x, y, (x - 18) === (y - 28) ? CREST : cfg.escudo, 'ol');
    }
    /* ---- contorno automatico ---- */
    const out = buf.slice();
    for (let y = 0; y < HB; y++) for (let x = 0; x < W; x++) {
      if (buf[y * W + x]) continue;
      for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= W || ny < 0 || ny >= HB) continue;
        if (buf[ny * W + nx] && tag[ny * W + nx] !== 'ol') { out[y * W + x] = KOL; break; }
      }
    }
    /* apoyar los pies en el borde inferior del lienzo */
    const used = lastRow + 2, shift = H - used, res = new Array(W * H).fill(null);
    lastShift = shift;
    for (let y = 0; y < used; y++) for (let x = 0; x < W; x++) { const yy = y + shift; if (yy >= 0 && yy < H) res[yy * W + x] = out[y * W + x]; }
    return res;
  }
  return { render, W, H };
})();
window.MPBODY=function(cara,o){
 const c=caraOk(cara)?cara:{s:1,h:1,st:0,b:0,f:0};
 return PFBody.render(Object.assign({piel:SK6[c.s],pelo:PFST[c.st]||'corto',peloColor:HR6[c.h],pelo_c:HR6[c.h],cejasColor:c.h>=6?'#3b2a1c':null,barba:PFB[c.b|0]||'ninguna',barbaColor:HR6[c.bc==null?c.h:c.bc],ojosColor:c.s>=3?'#3a2416':PF.EYEC[(c.h*3+c.st+c.s)%PF.EYEC.length]},o),o.mood||'normal');
};
const FCACHE=new Map();
function faceSvg(c,cls,shirt){
 c=caraOk(c)?c:{s:1,h:1,st:0,b:0,f:0};const key=[c.s,c.h,c.st,c.b|0,c.bc,shirt||''].join('|');
 let sv=FCACHE.get(key);
 if(!sv){sv=F32.BASE.svg32(pfGrid(c,shirt||'#444455'),'@');FCACHE.set(key,sv);}
 return sv.replace('class="@"','class="'+(cls||'fc')+'"');
}
window.MPFACE=function(c){return pfGrid(c,null);};
window.MPBUST=pfGrid;
})();
// personaje de cerca (diseño de docs/prototipos/personajes_v2.html)
(function(){
const R=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const hx=c=>{if(c&&c[0]==='#'){const h=c.length===4?c.slice(1).replace(/./g,'$&$&'):c.slice(1);return [0,2,4].map(i=>parseInt(h.substr(i,2),16));}return (String(c).match(/\d+/g)||[136,136,136]).slice(0,3).map(Number);};
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const DIG={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001011001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001010010',8:'111101111101111',9:'111101111001111'};
const cap=(r,h)=>{r(11,1,10,1,h);r(10,2,12,3,h);r(9,3,14,3,h);r(9,6,2,3,h);r(21,6,2,3,h);};
const luz=h=>mix(h,'#ffffff',.2),osc=h=>mix(h,'#000000',.3);
const rapado=(r,h,s,t)=>{const c=mix(h,s,t);r(11,2,10,1,c);r(10,3,12,2,c);r(10,5,2,2,c);r(20,5,2,2,c);r(10,7,1,1,c);r(21,7,1,1,c);};
const PELO={
 'Corto':(r,h)=>{cap(r,h);r(11,5,4,1,h);r(12,2,5,1,luz(h));r(11,3,2,1,luz(h));},
 'Raya':(r,h,s)=>{cap(r,h);r(13,1,1,4,mix(s,h,.25));r(14,2,7,1,luz(h));r(15,5,7,1,h);r(10,5,2,1,h);},
 'Rapado':(r,h,s)=>rapado(r,h,s,.55),
 'Calvo':(r,h,s)=>{r(12,4,4,1,mix(s,'#ffffff',.25));},
 'Degradado':(r,h,s)=>{r(11,1,10,1,h);r(10,2,12,3,h);r(12,2,6,1,luz(h));r(9,4,2,2,h);r(21,4,2,2,h);r(9,6,2,1,mix(h,s,.4));r(21,6,2,1,mix(h,s,.4));r(9,7,2,2,mix(h,s,.7));r(21,7,2,2,mix(h,s,.7));},
 'Afro bajo':(r,h,s)=>{rapado(r,h,s,.18);[[12,2],[16,2],[19,3],[11,4],[14,3],[17,4]].forEach(([x,y])=>r(x,y,1,1,osc(h)));},
 'Afro alto':(r,h,s)=>{rapado(r,h,s,.18);r(11,-4,10,1,h);r(10,-3,12,7,h);[[12,-2],[16,-3],[19,-1],[13,1],[18,2],[11,0],[15,-1]].forEach(([x,y])=>r(x,y,1,1,luz(h)));},
 'Afro':(r,h)=>{r(12,-4,8,1,h);r(10,-3,12,1,h);r(8,-2,16,2,h);r(7,0,18,5,h);r(6,1,20,7,h);r(7,8,3,2,h);r(22,8,3,2,h);[[10,-1],[17,-3],[22,0],[8,3],[14,0],[20,2],[12,3],[24,5],[7,6]].forEach(([x,y])=>r(x,y,1,1,luz(h)));},
 'Rizado':(r,h)=>{cap(r,h);[[10,1],[13,0],[16,0],[19,0],[22,2],[8,4],[8,7],[23,4],[23,7],[11,5],[14,5],[17,5],[20,5]].forEach(([x,y])=>r(x,y,1,1,h));[[12,2],[15,1],[18,2],[21,4],[10,4],[14,3],[19,4]].forEach(([x,y])=>r(x,y,2,1,luz(h)));},
 'Despeinado':(r,h)=>{cap(r,h);[[10,0,2],[13,-1,2],[17,-1,3],[21,1,2]].forEach(([x,y,w])=>r(x,y,w,2,h));r(11,5,2,2,h);r(14,5,3,1,h);r(15,6,1,1,h);r(18,5,3,1,h);r(19,6,1,1,h);r(13,1,3,1,luz(h));r(17,3,3,1,luz(h));},
 'Flequillo':(r,h)=>{cap(r,h);r(10,5,12,2,h);r(12,7,1,1,h);r(16,7,1,1,h);r(12,2,6,1,luz(h));},
 'Caído al lado':(r,h)=>{cap(r,h);r(9,6,3,3,h);r(11,5,9,1,h);r(11,6,6,1,h);r(11,7,3,1,h);r(11,8,1,1,h);[[19,2],[17,3],[15,4],[13,5],[11,6]].forEach(([x,y])=>r(x,y,2,1,luz(h)));},
 'Largo':(r,h)=>{cap(r,h);r(8,4,3,16,h);r(21,4,3,16,h);r(9,20,2,1,h);r(21,20,2,1,h);r(11,5,3,1,h);r(18,5,3,1,h);r(12,2,6,1,luz(h));r(9,7,1,8,luz(h));},
 // trenzas: finas, pegadas al cuero cabelludo (se ve la raya entre ellas), hacia atras y con las puntas cayendo
 // trenzas pegadas, por delante: filas que suben desde la frente con la raya de piel entre ellas y lateral degradado
 'Trenzas':(r,h,s)=>{const piel=mix(s,h,.3),cl=mix(h,'#ffffff',.2);
   r(12,0,8,1,piel);r(11,1,10,1,piel);r(10,2,12,3,piel);
   r(10,5,2,2,mix(s,h,.45));r(20,5,2,2,mix(s,h,.45));r(10,7,1,2,mix(s,h,.2));r(21,7,1,2,mix(s,h,.2));
   const fila=pts=>pts.forEach(([x,y],k)=>{r(x,y,1,1,k%2?cl:h);r(31-x,y,1,1,k%2?cl:h);});
   fila([[15,4],[15,3],[15,2],[15,1],[15,0],[15,-1]]);
   fila([[13,4],[13,3],[13,2],[14,1],[14,0]]);
   fila([[11,4],[10,3],[11,2],[12,1],[12,0]]);},
 // rastas: mechones gruesos y separados que nacen de la coronilla, caen a ambos lados de la cara y acaban a la altura de los hombros
 'Rastas':(r,h,s)=>{const cl=mix(h,'#ffffff',.14),o=mix(h,'#000000',.45);
   // mechon: columna de 2 px, con una linea oscura cada pocas filas para marcar la separacion
   const m=(x,y0,y1,dx)=>{for(let y=y0;y<=y1;y++){const xx=x+Math.round(dx*(y-y0)/Math.max(1,y1-y0));r(xx,y,2,1,(y-y0)%5===4?o:h);if((y-y0)%5===1)r(xx,y,1,1,cl);}};
   r(10,0,12,1,h);r(9,1,14,3,h);r(9,4,3,3,h);r(20,4,3,3,h);
   // mechones de la coronilla (encima de la frente, con hueco entre ellos)
   [11,14,17,20].forEach(x=>m(x,0,4,0));
   // mechones de los lados: nacen de la sien y caen hacia fuera hasta los hombros
   [[8,2,22,-1],[6,4,24,-2],[5,8,22,-2]].forEach(([x,y0,y1,dx])=>m(x,y0,y1,dx));
   [[23,2,22,1],[25,4,24,2],[26,8,22,2]].forEach(([x,y0,y1,dx])=>m(x,y0,y1,dx));
   // mechones de la nuca, mas oscuros, detras de los anteriores
   [[9,6,22,-1],[22,6,22,1]].forEach(([x,y0,y1,dx])=>m(x,y0,y1,dx));},
};
const BARBA={
 'Bigote':(r,c)=>{r(12,14,8,1,c);},
 'Perilla':(r,c)=>{r(15,16,2,1,c);r(13,17,6,1,c);r(14,18,4,1,c);},
 'Candado':(r,c)=>{r(14,14,4,1,c);r(12,15,1,3,c);r(19,15,1,3,c);r(12,17,8,1,c);r(13,18,6,1,c);},
 'Lateral con bigote':(r,c)=>{r(10,9,1,8,c);r(21,9,1,8,c);r(11,16,1,2,c);r(20,16,1,2,c);r(12,18,8,1,c);r(13,14,6,1,c);},
 'Completa':(r,c)=>{r(10,9,1,8,c);r(21,9,1,8,c);r(11,13,2,5,c);r(19,13,2,5,c);r(11,16,10,2,c);r(13,18,6,1,c);r(12,14,8,1,c);},
 'Normal':(r,c,s)=>{const m=mix(c,s,.45);r(10,13,1,3,m);r(21,13,1,3,m);r(10,15,3,1,m);r(19,15,3,1,m);r(11,16,10,2,m);r(13,18,6,1,m);r(13,14,6,1,m);},
 'Larga':(r,c)=>{r(10,11,1,5,c);r(21,11,1,5,c);r(11,13,2,4,c);r(19,13,2,4,c);r(12,14,8,1,c);r(11,16,10,4,c);r(12,20,8,2,c);r(14,22,4,1,c);},
};
function detail(c,p,o){// o: {back:espalda, a:[brazo izq, brazo der] 0 abajo · 1 a media altura · 2 arriba, grito}
 o=o||{};const back=!!o.back,A=o.a||[0,0],L=back?0:(o.lado||0),dx=L*2;
 const k=p.kit,sl=k.sleeve?k.sleeve:k.d!=null?(k.ma||k.c1):k.split?(k.left||k.c1):k.c1,s=p.skin,sd=mix(s,'#000000',.18),sd2=mix(s,'#000000',.34),h=p.hair,hl=mix(h,'#ffffff',.18),
  c1=k.c1,c1d=mix(c1,'#000000',.25),c2=k.c2,sh=k.short,shd=mix(sh,'#000000',.22),r=(x,y,w,hh,col)=>R(c,x,y,w,hh,col);
 // piernas largas: muslo, rodilla, media con vuelta y bota con suela
 [10,17].forEach(x=>{const d=x<16?-1:0,u=o.run&&x>16?2:0,leg=r;
  {const r=(a,b,w,hh,col)=>leg(a,b-(b>=50?u:0),w,b<50&&b+hh>45?hh-u:hh,col);r(x,42,5,8,s);r(x+1,45,3,1,sd);r(x,50,5,7,k.sock||c2);r(x,51,5,1,c1);r(x+4,50,1,7,mix(k.sock||c2,'#000000',.2));
  r(x+d,57,6,3,p.boots);if(!back)r(x+2,57,2,1,'#ffffff');r(x+d,60,6,1,'#c9ccd6');}});
 // pantalon
 r(9,35,14,4,sh);r(9,37,6,7,sh);r(17,37,6,7,sh);r(9,35,14,1,shd);r(15,39,2,2,shd);r(9,38,1,6,c1);r(22,38,1,6,c1);r(14,40,1,4,shd);r(21,37,1,7,shd);
 // camiseta: hombros redondeados y sombra
 r(10,18,12,1,c1);r(8,19,16,16,c1);r(22,20,2,15,c1d);r(11,34,11,1,c1d);r(8,33,16,1,c2);
 if(k.d===4){for(let yy=0;yy<16;yy++)if(Math.floor(yy/4)%2)r(8,19+yy,16,1,c2)}
 else if(k.d===7){for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++)if(yy%4===0||((xx+30+(Math.floor(yy/4)%2)*2)%4===0))r(8+xx,19+yy,1,1,c2)}
 else if(k.d===8){for(let xx=0;xx<16;xx++)r(8+xx,23,1,4,xx<8?c2:(k.ma||c2))}
 else if(k.d===9){for(let yy=0;yy<16;yy++){const xx=Math.round(yy+1.5);r(8+xx-2,19+yy,4,1,c2)}}
 else if(k.d===10){for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++)if((xx>=6&&xx<=9)||(yy>=5&&yy<=8))r(8+xx,19+yy,1,1,c2)}
 else if(k.d===11){for(let yy=0;yy<16;yy++)r(9,19+yy,3,1,c2)}
 else if(k.d===12){for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++)if(yy>=4&&yy<=7)r(8+xx,19+yy,1,1,xx<5?c2:xx<11?(k.ma||c2):(k.m2||c2))}
 else if(k.d===13){for(let yy=0;yy<10;yy++){const xl=Math.min(7,Math.round(yy*.8));r(8+xl,19+yy,2,1,c2);r(8+15-xl-1,19+yy,2,1,c2)}}
 else if(k.d===14){for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++){let col;if(xx<2)col=k.ma||c2;else if(xx>=14)col=k.m2||c2;else col=Math.floor(xx/2)%2?c2:c1;r(8+xx,19+yy,1,1,col)}}
 else if(k.d===15){for(let yy=0;yy<16;yy++)for(let xx=0;xx<16;xx++){const dist=Math.hypot(xx-7.5,yy-8);if(Math.abs(dist-4.5)<.8||Math.abs(dist-8)<.8)r(8+xx,19+yy,1,1,c2)}}
 else if(k.d===16){for(let xx=0;xx<16;xx++)if(Math.floor(xx/4)%2)r(8+xx,19,1,16,c2)}
 else if(k.d!=null)[10,15,20].forEach(x=>r(x,19,2,15,c2));else if(k.split)r(16,19,8,15,c2);
 if(k.hom)for(let q=0;q<3;q++){r(8,19+q*2,4,1,k.hom);r(20,19+q*2,4,1,k.hom)}
 if(k.fade)r(8,29,16,5,k.fade);
 if(back){// cuello y dorsal en la espalda
  r(13,19,6,1,k.cuello||c2);if(p.num!=null){const ds=String(p.num).split(''),n=p.numColor||c2;let x=16-Math.floor((ds.length*5-1)/2);
   ds.forEach(d=>{[...DIG[d]].forEach((b,i)=>{if(b==='1')r(x+i%3+(i%3===2?1:0),22+((i/3)|0)*2,i%3===1?2:1,2,n)});x+=5;});}
 }else{// cuello de pico y escudo
  const cl=k.cuello||c2,es=k.esc||c2;r(12,19,8,2,cl);r(14,21,4,1,cl);r(13,19,6,2,sd);r(15,21,2,1,sd);r(19,23,3,3,es);r(20,26,1,1,es);r(20,24,1,1,c1);
 }
 // brazos: cada uno puede estar abajo, a media altura o arriba
 A.forEach((pose,i)=>{const m=(x,y,w,hh,col)=>r(i?32-x-w:x,y,w,hh,col),sk=i?sd:s,cm=i?mix(sl,'#000000',.25):sl,lg=p.largo||k.long,dk=v=>i?mix(v,'#000000',.2):v,hand=p.gl?dk(p.gl):p.gk?'#f2f2f2':null,fa=lg?cm:p.term?dk(p.term):sk,cf=lg?cm:c2,wr=lg?c2:fa;
  if(!pose){m(6,20,2,1,sl);m(5,21,3,5,cm);m(5,25,3,1,cf);m(5,26,3,10,fa);m(5,35,3,1,wr);m(6,36,2,2,hand||sk);}
  else if(pose===1){m(5,20,4,4,cm);m(3,21,3,4,cm);m(3,21,1,4,cf);m(1,21,2,3,fa);m(1,14,3,7,fa);m(1,14,3,1,wr);m(1,11,4,3,hand||sk);}
  else{m(6,19,3,4,cm);m(4,17,3,4,cm);m(3,15,3,3,cm);m(3,15,3,1,cf);m(2,7,3,8,fa);m(2,7,3,1,wr);m(1,3,4,4,hand||sk);if(!hand)m(2,4,3,1,sd2);}});
 // cuello y cabeza alargada con orejas
 r(13,17,6,4,sd2);r(11,3,10,1,s);r(10,4,12,12,s);r(11,16,10,2,s);r(13,18,6,1,s);if(L<=0){r(22,9,1,4,s);r(22,10,1,2,sd2);}if(L>=0){r(9,9,1,4,s);r(9,10,1,2,sd2);}if(L){const ex=L>0?11:19;r(ex,9,2,4,s);r(ex,10,2,2,sd2);}
 r(L<0?10:20,5,2,11,sd);r(12,17,8,1,sd);
 if(back){espalda(r,p,h,s);return;}
 // cejas, ojos, nariz y boca
 const fr=(x,y,w,hh,col)=>{const a=Math.max(10,x+dx),b=Math.min(22,x+dx+w);if(b>a)r(a,y,b-a,hh,col)};
 fr(11,7,4,1,mix(h,'#000000',.2));fr(17,7,4,1,mix(h,'#000000',.2));
 [12,18].forEach(x=>{fr(x-1,9,4,2,'#ffffff');fr(x+L,9,2,2,'#1b1b22');});
 fr(15,11,1,2,sd);fr(15,13,2,1,sd);if(L)fr(L>0?17:13,12,2,1,sd);fr(13,15,6,1,sd2);
 // barba (color propio si lo tiene) y pelo, cada uno por separado
 const bc=p.bc||h;
 if(p.barba){BARBA[p.barba](L?fr:r,bc,s);fr(14,15,4,1,mix(s,'#7a2b2b',.6));}
 PELO[p.pelo||'Corto'](r,h,s);
 if(o.grito){fr(13,14,6,4,'#5a1620');fr(13,14,6,1,'#ffffff');fr(14,17,4,1,'#c4545c');}
}
function espalda(r,p,h,s){
 const e=p.pelo||'Corto';if(e==='Trenzas'){const piel=mix(s,h,.3),cl=mix(h,'#ffffff',.2);
  r(12,0,8,1,piel);r(11,1,10,1,piel);r(10,2,12,11,piel);r(11,13,10,2,mix(s,h,.15));
  [[10,3,19,-1],[12,1,20,-1],[14,0,19,0],[17,0,20,0],[19,1,19,1],[21,3,18,1]].forEach(([x,y0,y1,d])=>{
   for(let y=y0;y<=y1;y++){const xx=x+(y>18?d:0);r(xx,y,1,1,(y+x)%2?cl:h);}
   r(x+d,y1+1,1,1,h);});
  return}if(e==='Calvo'){r(13,5,4,1,mix(s,'#ffffff',.25));return}
 PELO[e](r,h,s);
 const corto=/Rapado|Degradado|Afro bajo|Afro alto/.test(e),col=corto?mix(h,s,.3):h;
 if(e!=='Trenzas'){r(10,5,12,corto?8:9,col);r(11,corto?13:14,10,1,col);}
 else{r(10,5,12,9,mix(s,h,.2));[10,12,14,17,19,21].forEach(x=>{for(let y=4;y<15;y++)r(x,y,1,1,y%2?mix(h,'#ffffff',.22):h)});}
 if(e==='Largo'||e==='Rastas'){r(9,10,14,11,h);[11,14,17,20].forEach(x=>r(x,9,1,12,mix(h,'#000000',.3)));}
}
// mismo orden que PEIN y BARB de los menús
const PE=['Corto','Raya','Degradado','Largo','Afro','Calvo','Rizado','Despeinado','Afro bajo','Trenzas','Afro alto','Flequillo','Rastas','Rapado','Caído al lado','Raya'],
BA=[null,'Lateral con bigote','Perilla','Larga','Perilla','Candado','Completa','Normal','Bigote'];
window.PJ={draw:detail,
 look(cara,x){const c=cara||{s:1,h:1,st:0,b:0};return Object.assign({skin:SK[c.s]||SK[1],hair:HR[c.h]||HR[1],pelo:PE[c.st]||'Corto',barba:BA[c.b|0]||null,bc:c.bc==null?null:HR[c.bc],largo:!!c.ml,term:c.th||null,gl:c.gl||null,boots:'#111111'},x);}};
const SK=['#f6d5b8','#e8b78f','#c68a5d','#8d5a3b','#5d3a24','#3a2416'],HR=['#14100c','#3b2a1c','#7a4a2a','#c9a24a','#b4b4b4','#b25a22','#fcf0e0','#fa75ca','#e8741c'];
})();
const COACH_LOOKS={
 'Johan Plat':{s:0,h:3,st:7,b:0,bc:null,f:0,nat:'Países Bajos'},
 'Rubi':{s:1,h:2,st:7,b:0,bc:null,f:1,nat:'España'},
 'Pacheta':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'España'},
 'Míchel Sánchez':{s:1,h:1,st:7,b:7,bc:1,f:3,nat:'España'},
 'Jagoba Arrasate':{s:1,h:1,st:13,b:7,bc:1,f:4,nat:'España'},
 'Luis Miguel Ramis':{s:1,h:1,st:13,b:7,bc:1,f:0,nat:'España'},
 'Beñat San José':{s:1,h:1,st:7,b:7,bc:1,f:1,nat:'España'},
 'Iván Ania':{s:1,h:1,st:7,b:0,bc:null,f:2,nat:'España'},
 'Luis García':{s:1,h:1,st:7,b:7,bc:1,f:3,nat:'España'},
 'Guillermo Almada':{s:1,h:2,st:7,b:0,bc:null,f:4,nat:'Uruguay'},
 'Veljko Paunović':{s:1,h:2,st:7,b:7,bc:2,f:0,nat:'Serbia'},
 'Asier Garitano':{s:1,h:2,st:7,b:0,bc:null,f:1,nat:'España'},
 'Álvaro Cervera':{s:1,h:2,st:7,b:7,bc:2,f:2,nat:'España'},
 'Ferran Costa':{s:1,h:1,st:2,b:7,bc:1,f:3,nat:'España'},
 'José Luis Oltra':{s:1,h:2,st:7,b:0,bc:null,f:4,nat:'España'},
 'Ibai Gómez':{s:1,h:1,st:2,b:6,bc:1,f:0,nat:'España'},
 'Paco López':{s:1,h:2,st:13,b:7,bc:2,f:1,nat:'España'},
 'Alberto González':{s:1,h:1,st:7,b:7,bc:1,f:2,nat:'España'},
 'Fredi Álvarez':{s:1,h:1,st:7,b:0,bc:null,f:3,nat:'España'},
 'Ion Ansotegi':{s:1,h:1,st:7,b:7,bc:1,f:4,nat:'España'},
 'Gaizka Garitano':{s:1,h:2,st:7,b:7,bc:2,f:0,nat:'España'},
 'José Juan Romero':{s:1,h:2,st:7,b:7,bc:2,f:1,nat:'España'},
 'Joseba Etxeberria':{s:1,h:1,st:7,b:7,bc:1,f:2,nat:'España'},
 'Rubén Torrecilla':{s:1,h:1,st:13,b:7,bc:1,f:3,nat:'España'},
 'Luis César Sampedro':{s:1,h:2,st:7,b:0,bc:null,f:4,nat:'España'},
 'Javi Rey':{s:1,h:1,st:2,b:7,bc:1,f:0,nat:'España'},
 'Hansi Flick':{s:0,h:2,st:7,b:0,bc:null,f:0,nat:'Alemania'},
 'José Mourinho':{s:1,h:6,st:7,b:7,bc:6,f:1,nat:'Portugal'},
 'Diego Simeone':{s:1,h:1,st:7,b:7,bc:1,f:2,nat:'Argentina'},
 'Manuel Pellegrini':{s:1,h:3,st:7,b:0,bc:null,f:3,nat:'Chile'},
 'Matías Almeyda':{s:1,h:1,st:3,b:6,bc:1,f:4,nat:'Argentina'},
 'Sergio Francisco':{s:1,h:1,st:7,b:7,bc:1,f:0,nat:'España'},
 'Ernesto Valverde':{s:1,h:2,st:7,b:0,bc:null,f:1,nat:'España'},
 'Marcelino García Toral':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'España'},
 'Eduardo Coudet':{s:1,h:1,st:13,b:7,bc:1,f:3,nat:'Argentina'},
 'José Alberto López':{s:1,h:1,st:2,b:7,bc:1,f:4,nat:'España'},
 'Antonio Hidalgo':{s:1,h:1,st:13,b:7,bc:1,f:0,nat:'España'},
 'Alessio Lisci':{s:1,h:1,st:7,b:7,bc:1,f:1,nat:'Italia'},
 'Manolo González':{s:1,h:1,st:13,b:7,bc:1,f:2,nat:'España'},
 'Íñigo Pérez':{s:1,h:1,st:7,b:7,bc:1,f:3,nat:'España'},
 'Carlos Corberán':{s:1,h:1,st:13,b:6,bc:1,f:4,nat:'España'},
 'Claudio Giráldez':{s:1,h:1,st:7,b:7,bc:1,f:0,nat:'España'},
 'Julián Calero':{s:1,h:2,st:7,b:0,bc:null,f:1,nat:'España'},
 'José Bordalás':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'España'},
 'Eder Sarabia':{s:1,h:1,st:7,b:7,bc:1,f:3,nat:'España'},
 'Sergio Pellicer':{s:1,h:1,st:13,b:7,bc:1,f:4,nat:'España'},
 'Ruben Amorim':{s:1,h:1,st:7,b:6,bc:1,f:0,nat:'Portugal'},
 'Ivan Jurić':{s:1,h:2,st:7,b:6,bc:2,f:4,nat:'Croacia'},
 'Paolo Vanoli':{s:1,h:1,st:7,b:6,bc:1,f:2,nat:'Italia'},
 'Gian Piero Gasperini':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'Italia'},
 'Maurizio Sarri':{s:1,h:2,st:7,b:7,bc:2,f:4,nat:'Italia'},
 'Raffaele Palladino':{s:1,h:1,st:7,b:7,bc:1,f:0,nat:'Italia'},
 'Fabio Pisacane':{s:1,h:1,st:2,b:6,bc:1,f:0,nat:'Italia'},
 'Cesc Fàbregas':{s:1,h:1,st:7,b:7,bc:1,f:0,nat:'España'},
 'Massimiliano Alvini':{s:1,h:2,st:13,b:0,bc:null,f:4,nat:'Italia'},
 'Daniele De Rossi':{s:1,h:2,st:7,b:6,bc:2,f:4,nat:'Italia'},
 'Cristian Chivu':{s:1,h:1,st:2,b:7,bc:1,f:0,nat:'Rumanía'},
 'Luciano Spalletti':{s:1,h:2,st:13,b:6,bc:2,f:4,nat:'Italia'},
 'Alberto Gilardino':{s:1,h:1,st:7,b:7,bc:1,f:0,nat:'Italia'},
 'Gennaro Gattuso':{s:1,h:1,st:7,b:6,bc:1,f:4,nat:'Italia'},
 'Massimiliano Allegri':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'Italia'},
 'Ignazio Abate':{s:0,h:3,st:14,b:7,bc:3,f:0,nat:'Italia'},
 'Kosta Runjaić':{s:0,h:2,st:13,b:7,bc:2,f:4,nat:'Alemania'},
 'Eusebio Di Francesco':{s:1,h:2,st:7,b:7,bc:2,f:2,nat:'Italia'},
 "Roberto D'Aversa":{s:1,h:1,st:13,b:7,bc:1,f:4,nat:'Italia'},
 'Giovanni Stroppa':{s:1,h:2,st:13,b:7,bc:2,f:4,nat:'Italia'},
 'Emilio Longo':{s:1,h:2,st:7,b:7,bc:2,f:0,nat:'Italia'},
 'Ivan Tisci':{s:1,h:1,st:13,b:7,bc:1,f:0,nat:'Italia'},
 'Andrea Mandorlini':{s:1,h:2,st:7,b:0,bc:null,f:2,nat:'Italia'},
 'Eugenio Corini':{s:1,h:2,st:7,b:0,bc:null,f:0,nat:'Italia'},
 'Marco Baroni':{s:1,h:4,st:0,b:7,bc:4},
 'Fabrizio Castori':{s:0,h:4,st:0,b:7,bc:4},
 'Davide Dionigi':{s:1,h:4,st:1,b:7,bc:4},
 'Francesco Modesto':{s:2,h:0,st:0,b:7,bc:0},
 'Daniele Galloppa':{s:1,h:2,st:1,b:7,bc:2},
 'Moreno Longo':{s:1,h:0,st:0,b:0},
 'Filippo Inzaghi':{s:1,h:4,st:1,b:7,bc:4},
 'Miguel Veloso':{s:2,h:0,st:0,b:7,bc:0},
 "Luca D'Angelo":{s:1,h:4,st:0,b:7,bc:4},
 'Davide Possanzini':{s:1,h:4,st:13,b:7,bc:4},
 'Michele Marcolini':{s:1,h:3,st:1,b:7,bc:3},
 'Fabio Caserta':{s:1,h:0,st:0,b:6,bc:0},
 'Francesco Tomei':{s:2,h:4,st:0,b:7,bc:4},
 'Alessandro Nesta':{s:1,h:0,st:0,b:7,bc:0},
 'Antonio Floro Flores':{s:2,h:0,st:0,b:7,bc:0},
 'Guido Pagliuca':{s:1,h:0,st:0,b:7,bc:0},
 'Michele Mignani':{s:1,h:0,st:0,b:7,bc:0},
 'Alessandro Diamanti':{s:1,h:0,st:1,b:7,bc:0},
 'Fabio Pecchia':{s:1,h:4,st:1,b:7,bc:4},
 'Lorenzo Tonelli':{s:1,h:0,st:0,b:7,bc:0}
};
