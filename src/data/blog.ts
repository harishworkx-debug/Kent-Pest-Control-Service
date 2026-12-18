export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedLinks: {
    label: string;
    url: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-to-do-after-water-damage-kent-wa',
    title: 'What to Do Immediately After Water Damage in Your Kent Home',
    seoTitle: 'What to Do After Water Damage in Kent, WA | Homeowner Guide',
    metaDescription:
      'Discovered water damage in your Kent, WA home? Learn the immediate safety steps, how to stop water spread, and when to call for water removal and structural drying.',
    excerpt:
      'A practical step-by-step checklist for Kent homeowners dealing with unexpected standing water, appliance leaks, or storm intrusion.',
    publishedAt: '2026-12-18',
    readTime: '4 min read',
    category: 'Emergency Preparedness',
    image: 'https://images.pexels.com/photos/5317154/pexels-photo-5317154.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Residential interior undergoing water damage assessment in Kent, WA',
    sections: [
      {
        heading: '1. Prioritize Electrical and Structural Safety First',
        paragraphs: [
          'Before stepping into any room with standing water, check whether electrical outlets, power strips, or appliances are submerged. If water is near your electrical panel or outlets, stay out of the area and shut off power from a dry location if it is safe to do so.',
          'Also look up at ceilings before entering. Drywall that has absorbed water from an upstairs leak or roof failure can sag and become heavy.',
        ],
      },
      {
        heading: '2. Stop the Water Source When Possible',
        paragraphs: [
          'If the water comes from a burst supply line, overflowing toilet, or failing water heater, shutting off the local fixture valve or your home main water shutoff valve can stop additional gallons from entering your living space.',
          'For roof leaks or heavy Pacific Northwest rain entering through foundation cracks, place buckets or containment trays under active drips while arranging professional water removal.',
        ],
      },
      {
        heading: '3. Avoid Using Household Vacuums on Standing Water',
        paragraphs: [
          'Standard household vacuum cleaners are not designed for water extraction and can create an electrical hazard. Removing accessible water safely requires commercial-grade extraction equipment.',
          'If safe, lift small rugs, move lightweight furniture onto dry areas, and keep electronics off damp floors.',
        ],
      },
      {
        heading: '4. Arrange Professional Water Removal and Structural Drying',
        paragraphs: [
          'Even after surface water is gone, moisture remains trapped inside carpet padding, baseboards, drywall, and subflooring. In Kent and South King County, high ambient humidity can slow natural evaporation and increase the risk of mold growth within 24 to 48 hours.',
          'Calling a local restoration team early allows for thorough moisture assessment, targeted extraction, and controlled structural drying.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Water Damage Restoration in Kent, WA', url: '/water-damage-restoration-kent-wa' },
      { label: 'Professional Water Removal Services', url: '/water-removal-kent-wa' },
      { label: 'Structural Drying Services', url: '/structural-drying-kent-wa' },
      { label: 'Contact Our Kent Team', url: '/contact' },
    ],
  },
  {
    slug: 'burst-pipe-water-damage-kent-wa',
    title: 'How to Handle a Burst Pipe and Prevent Water Damage',
    seoTitle: 'Burst Pipe Water Damage in Kent, WA | Cleanup & Prevention',
    metaDescription:
      'Learn how to handle a burst pipe in your Kent, WA home, protect walls and flooring from water leak damage, and start structural drying quickly.',
    excerpt:
      'Winter freezes and aging plumbing lines can cause sudden pipe ruptures. Here is how to limit structural water damage while waiting for help.',
    publishedAt: '2026-12-18',
    readTime: '4 min read',
    category: 'Burst Pipes & Leaks',
    image: 'https://images.pexels.com/photos/5691653/pexels-photo-5691653.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Water damage assessment after a residential burst pipe',
    sections: [
      {
        heading: 'Why Burst Pipes Happen in Kent and South King County',
        paragraphs: [
          'During cold snaps in the Kent Valley and surrounding foothills, uninsulated pipes in exterior walls, crawl spaces, and garages are vulnerable to freezing. Expanding ice creates pressure that can crack copper, PEX, or PVC lines.',
          'High water pressure or aging fittings can also fail unexpectedly, releasing pressurized water into ceilings and wall cavities.',
        ],
      },
      {
        heading: 'Immediate Steps When a Pipe Bursts',
        paragraphs: [
          'Shut off your main water valve immediately to stop the flow of water. Open nearby cold-water faucets to relieve remaining line pressure, and contact a licensed plumber to repair the broken pipe.',
          'At the same time, address the water that has already escaped into flooring, drywall, and insulation.',
        ],
      },
      {
        heading: 'Hidden Moisture Behind Walls and Ceilings',
        paragraphs: [
          'Pressurized water from a burst pipe often travels along joists, behind cabinets, and inside wall cavities where it is not visible on the surface. Thermal moisture detection helps locate damp framing and subfloors so nothing is left wet.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Burst Pipe Water Cleanup in Kent', url: '/burst-pipe-water-cleanup-kent-wa' },
      { label: 'Water Damage Restoration in Kent, WA', url: '/water-damage-restoration-kent-wa' },
      { label: 'Tukwila Water Leak Damage Cleanup', url: '/burst-pipe-water-cleanup-tukwila-wa' },
      { label: 'Contact Our Kent Team', url: '/contact' },
    ],
  },
  {
    slug: 'water-removal-vs-water-extraction',
    title: "Water Removal vs. Water Extraction: What's the Difference?",
    seoTitle: 'Water Removal vs. Water Extraction | Kent Water Restoration Guide',
    metaDescription:
      'Understand the difference between water removal, deep water extraction, and structural drying for homes in Kent, WA.',
    excerpt:
      'Many homeowners use water removal and water extraction interchangeably, but each plays a distinct role in drying out a water-damaged home.',
    publishedAt: '2026-12-18',
    readTime: '3 min read',
    category: 'Restoration Process',
    image: 'https://images.pexels.com/photos/4030028/pexels-photo-4030028.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Carpeted residential room prepared for water extraction and drying',
    sections: [
      {
        heading: 'What Is Water Removal?',
        paragraphs: [
          'Water removal refers to clearing visible, standing water from floors, basements, and living spaces as quickly as possible. Pumps and high-capacity vacuums remove bulk water so it stops spreading into adjacent rooms.',
        ],
      },
      {
        heading: 'What Is Water Extraction?',
        paragraphs: [
          'Water extraction goes deeper. Even after standing water is cleared, carpets, padding, and porous subfloors hold absorbed moisture. Weighted extraction tools pull trapped water out of fibers and subfloor materials before drying equipment is set up.',
        ],
      },
      {
        heading: 'Why Structural Drying Comes Next',
        paragraphs: [
          'Extraction removes liquid water, while structural drying uses air movers and low-grain refrigerant (LGR) dehumidifiers to pull remaining bound moisture out of drywall, wood framing, and concrete.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Water Removal in Kent, WA', url: '/water-removal-kent-wa' },
      { label: 'Water Extraction in Kent, WA', url: '/water-extraction-kent-wa' },
      { label: 'Water Damage Restoration in Kent, WA', url: '/water-damage-restoration-kent-wa' },
      { label: 'Structural Drying Services', url: '/structural-drying-kent-wa' },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
