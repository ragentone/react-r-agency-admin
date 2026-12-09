/** Document kit components and their props (mirrors runtime src/shared/documents/templates/kit/kit.index.ts). */
export const DOC_KIT: { name: string; props: string[]; void?: boolean; info: string }[] = [
  { name: 'DocumentLayout', props: ['title'], info: 'A4-Seite mit Titel; muss die äußerste Komponente sein' },
  { name: 'DocHeader', props: ['company', 'logo'], void: true, info: 'Absender oben: Firmenname und Logo' },
  { name: 'DocAddress', props: ['lines'], void: true, info: 'Empfänger, eine Zeile je Eintrag' },
  { name: 'DocMeta', props: ['rows'], void: true, info: 'Nummer, Datum usw. als Bezeichnung und Wert' },
  { name: 'DocItems', props: ['items', 'labels'], void: true, info: 'Positionen mit Menge, Einzelpreis und Betrag' },
  { name: 'DocLines', props: ['items', 'labels'], void: true, info: 'Positionen nur mit Text und Menge (Lieferschein)' },
  { name: 'DocTotals', props: ['rows'], void: true, info: 'Summen unter den Positionen, letzte Zeile fett' },
  { name: 'DocText', props: [], info: 'Freier Textabsatz' },
  { name: 'DocNote', props: [], info: 'Grauer Hinweis, z. B. Zahlungsziel' },
  { name: 'DocSignature', props: ['name'], void: true, info: 'Unterschriftslinie mit Name' },
  { name: 'DocFooter', props: ['lines'], void: true, info: 'Fußzeile am Seitenende mit Seitenzahl' },
];

/** Which placeholder fits which prop, suggested first after `prop={`. */
export const PROP_VALUES: Record<string, string[]> = {
  title: ['title'],
  company: ['company'],
  lines: ['customer', 'footer'],
  rows: ['meta', 'totals'],
  items: ['items'],
  labels: ['labels'],
  name: ['signer'],
};

/** What each placeholder of the shop snapshot holds (runtime document.data.ts). */
export const PLACEHOLDER_INFO: Record<string, string> = {
  title: 'Titel des Dokuments, z. B. Rechnung',
  company: 'Name des Absenders',
  customer: 'Adresszeilen des Empfängers',
  meta: 'Kopfdaten (Bezeichnung und Wert); Zeilen mit Schalter fallen weg, wenn er aus ist',
  items: 'Positionen (text, qty, price, total)',
  labels: 'Spaltentitel der Positionen',
  totals: 'Summenzeilen (label, amount)',
  note: 'Hinweistext',
  footer: 'Zeilen der Fußzeile',
  signer: 'Name unter der Unterschrift',
  settings: 'Einstellungen des Dokuments, z. B. settings.showNote',
};

/** Filters callable in templates (mirrors runtime jsx.filters.ts, documentFilters). */
export const FILTERS = [
  { name: 'money', info: 'Betrag in Euro, z. B. money(1234.5)' },
  { name: 'date', info: 'Datum in der Sprache des Dokuments, z. B. date(value)' },
  { name: 'count', info: 'Anzahl eines Arrays, z. B. count(items)' },
];
