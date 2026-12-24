// All demo content lives here. Add a category or a product in this file only.
// Products come from the factory's 1688 shop (translated, photos cropped). Everything else is placeholder data.

const SITE = {
  brand: 'FONTITAN',
  email: 'sales@example.com',
  whatsapp: 'To be added',
  address: 'To be added',
  storageKey: 'titanium-b2b-demo:inquiry',
  demoNotice: { zh: '演示站 · 产品取自 1688 店铺，其余为占位内容', en: 'Demo site — products from the 1688 shop, other content is placeholder' },
  nav: [
    { label: 'Products', href: 'products.html', pages: ['products', 'product'] },
    { label: 'Factory', href: 'factory.html', pages: ['factory'] },
    { label: 'Request a Quote', href: 'inquiry.html', pages: ['inquiry'] },
  ],
  numbers: [
    { value: '10 pcs', label: 'Minimum order per stock style' },
    { value: '15–20 days', label: 'Bulk production lead time' },
    { value: 'Worldwide', label: 'Shipping by express, air or sea' },
  ],
  strengths: [
    { icon: 'factory', title: 'Direct from the factory', text: 'You talk to the people who cut, polish and pack your order.' },
    { icon: 'layers', title: 'Mix sizes in one order', text: 'Combine gauges, lengths and colors of the same style.' },
    { icon: 'pencil', title: 'Made to your drawing', text: 'Send a sketch or a sample and ask for a custom version.' },
    { icon: 'palette', title: 'Color finishes', text: 'High polish, gold, black and anodized colors.' },
    { icon: 'search', title: 'Checked before packing', text: 'Threads, stones and surfaces are inspected piece by piece.' },
    { icon: 'box', title: 'Your own packaging', text: 'Plain bags for resale, or packed with your label.' },
  ],
  process: [
    { title: 'Drawing', text: 'Confirm style, sizes and finish.' },
    { title: 'Cutting', text: 'Titanium rod is cut to length.' },
    { title: 'Machining', text: 'Posts, threads and ends are turned.' },
    { title: 'Polishing', text: 'Every surface is brought to a mirror finish.' },
    { title: 'Setting and color', text: 'Stones are set, colors are applied.' },
    { title: 'Inspection and packing', text: 'Pieces are checked, counted and packed.' },
  ],
  photos: [
    { label: 'Workshop overview', note: 'Wide shot of the production floor' },
    { label: 'Machining', note: 'Machines at work' },
    { label: 'Polishing', note: 'Close-up of the polishing station' },
    { label: 'Stone setting', note: 'Hands setting a stone' },
    { label: 'Quality check', note: 'Inspector with a microscope or gauge' },
    { label: 'Packing', note: 'Finished pieces, bagged and labeled' },
  ],
  facts: ['Founded', 'Workshop area', 'Team size', 'Monthly capacity'],
};

const CATEGORIES = [
  { id: 'ear', name: 'Ear', image: 'cat-ear', text: 'Labrets, shaped tops and stone studs for lobe, helix, tragus and conch.' },
  { id: 'nose', name: 'Nose', image: 'cat-nose', text: 'Hinged rings for the nostril and septum.' },
  { id: 'lip', name: 'Lip', image: 'cat-lip', text: 'Flat-back labret posts in polished and gold finishes.' },
  { id: 'navel', name: 'Navel', image: 'cat-navel', text: 'Curved barbells with butterfly, heart and round stone ends.' },
  { id: 'eyebrow', name: 'Eyebrow', image: 'cat-eyebrow', text: 'Short curved barbells with ball or cone ends.' },
  { id: 'tongue', name: 'Tongue', image: 'cat-tongue', text: 'Straight barbell posts in a long run of lengths.' },
];

const MATERIAL = 'Titanium';

