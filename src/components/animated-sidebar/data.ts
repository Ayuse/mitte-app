export type ClientItem = {
  label: string;
  href: string;
  external?: boolean;
  isNew?: boolean;
};

export type Client = {
  id: string;
  name: string;
  logo: string;
  items: ClientItem[];
  isNew?: boolean;
};

const tinloofCdn = (path: string) =>
  `https://tinloof.com/cdn-cgi/image/width=64,height=64,fit=cover,quality=95,format=auto/${path}`;

export const internalProjects: Client[] = [
  {
    id: "munchies",
    name: "Munchies",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196748076-3879b5b9-ba5d-4067-8d09-d33e106c3e2b-Client_Medusa__Size_Large.png"
    ),
    items: [
      {
        label: "Commerce without Spinners",
        href: "/work/commerce-without-spinners",
      },
    ],
  },
];

export const clients: Client[] = [
  {
    id: "arc",
    name: "ARC Prize",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196758494-3ce55092-f3cd-489b-9b50-536e2ec6a732-Client_Arc_Prize__Size_Large.png"
    ),
    items: [{ label: "ARC Arcade", href: "/work/arc-prize" }],
  },
  {
    id: "ableton",
    name: "Ableton",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196758495-867587e0-e535-4919-8102-5d56f48ed9b9-Client_Ableton__Size_Large.png"
    ),
    items: [
      {
        label: "Loop Microsite",
        href: "https://www.ableton.com/en/blog/categories/loop/",
        external: true,
      },
    ],
  },
  {
    id: "brevo",
    name: "Brevo",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196757124-d296410e-2c93-418c-a50f-a146ceff4a0a-Client_Brevo__Size_Large.png"
    ),
    items: [
      { label: "Engineering", href: "https://www.brevo.com/", external: true },
    ],
  },
  {
    id: "brex",
    name: "Brex",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196757370-d93e059a-abc4-4c07-849a-54bea27c7b01-Client_Brex__Size_Large.png"
    ),
    items: [
      { label: "Engineering", href: "https://www.brex.com/", external: true },
    ],
  },
  {
    id: "enroute",
    name: "Enroute",
    isNew: true,
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196755464-732c9f0d-95d1-402c-af99-5898f3c00651-Client_Enroute__Size_Large.png"
    ),
    items: [
      { label: "Brand Identity", href: "/work/enroute-brand", isNew: true },
      { label: "Online Store", href: "/work/enroute-web", isNew: true },
      { label: "Mobile App", href: "/work/enroute-app", isNew: true },
    ],
  },
  {
    id: "fc-basel",
    name: "FC Basel",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196754469-0bdaf215-d6ad-4ed3-8654-f1039915f99e-Client_FC_Basel__Size_Large.png"
    ),
    items: [
      {
        label: "Scaling to Game-Day Demand",
        href: "/work/optimizing-fc-basel-for-match-day-demand",
      },
    ],
  },
  {
    id: "fasthtml",
    name: "FastHTML",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1769684186331-d62fbfae-eb8c-4426-9ecb-2b8b8dac7cdb-fasthtml.png"
    ),
    items: [
      { label: "FastHTML Launch", href: "https://fastht.ml/", external: true },
    ],
  },
  {
    id: "flying-blue",
    name: "Flying Blue",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196754384-e9ce7859-09d8-4583-843d-a47357ddf861-Client_Flying_Blue__Size_Large.png"
    ),
    items: [
      {
        label: "Microsite Launch",
        href: "https://www.youtube.com/watch?v=zrncfwKtcVc",
        external: true,
      },
    ],
  },
  {
    id: "helly-hansen",
    name: "Helly Hansen",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196752684-38be2a5e-965d-42de-87d0-a89f25a4a470-Client_Helly_Hansen__Size_Large.png"
    ),
    items: [
      {
        label: "60% Faster INP",
        href: "/work/how-we-cut-helly-hansens-inp-by-60",
      },
    ],
  },
  {
    id: "jennifer-fisher",
    name: "Jennifer Fisher",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770821543936-bc296cfc-abd4-4333-845d-db299852681b-image_2__Vectorized_.png"
    ),
    items: [{ label: "Storefront Relaunch", href: "/work/jennifer-fisher" }],
  },
  {
    id: "mux",
    name: "Mux",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196749653-24305807-fc24-4dc8-a34f-4b72c4f1e193-Client_Mux__Size_Large.png"
    ),
    items: [
      {
        label: "Sanity Plugin",
        href: "https://www.sanity.io/plugins/sanity-plugin-mux-input",
        external: true,
      },
    ],
  },
  {
    id: "pika",
    name: "Pika",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196749428-c7d0a986-4787-4f9b-b918-75c2e735f747-Client_Pika__Size_Large.png"
    ),
    items: [{ label: "App", href: "https://pika.art/", external: true }],
  },
  {
    id: "pritch",
    name: "Pritch",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196748302-99f8e0fb-d4d9-4acf-aa8a-4d0c0e7d85c2-Client_Pritch__Size_Large.png"
    ),
    items: [
      { label: "Brand Identity", href: "/work/pritch-branding" },
      { label: "Store Relaunch", href: "/work/pritch-store-relaunch" },
    ],
  },
  {
    id: "ramp",
    name: "Ramp",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196748301-33bf5d10-26fa-4b8d-80d6-25bbd6f40d9c-Client_Ramp__Size_Large.png"
    ),
    items: [
      {
        label: "Zero-Downtime Migration from Webflow",
        href: "/work/migrating-rampcom-from-webflow-with-zero-downtime",
      },
    ],
  },
  {
    id: "vercel",
    name: "Vercel",
    logo: tinloofCdn(
      "https://pub-4cb64591545045d4be54a567f5d409d7.r2.dev/uploads/1770196743329-38bfbf0e-aea3-41be-8d38-ce068b61b532-Client_Vercel__Size_Large.png"
    ),
    items: [
      { label: "State of AI", href: "/work/vercel-state-of-ai" },
      {
        label: "Shipped on Vercel",
        href: "https://vercel.com/shipped",
        external: true,
      },
      {
        label: "Partners Directory",
        href: "https://vercel.com/partners/solution-partners",
        external: true,
      },
    ],
  },
];
