/** Customer mail texts of the shop (`adminShopMail<Name>`). */
export interface IShopMailRow {
  key: string;
  customized: boolean;
}

/** Editable part of a mail text. `html` is the editor's HTML. */
export interface IShopMailDraft {
  subject: string;
  preheader: string;
  html: string;
}

export interface IShopMailDetail extends IShopMailDraft {
  key: string;
  customized: boolean;
  placeholders: string[];
}

export interface IShopMailPreview {
  subject: string;
  preheader: string;
  html: string;
}
