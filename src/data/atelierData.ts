export type CategoryId =
  | 'kitchens'
  | 'wardrobes'
  | 'tv-units'
  | 'bedroom'
  | 'mandir'
  | 'dining';

export type CategoryLabel =
  | 'Kitchens'
  | 'Wardrobes'
  | 'TV Units'
  | 'Bedroom'
  | 'Mandir'
  | 'Dining';

export interface FinishSwatch {
  name: string;
  code: string;
  hex: string;
  finishType: string;
}

export interface GalleryPhoto {
  id: string;
  imageUrl: string;
  title: string;
  location: string;
  specs: string;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
  collection: CategoryLabel;
}

export interface ModularSystem {
  id: CategoryId;
  label: CategoryLabel;
  panelId: string;
  tabId: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  priceBand: string;
  leadTime: string;
  specs: {
    carcass: string;
    edgeBanding: string;
    hardware: string;
    warranty: string;
  };
  swatches: FinishSwatch[];
  gallery: GalleryPhoto[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  timeframe: string;
  summary: string;
  deliverables: string[];
}

export interface RecentProject {
  id: string;
  title: string;
  category: CategoryLabel;
  location: string;
  dimensions: string;
  materials: string;
  completionYear: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  location: string;
  projectScope: string;
}

export interface StudioLocation {
  city: string;
  address: string;
  hours: string;
  phone: string;
}

const IMG = {
  heroIsland: '/src/assets/images/hero_obsidian_kitchen_island_1796655835387.jpg',
  heroTallPantry: '/src/assets/images/hero_bronze_kitchen_tall_1796655836931.jpg',
  genWardrobe: '/src/assets/images/gallery_wardrobe_dressing_1796655836570.jpg',
  genTvWall: '/src/assets/images/gallery_tv_living_wall_1796655837352.jpg',
  genBedroom: '/src/assets/images/gallery_bedroom_suite_1796655836902.jpg',
  genDining: '/src/assets/images/gallery_dining_bar_vitrine_1796655836950.jpg',
  stitchHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeG24KPPM5LJix1-gysG8s_MtRwhUDmfly7w0Zqm7lBy3BMMLVZdoN-tdiaYF3x1vH34QpW1tyWEsBdk6es5Zn7A5ZS2L4mhVZ_NHRux6miVATSSybLCHqFR7MrKBeub8ZlW0yUgQGy54ZbwRhw8vVLIB6hRRrUTC1fcbT7jRUZFNZys39MusDr8iJwVYR7EnQBmO0_Y8NY76X3IbQITPq-goKaOFOKOsEJ6RfHo91lD8E68YP',
  stitchKitchen:
    'https://lh3.googleusercontent.com/aida/ALJJyrCdH-3BU-1EiNnxtjo7F6ZdbvS741ch2LhGC-JgEfjvYsva1K752VMkSdS2AUy4f7_6FRt-tS-jat0AOT-PF_ZOURvR3VcNyOMQXRiqGHAG5pBZ05O3efVEhQUS3A1WUoRqXqRvsSoeIRc1wiHQlsYwDxQB47CRBkghr8hAKRPsIEqZMg-4qGE1vPP63F0u73FT7eefS1THCftAqiq-yINIdy_JcH79MyAY7QTtMj5hE6ZU2wE',
  stitchWardrobe:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWVMZXytauiO08FJMEWTglw8poHO15RvbZZReQ_3meHIJ2YqRNd34J5lgaJGG3GOPgVGcEk1zhivGUciq1wjcV60fYqSZXRsYKWrXDwnWmrAWqxoBgcBVoqAqqfB9t6ejimlIMbUi8bxou9PMLbQSizdXz2e2qgmHBOavtCRXamqODrsbk45Woi8pN2ngue2Dhn4953HeEekUaVqvZozez-tLOJZIPmUb_s-Qx3DBmSMYPSexe',
  stitchTv:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLLM-mCG4U9_sNYvyldEkie2-9JSNfZjn8o9_IRqYozMCqg5HbXi2Z3flbMjYsExrtMrx1d7HLMCffs0JQIIKbw9emhPlI_7xd_hz5mdemqOH5I-4HCbVNuWGS8iwvdYfGYDwD8prv6zuz6lCpUUscPEtx2hAyeP9vpPrltSSJgT0LuRgm4ZM8q1FEBt80p8NpDClmpC0wmSAYzHyQGTlRxgePI25n6UMn91F2ZTg8Aq2Z0Xo',
  stitchBedroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrDM4HGzia1WpC4QLdxPOuV5cdCZMKiKCMSVOQOQisDtqxsDJi2M78g_-ZxVDzFgefhf94mAy-IJ8O_IxK1yxn84MWWhDx0oeYrhj8rkZV26Xlyxv9uSQSkMoO64sf3aHBqlp4lmKlGAqQpdIfP3yng_pf_r8CDPoZNAGYg7_HRQqYCKZ5OYE40dSg9HvTIJ5SWnMaSc1APiPwh9DGCxolqAXNjkNJBuvKbOeObC7Igy5DoMeg',
  stitchMandir:
    'https://lh3.googleusercontent.com/aida/ALJJyrAjWO7Io3byN2_a4jaqN5EKQ7pZ6Pq1uKxIvNa3bfvNVAf3tSKEYjvuJj9IgFNFLiCEMkoa7tcmEZRYn1oXzvqLDIK7dYdkZc4INUF7Gs_Vx3nJEcDxBodZCQxBzc00brmvsFRfelYZ7rj5AJ0RxsybdUW4XGXmZmNaq2qbTL-PdfCceD1QMDfMRpyVh6-B3Gj2n_d-BfEvgrQEemYOcRU5m_VE4vAJlf7LjkETuRucEW-OpQ',
  stitchDining:
    'https://lh3.googleusercontent.com/aida/ALJJyrC9deSbbSayHHWHDU-l5WxxTadsr5OZd5w3k_hh3q6ni5RvoS2x0PV1n9laHyAI-HV0Nu9D7cP0TkfDMVIl7Y8GG54iZ45EuqJs9FPqd5sXmR3ucCNIB9e0nUVUbJ6SXxv14a3m6LwVfH_N3mDaENRA5QBlmO8k2RNgMfZqhnQHPnTAwtm0Cf9wc6Zom27GTHwIpXX_YFO7wHKZhBI_UwSd-NOva85p88pcwkNMfZJKw7LciA',
  work1:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTgwmlwbgXguX9w4T3okonDafbzq9EFaaO8tDXyEc3GU-Vk97OGd_F3XI6ST-Zw1pVX4idXZ-uV3OLFCVSrUqoeagid6R6-pnDNNAnl_uM3KSYMT-zAjibe8QmHyHRMY2QDTdWYGi3MuUeY20XslM2S-TUcyfHok_7PldD7xi8O5FHtvTth_lAHtIZafsWmtSM1LIaGHKJ_vcNVeKruvxfRpCr05mK5K-UkwYBbynd',
  work2:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbWjYCsdd-ryystc98YCnJRltgFh2ap_gWWawbTkLKbIwHmJvjrFPHjpLrEeQvPhM6FaYzkWluf09GFTJEPZlBh393oYZYCtD_z0D-ulAPxaQWgA-tvMQLBHyG4GJ6xk3JqZu8-w79fBhsMQ-I_dIN36zd4gMAgIKJoysUp86217e_xXA0AHj2olm3hCkCW0vM4CPiOTLqY-weEb6CQuMgp-8SWgLszT9K7J1PBICS',
  work3:
    'https://lh3.googleusercontent.com/aida/ALJJyrATdczzRteigh2z2DbcJzTI8tIsmUMI3Ed0t04Py2sW7H6h7WM9E6RlJKyCQPRuZ5hZtvD142VvHsIpFm4KgghsKlwlKpq1laVzAp0JxWbVru8u9h-CP5dy8G1CxxzYUBpPdw7qvCOQ4cMC0WoeC69i1SCMMHUtc84FCYwDJhCSV1AgR17lnbt-ads-d1wyXlfCfd84pKzeLrngWeqXsvMYlhBf8f1OmTcSSbqshh4S',
  work4:
    'https://lh3.googleusercontent.com/aida/ALJJyrAkx6lNV_DV9de_-ha5zjTqW6xs-PxYgZ8g9a8W975p68b6NL5eMIrKWVuy1qHCKaLoSSO8u-K62GZGGijWtgc9BOiTeGvYInuCoPT-bKls1FBalr7PjH1em1YhxvMh6gvM2hi-egEI_E2tsTL8IPE9u9cDtE4mJKxmJKk5aBEPOkKLh0qB_ixA5qy3eOlPZTRrhDD0jo1wdQAXkTfrwqpamahBbI44PVMXyk3_0FV0',
  work5:
    'https://lh3.googleusercontent.com/aida/ALJJyrAHjelA5_XodRXrShrHzk3BOIWJemiSckYq4Sg2mMUVDdOLqvcPo0oWDTCSdqTgNy8XF505u9enqnytCX667t3jEs4wAdsWo3i5oNEiniD-uV9zvnB7oWcJ4ab--FzjidpCvAP2bKf38CYrekfPSR4KhvKih8vesYbSK4Zu1d4DxLED4h8CYR4fg5mWeY4_IVfrsxgDmsYwPBS_GTQ58XKLzBi7FAts3VCdtg0APDdQ',
  work6:
    'https://lh3.googleusercontent.com/aida/ALJJyrC2pGzoTbK7XuI16pqAPlrgYJFh_gPVm1E7-0WEdvNzZX9ywoFmMS5_ESd_IVn2HIAnmE_uzWfXF9lVJSb__Lf1qvLEP1TpGxITJ3WQM3mVAME6m_Ucmz6T7HiyRWL4GbO-Pcv8tQS58KDAurInsUeOqqJdODAJwZAeYL4macdizOhzVtTYRx3Y0k7hK6AZdO00-e-WwLYECIJt96mX1FGVb3iqoAr8YFl_2CerN9k',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    imageUrl: IMG.heroIsland,
    alt: 'Daylit matte obsidian modular kitchen with monolithic stone island and brushed bronze channels',
    caption: 'Kora Monolith Island · Matte Obsidian & Brushed Bronze',
    collection: 'Kitchens',
  },
  {
    id: 'slide-2',
    imageUrl: IMG.heroTallPantry,
    alt: 'Floor-to-ceiling charcoal oak kitchen pantry with illuminated pocket doors and travertine backsplash',
    caption: 'Pocket Pantry Elevation · Charcoal Oak & Travertine',
    collection: 'Kitchens',
  },
  {
    id: 'slide-3',
    imageUrl: IMG.stitchKitchen,
    alt: 'Zero-joint PUR matte obsidian kitchen shutters with warm cove illumination',
    caption: 'Worli Seaface Residence · Zero-Joint PUR Cabinetry',
    collection: 'Kitchens',
  },
  {
    id: 'slide-4',
    imageUrl: IMG.genWardrobe,
    alt: 'Custom smoked glass modular wardrobe dressing suite with anodized bronze frames',
    caption: 'Vetro Walk-In Suite · Fluted Glass & Bronze Extrusion',
    collection: 'Wardrobes',
  },
  {
    id: 'slide-5',
    imageUrl: IMG.genDining,
    alt: 'Illuminated modular dining vitrine and Nero Marquina bar counter',
    caption: 'Atelier Crockery Vitrine · Reeded Bronze & Nero Marquina',
    collection: 'Dining',
  },
];

