import { SHOP_COUNTRY_CODES } from './countries';

export interface IShopOption {
  value: string;
  label: string;
}

/** Languages the admin and the shop are translated into. */
export const SHOP_LANGUAGE_CODES = ['de', 'en', 'ru'];

const currencyCodes = (): string[] => {
  const supported = (Intl as unknown as { supportedValuesOf?: (key: string) => string[] })
    .supportedValuesOf;
  return supported ? supported('currency') : ['EUR', 'USD', 'GBP', 'CHF', 'RUB'];
};

const byLabel = (lang: string) => (a: IShopOption, b: IShopOption) =>
  a.label.localeCompare(b.label, lang);

export const countryOptions = (lang: string): IShopOption[] => {
  const names = new Intl.DisplayNames(lang, { type: 'region' });
  return SHOP_COUNTRY_CODES.map(code => ({ value: code, label: names.of(code) ?? code })).sort(
    byLabel(lang)
  );
};

export const languageOptions = (lang: string): IShopOption[] => {
  const names = new Intl.DisplayNames(lang, { type: 'language' });
  return SHOP_LANGUAGE_CODES.map(code => ({ value: code, label: names.of(code) ?? code })).sort(
    byLabel(lang)
  );
};

export const currencyOptions = (lang: string): IShopOption[] => {
  const names = new Intl.DisplayNames(lang, { type: 'currency' });
  return currencyCodes()
    .map(code => ({ value: code, label: `${names.of(code) ?? code} (${code})` }))
    .sort(byLabel(lang));
};
