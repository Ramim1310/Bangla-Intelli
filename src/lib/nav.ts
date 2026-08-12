export const NAV_ITEMS = [
  { key: 'home', id: 'home' },
  { key: 'about', id: 'about' },
  { key: 'services', id: 'services' },
  { key: 'whyUs', id: 'why-us' },
  { key: 'process', id: 'process' },
  { key: 'contact', id: 'contact' },
] as const;

export type NavItemKey = (typeof NAV_ITEMS)[number]['key'];
export type NavSectionId = (typeof NAV_ITEMS)[number]['id'];

export const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.id);