export const STUDIO_CONTACT = {
  phoneDisplay: '+91 98200 00000',
  phoneHref: 'tel:+919820000000',
  whatsappNumber: '919820000000',
  email: 'concierge@atelierkora.in',
  instagramHandle: '@atelierkora.studio',
};

export const MODULAR_SYSTEMS: ModularSystem[] = [
  {
    id: 'kitchens',
    label: 'Kitchens',
    panelId: 'panel-kitchens',
    tabId: 'tab-kitchens',
    title: 'Kora Monolith Kitchen',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'Zero-joint PUR edge-banded matte obsidian shutters with integrated brushed bronze Gola channels and soft-close drawers.',
    imageUrl: IMG.stitchKitchen,
    imageAlt: 'Kora Monolith Modular Kitchen',
    priceBand: '₹4.8L – ₹12.5L',
    leadTime: '28 Days Factory Dispatch',
    specs: {
      carcass: '18mm IS:710 Boiling Waterproof Marine Ply',
      edgeBanding: '2mm Rehau Zero-Joint PUR Laser Edge',
      hardware: 'Blum Legrabox & Hettich InnoTech Atira',
      warranty: '10-Year Structural & Hardware Coverage',
    },
    swatches: [
      { name: 'Matte Obsidian', code: 'AK-01', hex: '#141414', finishType: 'Anti-Fingerprint Fenix' },
      { name: 'Brushed Bronze', code: 'AK-04', hex: '#B89365', finishType: 'Anodized Aluminum' },
      { name: 'Basalt Slate', code: 'AK-09', hex: '#383635', finishType: 'Textured Laminate' },
    ],
    gallery: [
      {
        id: 'kit-g1',
        imageUrl: IMG.heroIsland,
        title: 'Monolith Waterfall Island',
        location: 'Malabar Hill, Mumbai',
        specs: 'Fenix NTM Obsidian · 20mm Quartzite · Brushed Bronze Gola',
      },
      {
        id: 'kit-g2',
        imageUrl: IMG.heroTallPantry,
        title: 'Pocket-Door Breakfast Pantry',
        location: 'Sadashivanagar, Bengaluru',
        specs: 'Charcoal Oak Veneer · Hawa Concepta Pocket Hardware · Travertine',
      },
      {
        id: 'kit-g3',
        imageUrl: IMG.stitchKitchen,
        title: 'Zero-Joint Linear Kitchen',
        location: 'Worli, Mumbai',
        specs: 'PUR Laser Edge Matte Black · Blum Legrabox Drawers',
      },
      {
        id: 'kit-g4',
        imageUrl: IMG.work1,
        title: 'Mitered Peninsula & Brass Tapware',
        location: 'Vasant Vihar, New Delhi',
        specs: 'BWP Marine Ply Core · Cove 2700K Task LED',
      },
      {
        id: 'kit-g5',
        imageUrl: IMG.stitchHero,
        title: 'Dual-Zone Entertainer Kitchen',
        location: 'Banjara Hills, Hyderabad',
        specs: 'Anodized Bronze Tall Units · Integrated Appliances',
      },
    ],
  },
  {
    id: 'wardrobes',
    label: 'Wardrobes',
    panelId: 'panel-wardrobes',
    tabId: 'tab-wardrobes',
    title: 'Vetro Bronze Wardrobe',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'Floor-to-ceiling smoked glass shutters framed in anodized brushed bronze with motion-sensor recessed LED channels.',
    imageUrl: IMG.stitchWardrobe,
    imageAlt: 'Vetro Bronze Walk-In Wardrobe',
    priceBand: '₹3.2L – ₹9.4L',
    leadTime: '24 Days Factory Dispatch',
    specs: {
      carcass: '18mm BWP Marine Ply + Fluted Backboard',
      edgeBanding: '2mm PUR Sealed Moisture Barrier',
      hardware: 'Hafele Slido & Soft-Close Concealed Hinges',
      warranty: '10-Year Structural & Track Coverage',
    },
    swatches: [
      { name: 'Smoked Glass', code: 'AK-12', hex: '#292726', finishType: 'Toughened 5mm Fluted' },
      { name: 'Brushed Bronze', code: 'AK-04', hex: '#B89365', finishType: 'Extruded Frame' },
      { name: 'Linen Cashmere', code: 'AK-15', hex: '#C7BFB5', finishType: 'Interior Carcass' },
    ],
    gallery: [
      {
        id: 'ward-g1',
        imageUrl: IMG.genWardrobe,
        title: 'Vetro Walk-In Dressing Atelier',
        location: 'Sadashivanagar, Bengaluru',
        specs: 'Fluted Smoked Glass · Suede Accessory Island · 2700K Sensor LED',
      },
      {
        id: 'ward-g2',
        imageUrl: IMG.stitchWardrobe,
        title: 'Floor-to-Ceiling Bronze Armoire',
        location: 'Worli, Mumbai',
        specs: 'Slim 22mm Bronze Profile · Soft-Close Concealed Hinges',
      },
      {
        id: 'ward-g3',
        imageUrl: IMG.work2,
        title: 'L-Shape Master Closet',
        location: 'Koregaon Park, Pune',
        specs: 'Leather-Lined Jewellery Trays · Linen Carcass Finish',
      },
      {
        id: 'ward-g4',
        imageUrl: IMG.genBedroom,
        title: 'Integrated Suite Wardrobe Wall',
        location: 'Golf Links, New Delhi',
        specs: 'Smoked Walnut & Obsidian Flush Shutters',
      },
    ],
  },
  {
    id: 'tv-units',
    label: 'TV Units',
    panelId: 'panel-tv-units',
    tabId: 'tab-tv-units',
    title: 'Linear Fluted Media Wall',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'Cantilevered charcoal veneer console with acoustic fluted wall paneling and concealed cable raceways.',
    imageUrl: IMG.stitchTv,
    imageAlt: 'Linear Fluted Media Console',
    priceBand: '₹1.8L – ₹4.6L',
    leadTime: '18 Days Factory Dispatch',
    specs: {
      carcass: '18mm BWP Marine Ply + MS Wall Brackets',
      edgeBanding: 'Zero-Line Mitered Natural Veneer',
      hardware: 'Blum Tip-On Push-to-Open Runners',
      warranty: '10-Year Structural Coverage',
    },
    swatches: [
      { name: 'Charcoal Oak', code: 'AK-21', hex: '#24211F', finishType: 'Fluted Natural Veneer' },
      { name: 'Warm Travertine', code: 'AK-24', hex: '#9E9384', finishType: 'Sintered Stone Slab' },
      { name: 'Brushed Bronze', code: 'AK-04', hex: '#B89365', finishType: 'Inlay Profile' },
    ],
    gallery: [
      {
        id: 'tv-g1',
        imageUrl: IMG.genTvWall,
        title: 'Charcoal Fluted Living Wall',
        location: 'Koregaon Park, Pune',
        specs: 'Vertical Fluted Oak · Travertine Console Module · Concealed Cove',
      },
      {
        id: 'tv-g2',
        imageUrl: IMG.stitchTv,
        title: 'Cantilevered Obsidian Media Deck',
        location: 'Bandra West, Mumbai',
        specs: 'Zero-Cable MS Cantilever · Blum Tip-On Drawers',
      },
      {
        id: 'tv-g3',
        imageUrl: IMG.work3,
        title: 'Acoustic Slat Cinema Wall',
        location: 'Indiranagar, Bengaluru',
        specs: 'Sound-Damped Felt Backing · Bronze Shadow Divider',
      },
      {
        id: 'tv-g4',
        imageUrl: IMG.genDining,
        title: 'Open-Plan Lounge & Vitrine Partition',
        location: 'Jubilee Hills, Hyderabad',
        specs: 'Reeded Glass + Matte Charcoal Joinery',
      },
    ],
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    panelId: 'panel-bedroom',
    tabId: 'tab-bedroom',
    title: 'Nocturne Suite Panelling',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'Full-width upholstered and matte laminate headboard wall with floating bedside drawers and bronze trim.',
    imageUrl: IMG.stitchBedroom,
    imageAlt: 'Nocturne Architectural Bedroom Suite',
    priceBand: '₹2.4L – ₹6.2L',
    leadTime: '21 Days Factory Dispatch',
    specs: {
      carcass: '18mm BWP Ply Acoustic Wall Backing',
      edgeBanding: 'CNC Groove-Locked Trim System',
      hardware: 'Hettich Quadro V6 Soft-Close Drawers',
      warranty: '10-Year Structural Coverage',
    },
    swatches: [
      { name: 'Smoked Walnut', code: 'AK-30', hex: '#433329', finishType: 'Quarter-Cut Veneer' },
      { name: 'Obsidian Boucle', code: 'AK-33', hex: '#1F1E1E', finishType: 'Acoustic Textile' },
      { name: 'Brushed Bronze', code: 'AK-04', hex: '#B89365', finishType: 'Shadow Gap Trim' },
    ],
    gallery: [
      {
        id: 'bed-g1',
        imageUrl: IMG.genBedroom,
        title: 'Nocturne Walnut Headboard Wall',
        location: 'Jubilee Hills, Hyderabad',
        specs: 'Quarter-Cut Walnut · Floating Nightstands · Bronze Pendant Drops',
      },
      {
        id: 'bed-g2',
        imageUrl: IMG.stitchBedroom,
        title: 'Obsidian Upholstered Master Suite',
        location: 'Pali Hill, Mumbai',
        specs: 'Acoustic Boucle Panels · Integrated Dimmer Switches',
      },
      {
        id: 'bed-g3',
        imageUrl: IMG.work4,
        title: 'Shadow-Gap Veneer Bed Backdrop',
        location: 'Whitefield, Bengaluru',
        specs: 'CNC Shadow Channels · Hettich Quadro V6 Drawers',
      },
      {
        id: 'bed-g4',
        imageUrl: IMG.genWardrobe,
        title: 'Suite-to-Wardrobe Continuity',
        location: 'DLF Camellias, Gurugram',
        specs: 'Matched Smoked Oak Grain · Warm Indirect LED',
      },
    ],
  },
  {
    id: 'mandir',
    label: 'Mandir',
    panelId: 'panel-mandir',
    tabId: 'tab-mandir',
    title: 'Sanctum Jaali Mandir',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'CNC-cut brushed bronze lattice doors with backlit stone backdrop and concealed pooja storage drawers.',
    imageUrl: IMG.stitchMandir,
    imageAlt: 'Sanctum Bronze Jaali Mandir',
    priceBand: '₹1.6L – ₹3.9L',
    leadTime: '21 Days Factory Dispatch',
    specs: {
      carcass: '18mm BWP Marine Ply + Fire-Retardant Lining',
      edgeBanding: '2mm Metallic Bronze Edge Seal',
      hardware: 'Soft-Close Pocket Folding Door Track',
      warranty: '10-Year Structural & LED Driver Coverage',
    },
    swatches: [
      { name: 'Onyx Alabaster', code: 'AK-41', hex: '#D8CFC2', finishType: 'Backlit Translucent Stone' },
      { name: 'Brushed Bronze', code: 'AK-04', hex: '#B89365', finishType: 'CNC Laser Jaali' },
      { name: 'Matte Obsidian', code: 'AK-01', hex: '#141414', finishType: 'Base Credenza' },
    ],
    gallery: [
      {
        id: 'man-g1',
        imageUrl: IMG.stitchMandir,
        title: 'Sanctum CNC Bronze Jaali Mandir',
        location: 'Panchsheel Park, New Delhi',
        specs: 'CNC Laser-Cut Bronze Lattice · Backlit Onyx Backdrop',
      },
      {
        id: 'man-g2',
        imageUrl: IMG.work5,
        title: 'Backlit Alabaster Alcove',
        location: 'Malabar Hill, Mumbai',
        specs: 'Fire-Retardant BWP Marine Ply · Concealed Incense Tray',
      },
      {
        id: 'man-g3',
        imageUrl: IMG.genDining,
        title: 'Pocket-Door Pooja Sanctuary',
        location: 'Indiranagar, Bengaluru',
        specs: 'Tuck-Away Bronze Doors · Warm 2700K Diffused Panel',
      },
      {
        id: 'man-g4',
        imageUrl: IMG.stitchBedroom,
        title: 'Minimalist Stone & Timber Shrine',
        location: 'Boat Club, Chennai',
        specs: 'Fluted Timber Base · Soft-Close Ritual Drawers',
      },
    ],
  },
  {
    id: 'dining',
    label: 'Dining',
    panelId: 'panel-dining',
    tabId: 'tab-dining',
    title: 'Atelier Crockery Vitrine',
    subtitle: 'BWP Marine Ply · German Hardware',
    description:
      'Fluted bronze glass display cabinets paired with matte charcoal serving credenzas and stone prep counters.',
    imageUrl: IMG.stitchDining,
    imageAlt: 'Atelier Crockery & Bar Vitrine',
    priceBand: '₹2.1L – ₹5.4L',
    leadTime: '22 Days Factory Dispatch',
    specs: {
      carcass: '18mm BWP Marine Ply + Warm 2700K Cove LED',
      edgeBanding: '2mm PUR Sealed Charcoal Matte',
      hardware: 'Blum Aventos Lift & Soft-Close Glass Hinges',
      warranty: '10-Year Structural Coverage',
    },
    swatches: [
      { name: 'Fluted Bronze Glass', code: 'AK-52', hex: '#5D4C3B', finishType: 'Reeded Architectural Glass' },
      { name: 'Nero Marquina', code: 'AK-55', hex: '#1C1B1A', finishType: 'Honed Counter Slab' },
      { name: 'Matte Charcoal', code: 'AK-09', hex: '#2E2C2B', finishType: 'Anti-Scratch Laminate' },
    ],
    gallery: [
      {
        id: 'din-g1',
        imageUrl: IMG.genDining,
        title: 'Reeded Glass Bar & Crockery Vitrine',
        location: 'Bandra West, Mumbai',
        specs: 'Travertine Cladding · Nero Marquina Counter · Wine Chiller Bay',
      },
      {
        id: 'din-g2',
        imageUrl: IMG.stitchDining,
        title: 'Atelier Illuminated Vitrine',
        location: 'Cuffe Parade, Mumbai',
        specs: 'Fluted Bronze Glass · Blum Aventos Hardware',
      },
      {
        id: 'din-g3',
        imageUrl: IMG.work6,
        title: 'Charcoal Serving Credenza',
        location: 'Koramangala, Bengaluru',
        specs: 'Honed Stone Top · Concealed Cutlery Organizers',
      },
      {
        id: 'din-g4',
        imageUrl: IMG.heroTallPantry,
        title: 'Adjacent Dining & Pantry Wall',
        location: 'Vasant Kunj, New Delhi',
        specs: 'Charcoal Oak Veneer · Integrated Wine Racking',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: '01. Laser Measure',
    timeframe: 'Day 1',
    summary:
      'Leica 3D laser site audit captures wall plumbness, MEP points, and beam tolerances to the millimeter.',
    deliverables: [
      'Millimeter-accurate 3D point cloud survey',
      'Plumbing, electrical & exhaust MEP coordination sheet',
      'Wall slope and right-angle deviation report',
    ],
  },
  {
    stepNumber: '02',
    title: '02. 3D Concept',
    timeframe: 'Day 5',
    summary:
      'Photorealistic renders, hardware BOQ, and physical BWP Ply + laminate swatch kit delivered for sign-off.',
    deliverables: [
      'Photorealistic lighting & joinery views',
      'Line-by-line German hardware & carcass BOQ',
      'Curated physical swatch box couriered to site',
    ],
  },
  {
    stepNumber: '03',
    title: '03. Factory Install',
    timeframe: 'Week 4',
    summary:
      'German CNC-milled modules arrive flat-packed and are installed dust-free by our in-house master carpenters.',
    deliverables: [
      'HOMAG CNC-milled, pre-drilled & PUR-sealed panels',
      'Dust-free site assembly in 4 to 7 days',
      '10-year serialized warranty certificate handover',
    ],
  },
];

export const RECENT_PROJECTS: RecentProject[] = [
  {
    id: 'work-1',
    title: 'Worli Seaface Monolith Kitchen',
    category: 'Kitchens',
    location: 'Worli, Mumbai',
    dimensions: '18 ft × 11 ft Island Layout',
    materials: 'Fenix NTM Obsidian · Brushed Bronze Gola · Blum Legrabox',
    completionYear: '2026',
    imageUrl: IMG.work1,
    imageAlt: 'Matte obsidian kitchen joinery detail',
  },
  {
    id: 'work-2',
    title: 'Sadashivanagar Walk-In Atelier',
    category: 'Wardrobes',
    location: 'Sadashivanagar, Bengaluru',
    dimensions: '14 ft L-Shape Dressing Suite',
    materials: 'Smoked Fluted Glass · Anodized Bronze Frame · 2700K Sensor LED',
    completionYear: '2026',
    imageUrl: IMG.work2,
    imageAlt: 'Smoked glass walk-in wardrobe',
  },
  {
    id: 'work-3',
    title: 'Koregaon Park Acoustic Media Wall',
    category: 'TV Units',
    location: 'Koregaon Park, Pune',
    dimensions: '12 ft Cantilevered Console',
    materials: 'Charcoal Fluted Oak · Sintered Travertine · Concealed Raceway',
    completionYear: '2025',
    imageUrl: IMG.work3,
    imageAlt: 'Fluted charcoal TV media wall',
  },
  {
    id: 'work-4',
    title: 'Jubilee Hills Nocturne Master',
    category: 'Bedroom',
    location: 'Jubilee Hills, Hyderabad',
    dimensions: '16 ft Headboard Wall & Side Modules',
    materials: 'Smoked Walnut Veneer · Charcoal Boucle · Bronze Shadow Trim',
    completionYear: '2026',
    imageUrl: IMG.work4,
    imageAlt: 'Dark walnut bedroom headboard wall',
  },
  {
    id: 'work-5',
    title: 'Panchsheel Park Sanctum Mandir',
    category: 'Mandir',
    location: 'Panchsheel Park, New Delhi',
    dimensions: '6 ft × 9 ft Floor-to-Ceiling Alcove',
    materials: 'CNC Brushed Bronze Jaali · Backlit Alabaster · BWP Marine Ply',
    completionYear: '2026',
    imageUrl: IMG.work5,
    imageAlt: 'Stone and bronze home mandir',
  },
  {
    id: 'work-6',
    title: 'Bandra West Bar & Crockery Vitrine',
    category: 'Dining',
    location: 'Bandra West, Mumbai',
    dimensions: '9 ft Illuminated Vitrine & Credenza',
    materials: 'Reeded Bronze Glass · Nero Marquina Stone · Blum Aventos',
    completionYear: '2025',
    imageUrl: IMG.work6,
    imageAlt: 'Illuminated modular bar vitrine',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      '“The laser measurement caught a 14mm wall slope our contractor missed. Our matte obsidian kitchen and bronze wardrobes installed cleanly in six days.”',
    author: 'Rohan & Meera Kapoor',
    location: 'Worli, Mumbai',
    projectScope: 'Monolith Kitchen + Vetro Wardrobes',
  },
  {
    id: 'rev-2',
    quote:
      '“Seeing the BWP Marine Ply core and Hettich hardware at their factory unit gave us complete confidence. Zero chipping and razor-sharp miters.”',
    author: 'Vikramaditya Singhania',
    location: 'Sadashivanagar, Bengaluru',
    projectScope: 'Full-Home Modular Joinery',
  },
  {
    id: 'rev-3',
    quote:
      '“Our backlit bronze jaali mandir and fluted media wall look like they were carved out of a single architectural block.”',
    author: 'Ananya Deshmukh',
    location: 'Koregaon Park, Pune',
    projectScope: 'Sanctum Mandir + Media Wall',
  },
];

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    city: 'Mumbai — Worli Experience Centre',
    address: 'Unit 14, Raghuvanshi Mills Compound, Lower Parel, Mumbai 400013',
    hours: 'Tue – Sun · 10:30 AM – 7:30 PM',
    phone: '+91 98200 00000',
  },
  {
    city: 'Bengaluru — Indiranagar Atelier',
    address: '618, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    hours: 'Tue – Sun · 10:30 AM – 7:30 PM',
    phone: '+91 98450 00000',
  },
  {
    city: 'Delhi NCR — Sultanpur Design Studio',
    address: 'Plot 42, Mehrauli-Gurgaon Road, Sultanpur, New Delhi 110030',
    hours: 'Tue – Sun · 11:00 AM – 7:30 PM',
    phone: '+91 98110 00000',
  },
];
