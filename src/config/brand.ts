/**
 * Outward-facing details for 100mph — the things that live outside the app.
 *
 * Instagram is the confirmed account. TODO: the other handles below are still
 * placeholders — replace each with the real account, then list its id in
 * `features.socialLinks` so Settings shows it.
 */

export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  url: string;
  /** Ionicons glyph name. */
  icon: string;
};

/** The app's own name. The practice is still 100mph; keep in step with app.json. */
export const appName = '100mph : Go';

export const supportEmail = 'supportcontact100mph@gmail.com';

export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@100mph_',
    url: 'https://www.instagram.com/100mph_',
    icon: 'logo-instagram',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '100mph High Performance',
    url: 'https://linkedin.com/company/100mph',
    icon: 'logo-linkedin',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@100mph',
    url: 'https://youtube.com/@100mph',
    icon: 'logo-youtube',
  },
  {
    id: 'website',
    label: 'Website',
    handle: '100mph.in',
    url: 'https://100mph.in',
    icon: 'globe-outline',
  },
];

export type ContactLink = {
  id: 'form' | 'whatsapp' | 'instagram';
  url: string;
  /** Ionicons glyph name. */
  icon: string;
};

/**
 * How a visitor on the free page asks for a rehab plan. A blank url hides its button.
 * WhatsApp takes https://wa.me/<country code and number, digits only>.
 */
export const contactLinks: ContactLink[] = [
  { id: 'form', url: 'https://forms.gle/aQb4a1HfsHrtNpwr8', icon: 'document-text-outline' },
  { id: 'whatsapp', url: 'https://wa.me/919354602729', icon: 'logo-whatsapp' },
  { id: 'instagram', url: 'https://www.instagram.com/100mph_', icon: 'logo-instagram' },
];
