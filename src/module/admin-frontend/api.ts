import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

export interface IAdminBrand {
  logoUrl: string | null;
  /** Text with `{{i18n:key}}` tokens; empty = the frontend default. */
  title: string;
  subtitle: string;
}

export type BrandResult = { ok: true; brand: IAdminBrand } | { ok: false; error: string };

interface IRaw {
  success?: boolean;
  error?: string | null;
  brand?: IAdminBrand | null;
}

const GetQuery = parse(`
  query AdminBrandGet {
    adminBrandGet { success error field brand }
  }
`);
const SaveMutation = parse(`
  mutation AdminBrandSave($title: String, $subtitle: String) {
    adminBrandSave(title: $title, subtitle: $subtitle) { success error field brand }
  }
`);
const LogoMutation = parse(`
  mutation AdminBrandLogoUpload($file: [Upload]!) {
    adminBrandLogoUpload(file: $file) { success error field brand }
  }
`);

const client = () => getMeshClient().graphql();

const run = async (
  operation: 'query' | 'mutate',
  doc: unknown,
  field: string,
  variables?: Record<string, unknown>
): Promise<BrandResult> => {
  try {
    const response = (
      operation === 'query'
        ? await client().query({ query: doc as never, variables, fetchPolicy: 'no-cache' })
        : await client().mutate({ mutation: doc as never, variables })
    ) as { data?: Record<string, IRaw | null> };
    const raw = response.data?.[field];
    if (!raw?.success || !raw.brand) return { ok: false, error: raw?.error ?? 'unknown' };
    return { ok: true, brand: raw.brand };
  } catch (error) {
    console.warn('[admin-frontend]', (error as Error)?.message);
    return { ok: false, error: 'network' };
  }
};

/** Admin only (`admin:user`, checked in the runtime `shared/brand`). */
export const AdminBrandApi = {
  get: () => run('query', GetQuery, 'adminBrandGet'),
  save: (values: { title?: string; subtitle?: string }) =>
    run('mutate', SaveMutation, 'adminBrandSave', values),
  uploadLogo: (file: File) => run('mutate', LogoMutation, 'adminBrandLogoUpload', { file: [file] }),
};
