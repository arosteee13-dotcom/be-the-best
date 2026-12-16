// Calendario Serie B 2026/27. Uso: node tools/generar_calendario.js [semilla]
// Comprueba todas las reglas y escribe el calendario en js/data/clubs.js.
'use strict';
const fs = require('fs');

const T = ['Palermo','Modena','Mantova','Verona','Pisa','Cremonese','Catanzaro','Cesena','Sampdoria','Juve Stabia',
  'Benevento','Padova','Carrarese','Ascoli','Südtirol','Avellino','Arezzo','V. Entella','Vicenza','Empoli'];

const list = s => s.split(',').map(m => m.trim().split(' - '));
const FIJOS = {
  1: list('Avellino - Arezzo, Benevento - Modena, Carrarese - Mantova, Cesena - Sampdoria, Empoli - Cremonese, Verona - Ascoli, Vicenza - Catanzaro, Palermo - Juve Stabia, Pisa - Padova, Südtirol - V. Entella'),
  18: list('Verona - Cremonese, Vicenza - Südtirol, Carrarese - Avellino, Juve Stabia - Mantova, Padova - Cesena, Benevento - Pisa, Empoli - Sampdoria, Ascoli - Modena, Catanzaro - Arezzo, Palermo - V. Entella'),
  // J19: solo los dos partidos que ya estaban en el juego
  19: list('V. Entella - Benevento, Catanzaro - Empoli'),
  20: list('Südtirol - Benevento, Vicenza - V. Entella, Padova - Cremonese, Cesena - Modena, Juve Stabia - Sampdoria, Mantova - Carrarese, Palermo - Empoli, Arezzo - Verona, Ascoli - Catanzaro, Pisa - Avellino'),
};
// día/mes; * = entre semana
const FECHAS = ('22/8 29/8 5/9 12/9 19/9 10/10 17/10 24/10 27/10* 31/10 7/11 21/11 24/11* 28/11 5/12 8/12* 12/12 19/12 27/12 ' +
  '9/1 16/1 23/1 30/1 6/2 13/2 20/2 27/2 2/3* 6/3 13/3 20/3 3/4 10/4 17/4 24/4 1/5 8/5 15/5').split(' ');

