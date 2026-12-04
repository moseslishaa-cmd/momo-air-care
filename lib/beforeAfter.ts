// Before/after photo pairs from real MOMO Air Care jobs, shown on the
// homepage above the $179 deal banner. To add a pair: drop the two photos
// in public/results/ (900x1200 JPEG, EXIF stripped) and add an entry here.
export type BeforeAfterPair = {
  id: string;
  title: string;
  caption: string;
  // Owner-designed caption graphic shown under the slider instead of the
  // text card; title + caption still serve as its alt text.
  captionImage?: string;
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
};

export const BEFORE_AFTER: BeforeAfterPair[] = [
  {
    id: 'air-duct',
    title: 'Air Duct Cleaning',
    caption: 'A real customer duct. Brushed out to clean bare metal.',
    captionImage: '/results/caption-air-duct-2.webp',
    before: '/results/duct-before.jpg',
    after: '/results/duct-after.jpg',
    altBefore: 'Inside an air duct before cleaning, coated with dust and debris',
    altAfter: 'The same air duct after cleaning, down to clean bare metal',
  },
  {
    id: 'blower',
    title: 'Blower Cleaning',
    caption: 'A real blower fan. Cleaned out to remove dust, dirt, and debris.',
    captionImage: '/results/caption-blower-2.webp',
    before: '/results/blower-before.jpg',
    after: '/results/blower-after.jpg',
    altBefore: 'A blower fan wheel before cleaning, caked with dust and lint',
    altAfter: 'A blower fan wheel after cleaning, with clean metal blades',
  },
  {
    id: 'return',
    title: 'Return Cleaning',
    caption: 'A real return duct. Cleaned out to remove dust, dirt, and debris.',
    captionImage: '/results/caption-return-2.webp',
    before: '/results/return-before.jpg',
    after: '/results/return-after.jpg',
    altBefore: 'Inside a return duct before cleaning, buried under thick dust',
    altAfter: 'The return duct after cleaning, down to clean metal walls',
  },
];
