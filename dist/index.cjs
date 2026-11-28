// srpski-tekst: mali alati za tekst na srpskom jeziku. Bez zavisnosti. MIT licenca.
// ćirilica <-> latinica, oblik reči uz broj (1 dan, 2 dana, 5 dana), datumi na srpskom, slug za URL.

const CIR = 'абвгдђежзијклљмнњопрстћуфхцчџшАБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ';
const LAT = ['a', 'b', 'v', 'g', 'd', 'đ', 'e', 'ž', 'z', 'i', 'j', 'k', 'l', 'lj', 'm', 'n', 'nj', 'o', 'p', 'r', 's', 't', 'ć', 'u', 'f', 'h', 'c', 'č', 'dž', 'š',
  'A', 'B', 'V', 'G', 'D', 'Đ', 'E', 'Ž', 'Z', 'I', 'J', 'K', 'L', 'Lj', 'M', 'N', 'Nj', 'O', 'P', 'R', 'S', 'T', 'Ć', 'U', 'F', 'H', 'C', 'Č', 'Dž', 'Š'];
const C2L = Object.fromEntries([...CIR].map((c, i) => [c, LAT[i]]));
const L2C = Object.fromEntries(LAT.map((l, i) => [l, [...CIR][i]]));

/**
 * Ćirilica u latinicu. Ostali znakovi ostaju isti.
 * Reč napisana SVIM VELIKIM slovima dobija LJ, NJ, DŽ (ЉУБА -> LJUBA), a inače Lj, Nj, Dž (Љуба -> Ljuba).
 */
function uLatinicu(tekst) {
  const s = String(tekst ?? '');
  return s.replace(/[Ѐ-ӿ]+/g, rec => {
    const svaVelika = rec.length > 1 && rec === rec.toUpperCase();
    return [...rec].map(ch => {
      const l = C2L[ch] ?? ch;
      return svaVelika ? l.toUpperCase() : l;
    }).join('');
  });
}

// Reči u kojima lj, nj, dž NISU jedno slovo (granica prefiksa ili pozajmljenica): ostaju dva ćirilična slova.
const NIJE_DIGRAF = [
  'nadž', 'podž', 'odž', 'predž',                         // nadživeti, podžanr, odžaliti, predželudac
  'injek', 'konjug', 'konjunk', 'konjunkt', 'vanjez', 'tanjug'   // injekcija, konjugacija, konjunkcija, vanjezički, Tanjug
];

/**
 * Latinica u ćirilicu. Lj, nj, dž postaju jedno slovo (Љ, Њ, Џ), osim u poznatim izuzecima (nadživeti, injekcija, konjugacija).
 * Delovi u <<dvostrukim zagradama>> se ne menjaju (za imena firmi, adrese, kod).
 */
function uCirilicu(tekst) {
  const s = String(tekst ?? '');
  return s.split(/(<<[\s\S]*?>>)/).map(deo => {
    if (deo.startsWith('<<') && deo.endsWith('>>')) return deo.slice(2, -2);
    return deo.replace(/[A-Za-zČčĆćĐđŠšŽž]+/g, rec => {
      if (/[qwxyQWXY]/.test(rec) || /^(https?|www)/i.test(rec)) return rec; // strane reči i adrese ostaju latinicom
      const mala = rec.toLowerCase();
      const izuzetak = NIJE_DIGRAF.some(p => mala.includes(p));
      let out = '';
      for (let i = 0; i < rec.length; ) {
        const dva = rec.slice(i, i + 2);
        const dvaMala = dva.toLowerCase();
        if (!izuzetak && (dvaMala === 'lj' || dvaMala === 'nj' || dvaMala === 'dž')) {
          const c = L2C[dvaMala];
          out += dva[0] === dva[0].toUpperCase() ? c.toUpperCase() : c;
          i += 2; continue;
        }
        const ch = rec[i];
        const c = L2C[ch.toLowerCase()];
        out += c ? (ch === ch.toLowerCase() ? c : c.toUpperCase()) : ch;
        i += 1;
      }
      return out;
    });
  }).join('');
}

