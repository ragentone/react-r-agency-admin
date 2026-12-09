import { parse } from 'graphql';

/*
 * Dynamic pages (runtime apps/site-page): parsed here instead of `graphql()` from codegen –
 * an operation codegen hasn't seen yet (Vite not restarted) would be an empty object and
 * break the request.
 */

/** `admin:user` only – every page (drafts too) without content. */
export const AdminPageListQuery = parse(`
  query AdminPageList {
    adminPageList {
      success
      pages
    }
  }
`);

/** `admin:user` only – one page incl. content. */
export const AdminPageGetQuery = parse(`
  query AdminPageGet($id: ID!) {
    adminPageGet(id: $id) {
      success
      page
    }
  }
`);

export const AdminPageCreateMutation = parse(`
  mutation AdminPageCreate($values: JSON!) {
    adminPageCreate(values: $values) {
      success
      page
    }
  }
`);

export const AdminPageUpdateMutation = parse(`
  mutation AdminPageUpdate($id: ID!, $values: JSON!) {
    adminPageUpdate(id: $id, values: $values) {
      success
      page
    }
  }
`);

export const AdminPageDeleteMutation = parse(`
  mutation AdminPageDelete($id: ID!) {
    adminPageDelete(id: $id) {
      success
    }
  }
`);

/** Public – published pages of the main menu group. */
export const SitePageMenuQuery = parse(`
  query SitePageMenu {
    sitePageMenu {
      success
      items
    }
  }
`);

/** Public – published pages; drafts only for `admin:user` (preview). */
export const SitePageGetQuery = parse(`
  query SitePageGet($slug: String!) {
    sitePageGet(slug: $slug) {
      success
      page
    }
  }
`);

/** Drops unsaved uploads – the server only deletes images no page uses. */
export const AdminPageImageDiscardMutation = parse(`
  mutation AdminPageImageDiscard($urls: [String]!) {
    adminPageImageDiscard(urls: $urls) {
      success
      removed
    }
  }
`);

/** Heartbeat of an open editor – keeps its unsaved uploads, `missing` = already gone. */
export const AdminPageImageKeepMutation = parse(`
  mutation AdminPageImageKeep($urls: [String]!) {
    adminPageImageKeep(urls: $urls) {
      success
      missing
    }
  }
`);

/** `admin:user` only – one image for a block, returns its url. */
export const AdminPageImageUploadMutation = parse(`
  mutation AdminPageImageUpload($file: [Upload]!) {
    adminPageImageUpload(file: $file) {
      success
      url
    }
  }
`);

/** `admin:user` only – one file for the downloads block, returns its url. */
export const AdminPageFileUploadMutation = parse(`
  mutation AdminPageFileUpload($file: [Upload]!) {
    adminPageFileUpload(file: $file) {
      success
      url
    }
  }
`);

/** Display mode only (`route` / `fullscreen`) – read before the page is rendered. */
export const SitePageDisplayModeQuery = parse(`
  query SitePageDisplayMode($slug: String!) {
    sitePageDisplayMode(slug: $slug) {
      success
      displayMode
    }
  }
`);
