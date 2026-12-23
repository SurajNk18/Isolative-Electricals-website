import { useEffect, useSyncExternalStore } from 'react';
import seed from '../../../backend/src/main/resources/site.json';
import { apiFetch, buildApiUrl } from '../services/apiClient';
import type { CategoryIntroData, ClientItem, EquipmentItem, ProjectItem, PublicProjectCategoryTab, ServiceCategoryKey, ServiceItem } from './companyData';

type Catalog = {
  CATEGORY_INTRO_CONFIG: Record<PublicProjectCategoryTab, CategoryIntroData>;
  CLIENTS_LIST: ClientItem[];
  EQUIPMENT_LIST: EquipmentItem[];
  PROJECTS_LIST: ProjectItem[];
  SERVICES_LIST: ServiceItem[];
  FILTER_TABS: { id: ServiceCategoryKey | 'all'; label: string; shortLabel: string }[];
};
export type Site = Omit<typeof seed, keyof Catalog> & Catalog;
export const defaults = seed as Site;
export interface Publication { revision: number; content: Site }
let current: Publication = {revision: -1, content: defaults};
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function usePublication() {
  return useSyncExternalStore(subscribe, () => current);
}
// Keep stored paths portable when the API lives on a separate origin.
const projected = new WeakMap<Site, Site>();
export function useSite() {
  const content = usePublication().content;
  if (!buildApiUrl('')) return content;
  const cached = projected.get(content);
  if (cached) return cached;
  const view: Site = JSON.parse(JSON.stringify(content), (_, value) =>
    typeof value === 'string' && /^\/api\/v1\/site\/images\/[a-f0-9-]{36}$/.test(value)
      ? buildApiUrl(value) : value);
  projected.set(content, view);
  return view;
}

export function applyPublication(data?: Publication) {
  if (!data || data.revision <= current.revision || !data.content?.SITE_CONFIG) return;
  current = data.revision === 0 ? {...data, content:defaults} : data;
  listeners.forEach(listener => listener());
}

export async function refreshSite() {
  applyPublication(await apiFetch<Publication | undefined>('/api/v1/site?after=' + current.revision));
}

export function useLiveSite() {
  useEffect(() => {
    let pending = false;
    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      try { await refreshSite(); }
      catch { /* Keep the last successful publication while offline. */ }
      finally { pending = false; }
    }
    void refresh();
    const timer = window.setInterval(refresh, 5000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
}