/**
 * Oblik reči uz broj, po pravilima srpskog jezika.
 * oblik(1, 'dan', 'dana', 'dana') -> 'dan'; 2 -> 'dana'; 5 -> 'dana'; 21 -> 'dan'; 12 -> 'dana'
 * oblik(3, 'poruka', 'poruke', 'poruka') -> 'poruke'
 * @param {number} n
 * @param {string} jedan  oblik za 1, 21, 31... (ali ne 11)
 * @param {string} dva    oblik za 2-4, 22-24... (ali ne 12-14)
 * @param {string} pet    oblik za 0, 5-20, 25-30...
 */
function oblik(n, jedan, dva, pet) {
  const a = Math.abs(Math.trunc(Number(n)));
  if (!Number.isFinite(a)) return pet;
  const d = a % 100, j = a % 10;
  if (d >= 11 && d <= 14) return pet;
  if (j === 1) return jedan;
  if (j >= 2 && j <= 4) return dva;
  return pet;
}

/** Broj i reč zajedno: brojSaRecju(3, 'poruka', 'poruke', 'poruka') -> '3 poruke'. */
function brojSaRecju(n, jedan, dva, pet) {
  return `${n} ${oblik(n, jedan, dva, pet)}`;
}

const MESECI = ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'];
const MESECI_GENITIV = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
const DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];

function uDatum(d) {
  if (d instanceof Date) return d;
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd); }
  return new Date(d);
}

/**
 * Datum na srpskom.
 * datum('2026-11-28')                       -> '28.11.2026.'
 * datum('2026-11-28', 'dugi')               -> '28. novembar 2026.'
 * datum('2026-11-28', 'dugi-genitiv')       -> '28. novembra 2026.'
 * datum('2026-11-28', 'sa-danom')           -> 'subota, 28. novembar 2026.'
 * datum('2026-11-28', 'kratki', { cirilica: true }) -> '28.11.2026.'
 * @param {Date|string|number} d
 * @param {'kratki'|'dugi'|'dugi-genitiv'|'sa-danom'} [stil]
 * @param {{ cirilica?: boolean }} [opcije]
 */
function datum(d, stil = 'kratki', opcije = {}) {
  const x = uDatum(d);
  if (Number.isNaN(x.getTime())) return '';
  const dan = x.getDate(), m = x.getMonth(), g = x.getFullYear();
  let out;
  if (stil === 'dugi') out = `${dan}. ${MESECI[m]} ${g}.`;
  else if (stil === 'dugi-genitiv') out = `${dan}. ${MESECI_GENITIV[m]} ${g}.`;
  else if (stil === 'sa-danom') out = `${DANI[x.getDay()]}, ${dan}. ${MESECI[m]} ${g}.`;
  else out = `${String(dan).padStart(2, '0')}.${String(m + 1).padStart(2, '0')}.${g}.`;
  return opcije.cirilica ? uCirilicu(out) : out;
}

/**
 * Tekst bez dijakritika: č ć -> c, š -> s, ž -> z, đ -> dj. Ćirilica se prvo prebaci u latinicu.
 * bezKvacica('Đorđe Čolić') -> 'Djordje Colic'
 */
function bezKvacica(tekst) {
  return uLatinicu(tekst)
    .replace(/Đ/g, 'Dj').replace(/đ/g, 'dj')
    .replace(/[ČĆ]/g, 'C').replace(/[čć]/g, 'c')
    .replace(/Š/g, 'S').replace(/š/g, 's')
    .replace(/Ž/g, 'Z').replace(/ž/g, 'z');
}

/**
 * Slug za URL: slug('Šta je novo u Čačku? Ђурђевдан!') -> 'sta-je-novo-u-cacku-djurdjevdan'
 */
function slug(tekst) {
  return bezKvacica(tekst)
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Da li tekst sadrži ćirilicu. */
function jeCirilica(tekst) {
  return /[Ѐ-ӿ]/.test(String(tekst ?? ''));
}

module.exports = { uLatinicu, uCirilicu, oblik, brojSaRecju, MESECI, MESECI_GENITIV, DANI, datum, bezKvacica, slug, jeCirilica };