// ---------- solver SAT (CDCL mínimo) ----------
function solve(nv, clauses, rnd, maxConf) {
  const val = new Int8Array(nv + 1), lvl = new Int32Array(nv + 1), why = new Array(nv + 1), phase = new Int8Array(nv + 1);
  const act = new Float64Array(nv + 1), seen = new Uint8Array(nv + 1), watch = Array.from({ length: 2 * nv + 2 }, () => []);
  const trail = [], lim = []; let qh = 0, inc = 1;
  const ix = l => l > 0 ? 2 * l : -2 * l + 1, value = l => l > 0 ? val[l] : -val[-l];
  // montículo por actividad
  const heap = [], pos = new Int32Array(nv + 1).fill(-1);
  const up = i => { const v = heap[i]; while (i) { const p = (i - 1) >> 1; if (act[heap[p]] >= act[v]) break; heap[i] = heap[p]; pos[heap[i]] = i; i = p; } heap[i] = v; pos[v] = i; };
  const down = i => { const v = heap[i]; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && act[heap[c + 1]] > act[heap[c]]) c++; if (act[heap[c]] <= act[v]) break; heap[i] = heap[c]; pos[heap[i]] = i; i = c; } heap[i] = v; pos[v] = i; };
  const push = v => { if (pos[v] < 0) { heap.push(v); pos[v] = heap.length - 1; up(pos[v]); } };
  const pop = () => { const v = heap[0], last = heap.pop(); pos[v] = -1; if (heap.length) { heap[0] = last; pos[last] = 0; down(0); } return v; };
  for (let v = 1; v <= nv; v++) { act[v] = rnd() * 1e-3; phase[v] = -1; push(v); }
  const assign = (l, reason) => { const v = Math.abs(l); val[v] = l > 0 ? 1 : -1; lvl[v] = lim.length; why[v] = reason; trail.push(l); };
  const attach = c => { watch[ix(c[0])].push(c); watch[ix(c[1])].push(c); };
  for (const c of clauses) { if (c.length === 1) { if (value(c[0]) < 0) return null; if (!value(c[0])) assign(c[0], null); } else attach(c); }
  function propagate() {
    while (qh < trail.length) {
      const f = -trail[qh++], ws = watch[ix(f)]; let j = 0;
      for (let i = 0; i < ws.length; i++) {
        const c = ws[i];
        if (c[0] === f) { c[0] = c[1]; c[1] = f; }
        if (value(c[0]) > 0) { ws[j++] = c; continue; }
        let k = 2; while (k < c.length && value(c[k]) < 0) k++;
        if (k < c.length) { c[1] = c[k]; c[k] = f; watch[ix(c[1])].push(c); continue; }
        ws[j++] = c;
        if (value(c[0]) < 0) { while (++i < ws.length) ws[j++] = ws[i]; ws.length = j; return c; }
        assign(c[0], c);
      }
      ws.length = j;
    }
    return null;
  }
  const bump = v => { if ((act[v] += inc) > 1e100) { for (let i = 1; i <= nv; i++) act[i] *= 1e-100; inc *= 1e-100; } if (pos[v] >= 0) up(pos[v]); };
  function analyze(confl) {
    const out = [0]; let n = 0, p = 0, i = trail.length - 1;
    do {
      for (const q of confl) {
        const v = Math.abs(q);
        if (q === p || seen[v] || !lvl[v]) continue;
        seen[v] = 1; bump(v);
        if (lvl[v] === lim.length) n++; else out.push(q);
      }
      while (!seen[Math.abs(trail[i])]) i--;
      p = trail[i--]; confl = why[Math.abs(p)]; seen[Math.abs(p)] = 0; n--;
    } while (n > 0);
    out[0] = -p;
    let back = 0;
    for (let k = 1; k < out.length; k++) { const v = Math.abs(out[k]); seen[v] = 0; if (lvl[v] > back) { back = lvl[v]; [out[1], out[k]] = [out[k], out[1]]; } }
    return [out, back];
  }
  const cancel = level => {
    if (lim.length <= level) return;
    for (let i = trail.length - 1; i >= lim[level]; i--) { const v = Math.abs(trail[i]); phase[v] = val[v]; val[v] = 0; push(v); }
    trail.length = lim[level]; lim.length = level; qh = trail.length;
  };
  let conf = 0, next = 100, step = 100;
  for (;;) {
    const c = propagate();
    if (c) {
      if (!lim.length || ++conf > maxConf) return null;
      const [learnt, back] = analyze(c);
      cancel(back);
      if (learnt.length > 1) attach(learnt);
      assign(learnt[0], learnt.length > 1 ? learnt : null);
      inc *= 1.05;
    } else {
      if (conf >= next) { step *= 1.3; next = conf + step; cancel(0); continue; }
      let v = 0; while (heap.length) { const u = pop(); if (!val[u]) { v = u; break; } }
      if (!v) return val;
      lim.push(trail.length); assign(phase[v] > 0 ? v : -v, null);
    }
  }
}

