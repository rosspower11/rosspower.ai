export type NavLink = { label: string; href: string };

/** The header and footer nav: the sections of the one-page site. */
export const mainNav: NavLink[] = [
  { label: "What I do", href: "/#work" },
  { label: "Speaking", href: "/#speaking" },
  { label: "About", href: "/#about" },
];

/** The phone menu adds the contact section. */
export const menuNav: NavLink[] = [...mainNav, { label: "Contact", href: "/#contact" }];

/** Every "Book Ross" button goes to the enquiry form at the foot of the page, which goes to Ross. */
export const bookLink: NavLink = { label: "Book Ross", href: "/#contact" };

/** Shared with every app in the monorepo (packages/ui/src/content/brand.ts). */
export { contact, socials, type SocialLabel } from "@rosspower/ui/content/brand";
