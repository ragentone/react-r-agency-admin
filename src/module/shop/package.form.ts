import type { IShopPackageForm, IShopPackages, IShopPackagesForm } from './package.types';

let counter = 0;
const nextKey = () => `package-${++counter}`;

export const toPackagesForm = (packages?: IShopPackages): IShopPackagesForm => ({
  features: packages?.features ?? [],
  list: (packages?.list ?? []).map(item => ({
    ...item,
    key: item.id ?? nextKey(),
    price: item.price === null ? '' : (item.price / 100).toFixed(2).replace('.', ','),
  })),
});

/** null if a price is not a number. */
export const toPackages = (
  form: IShopPackagesForm,
  parse: (text: string) => number | null | undefined
): IShopPackages | null => {
  const list = form.list.map(({ key, ...item }) => {
    void key;
    return { ...item, price: item.priceMode === 'on_request' ? null : parse(item.price) };
  });
  if (list.some(item => item.price === undefined)) return null;
  return { features: form.features, list: list as IShopPackages['list'] };
};

export const addPackage = (form: IShopPackagesForm, name: string): IShopPackagesForm => ({
  ...form,
  list: [
    ...form.list,
    {
      key: nextKey(),
      name,
      price: '',
      priceMode: 'fixed',
      deliveryTime: '',
      recommended: false,
      values: form.features.map(() => null),
    },
  ],
});

export const changePackage = (
  form: IShopPackagesForm,
  key: string,
  change: Partial<IShopPackageForm>
): IShopPackagesForm => ({
  ...form,
  list: form.list.map(item => {
    if (item.key === key) return { ...item, ...change };
    // Only one package can be recommended.
    return change.recommended ? { ...item, recommended: false } : item;
  }),
});

export const removePackage = (form: IShopPackagesForm, key: string): IShopPackagesForm => {
  const list = form.list.filter(item => item.key !== key);
  return { features: list.length ? form.features : [], list };
};

export const addFeature = (form: IShopPackagesForm): IShopPackagesForm => ({
  features: [...form.features, ''],
  list: form.list.map(item => ({ ...item, values: [...item.values, null] })),
});

export const renameFeature = (
  form: IShopPackagesForm,
  index: number,
  label: string
): IShopPackagesForm => ({
  ...form,
  features: form.features.map((old, i) => (i === index ? label : old)),
});

export const removeFeature = (form: IShopPackagesForm, index: number): IShopPackagesForm => ({
  features: form.features.filter((_, i) => i !== index),
  list: form.list.map(item => ({ ...item, values: item.values.filter((_, i) => i !== index) })),
});
