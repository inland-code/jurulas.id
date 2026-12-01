import type { UiKey } from '@/i18n/ui';

/** Menu utama; item merujuk translationKey supaya URL otomatis sesuai bahasa. */
export type NavItem = {
  key: string;
  /** Nama ikon dari src/components/icons/Icon.astro */
  icon: string;
  label: UiKey | { id: string; en: string };
  children?: {
    group: { id: string; en: string };
    groupKey: string;
    icon: string;
    items: { key: string; icon: string; label: { id: string; en: string } }[];
  }[];
};

export const mainNav: NavItem[] = [
  { key: 'home', icon: 'home', label: 'nav.home' },
  {
    key: 'services',
    icon: 'grid',
    label: 'nav.services',
    children: [
      {
        groupKey: 'services',
        icon: 'flame',
        group: { id: 'Jasa Las Rumah', en: 'Home Welding Services' },
        items: [
          { key: 'service-gate', icon: 'gate', label: { id: 'Gerbang & Pintu Pagar', en: 'Gates' } },
          { key: 'service-canopy', icon: 'canopy', label: { id: 'Kanopi', en: 'Canopies' } },
          { key: 'service-fence', icon: 'fence', label: { id: 'Pagar & Railing', en: 'Fences & Railings' } },
          { key: 'service-trellis', icon: 'grille', label: { id: 'Teralis Jendela', en: 'Window Grilles' } },
          { key: 'service-stairs', icon: 'stairs', label: { id: 'Tangga Besi', en: 'Steel Stairs' } },
          { key: 'service-repair', icon: 'wrench', label: { id: 'Las Panggilan & Perbaikan', en: 'On-call Welding & Repair' } },
        ],
      },
    ],
  },
  { key: 'gallery', icon: 'image', label: 'nav.gallery' },
  { key: 'about', icon: 'info', label: 'nav.about' },
  { key: 'articles', icon: 'news', label: 'nav.articles' },
  { key: 'contact', icon: 'phone', label: 'nav.contact' },
];
