/**
 * Main languages per country (ISO 3166-1 alpha-2 : ISO 639-1). The first language is the main one.
 * Entries are separated by spaces, languages by commas. Names come from `Intl.DisplayNames`.
 */
const DATA = `
AD:ca AE:ar,en AF:ps,fa AG:en AI:en AL:sq AM:hy AO:pt AQ:en AR:es AS:en AT:de AU:en AW:nl,es AX:sv AZ:az
BA:bs,hr,sr BB:en BD:bn BE:nl,fr,de BF:fr BG:bg BH:ar,en BI:rn,fr BJ:fr BL:fr BM:en BN:ms,en BO:es,qu,ay BQ:nl,en
BR:pt BS:en BT:dz BV:no BW:en,tn BY:be,ru BZ:en,es CA:en,fr CC:en CD:fr,ln,sw CF:fr,sg CG:fr,ln CH:de,fr,it,rm
CI:fr CK:en CL:es CM:fr,en CN:zh CO:es CR:es CU:es CV:pt CW:nl,en,es CX:en CY:el,tr CZ:cs DE:de DJ:fr,ar DK:da
DM:en DO:es DZ:ar,fr EC:es,qu EE:et EG:ar EH:ar ER:ti,ar,en ES:es,ca,eu,gl ET:am,om FI:fi,sv FJ:en,hi FK:en
FM:en FO:fo,da FR:fr GA:fr GB:en,cy,gd GD:en GE:ka GF:fr GG:en,fr GH:en GI:en GL:kl,da GM:en GN:fr GP:fr
GQ:es,fr,pt GR:el GS:en GT:es GU:en GW:pt GY:en HK:zh,en HM:en HN:es HR:hr HT:fr,ht HU:hu ID:id IE:ga,en
IL:he,ar IM:en,gv IN:hi,en,bn,ta,te,mr IO:en IQ:ar,ku IR:fa IS:is IT:it JE:en,fr JM:en JO:ar JP:ja KE:sw,en
KG:ky,ru KH:km KI:en KM:ar,fr KN:en KP:ko KR:ko KW:ar KY:en KZ:kk,ru LA:lo LB:ar,fr LC:en LI:de LK:si,ta,en
LR:en LS:st,en LT:lt LU:lb,fr,de LV:lv LY:ar MA:ar,fr MC:fr MD:ro,ru ME:sr MF:fr MG:mg,fr MH:en MK:mk,sq ML:fr
MM:my MN:mn MO:zh,pt MP:en MQ:fr MR:ar,fr MS:en MT:mt,en MU:en,fr MV:dv MW:en,ny MX:es MY:ms,en,zh MZ:pt
NA:en,af,de NC:fr NE:fr NF:en NG:en,ha,yo,ig NI:es NL:nl NO:no NP:ne NR:en NU:en NZ:en,mi OM:ar PA:es PE:es,qu
PF:fr PG:en PH:en,tl PK:ur,en PL:pl PM:fr PN:en PR:es,en PS:ar PT:pt PW:en PY:es,gn QA:ar RE:fr RO:ro RS:sr
RU:ru RW:rw,fr,en SA:ar SB:en SC:fr,en SD:ar,en SE:sv SG:en,ms,zh,ta SH:en SI:sl SJ:no SK:sk SL:en SM:it SN:fr,wo
SO:so,ar SR:nl SS:en ST:pt SV:es SX:nl,en SY:ar SZ:en,ss TC:en TD:fr,ar TF:fr TG:fr TH:th TJ:tg,ru TK:en TL:pt
TM:tk,ru TN:ar,fr TO:en,to TR:tr TT:en TV:en TW:zh TZ:sw,en UA:uk UG:en,sw UM:en US:en,es UY:es UZ:uz,ru
VA:it,la VC:en VE:es VG:en VI:en VN:vi VU:fr,en,bi WF:fr WS:en,sm YE:ar YT:fr ZA:en,af,zu,xh ZM:en ZW:en,sn,nd
`;

export interface ICountry {
  code: string;
  languages: string[];
}

export const COUNTRIES: ICountry[] = DATA.trim()
  .split(/\s+/)
  .map(entry => {
    const [code, languages] = entry.split(':');
    return { code, languages: languages.split(',') };
  });

/** Country name in the given UI language, e.g. `Schweiz`; falls back to the code. */
export const countryNameOf = (code: string, locale: string): string => {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
};
