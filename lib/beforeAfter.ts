// Before/after photo pairs from real MOMO Air Care jobs, shown on the
// homepage above the $179 deal banner. To add a pair: drop the two photos
// in public/results/ (900x1200 JPEG, EXIF stripped) and add an entry here.
export type BeforeAfterPair = {
  id: string;
  title: string;
  caption: string;
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
};

export const BEFORE_AFTER: BeforeAfterPair[] = [
  {
    id: 'air-duct',
    title: 'Air Duct Cleaning',
    caption:
      'Inside a customer’s air duct before and after our cleaning. The rotary brush strips out the built up dust, lint, and debris and leaves clean bare metal.',
    before: '/results/duct-before.jpg',
    after: '/results/duct-after.jpg',
    altBefore: 'Inside an air duct before cleaning, coated with dust and debris',
    altAfter: 'The same air duct after cleaning, down to clean bare metal',
  },
];
