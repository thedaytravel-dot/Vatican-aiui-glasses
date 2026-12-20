// 데이터 검사: node tools/check-data.mjs
import { STOPS, OPS, ROUTE, CAPTION_MAX } from '../data/stops.js';
import { existsSync } from 'node:fs';
const all = new Map([...STOPS, ...OPS].map((s) => [s.id, s]));
const errors = [];
const seen = new Set();
for (const r of ROUTE) for (const id of r.ids) {
  if (!all.has(id)) errors.push(`ROUTE ${r.section}: 없는 ID ${id}`);
  if (seen.has(id)) errors.push(`ROUTE: ${id} 중복`);
  seen.add(id);
}
for (const id of all.keys()) if (!seen.has(id)) errors.push(`ROUTE에 빠진 ID ${id}`);
for (const s of all.values()) {
  if (!Array.isArray(s.captions) || s.captions.length !== 3) errors.push(`${s.id}: 자막은 3줄이어야 함`);
  for (const c of s.captions || []) if ([...c].length > CAPTION_MAX) errors.push(`${s.id}: "${c}" ${[...c].length}자 > ${CAPTION_MAX}`);
  for (const [lv, src] of Object.entries(s.audio || {})) {
    if (src && !existsSync(new URL('..' + src, import.meta.url))) errors.push(`${s.id}.${lv}: 녹음 파일 없음 ${src}`);
    const cues = s.cues && s.cues[lv];
    if (cues) for (const [a, b, line] of cues) if (!(a >= 0 && b >= a && line >= 0 && line <= 2)) errors.push(`${s.id}.${lv}: 잘못된 cue ${[a, b, line]}`);
  }
}
const visible = ROUTE.filter((r) => !r.hidden).reduce((n, r) => n + r.ids.length, 0);
console.log(`작품 ${STOPS.length} · 운영 ${OPS.length} · 목록 표시 ${visible}`);
if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
console.log('통과');
