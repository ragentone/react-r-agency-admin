/** Customer mail text of the shop: one row per mail key and language (`adminShopMail<Name>`). */
export interface IShopMailRow {
  key: string;
  locale: string;
  customized: boolean;
}

/** The mail text that is open in the editor. */
export interface IShopMailTarget {
  key: string;
  locale: string;
}

/** Editable part of a mail text. `html` is the editor's HTML. */
export interface IShopMailDraft {
  subject: string;
  preheader: string;
  html: string;
}

export interface IShopMailDetail extends IShopMailDraft {
  key: string;
  locale: string;
  customized: boolean;
  placeholders: string[];
}

export interface IShopMailPreview {
  subject: string;
  preheader: string;
  html: string;
}
