/* Фрірайдер NY: нагороди за трюки. Очки ростуть за кожен заїзд до фінішу, нічого не купується. */
export const TRICKN = { flip: "🌀 Сальто", wheel: "🐎 Диби", wheel2: "🐎 Тримаєш диби", fly: "🦅 Довгий політ", clean: "✨ Чисте приземлення", loop: "🎡 Петля", ceil: "🙃 Під стелею" };
export const UNLOCK = [
  { at: 600, k: "helmet", v: "lys", e: "🦊", n: "шолом «Лисеня»" },
  { at: 1600, k: "trail", v: "iskry", e: "✨", n: "слід «Іскри»" },
  { at: 3000, k: "item", v: "zirka", e: "⭐", n: "«Зірка каскадера» в рюкзак" },
  { at: 5000, k: "helmet", v: "kryga", e: "🧊", n: "шолом «Крижаний»" },
  { at: 8000, k: "trail", v: "veselka", e: "🌈", n: "слід «Веселка»" },
  { at: 12000, k: "item", v: "pruzhyna", e: "🪙", n: "«Золота пружина» в рюкзак" },
  { at: 17000, k: "helmet", v: "drakon", e: "🐲", n: "шолом «Дракон»" },
];
const O = 'stroke="#1b1e28" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"', W = (d, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="512" height="512"><defs>${d}</defs>${b}</svg>`;
const lg = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const star = (cx, cy, R, r, n = 5) => "M" + Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; return (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1) }).join("L") + "Z";
export const ITEMS = {
  zirka: { n: "Зірка каскадера", svg: W(lg("a", "#fff3a0", "#ffc933", "#f08c00") + lg("b", "#7fe9ff", "#3aa0ff", "#5b3cc4"), `<path d="M30 74Q4 128 34 186M226 74q26 54-4 112" fill="none" stroke="#4cc9f0" stroke-width="12" stroke-linecap="round"/><path d="${star(128, 132, 108, 50)}" fill="url(#a)" ${O}/><circle cx="128" cy="136" r="40" fill="url(#b)" ${O}/><circle cx="128" cy="136" r="15" fill="#fff" ${O}/><path d="M128 100v14M128 158v14M92 136h14M150 136h14" ${O}/><path d="M112 62l10-24" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`) },
  pruzhyna: { n: "Золота пружина", svg: W(lg("a", "#fff6c2", "#ffd043", "#d98200"), `<rect x="70" y="18" width="116" height="26" rx="10" fill="#8f7bff" ${O}/><rect x="70" y="212" width="116" height="26" rx="10" fill="#8f7bff" ${O}/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${70} ${72 + i * 30}Q128 ${36 + i * 30} 186 ${58 + i * 30}" fill="none" stroke="#1b1e28" stroke-width="30" stroke-linecap="round"/><path d="M${70} ${72 + i * 30}Q128 ${36 + i * 30} 186 ${58 + i * 30}" fill="none" stroke="url(#a)" stroke-width="18" stroke-linecap="round"/>`).join("") + `<path d="M212 60l8-20 8 20 20 8-20 8-8 20-8-20-20-8z" fill="#fff"/>`) },
  kubok: { n: "Кубок печер і петель", svg: W(lg("a", "#e9fbff", "#7fd9ff", "#3a86d8") + lg("b", "#ffe066", "#ffb703", "#d97900"), `<path d="M66 60H26q0 62 54 70M190 60h40q0 62-54 70" fill="none" ${O.replace('width="7"', 'width="22"')}/><path d="M66 60H26q0 62 54 70M190 60h40q0 62-54 70" fill="none" stroke="#ffb703" stroke-width="9" stroke-linecap="round"/><path d="M62 30h132q4 116-66 132Q58 146 62 30z" fill="url(#a)" ${O}/><circle cx="128" cy="86" r="34" fill="none" stroke="#1b1e28" stroke-width="16"/><circle cx="128" cy="86" r="34" fill="none" stroke="url(#b)" stroke-width="8"/><path d="M112 162h32l8 34h-48z" fill="url(#b)" ${O}/><rect x="74" y="196" width="108" height="34" rx="10" fill="#5a4fcf" ${O}/><path d="M80 46q0 44 14 70" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`) },
};
/* три виклики на трасу, показуємо по одному */
const C = [
  [{ t: "зроби хоча б 1 сальто", f: (S) => S.st.flip >= 1 }, { t: "проїдь на дибах понад 1 секунду", f: (S) => S.st.wheel >= 1 }, { t: "зроби довгий політ", f: (S) => S.st.fly >= 1 }],
  [{ t: "набери 600 очок за трюки", f: (S) => S.tp >= 600 }, { t: "зроби комбо ×3", f: (S) => S.st.combo >= 3 }, { t: "зроби 2 сальто за заїзд", f: (S) => S.st.flip >= 2 }],
  [{ t: "здобудь золоту медаль", f: (S, g) => g }, { t: "фінішуй без падінь і з трюком", f: (S) => !S.falls && S.tp > 0 }, { t: "тримай диби 3 секунди", f: (S) => (S.st.wheelT || 0) >= 3 }],
];
export function contracts(def, i, gold) { return C.map((row, k) => { const c = row[((i || 0) + k) % 3]; return { t: c.t, f: (S) => c.f(S, gold) } }) }
