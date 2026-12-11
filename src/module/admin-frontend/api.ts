import { parse } from 'graphql';
import { getMeshClient } from 'r-agency-mesh-client-v1/release';

/** A frontend instance: `key` is its domain, `*` the default instance. */
export interface IAdminBrand {
  key: string;
  name: string;
  active: boolean;
  logoUrl: string | null;
  /** Text with `{{i18n:key}}` tokens; empty = the frontend default. */
  title: string;
  subtitle: string;
  maintenance: boolean;
  /** Text with `{{i18n:key}}` tokens; empty = the frontend default text. */
  maintenanceText: string;
  /** Expected end (ISO 8601), null = unknown. */
  maintenanceUntil: string | null;
}

export type BrandResult = { ok: true; brand: IAdminBrand } | { ok: false; error: string };
export type InstancesResult = { ok: true; instances: IAdminBrand[] } | { ok: false; error: string };
export type CreateResult =
  { ok: true; brand: IAdminBrand; instances: IAdminBrand[] } | { ok: false; error: string };

interface IRaw {
  success?: boolean;
  error?: string | null;
  brand?: IAdminBrand | null;
  instances?: IAdminBrand[] | null;
}

const FIELDS = 'success error field brand instances';
const InstancesQuery = parse(`query AdminBrandInstances { adminBrandInstances { ${FIELDS} } }`);
const GetQuery = parse(`
  query AdminBrandGet($key: String!) { adminBrandGet(key: $key) { ${FIELDS} } }
`);
const SaveMutation = parse(`
  mutation AdminBrandSave(
    $key: String!, $name: String, $active: Boolean, $title: String, $subtitle: String,
    $maintenance: Boolean, $maintenanceText: String, $maintenanceUntil: String
  ) {
    adminBrandSave(
      key: $key, name: $name, active: $active, title: $title, subtitle: $subtitle,
      maintenance: $maintenance, maintenanceText: $maintenanceText, maintenanceUntil: $maintenanceUntil
    ) { ${FIELDS} }
  }
`);
const LogoMutation = parse(`
  mutation AdminBrandLogoUpload($key: String!, $file: [Upload]!) {
    adminBrandLogoUpload(key: $key, file: $file) { ${FIELDS} }
  }
`);
const CreateMutation = parse(`
  mutation AdminBrandInstanceCreate($key: String!, $name: String) {
    adminBrandInstanceCreate(key: $key, name: $name) { ${FIELDS} }
  }
`);
const RemoveMutation = parse(`
  mutation AdminBrandInstanceRemove($key: String!) {
    adminBrandInstanceRemove(key: $key) { ${FIELDS} }
  }
`);

const client = () => getMeshClient().graphql();

const call = async (
  operation: 'query' | 'mutate',
  doc: unknown,
  field: string,
  variables?: Record<string, unknown>
): Promise<{ raw: IRaw | null; error: string | null }> => {
  try {
    const response = (
      operation === 'query'
        ? await client().query({ query: doc as never, variables, fetchPolicy: 'no-cache' })
        : await client().mutate({ mutation: doc as never, variables })
    ) as { data?: Record<string, IRaw | null> };
    const raw = response.data?.[field] ?? null;
    return raw?.success ? { raw, error: null } : { raw: null, error: raw?.error ?? 'unknown' };
  } catch (error) {
    console.warn('[admin-frontend]', (error as Error)?.message);
    return { raw: null, error: 'network' };
  }
};

const one = async (...args: Parameters<typeof call>): Promise<BrandResult> => {
  const { raw, error } = await call(...args);
  return raw?.brand ? { ok: true, brand: raw.brand } : { ok: false, error: error ?? 'unknown' };
};

const many = async (...args: Parameters<typeof call>): Promise<InstancesResult> => {
  const { raw, error } = await call(...args);
  return raw?.instances
    ? { ok: true, instances: raw.instances }
    : { ok: false, error: error ?? 'unknown' };
};

/** Admin only (`admin:user`, checked in the runtime `shared/brand`). */
export const AdminBrandApi = {
  list: () => many('query', InstancesQuery, 'adminBrandInstances'),
  get: (key: string) => one('query', GetQuery, 'adminBrandGet', { key }),
  save: (
    key: string,
    values: Partial<Omit<IAdminBrand, 'key' | 'logoUrl' | 'maintenanceUntil'>> & {
      /** ISO 8601, empty string = no end. */
      maintenanceUntil?: string;
    }
  ) => one('mutate', SaveMutation, 'adminBrandSave', { key, ...values }),
  uploadLogo: (key: string, file: File) =>
    one('mutate', LogoMutation, 'adminBrandLogoUpload', { key, file: [file] }),
  create: async (key: string, name: string): Promise<CreateResult> => {
    const { raw, error } = await call('mutate', CreateMutation, 'adminBrandInstanceCreate', {
      key,
      name,
    });
    return raw?.brand && raw.instances
      ? { ok: true, brand: raw.brand, instances: raw.instances }
      : { ok: false, error: error ?? 'unknown' };
  },
  remove: (key: string) => many('mutate', RemoveMutation, 'adminBrandInstanceRemove', { key }),
};
