export interface SeedReview {
  id: string;
  reviewerName: string;
  relationship: string;
  rating: number;
  title: string | null;
  content: string;
  createdAt: string;
}

export const SEED_REVIEWS: SeedReview[] = [
  {
    id: "seed-review-1",
    reviewerName: "Margaret & Alistair Frame",
    relationship: "Family Member (Beith, North Ayrshire)",
    rating: 5,
    title: "Exceptional dignity, warmth, and consistency for my mother",
    content:
      "Double Crown Healthcare stepped in at a very stressful time for our family in Beith. Their coordinators arranged a personalised domiciliary care package within 48 hours, and the same two wonderful SSSC-registered carers visit Mum every day. She feels safe, respected, and genuinely looks forward to their company.",
    createdAt: "2026-09-12T10:30:00.000Z",
  },
  {
    id: "seed-review-2",
    reviewerName: "Callum MacLeod",
    relationship: "Son of Client (Paisley, Renfrewshire)",
    rating: 5,
    title: "Outstanding dementia support that gave our family peace of mind",
    content:
      "Finding specialist dementia care in Renfrewshire that actually honours familiar routines made all the difference for my dad. Olamide and the care coordination team keep us updated after every visit and adjust the care plan proactively whenever Dad's needs change.",
    createdAt: "2026-09-25T14:15:00.000Z",
  },
  {
    id: "seed-review-3",
    reviewerName: "Dr. Fiona Kerr",
    relationship: "Community Care Partner (Greater Glasgow)",
    rating: 5,
    title: "Responsive, clinically diligent, and Care Inspectorate compliant",
    content:
      "Working alongside Double Crown Healthcare on hospital-to-home discharge packages has been seamless. Their communication with district nursing teams, medication prompting accuracy, and 24/7 on-call accountability set a benchmark for housing support across the West of Scotland.",
    createdAt: "2026-10-04T09:00:00.000Z",
  },
  {
    id: "seed-review-4",
    reviewerName: "Eileen Stewart",
    relationship: "Supported Living Client (Kilwinning, North Ayrshire)",
    rating: 5,
    title: "Empowered to stay independent in my own home",
    content:
      "The support workers from Double Crown never rush me or take over — they support me to do things my own way, help me get out to local community groups, and treat my home with complete respect. I couldn't ask for a kinder team.",
    createdAt: "2026-10-14T16:45:00.000Z",
  },
  {
    id: "seed-review-5",
    reviewerName: "Gordon & Helen Campbell",
    relationship: "Daughter & Son-in-Law (Johnstone, Renfrewshire)",
    rating: 5,
    title: "Reliable respite cover when we needed it most",
    content:
      "As full-time family carers, we were exhausted and nervous about leaving Helen's father with anyone else. Double Crown's respite care team took the time to learn every detail of his routine beforehand. We returned to find him happy, comfortable, and well looked after.",
    createdAt: "2026-10-21T11:20:00.000Z",
  },
  {
    id: "seed-review-6",
    reviewerName: "Morag Henderson",
    relationship: "Niece of Live-In Care Client (Glasgow Southside)",
    rating: 5,
    title: "A true alternative to a residential care home",
    content:
      "My aunt was determined to remain in the home she has lived in for forty years. Double Crown Healthcare matched her with a compassionate live-in carer who feels like part of the family while maintaining the highest professional standards.",
    createdAt: "2026-10-28T15:10:00.000Z",
  },
];
