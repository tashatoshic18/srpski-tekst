# srpski-tekst

Mali alati za tekst na srpskom jeziku, bez zavisnosti.

- **ćirilica ↔ latinica**, sa izuzecima koje većina alata greši (`nadživeti` → `надживети`, a ne `наџивети`; `injekcija` → `инјекција`)
- **oblik reči uz broj**: 1 dan, 2 dana, 5 dana, 21 dan, 12 dana
- **datumi na srpskom**: `28.11.2026.`, `28. novembar 2026.`, `subota, 28. novembar 2026.`
- **bez kvačica i slug za URL**: `Đorđe Čolić` → `Djordje Colic`, `Šta je novo?` → `sta-je-novo`

## Instalacija

```bash
npm install srpski-tekst
```

## Upotreba

```js
import { uLatinicu, uCirilicu, oblik, brojSaRecju, datum, slug } from 'srpski-tekst';

uLatinicu('Љубица из Њујорка');        // 'Ljubica iz Njujorka'
uLatinicu('ЉУБА');                     // 'LJUBA'
uCirilicu('Ljubica, nadživeti, konj'); // 'Љубица, надживети, коњ'
uCirilicu('Firma <<Brands Ignited>>'); // 'Фирма Brands Ignited'  (<<...>> ostaje kako jeste)

oblik(1, 'dan', 'dana', 'dana');       // 'dan'
brojSaRecju(3, 'poruka', 'poruke', 'poruka');        // '3 poruke'
brojSaRecju(15, 'klijent', 'klijenta', 'klijenata'); // '15 klijenata'

datum('2026-11-28');                   // '28.11.2026.'
datum('2026-11-28', 'dugi-genitiv');   // '28. novembra 2026.'
datum('2026-11-28', 'sa-danom', { cirilica: true }); // 'субота, 28. новембар 2026.'

slug('Šta je novo u Čačku? Ђурђевдан!'); // 'sta-je-novo-u-cacku-djurdjevdan'
```

CommonJS: `const { uLatinicu } = require('srpski-tekst');`

## Oblik reči uz broj

`oblik(n, jedan, dva, pet)` bira oblik po pravilu srpskog jezika:

| broj | oblik | primer |
|---|---|---|
| 1, 21, 31, 101... (ne 11) | `jedan` | 21 dan |
| 2-4, 22-24... (ne 12-14) | `dva` | 3 poruke |
| 0, 5-20, 25-30... | `pet` | 12 poruka |

## Latinica u ćirilicu

`lj`, `nj` i `dž` postaju jedno slovo (`љ`, `њ`, `џ`), osim u poznatim izuzecima: prefiksi `nad-`, `pod-`, `od-`, `pred-` ispred `ž` i reči `injekcija`, `konjugacija`, `konjunkcija`, `vanjezički`, `Tanjug`. Reči sa `q`, `w`, `x`, `y` i adrese (`https`, `www`) ostaju latinicom. Ako znate još neki izuzetak, pošaljite pull request sa testom.

Za vokativ imena (Milica → Milice) pogledajte paket [srpski-vokativ](https://github.com/tashatoshic18/srpski-vokativ).

---

## English

Small zero-dependency utilities for Serbian text: Cyrillic ↔ Latin transliteration (with the digraph exceptions most tools get wrong), Serbian plural form selection for numbers, Serbian date formatting and URL slugs. ESM + CommonJS, TypeScript types.

## Licenca / License

MIT