// ---------- reglas ----------
function build() {
  let nv = 0; const cl = [];
  const nueva = () => ++nv;
  const amo = a => { // como mucho uno
    if (a.length < 7) { for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) cl.push([-a[i], -a[j]]); return; }
    let prev = nueva(); cl.push([-a[0], prev]);
    for (let i = 1; i < a.length - 1; i++) { const s = nueva(); cl.push([-a[i], s], [-prev, s], [-a[i], -prev]); prev = s; }
    cl.push([-a[a.length - 1], -prev]);
  };
  const one = a => { cl.push(a.slice()); amo(a); };
  const R = [...Array(38).keys()], E = [...Array(20).keys()];
  const x = E.map(i => E.map(j => i === j ? null : R.map(nueva))); // x[local][visitante][jornada]
  const h = E.map(() => R.map(nueva)); // h[equipo][jornada] = juega en casa
  for (const i of E) for (const j of E) if (i !== j) {
    one(x[i][j]); // cada cruce ordenado, una vez
    if (i < j) one([...x[i][j].slice(0, 19), ...x[j][i].slice(0, 19)]); // una vez en la primera vuelta
    for (let r = 0; r < 19; r++) for (let s = 19; s < Math.min(38, r + 8); s++) cl.push([-x[i][j][r], -x[j][i][s]]); // separación >= 8
  }
  for (const i of E) for (const r of R) {
    const casa = E.filter(j => j !== i).map(j => x[i][j][r]), fuera = E.filter(j => j !== i).map(j => x[j][i][r]);
    one([...casa, ...fuera]);
    cl.push([-h[i][r], ...casa]);
    for (const v of casa) cl.push([-v, h[i][r]]);
    for (const v of fuera) cl.push([-v, -h[i][r]]);
  }
  for (const i of E) for (let r = 0; r < 36; r++) cl.push([h[i][r], h[i][r + 1], h[i][r + 2]], [-h[i][r], -h[i][r + 1], -h[i][r + 2]]);
  const id = n => { const k = T.indexOf(n); if (k < 0) throw new Error('Equipo desconocido: ' + n); return k; };
  for (const [j, ms] of Object.entries(FIJOS)) for (const [a, b] of ms) cl.push([x[id(a)][id(b)][j - 1]]);
  return { nv, cl, x };
}

function generar(semilla) {
  let a = semilla >>> 0;
  const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let intento = 1; intento <= 40; intento++) {
    const { nv, cl, x } = build();
    const val = solve(nv, cl, rnd, 60000);
    console.error('intento', intento, val ? 'resuelto' : 'sin solución todavía');
    if (!val) continue;
    return [...Array(38).keys()].map(r => {
      const ms = [];
      for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) if (i !== j && val[x[i][j][r]] > 0) ms.push([T[i], T[j]]);
      return ms;
    });
  }
  throw new Error('No se encontró calendario');
}

function verificar(J) {
  const err = [], vistos = {}, patron = Object.fromEntries(T.map(t => [t, '']));
  J.forEach((ms, r) => {
    if (ms.length !== 10 || new Set(ms.flat()).size !== 20) err.push('J' + (r + 1) + ' incompleta');
    for (const [a, b] of ms) { patron[a] += 'C'; patron[b] += 'F'; (vistos[[a, b].sort()] ||= []).push([r + 1, a]); }
  });
  const pares = Object.entries(vistos);
  if (pares.length !== 190) err.push('faltan cruces');
  for (const [p, v] of pares)
    if (v.length !== 2 || v[0][0] > 19 || v[1][0] < 20 || v[0][1] === v[1][1] || v[1][0] - v[0][0] < 8) err.push('cruce mal: ' + p);
  for (const t of T) if (/CCC|FFF/.test(patron[t])) err.push('3 seguidos: ' + t);
  for (const [j, ms] of Object.entries(FIJOS))
    for (const [a, b] of ms) if (!J[j - 1].some(m => m[0] === a && m[1] === b)) err.push(`falta en J${j}: ${a} - ${b}`);
  if (FECHAS.length !== 38) err.push('fechas: ' + FECHAS.length);
  return err;
}

const J = generar(+process.argv[2] || 2026), errores = verificar(J);
console.log(errores.length ? errores.join('\n') : '380 partidos: todas las reglas cumplidas');
if (errores.length) process.exit(1);
// mete el calendario en los datos del juego
const CAL = JSON.stringify({ equipos: T, fechas: FECHAS, jornadas: J.map(ms => ms.map(([a, b]) => [T.indexOf(a), T.indexOf(b)])) });
const juego = __dirname + '/../js/data/clubs.js', html = fs.readFileSync(juego, 'utf8');
if (!/^const CAL=.*;$/m.test(html)) throw new Error('js/data/clubs.js sin línea const CAL');
fs.writeFileSync(juego, html.replace(/^const CAL=.*;$/m, () => 'const CAL=' + CAL + ';'));