// `photos` are file names under assets/img/products/; the first one is the main image.
// `size` is the length of a bar or the inner diameter of a ring; `sizeLabel` says which.
// FT-DEMO-* codes are stand-ins: the shop page lists no item code for those two products.
const PRODUCTS = [
  // Ear
  {
    sku: 'FT-ETS1012', cat: 'ear', name: 'Titanium Shape-Top Labret', type: 'Labret', photos: ['ft-ets1012-1.jpg'], hot: true,
    thread: 'Internally threaded', gauge: ['16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm', '10 mm', '12 mm'],
    stone: ['No stone'], finish: ['High polish'], moq: 10,
    text: 'Plain polished tops in five shapes: heart, moon, cross, star and lightning bolt. Sold as single pieces.',
  },
  {
    sku: 'FT-ETX10178', cat: 'ear', name: 'Titanium Push-Pin CZ Labret', type: 'Labret', photos: ['ft-etx10178-1.jpg'], hot: true,
    thread: 'Threadless (push-pin)', gauge: ['20G / 0.8 mm', '18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm'],
    stone: ['Clear CZ', 'Pink CZ', 'Aqua CZ', 'Purple CZ', 'Black CZ', 'Red CZ', 'Champagne CZ', 'AB CZ', 'Yellow CZ', 'Olive CZ', 'Orange CZ'],
    finish: ['High polish'], moq: 10,
    text: 'A prong-set stone on a push-pin top, in 3 or 4 mm. Order the top alone or with a flat-back post.',
  },
  {
    sku: 'FT-ETX-30032', cat: 'ear', name: 'Titanium Starburst CZ Labret', type: 'Labret', photos: ['ft-etx-30032-1.jpg', 'ft-etx-30032-2.jpg'], hot: true,
    thread: 'Internally threaded', gauge: ['18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm'],
    stone: ['Clear CZ', 'Aqua CZ', 'Pink CZ', 'Red CZ', 'AB CZ', 'Purple CZ'], finish: ['High polish', 'Gold'], moq: 10,
    text: 'An eight-point star with a small stone at the center, in two sizes. Order the top alone or with a post.',
  },
  {
    sku: 'FT-ETX10092', cat: 'ear', name: 'Titanium Four-Point Star Dangle Labret', type: 'Labret', photos: ['ft-etx10092-1.jpg', 'ft-etx10092-2.jpg'],
    thread: 'Internally threaded', gauge: ['18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Length', size: ['8 mm'],
    stone: ['Clear CZ', 'Aqua CZ', 'Purple CZ', 'AB CZ', 'Pink CZ', 'Red CZ'], finish: ['High polish'], moq: 10,
    text: 'A bezel-set stone with a four-point star hanging below it. Order the top alone or with a post.',
  },
  {
    sku: 'FT-ETX10122', cat: 'ear', name: 'Titanium Spike and CZ Barbell', type: 'Straight barbell', photos: ['ft-etx10122-1.jpg', 'ft-etx10122-2.jpg'],
    thread: 'Internally threaded', gauge: ['16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm'],
    stone: ['Clear CZ', 'Aqua CZ', 'Pink CZ', 'AB CZ', 'Red CZ', 'Purple CZ'], finish: ['High polish'], moq: 10,
    text: 'A cone on one end and a 5 mm prong-set stone on the other. Cones run from 3 × 3 mm to 5 × 10 mm.',
  },
  {
    sku: 'FT-DEMO-02', cat: 'ear', name: 'Titanium Prong-Set CZ Labret', type: 'Labret', photos: ['ft-demo-02-1.jpg'],
    thread: 'Internally threaded', gauge: ['16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm'],
    stone: ['Clear CZ', 'Pink CZ', 'Aqua CZ', 'Purple CZ', 'Black CZ', 'Red CZ', 'Champagne CZ', 'AB CZ', 'Yellow CZ', 'Olive CZ', 'Orange CZ'],
    finish: ['High polish'], moq: 10,
    text: 'A round stone in a four-prong setting, in 3 to 8 mm and a wide range of colors.',
  },

  // Nose
  {
    sku: 'FT-ETG100040', cat: 'nose', name: 'Titanium Hinged Seamless Ring', type: 'Hinged ring', photos: ['ft-etg100040-1.jpg', 'ft-etg100040-2.jpg'], hot: true,
    thread: 'Hinged, no thread', gauge: ['18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Inner diameter', size: ['6 mm', '8 mm', '10 mm', '12 mm', '14 mm'],
    stone: ['No stone'], finish: ['High polish', 'Gold', 'Rose gold', 'Rainbow', 'Black'], moq: 10,
    text: 'A plain ring that opens on a hinge and closes flush. Worn in the nose, lip and ear.',
  },
  {
    sku: 'FT-ET10081', cat: 'nose', name: 'Titanium Opal-Edge Hinged Ring', type: 'Hinged ring', photos: ['ft-et10081-1.jpg'],
    thread: 'Hinged, no thread', gauge: ['16G / 1.2 mm'], sizeLabel: 'Inner diameter', size: ['6 mm', '8 mm', '10 mm'],
    stone: ['Blue opal', 'White opal', 'Pink opal'], finish: ['High polish'], moq: 10,
    text: 'A hinged ring with a band of opal set along the outer edge. Worn in the septum and the ear.',
  },
  {
    sku: 'FT-ETX-40002', cat: 'nose', name: 'Titanium Teardrop Opal Septum Ring', type: 'Hinged ring', photos: ['ft-etx-40002-1.jpg', 'ft-etx-40002-2.jpg'],
    thread: 'Hinged, no thread', gauge: ['16G / 1.2 mm'], sizeLabel: 'Inner diameter', size: ['8 mm', '10 mm'],
    stone: ['White opal', 'Blue opal', 'Pink opal', 'No stone'], finish: ['High polish'], moq: 10,
    text: 'A teardrop-shaped hinged ring with opal along the lower edge, or plain.',
  },

  // Lip
  {
    sku: 'FT-ETS-10001', cat: 'lip', name: 'Titanium Flat-Back Labret Post, 4 mm Disc', type: 'Labret post', photos: ['ft-ets-10001-2.jpg'], hot: true,
    thread: 'Internal thread, external thread or push-pin', gauge: ['16G / 1.2 mm'], sizeLabel: 'Length', size: ['4 mm', '5 mm', '6 mm', '7 mm', '8 mm', '9 mm', '10 mm'],
    stone: ['No stone'], finish: ['High polish'], moq: 20,
    text: 'One post, three ways to hold the top: internal thread, external thread or a push-pin socket.',
  },
  {
    sku: 'FT-DEMO-01', cat: 'lip', name: 'Titanium Flat-Back Labret Post, Small Disc', type: 'Labret post', photos: ['ft-demo-01-1.jpg'], hot: true,
    thread: 'Internally threaded', gauge: ['18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Length', size: ['4 mm', '5 mm', '6 mm', '7 mm', '8 mm', '9 mm', '10 mm', '12 mm', '14 mm'],
    stone: ['No stone'], finish: ['High polish'], moq: 20,
    text: 'A replacement post with a small flat disc in 2.5, 3 or 4 mm. Takes any matching screw-in top.',
  },
  {
    sku: 'FT-ETG-10031', cat: 'lip', name: 'Titanium Gold Flat-Back Labret Post', type: 'Labret post', photos: ['ft-etg-10031-1.jpg'],
    thread: 'Internally threaded', gauge: ['18G / 1.0 mm', '16G / 1.2 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm', '10 mm'],
    stone: ['No stone'], finish: ['Gold'], moq: 10,
    text: 'The flat-back post in a gold color finish, with a 4 mm disc.',
  },

  // Navel
  {
    sku: 'FT-TTX10010', cat: 'navel', name: 'Titanium Butterfly CZ Navel Curve', type: 'Curved barbell', photos: ['ft-ttx10010-1.jpg'], hot: true,
    thread: 'Internally threaded', gauge: ['14G / 1.6 mm'], sizeLabel: 'Length', size: ['10 mm', '12 mm'],
    stone: ['Clear CZ'], finish: ['High polish', 'Gold'], moq: 10,
    text: 'Four marquise stones arranged as a butterfly, with a small stone on the top ball.',
  },
  {
    sku: 'FT-TTX10068', cat: 'navel', name: 'Titanium Heart CZ Navel Curve', type: 'Curved barbell', photos: ['ft-ttx10068-1.jpg'],
    thread: 'Internally threaded', gauge: ['14G / 1.6 mm'], sizeLabel: 'Length', size: ['10 mm', '12 mm'],
    stone: ['Pink CZ', 'Purple CZ', 'Clear CZ', 'AB CZ', 'Black CZ', 'Aqua CZ', 'Red CZ', 'Yellow CZ'], finish: ['High polish'], moq: 10,
    text: 'A heart-cut stone in a four-prong setting, with a matching round stone on top.',
  },
  {
    sku: 'FT-TTX10080', cat: 'navel', name: 'Titanium Double Bezel CZ Navel Curve', type: 'Curved barbell', photos: ['ft-ttx10080-1.jpg'],
    thread: 'Internally threaded', gauge: ['14G / 1.6 mm'], sizeLabel: 'Length', size: ['8 mm', '10 mm', '12 mm', '14 mm'],
    stone: ['Clear CZ', 'Pink CZ', 'Aqua CZ', 'Rainbow CZ', 'Green CZ'], finish: ['High polish'], moq: 10,
    text: 'Round stones set flush in two cylinders: 5 mm on top, 8 mm below.',
  },

  // Eyebrow
  {
    sku: 'FT-ET10076', cat: 'eyebrow', name: 'Titanium Curved Barbell, Ball or Cone Ends', type: 'Curved barbell', photos: ['ft-et10076-1.jpg'], hot: true,
    thread: 'Internally threaded', gauge: ['16G / 1.2 mm', '14G / 1.6 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm', '10 mm', '12 mm', '14 mm'],
    stone: ['No stone'], finish: ['High polish'], moq: 10,
    text: 'A curved bar with two screw-in ends: balls in 3, 4 or 5 mm, or cones in 3 × 3 or 4 × 4 mm. Also used for ear placements.',
  },

  // Tongue
  {
    sku: 'FT-ZG-0022', cat: 'tongue', name: 'Titanium Straight Barbell Post', type: 'Barbell post', photos: ['ft-zg-0022-1.jpg'],
    thread: 'Internally threaded', gauge: ['16G / 1.2 mm', '14G / 1.6 mm'], sizeLabel: 'Length', size: ['6 mm', '8 mm', '10 mm', '12 mm', '14 mm', '16 mm', '18 mm', '20 mm', '22 to 40 mm'],
    stone: ['No stone'], finish: ['High polish'], moq: 20,
    text: 'A straight bar threaded at both ends, supplied without balls. Lengths run from 6 to 40 mm.',
  },
];

const BUSINESS_TYPES = ['Wholesaler', 'Brand', 'Piercing studio', 'Other'];

const COUNTRIES = [
  'Argentina', 'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'Chile', 'Colombia', 'Czechia', 'Denmark',
  'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'India', 'Indonesia', 'Ireland', 'Israel', 'Italy', 'Japan',
  'Malaysia', 'Mexico', 'Netherlands', 'New Zealand', 'Norway', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Romania',
  'Saudi Arabia', 'Singapore', 'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey',
  'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam', 'Other (name it in the message)',
];
