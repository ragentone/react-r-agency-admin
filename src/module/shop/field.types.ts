export const SHOP_FIELD_TYPES = [
  'text',
  'textarea',
  'number',
  'select',
  'multiselect',
  'boolean',
  'date',
  'file',
] as const;
export type ShopFieldType = (typeof SHOP_FIELD_TYPES)[number];
export const SHOP_FIELD_USAGES = ['internal', 'display', 'customer'] as const;
export type ShopFieldUsage = (typeof SHOP_FIELD_USAGES)[number];
export const SHOP_SURCHARGE_MODES = ['once', 'per_unit'] as const;
export type ShopSurchargeMode = (typeof SHOP_SURCHARGE_MODES)[number];

export const SHOP_FIELD_LIMITS = {
  sets: 30,
  fields: 20,
  options: 20,
  itemSets: 5,
  name: 60,
  label: 80,
  help: 200,
  text: 2000,
} as const;

export interface IShopFieldOption {
  id?: string;
  label: string;
  /** Cents. */
  surcharge: number;
  surchargeMode: ShopSurchargeMode;
}

export interface IShopField {
  id?: string;
  label: string;
  help: string;
  type: ShopFieldType;
  usage: ShopFieldUsage;
  required: boolean;
  min: number | null;
  max: number | null;
  options: IShopFieldOption[];
}

export interface IShopFieldSet {
  id: string;
  name: string;
  fields: IShopField[];
}

/* Form state: numbers stay text while typing, `key` identifies unsaved entries. */
export type IShopOptionForm = Omit<IShopFieldOption, 'surcharge'> & {
  key: string;
  surcharge: string;
};
export type IShopFieldForm = Omit<IShopField, 'min' | 'max' | 'options'> & {
  key: string;
  min: string;
  max: string;
  options: IShopOptionForm[];
};
export interface IShopFieldSetForm {
  name: string;
  fields: IShopFieldForm[];
}
