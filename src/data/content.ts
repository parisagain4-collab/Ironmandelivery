import { IMAGES } from '../lib/assets'

export const SERVICE_CARDS = [
  {
    title: 'Dogs',
    text: 'Door-to-door dog relocation with climate-controlled carriers, scheduled walk breaks, and live checkpoint updates.',
    image: IMAGES.dogs,
    alt: 'Australian shepherd ready for travel',
  },
  {
    title: 'Cats',
    text: 'Quiet, secure cat transport with fitted travel kennels, calm handling, and photo check-ins along the route.',
    image: IMAGES.cats,
    alt: 'Black and white cat resting on a carrier',
  },
  {
    title: 'Small Pets',
    text: 'Careful ground transport for rabbits and other small companions, with species-appropriate crates and rest stops.',
    image: IMAGES.smallPets,
    alt: 'White rabbit in a garden setting',
  },
  {
    title: 'Approved Travel Kennels',
    text: 'Airline- and road-ready kennels sized to your pet, supplied or inspected before pickup.',
    image: IMAGES.kennels,
    alt: 'Golden retriever resting in a secure travel crate',
  },
  {
    title: 'Priority Packages',
    text: 'Tracked priority parcels with checkpoint history from pickup through delivery.',
    image: IMAGES.packages,
    alt: 'Handler sealing a priority parcel',
  },
  {
    title: 'Express Freight',
    text: 'Nationwide express freight for time-sensitive goods, with live van location and delivery confirmation.',
    image: IMAGES.freight,
    alt: 'Delivery van staged for a scheduled pickup',
  },
] as const

export const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Request a Quote',
    text: 'Tell us the pet or package details, travel dates, and pickup window. Dispatch replies with a clear itinerary and price.',
  },
  {
    step: '02',
    title: 'Travel Kennel & Prep',
    text: 'We confirm crate fit, documents, and care notes so your pet or parcel is ready before the van arrives.',
  },
  {
    step: '03',
    title: 'Route & Itinerary',
    text: 'You receive the planned route, rest stops, and expected arrival so every stage is visible in advance.',
  },
  {
    step: '04',
    title: 'Door-to-Door Pickup',
    text: 'A handler collects your pet or package at the agreed address and logs the first live checkpoint.',
  },
  {
    step: '05',
    title: 'Climate-Controlled Live Transport',
    text: 'Pets travel in a monitored cabin with hydration and walk breaks. Packages stay on a tracked express route.',
  },
  {
    step: '06',
    title: 'Safe Handover',
    text: 'We deliver to the agreed destination and close the journey with a final checkpoint and confirmation.',
  },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'Max arrived calm and well cared for. We watched every checkpoint from Dallas to Chicago, including the rest stop in Memphis, and the handler notes gave us real peace of mind.',
    name: 'Jordan Hale',
    route: 'Dallas to Chicago',
    pet: 'Golden Retriever Max',
  },
  {
    quote:
      'The New York to Miami parcel arrived on the promised window. Tracking was clear, the updates were professional, and dispatch answered every question the same day.',
    name: 'Avery Chen',
    route: 'New York to Miami',
    pet: 'Priority documents',
  },
  {
    quote:
      'Relocating our cat from Los Angeles to Austin felt overwhelming until Iron Man Delivery walked us through the kennel, pickup, and arrival. She settled in the same evening.',
    name: 'Elena Ruiz',
    route: 'Los Angeles to Austin',
    pet: 'Domestic shorthair Luna',
  },
  {
    quote:
      'As a military family we needed a PCS move handled with precision. The itinerary, crate prep, and live tracking made a long trip feel organized from start to finish.',
    name: 'Marcus Bennett',
    route: 'San Antonio to Norfolk',
    pet: 'Labrador Cooper',
  },
] as const

export const FAQS = [
  {
    q: 'How do I track a shipment?',
    a: 'Open the Track page and enter the IMD tracking code from your confirmation email. The live portal shows location, stage, ETA, and checkpoint history.',
  },
  {
    q: 'What happens if the van pauses?',
    a: 'The tracker shows a PAUSED / STOP banner with the stop location, reason, and expected resume time. The same event is added to the checkpoint timeline.',
  },
  {
    q: 'Can family follow a pet trip from another phone?',
    a: 'Yes. Dispatch can send a shareable live tracking link. Opening it loads the latest location, pause status, and pet-care notes on any device.',
  },
  {
    q: 'Do you transport cats and small pets?',
    a: 'Yes. We relocate dogs, cats, and small pets such as rabbits, using travel kennels sized for the animal and rest stops planned for the route.',
  },
  {
    q: 'Can you help with a military or PCS move?',
    a: 'Yes. We coordinate pet relocation around PCS dates, documents, and arrival windows, and keep you updated from pickup through handover.',
  },
  {
    q: 'How do I request a quote?',
    a: 'Use the Contact page form or email dispatch. Include origin, destination, travel dates, and whether you are shipping a pet or a package.',
  },
] as const

export const SAFETY_STANDARDS = [
  {
    title: 'Climate-monitored cabin',
    text: 'Crate temperature is logged on every pet shipment and shown on the live tracker.',
  },
  {
    title: 'Hydration and walk cadence',
    text: 'Handlers record water and walk check-ins, including scheduled halfway rest stops.',
  },
  {
    title: 'Approved travel kennels',
    text: 'Kennels are sized so the pet can stand, turn, and lie down comfortably for the journey.',
  },
  {
    title: 'Documented handoff',
    text: 'Pickup, transit, pause, and delivery events are written to a chronological checkpoint history.',
  },
] as const
