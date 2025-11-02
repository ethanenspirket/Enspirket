export type SiteConfig = {
  name: string;
  tagline: string;
  theme: {
    primary: string; // hex color, e.g. #111827
    accent: string; // hex color
    background: string; // hex color
  };
  logo: string; // public path, e.g. /images/logo.png
  heroImage: string; // public path, e.g. /images/hero.jpg
  contact: {
    phone: string;
    email: string;
    address: string;
    mapEmbed: string; // iframe/embed url
  };
  hours: {
    monFri: string;
    sat: string;
    sun: string;
  };
  menuPreviewIds: string[];
};

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  price: number; // cents
  desc: string;
  image: string; // public path
};


