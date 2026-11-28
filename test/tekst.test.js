import { test } from 'node:test';
import assert from 'node:assert/strict';
import { uLatinicu, uCirilicu, oblik, brojSaRecju, datum, bezKvacica, slug, jeCirilica } from '../src/index.js';

test('ćirilica u latinicu', () => {
  assert.equal(uLatinicu('Љубица и Џон, Њујорк'), 'Ljubica i Džon, Njujork');
  assert.equal(uLatinicu('ЉУБА ЏЕП'), 'LJUBA DŽEP');
  assert.equal(uLatinicu('Ђорђе Ћирић, чаша, шума, жена'), 'Đorđe Ćirić, čaša, šuma, žena');
  assert.equal(uLatinicu('Već latinica 123!'), 'Već latinica 123!');
  assert.equal(uLatinicu(null), '');
});

test('latinica u ćirilicu', () => {
  assert.equal(uCirilicu('Ljubica i Džon, Njujork'), 'Љубица и Џон, Њујорк');
  assert.equal(uCirilicu('LJUBA'), 'ЉУБА');
  assert.equal(uCirilicu('Đorđe Ćirić, čaša'), 'Ђорђе Ћирић, чаша');
  assert.equal(uCirilicu('nadživeti podžanr odžaliti'), 'надживети поджанр оджалити');
  assert.equal(uCirilicu('injekcija konjugacija'), 'инјекција конјугација');
  assert.equal(uCirilicu('konj ljubav'), 'коњ љубав');
});

test('latinica u ćirilicu: zaštićeni delovi i strane reči', () => {
  assert.equal(uCirilicu('Firma <<Brands Ignited>> iz Beograda'), 'Фирма Brands Ignited из Београда');
  assert.equal(uCirilicu('Pogledaj www sajt i WhatsApp'), 'Погледај www сајт и WhatsApp');
  assert.equal(uCirilicu('https link'), 'https линк');
});

test('oblik reči uz broj', () => {
  const d = n => oblik(n, 'dan', 'dana', 'dana');
  const p = n => oblik(n, 'poruka', 'poruke', 'poruka');
  assert.equal(d(1), 'dan'); assert.equal(d(21), 'dan'); assert.equal(d(101), 'dan');
  assert.equal(d(11), 'dana'); assert.equal(d(111), 'dana');
  assert.equal(p(2), 'poruke'); assert.equal(p(4), 'poruke'); assert.equal(p(23), 'poruke');
  assert.equal(p(12), 'poruka'); assert.equal(p(14), 'poruka'); assert.equal(p(5), 'poruka'); assert.equal(p(0), 'poruka');
  assert.equal(p(-3), 'poruke');
  assert.equal(brojSaRecju(3, 'klijent', 'klijenta', 'klijenata'), '3 klijenta');
  assert.equal(brojSaRecju(15, 'klijent', 'klijenta', 'klijenata'), '15 klijenata');
});

test('datum', () => {
  assert.equal(datum('2026-11-28'), '28.11.2026.');
  assert.equal(datum('2026-03-05'), '05.03.2026.');
  assert.equal(datum('2026-11-28', 'dugi'), '28. novembar 2026.');
  assert.equal(datum('2026-11-28', 'dugi-genitiv'), '28. novembra 2026.');
  assert.equal(datum('2026-11-28', 'sa-danom'), 'subota, 28. novembar 2026.');
  assert.equal(datum('2026-11-28', 'sa-danom', { cirilica: true }), 'субота, 28. новембар 2026.');
  assert.equal(datum(new Date(2026, 0, 1), 'dugi-genitiv'), '1. januara 2026.');
  assert.equal(datum('nije datum'), '');
});

test('bez kvačica i slug', () => {
  assert.equal(bezKvacica('Đorđe Čolić, šuma, žena'), 'Djordje Colic, suma, zena');
  assert.equal(bezKvacica('Ђорђе'), 'Djordje');
  assert.equal(slug('Šta je novo u Čačku? Ђурђевдан!'), 'sta-je-novo-u-cacku-djurdjevdan');
  assert.equal(slug('  --Zdravo   svete--  '), 'zdravo-svete');
});

test('jeCirilica', () => {
  assert.equal(jeCirilica('Ана'), true);
  assert.equal(jeCirilica('Ana'), false);
});
