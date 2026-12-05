import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
}

export interface TopbarData {
  hours: string;
  phone_label: string;
  phone_href: string;
  email_label: string;
  email_href: string;
  socials: LinkType[];
}

export interface HeaderData {
  logo: string;
  logo_text: string;
  name: string;
  tagline: string;
  links: LinkType[];
  menu_open: string;
  menu_close: string;
}

export interface FooterData {
  logo: string;
  logo_text: string;
  name: string;
  tagline: string;
  links_title: string;
  links: LinkType[];
  socials: LinkType[];
  contact_title: string;
  address_label: string;
  phone_label: string;
  phone_href: string;
  email_label: string;
  email_href: string;
  copyright: string;
  powered_by: LinkType;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSlide {
  eyebrow: string;
  title: string;
  subtitle: string;
  tagline: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
}

export interface HeroSectionData {
  id: string;
  autoplay_ms: number;
  slides: HeroSlide[];
}

export interface AboutSectionData {
  id: string;
  logo: string;
  logo_text: string;
  year_label: string;
  title: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
}

export interface StatsSectionData {
  id: string;
  items: { icon: string; value: string; label: string }[];
}

export interface ProgramsSectionData {
  academics_id: string;
  facilities_id: string;
  academics_title: string;
  academics_text: string;
  academics_button: string;
  academics_href: string;
  academics_icon: string;
  academics_image: string;
  academics_image_alt: string;
  facilities_title: string;
  facilities_text: string;
  facilities_button: string;
  facilities_href: string;
  facilities_icon: string;
  facilities_image: string;
  facilities_image_alt: string;
}

export interface AchievementsSectionData {
  id: string;
  title: string;
  text: string;
  image: string;
  image_alt: string;
  items: { icon: string; title: string }[];
}

export interface GallerySectionData {
  id: string;
  title: string;
  prev_aria: string;
  next_aria: string;
  close_aria: string;
  view_more_text: string;
  items: { image: string; image_alt: string }[];
}

export interface LifeSectionData {
  id: string;
  title_icon: string;
  title: string;
  text: string;
  image: string;
  image_alt: string;
  items: { icon: string; label: string }[];
}

export interface ContactSectionData {
  id: string;
  title: string;
  text: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  hours: string;
  form_title: string;
  name_placeholder: string;
  email_placeholder: string;
  phone_placeholder: string;
  student_placeholder: string;
  class_placeholder: string;
  message_placeholder: string;
  inquiry_label: string;
  inquiry_options: string[];
  button_text: string;
  success_message: string;
}

export interface AdmissionSectionData {
  id: string;
  title: string;
  text: string;
  button_text: string;
  button_href: string;
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.Education.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
