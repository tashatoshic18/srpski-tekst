/** Ćirilica u latinicu (ЉУБА -> LJUBA, Љуба -> Ljuba). */
export declare function uLatinicu(tekst: string | null | undefined): string;
/** Latinica u ćirilicu; delovi u <<...>> i strane reči (q, w, x, y) ostaju latinicom. */
export declare function uCirilicu(tekst: string | null | undefined): string;
/** Oblik reči uz broj: oblik(2, 'dan', 'dana', 'dana') -> 'dana'. */
export declare function oblik(n: number, jedan: string, dva: string, pet: string): string;
/** Broj i reč: brojSaRecju(3, 'poruka', 'poruke', 'poruka') -> '3 poruke'. */
export declare function brojSaRecju(n: number, jedan: string, dva: string, pet: string): string;
export type StilDatuma = 'kratki' | 'dugi' | 'dugi-genitiv' | 'sa-danom';
/** Datum na srpskom: '28.11.2026.', '28. novembar 2026.', 'subota, 28. novembar 2026.' */
export declare function datum(d: Date | string | number, stil?: StilDatuma, opcije?: { cirilica?: boolean }): string;
/** Bez dijakritika: 'Đorđe Čolić' -> 'Djordje Colic'. */
export declare function bezKvacica(tekst: string | null | undefined): string;
/** Slug za URL: 'Šta je novo?' -> 'sta-je-novo'. */
export declare function slug(tekst: string | null | undefined): string;
/** Da li tekst sadrži ćirilicu. */
export declare function jeCirilica(tekst: string | null | undefined): boolean;
export declare const MESECI: readonly string[];
export declare const MESECI_GENITIV: readonly string[];
export declare const DANI: readonly string[];
