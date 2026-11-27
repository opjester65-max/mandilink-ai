import { DeficitGap, Listing, ProduceCode, Store, VisualGrade } from '../contracts';

export interface MarketScenario {
  index: 1 | 2 | 3 | 4 | 5 | 6;
  code: string;
  title: string;
  shortLabel: string;
  samplePhotoKey: 'tomatoes' | 'spinach' | 'guava';
  dayOfWeekLabel: string;
  produce: ProduceCode;
  visualGrade: Exclude<VisualGrade, 'uncertain'>;
  confidenceScore: number;
  listingId: string;
  gradeId: string;
  storeId: string;
  neighborhoodId: string;
  neighborhoodName: string;
  growerPlotName: string;
  growerDisplayName: string;
  storeName: string;
  availableKg: number;
  askPkrKg: number;
  estimatedDemandKg: number;
  plannedSupplyKg: number;
  gapKg: number;
  riskTier: 'CRITICAL_SHORTAGE' | 'MODERATE_SHORTAGE' | 'BALANCED';
  pickupLat: number;
  pickupLng: number;
  storeLat: number;
  storeLng: number;
  observations: string[];
  observationsUr: string[];
  listingDescriptionEn: string;
  listingDescriptionUr: string;
  counterQtyKg: number;
  counterPricePkrKg: number;
  draftEnVariants: string[];
  draftUrVariants: string[];
  explainVariants: string[];
  explainUrVariants: string[];
  strategyVariants: string[];
}

export const MULTAN_STORE_COORDINATES: Record<string, { lat: number; lng: number }> = {
  'Gulgasht Corner Store': { lat: 30.2251, lng: 71.4935 },
  'Lohari Gate Mart': { lat: 30.1992, lng: 71.4695 },
  'Mumtazabad Kiryana': { lat: 30.181, lng: 71.492 },
  'New Multan Mini-Mart': { lat: 30.2145, lng: 71.509 },
  'MDA Chowk Store': { lat: 30.2055, lng: 71.4545 },
  'Chungi No. 9 Shop': { lat: 30.211, lng: 71.4795 },
  'Shah Rukn General Store': { lat: 30.1925, lng: 71.5034 },
};

export const SIMULATION_SCENARIOS: MarketScenario[] = [
  {
    index: 1,
    code: 'MULTAN-01',
    title: 'Ripe Multan Tomatoes',
    shortLabel: '1. Ripe Tomatoes · Gulgasht (24 kg gap)',
    samplePhotoKey: 'tomatoes',
    dayOfWeekLabel: 'Friday Peak',
    produce: 'tomato',
    visualGrade: 'A',
    confidenceScore: 96,
    listingId: '66666666-6666-6666-6666-666666666601',
    gradeId: '55555555-5555-5555-5555-555555555501',
    storeId: '44444444-4444-4444-4444-444444444401',
    neighborhoodId: '11111111-1111-1111-1111-111111111101',
    neighborhoodName: 'Gulgasht Colony',
    growerPlotName: 'Chenab Community Garden',
    growerDisplayName: 'Bibi Fatima · Chenab Community Garden',
    storeName: 'Gulgasht Corner Store',
    availableKg: 30,
    askPkrKg: 120,
    estimatedDemandKg: 38,
    plannedSupplyKg: 14,
    gapKg: 24,
    riskTier: 'CRITICAL_SHORTAGE',
    pickupLat: 30.2455,
    pickupLng: 71.4718,
    storeLat: 30.2251,
    storeLng: 71.4935,
    observations: [
      'Uniform deep crimson skin with intact green calyx stems',
      'Firm exterior turgor with zero visible surface bruising or splitting',
      'Consistent medium-large sizing suited for Multan corner-store display',
    ],
    observationsUr: [
      'گہرا سرخ یکساں رنگ اور تازہ سبز ڈنٹھل موجود ہیں',
      'ٹماٹر مضبوط اور سخت ہیں، جلد پر کوئی خراش یا داغ نہیں',
      'ملتان کی دکانوں پر براہ راست فروخت کے لیے یکساں معیاری سائز',
    ],
    listingDescriptionEn:
      'Vine-ripened organic tomatoes picked early morning from Chenab Community Garden. High firmness, Grade A certified.',
    listingDescriptionUr:
      'چناب کمیونٹی گارڈن سے صبح سویرے چنے ہوئے تازہ گریڈ اے سرخ ٹماٹر، دکان پر فوری فروخت کے لیے تیار۔',
    counterQtyKg: 20,
    counterPricePkrKg: 110,
    draftEnVariants: [
      'Salam! Proposing a fair market counteroffer: 20 kg of Grade A Chenab tomatoes at PKR 110/kg (total PKR 2,200). Direct Gulgasht pickup trims mandi brokerage while guaranteeing Bibi Fatima fast settlement.',
      'Hello Bibi Fatima — Gulgasht Corner Store can lock 20 kg of tomatoes right now at PKR 110/kg for afternoon single-drop delivery, clearing 83% of our Friday shelf gap today.',
    ],
    draftUrVariants: [
      'السلام علیکم! منڈی کے آج کے نرخ اور صبح کی تازہ فصل کو مدنظر رکھتے ہوئے، ہم 20 کلو گریڈ اے ٹماٹر 110 روپے فی کلو (کل 2,200 روپے) میں لینے کی پیشکش کر رہے ہیں تاکہ دکان اور کاشتکار دونوں کا منافع برقرار رہے۔',
      'السلام علیکم بی بی فاطمہ! گلگشت کارنر اسٹور آج دوپہر کی ترسیل کے لیے 20 کلو تازہ ٹماٹر 110 روپے فی کلو پر فوری بک کرنے کے لیے تیار ہے، ادائیگی موقع پر کی جائے گی۔',
    ],
    explainVariants: [
      'Shortage Math: Gulgasht Corner Store projects a 24 kg Friday deficit (38 kg expected demand minus 14 kg planned commercial drop). Locking 20 kg at PKR 110/kg closes 83% of the shortfall immediately while leaving 10 kg open.',
      'Census Audit: Gulgasht Colony (8,400 households) sees a Friday demand spike to 38 kg. With 14 kg scheduled commercially, 20 kg from Chenab (3.0 km away) leaves only 4 kg unmet.',
    ],
    explainUrVariants: [
      'مارکیٹ کا حساب: گلگشت اسٹور پر آج 24 کلو ٹماٹر کی کمی ہے (38 کلو طلب منفی 14 کلو سپلائی)۔ 20 کلو لاٹ سے 83 فیصد کمی فوری پوری ہو جائے گی۔',
    ],
    strategyVariants: [
      'Dispatch 24 kg of Grade A tomatoes from Bibi Fatima · Chenab Community Garden (~3.0 km from Gulgasht Corner Store) to eliminate 100% of the 24 kg Friday deficit. Target PKR 110/kg for single-drop afternoon pickup and keep 6 kg open for adjacent neighborhood stalls.',
      'Prioritize Gulgasht Corner Store first: locking 20–24 kg of Bibi Fatima vine tomatoes near PKR 110/kg cuts wholesaler spoilage delay by over 3 hours while protecting store retail margins.',
    ],
  },
  {
    index: 2,
    code: 'MULTAN-02',
    title: 'Fresh Leafy Spinach / Palak',
    shortLabel: '2. Fresh Spinach · Lohari Gate (18 kg deficit)',
    samplePhotoKey: 'spinach',
    dayOfWeekLabel: 'Morning Leafy Peak',
    produce: 'spinach',
    visualGrade: 'A',
    confidenceScore: 94,
    listingId: '66666666-6666-6666-6666-666666666612',
    gradeId: '55555555-5555-5555-5555-555555555512',
    storeId: '44444444-4444-4444-4444-444444444412',
    neighborhoodId: '11111111-1111-1111-1111-111111111103',
    neighborhoodName: 'Bohar & Lohari Gate Walled City',
    growerPlotName: 'Qasimpur Urban Plot',
    growerDisplayName: 'Bibi Fatima · Qasimpur Urban Plot',
    storeName: 'Lohari Gate Mart',
    availableKg: 22,
    askPkrKg: 90,
    estimatedDemandKg: 28,
    plannedSupplyKg: 10,
    gapKg: 18,
    riskTier: 'CRITICAL_SHORTAGE',
    pickupLat: 30.238,
    pickupLng: 71.451,
    storeLat: 30.1992,
    storeLng: 71.4695,
    observations: [
      'Broad, crisp dark-green desi palak leaves with upright stem turgor',
      'Clean freshly tied bundles free from yellowing or heat-edge wilting',
      'No mud spotting or insect perforations across visible leaf layers',
    ],
    observationsUr: [
      'دیسی پالک کے چوڑے، گہرے سبز اور کرارے پتے بالکل تازہ ہیں',
      'صاف ستھری گٹھیاں جن میں پیلا پن یا مرجھاہٹ نہیں ہے',
      'پتوں پر مٹی یا کیڑوں کے کوئی نشانات موجود نہیں',
    ],
    listingDescriptionEn:
      'Morning-cut desi palak bundles from Qasimpur Urban Plot. Mist-cooled crisp dark green leaves ready for immediate retail.',
    listingDescriptionUr:
      'قاسم پور شہری پلاٹ سے صبح کٹی ہوئی تازہ دیسی پالک کی گٹھیاں، فوری فروخت کے لیے ہری اور کراری۔',
    counterQtyKg: 18,
    counterPricePkrKg: 82,
    draftEnVariants: [
      'Salam! Lohari Gate Mart needs 18 kg of fresh palak before evening rush. Offering PKR 82/kg (PKR 1,476 total) for Qasimpur Urban Plot same-morning drop before midday heat.',
      'Direct offer for Bibi Fatima · Qasimpur Urban Plot: 18 kg spinach bundles at PKR 82/kg saves chilling transport overhead and fills 100% of our Walled City leafy greens deficit.',
    ],
    draftUrVariants: [
      'السلام علیکم! لوہاری گیٹ مارٹ کو شام سے پہلے 18 کلو تازہ پالک درکار ہے۔ قاسم پور پلاٹ سے براہ راست ترسیل کے لیے فی کلو 82 روپے (کل 1,476 روپے) کی پیشکش حاضر ہے۔',
      'السلام علیکم بی بی فاطمہ! ہم 18 کلو دیسی پالک 82 روپے فی کلو کے حساب سے فوری لینے کے لیے تیار ہیں تاکہ گرمی سے پہلے تازہ سبزی دکان پر پہنچ سکے۔',
    ],
    explainVariants: [
      'Shortage Math: Lohari Gate Mart faces an 18 kg palak deficit (28 kg household demand minus 10 kg commercial supply). Matching 18 kg from Qasimpur Urban Plot achieves 100% shelf recovery with 4 kg surplus remaining.',
      'Perishability Priority: Leafy palak loses 18% weight in open wholesale transit. Qasimpur is 4.7 km northwest of Lohari Gate, cutting transit to ~14 mins.',
    ],
    explainUrVariants: [
      'مارکیٹ کا حساب: لوہاری گیٹ مارٹ میں پالک کی 18 کلو کمی ہے (28 کلو طلب منفی 10 کلو سپلائی)۔ قاسم پور پلاٹ سے 18 کلو سپلائی 100 فیصد کمی پوری کر دے گی۔',
    ],
    strategyVariants: [
      'Route 18 kg of Grade A spinach from Qasimpur Urban Plot to Lohari Gate Mart (~4.7 km) immediately to resolve 100% of the 18 kg leafy deficit before noon temperatures peak. Lock near PKR 82/kg and hold 4 kg for neighboring bazaar stalls.',
      'Leafy greens decay fastest in Multan afternoon heat: lock all 18 kg needed by Lohari Gate Mart now at PKR 82/kg for shaded rickshaw dispatch.',
    ],
  },
  {
    index: 3,
    code: 'MULTAN-03',
    title: 'Sweet Guava / Amrood Crate',
    shortLabel: '3. Sweet Guava · Mumtazabad (15 kg gap)',
    samplePhotoKey: 'guava',
    dayOfWeekLabel: 'Midday Orchard Lot',
    produce: 'guava',
    visualGrade: 'B',
    confidenceScore: 89,
    listingId: '66666666-6666-6666-6666-666666666613',
    gradeId: '55555555-5555-5555-5555-555555555513',
    storeId: '44444444-4444-4444-4444-444444444413',
    neighborhoodId: '11111111-1111-1111-1111-111111111102',
    neighborhoodName: 'Mumtazabad',
    growerPlotName: 'Bosan Road Orchard',
    growerDisplayName: 'Bibi Fatima · Bosan Road Orchard',
    storeName: 'Mumtazabad Kiryana',
    availableKg: 24,
    askPkrKg: 115,
    estimatedDemandKg: 25,
    plannedSupplyKg: 10,
    gapKg: 15,
    riskTier: 'MODERATE_SHORTAGE',
    pickupLat: 30.233,
    pickupLng: 71.486,
    storeLat: 30.181,
    storeLng: 71.492,
    observations: [
      'Fragrant yellow-green Multan guavas with light sun-freckling on outer rind',
      'Firm crisp interior texture free from soft spots or stem-end rot',
      'Grade B visual grading suited for high-velocity value retail at PKR 105–115/kg',
    ],
    observationsUr: [
      'خوشبودار سبز اور ہلکے پیلے ملتان امرود جن پر معمولی دھوپ کے نشانات ہیں',
      'پھل اندر سے سخت اور میٹھا ہے، کسی قسم کا گلاؤ یا نرم حصہ نہیں',
      'گریڈ بی لاٹ مناسب نرخ پر روزمرہ صارفین کے لیے بہترین انتخاب ہے',
    ],
    listingDescriptionEn:
      'Orchard-picked sweet white guavas (amrood) from Bosan Road Orchard. Minor surface freckles only; crisp aromatic Grade B lot.',
    listingDescriptionUr:
      'بوسن روڈ باغ کے میٹھے اور خوشبودار امرود، معمولی سطحی نشانات کے باوجود ذائقے اور معیار میں بہترین گریڈ بی لاٹ۔',
    counterQtyKg: 15,
    counterPricePkrKg: 105,
    draftEnVariants: [
      'Salam! Mumtazabad Kiryana would like 15 kg of Grade B Bosan Road guavas at PKR 105/kg (PKR 1,575 total) reflecting light skin freckling for fast evening turnover.',
      'Fair counteroffer for Bibi Fatima · Bosan Road Orchard: 15 kg amrood at PKR 105/kg resolves 100% of our Mumtazabad fruit gap today.',
    ],
    draftUrVariants: [
      'السلام علیکم! ممتاز آباد کریانہ کو آج 15 کلو میٹھے امرود درکار ہیں۔ ہلکے سطحی نشانات کو دیکھتے ہوئے 105 روپے فی کلو (کل 1,575 روپے) کی مناسب پیشکش حاضر ہے۔',
      'السلام علیکم بی بی فاطمہ! بوسن روڈ باغ کے 15 کلو امرود 105 روپے فی کلو پر فوری اٹھانے کے لیے تیار ہیں تاکہ شام تک دکان کی ڈیمانڈ پوری ہو سکے۔',
    ],
    explainVariants: [
      'Shortage Math: Mumtazabad Kiryana expects 25 kg guava demand against 10 kg commercial supply, creating a 15 kg deficit. Ordering 15 kg covers 100% of the gap while leaving 9 kg open in the 24 kg orchard crate.',
      'Grade B Economics: Light surface freckling lowers Grade A display premium, so PKR 105/kg expands neighborhood affordability without cutting grower farmgate income.',
    ],
    explainUrVariants: [
      'مارکیٹ کا حساب: ممتاز آباد کریانہ پر امرود کی 15 کلو کمی ہے (25 کلو طلب منفی 10 کلو سپلائی)۔ 15 کلو لینے سے پوری کمی ختم ہو جائے گی۔',
    ],
    strategyVariants: [
      'Match 15 kg of Grade B guavas from Bosan Road Orchard to Mumtazabad Kiryana (~5.8 km north-south corridor) to close 100% of the 15 kg shortfall. Offer PKR 105/kg reflecting cosmetic skin freckles and market the remaining 9 kg nearby.',
      'Because this Bosan Road guava crate is aromatic Grade B, pricing near PKR 105/kg guarantees 100% same-day clearance in Mumtazabad without overnight cold storage.',
    ],
  },
  {
    index: 4,
    code: 'MULTAN-04',
    title: 'Vine Tomatoes — Mixed Ripeness',
    shortLabel: '4. Vine Tomatoes · New Multan (22 kg gap)',
    samplePhotoKey: 'tomatoes',
    dayOfWeekLabel: 'Afternoon Restock',
    produce: 'tomato',
    visualGrade: 'B',
    confidenceScore: 87,
    listingId: '66666666-6666-6666-6666-666666666614',
    gradeId: '55555555-5555-5555-5555-555555555514',
    storeId: '44444444-4444-4444-4444-444444444414',
    neighborhoodId: '11111111-1111-1111-1111-111111111102',
    neighborhoodName: 'New Multan Colony',
    growerPlotName: 'Shah Rukn-e-Alam Farm',
    growerDisplayName: 'Bibi Fatima · Shah Rukn-e-Alam Farm',
    storeName: 'New Multan Mini-Mart',
    availableKg: 26,
    askPkrKg: 105,
    estimatedDemandKg: 32,
    plannedSupplyKg: 10,
    gapKg: 22,
    riskTier: 'CRITICAL_SHORTAGE',
    pickupLat: 30.1935,
    pickupLng: 71.5015,
    storeLat: 30.2145,
    storeLng: 71.509,
    observations: [
      'Mixed breaker-pink and full-red vine tomatoes offering 48-hour shelf buffer',
      'Clean unbroken skins with occasional varied fruit size across crate layers',
      'Well suited for neighborhood mini-mart multi-day kitchen shoppers',
    ],
    observationsUr: [
      'ہلکے گلابی اور گہرے سرخ مکس ٹماٹر جو دو دن تک تروتازہ رہ سکتے ہیں',
      'ٹماٹروں کی جلد سالم ہے، صرف سائز میں ہلکا سا فرق موجود ہے',
      'نیو ملتان منی مارٹ کے صارفین کے لیے پائیدار اور مناسب گریڈ بی لاٹ',
    ],
    listingDescriptionEn:
      'Mixed-ripeness vine tomatoes from Shah Rukn-e-Alam Farm — ideal 2-day shelf life for neighborhood grocery counters.',
    listingDescriptionUr:
      'شاہ رکن عالم فارم کے تازہ مکس پکے ہوئے ٹماٹر، گھریلو استعمال اور دو دن کی شیلف لائف کے لیے بہترین گریڈ بی لاٹ۔',
    counterQtyKg: 22,
    counterPricePkrKg: 96,
    draftEnVariants: [
      'Salam! New Multan Mini-Mart can take all 22 kg needed for our evening gap at PKR 96/kg (PKR 2,112 total) given the mixed-ripeness Grade B assortment.',
      'Hi Bibi Fatima — Shah Rukn-e-Alam Farm is only 2.4 km from New Multan Mini-Mart. Locking 22 kg of mixed vine tomatoes at PKR 96/kg gives zero waste over the next 48 hours.',
    ],
    draftUrVariants: [
      'السلام علیکم! نیو ملتان منی مارٹ کو 22 کلو ٹماٹر درکار ہیں۔ مکس پکائی والے گریڈ بی لاٹ کے لیے 96 روپے فی کلو (کل 2,112 روپے) کی پیشکش حاضر ہے۔',
      'السلام علیکم بی بی فاطمہ! شاہ رکن عالم فارم سے 2.4 کلومیٹر فاصلے پر براہ راست ترسیل کے لیے 22 کلو ٹماٹر 96 روپے فی کلو پر بک کرنا چاہتے ہیں۔',
    ],
    explainVariants: [
      'Shortage Math: New Multan Mini-Mart forecasts 32 kg tomato demand with 10 kg planned supply, leaving a 22 kg shortfall. Taking 22 kg closes 100% of the deficit with 4 kg buffer left on the farm.',
      'Shelf-Life Advantage: Mixed-ripeness Grade B tomatoes last up to 48 hours without refrigeration, lowering shrink risk for smaller corner mini-marts.',
    ],
    explainUrVariants: [
      'مارکیٹ کا حساب: نیو ملتان منی مارٹ پر 22 کلو ٹماٹر کی کمی ہے (32 کلو طلب منفی 10 کلو سپلائی)۔ 22 کلو خریدنے سے 100 فیصد کمی ختم ہو جاتی ہے۔',
    ],
    strategyVariants: [
      'Route 22 kg of mixed-ripeness Grade B tomatoes from Shah Rukn-e-Alam Farm to New Multan Mini-Mart (~2.4 km away) to solve 100% of the 22 kg deficit. Negotiate near PKR 96/kg since breaker-stage fruit extends mini-mart shelf stability.',
      'Ultra-short 2.4 km transfer in eastern Multan makes New Multan Mini-Mart the top EV/rickshaw match for Shah Rukn-e-Alam Farm’s 26 kg Grade B harvest.',
    ],
  },
  {
    index: 5,
    code: 'MULTAN-05',
    title: 'Baby Spinach Bundles',
    shortLabel: '5. Baby Spinach · MDA Chowk (12 kg gap)',
    samplePhotoKey: 'spinach',
    dayOfWeekLabel: 'Early Cantt Harvest',
    produce: 'spinach',
    visualGrade: 'A',
    confidenceScore: 95,
    listingId: '66666666-6666-6666-6666-666666666615',
    gradeId: '55555555-5555-5555-5555-555555555515',
    storeId: '44444444-4444-4444-4444-444444444415',
    neighborhoodId: '11111111-1111-1111-1111-111111111104',
    neighborhoodName: 'Multan Cantt & MDA Chowk',
    growerPlotName: 'Cantt Community Patch',
    growerDisplayName: 'Bibi Fatima · Cantt Community Patch',
    storeName: 'MDA Chowk Store',
    availableKg: 18,
    askPkrKg: 95,
    estimatedDemandKg: 20,
    plannedSupplyKg: 8,
    gapKg: 12,
    riskTier: 'MODERATE_SHORTAGE',
    pickupLat: 30.1865,
    pickupLng: 71.4415,
    storeLat: 30.2055,
    storeLng: 71.4545,
    observations: [
      'Tender young baby spinach stems rinsed clean and tied in uniform 500 g bunches',
      'Vibrant emerald leaf surface with zero mechanical crushing at tie points',
      'High culinary yield with practically zero fibrous trim waste',
    ],
    observationsUr: [
      'نرم اور نازک بیبی پالک کی صاف ستھری 500 گرام گٹھیاں تیار ہیں',
      'چمکدار سبز پتے جو باندھنے کی جگہ سے بالکل ٹوٹے یا دبے نہیں ہیں',
      'پکانے کے لیے بہترین اور بغیر کسی ضائع ہونے والے حصے کے تیار لاٹ',
    ],
    listingDescriptionEn:
      'Tender Grade A baby spinach bundles trimmed and washed at Cantt Community Patch for crisp evening display.',
    listingDescriptionUr:
      'کینٹ کمیونٹی پیچ سے دھلی ہوئی نرم گریڈ اے بیبی پالک کی گٹھیاں، ایم ڈی اے چوک اسٹور کے لیے تیار۔',
    counterQtyKg: 12,
    counterPricePkrKg: 88,
    draftEnVariants: [
      'Salam! MDA Chowk Store can take 12 kg of washed baby spinach bundles at PKR 88/kg (PKR 1,056 total) for quick 10-minute pickup from Cantt Community Patch.',
      'Direct Cantt match: booking 12 kg baby palak at PKR 88/kg closes our entire 12 kg deficit and leaves 6 kg available for nearby evening buyers.',
    ],
    draftUrVariants: [
      'السلام علیکم! ایم ڈی اے چوک اسٹور کینٹ کمیونٹی پیچ سے 12 کلو دھلی ہوئی بیبی پالک 88 روپے فی کلو (کل 1,056 روپے) میں لینے کے لیے تیار ہے۔',
      'السلام علیکم بی بی فاطمہ! قریب ترین فاصلے کی وجہ سے ہم 12 کلو بیبی پالک 88 روپے فی کلو پر فوری اٹھا کر آج کی پوری کمی ختم کر سکتے ہیں۔',
    ],
    explainVariants: [
      'Shortage Math: MDA Chowk Store needs 20 kg spinach today against 8 kg planned commercial drop (12 kg gap). Sourced 2.5 km away from Cantt Community Patch, 12 kg closes 100% of the gap.',
      'Zero Trim Advantage: Washed 500 g baby bunches reduce retail prep time and command steady walk-in buyer velocity near MDA Chowk.',
    ],
    explainUrVariants: [
      'مارکیٹ کا حساب: ایم ڈی اے چوک اسٹور پر پالک کی 12 کلو کمی ہے (20 کلو طلب منفی 8 کلو سپلائی)۔ 12 کلو خریدنے سے 100 فیصد کمی پوری ہو جاتی ہے۔',
    ],
    strategyVariants: [
      'Allocate 12 kg of washed Grade A baby spinach from Cantt Community Patch to MDA Chowk Store (~2.5 km) to fulfill 100% of its 12 kg gap. Aim near PKR 88/kg and keep 6 kg queued for secondary evening shoppers.',
      'With only 2.5 km between Cantt Community Patch and MDA Chowk Store, direct bicycle/rickshaw handoff preserves crisp baby leaf quality at near-zero freight cost.',
    ],
  },
  {
    index: 6,
    code: 'MULTAN-06',
    title: 'Late-Harvest Guava Lot',
    shortLabel: '6. Surplus Guava Rescue · Chungi No. 9 (28 kg gap)',
    samplePhotoKey: 'guava',
    dayOfWeekLabel: 'Surplus Rescue Alert',
    produce: 'guava',
    visualGrade: 'C',
    confidenceScore: 82,
    listingId: '66666666-6666-6666-6666-666666666616',
    gradeId: '55555555-5555-5555-5555-555555555516',
    storeId: '44444444-4444-4444-4444-444444444416',
    neighborhoodId: '11111111-1111-1111-1111-111111111105',
    neighborhoodName: 'Chungi No. 9 & Northern Belt',
    growerPlotName: 'Northern Bypass Plot',
    growerDisplayName: 'Bibi Fatima · Northern Bypass Plot',
    storeName: 'Chungi No. 9 Shop',
    availableKg: 32,
    askPkrKg: 85,
    estimatedDemandKg: 40,
    plannedSupplyKg: 12,
    gapKg: 28,
    riskTier: 'CRITICAL_SHORTAGE',
    pickupLat: 30.251,
    pickupLng: 71.498,
    storeLat: 30.211,
    storeLng: 71.4795,
    observations: [
      'Fully ripe aromatic late-harvest guavas showing softening and golden peel blush',
      'Grade C surplus-rescue urgency: edible sweet pulp with cosmetic scuffing; must clear within 18 hours',
      'Ideal for affordable neighborhood fruit tables and same-evening juice/chaat demand',
    ],
    observationsUr: [
      'مکمل پکے ہوئے خوشبودار امرود جن کا رنگ سنہرا اور ذائقہ نہایت میٹھا ہے',
      'گریڈ سی سرپلس ریسکیو لاٹ: معمولی داغ ہیں مگر 18 گھنٹے میں سستے داموں فوری فروخت کے قابل ہے',
      'چونگی نمبر 9 کے گاہکوں کے لیے کم قیمت تازہ پھل اور جوس کے لیے بہترین موقع',
    ],
    listingDescriptionEn:
      'Grade C surplus-rescue ripe guavas from Northern Bypass Plot. Sweet pulp, cosmetic rind scuffs — priced low for fast zero-waste evening rescue.',
    listingDescriptionUr:
      'نادرن بائی پاس پلاٹ سے مکمل پکے ہوئے گریڈ سی سرپلس امرود، ضیاع سے بچاؤ کے لیے انتہائی مناسب قیمت پر فوری دستیاب۔',
    counterQtyKg: 28,
    counterPricePkrKg: 78,
    draftEnVariants: [
      'Salam! Chungi No. 9 Shop can rescue all 28 kg of Northern Bypass late-harvest guavas tonight at PKR 78/kg (PKR 2,184 total), preventing post-harvest spoilage while filling our 28 kg shortage.',
      'Food-rescue offer for Bibi Fatima · Northern Bypass Plot: locking 28 kg Grade C guavas at PKR 78/kg saves ~28 kg from overnight waste and meets 100% of our neighborhood demand.',
    ],
    draftUrVariants: [
      'السلام علیکم! چونگی نمبر 9 شاپ رات تک ضیاع سے بچانے کے لیے نادرن بائی پاس پلاٹ کے پورے 28 کلو امرود 78 روپے فی کلو (کل 2,184 روپے) میں لینے کے لیے تیار ہے۔',
      'السلام علیکم بی بی فاطمہ! گریڈ سی سرپلس ریسکیو کے تحت ہم 28 کلو پکے امرود 78 روپے فی کلو پر فوری خرید کر آج کی 28 کلو کمی پوری کر رہے ہیں۔',
    ],
    explainVariants: [
      'Food Rescue Math: Chungi No. 9 Shop needs 28 kg today (40 kg demand minus 12 kg supply). Rescuing 28 kg Grade C ripe guavas at PKR 78/kg closes 100% of the gap while saving ~PKR 2,184 in grower harvest value.',
      'Urgency Rubric: At full golden ripeness, Grade C fruit drops sharply in value after 24 hours; immediate bypass-to-Chungi dispatch preserves full nutritional value for low-income shoppers.',
    ],
    explainUrVariants: [
      'فوڈ ریسکیو حساب: چونگی نمبر 9 شاپ پر 28 کلو امرود کی فوری کمی ہے (40 کلو طلب منفی 12 کلو سپلائی)۔ 28 کلو سرپلس لاٹ بچانے سے 100 فیصد کمی ختم اور فصل ضائع ہونے سے بچ جائے گی۔',
    ],
    strategyVariants: [
      'Execute immediate surplus rescue: dispatch 28 kg of Grade C late-harvest guavas from Northern Bypass Plot to Chungi No. 9 Shop (~4.8 km) before evening. Target PKR 78/kg to eliminate 100% of the 28 kg gap and prevent overnight fruit spoilage.',
      'Grade C urgency prioritizes speed over margin: a PKR 78/kg bundle saves 28 kg from farm loss and delivers deeply affordable fresh fruit to Chungi No. 9 families tonight.',
    ],
  },
];

export const GEMINI_PROGRESS_STEPS = [
  {
    step: 1,
    label: 'Scanning produce texture & color',
    detail: 'Inspecting skin uniformity, stem turgor & ripeness markers',
  },
  {
    step: 2,
    label: 'Running Gemini multimodal visual rubric',
    detail: 'Scoring Grade A/B/C confidence & fair Multan mandi benchmark',
  },
  {
    step: 3,
    label: 'Generating buyer-ready listing & bilingual Urdu/English negotiation options',
    detail: 'Composing EN + اردو copy, store match & counteroffer math',
  },
] as const;

export interface DynamicMarketDateOption {
  date: string;
  label: string;
  tag: string;
  weekday: string;
}

export function getDynamicMarketDates(baseMs: number = Date.now()): DynamicMarketDateOption[] {
  const mkDate = (offsetDays: number) => {
    const d = new Date(baseMs + offsetDays * 86400000);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const weekday = d.toLocaleDateString('en-US', { weekday: 'long' });
    return { iso: `${yyyy}-${mm}-${dd}`, weekday };
  };

  const d0 = mkDate(0);
  const d1 = mkDate(1);
  const d2 = mkDate(2);

  return [
    {
      date: d0.iso,
      label: `Today (${d0.weekday})`,
      tag: 'Active Market',
      weekday: d0.weekday,
    },
    {
      date: d1.iso,
      label: `Tomorrow (${d1.weekday})`,
      tag: 'Weekend Restock',
      weekday: d1.weekday,
    },
    {
      date: d2.iso,
      label: `${d2.weekday} (${d2.iso.slice(5)})`,
      tag: 'Direct Drop',
      weekday: d2.weekday,
    },
  ];
}

// Reactive client state for active Scenario (1-6) & rotation variant index
const SCENARIO_STORAGE_KEY = 'mandilink_active_scenario_v1';
let activeScenarioMem = 1;
let rotationCounterMem = 0;
const scenarioListeners = new Set<() => void>();

export function getActiveScenarioIndex(): 1 | 2 | 3 | 4 | 5 | 6 {
  if (typeof window !== 'undefined') {
    try {
      const saved = Number(localStorage.getItem(SCENARIO_STORAGE_KEY));
      if (saved >= 1 && saved <= 6) {
        activeScenarioMem = saved;
        return saved as 1 | 2 | 3 | 4 | 5 | 6;
      }
    } catch {
      // ignore storage restrictions
    }
  }
  return (activeScenarioMem >= 1 && activeScenarioMem <= 6 ? activeScenarioMem : 1) as
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6;
}

export function getActiveScenario(): MarketScenario {
  const idx = getActiveScenarioIndex();
  return SIMULATION_SCENARIOS[idx - 1] || SIMULATION_SCENARIOS[0];
}

export function setActiveScenarioIndex(index: 1 | 2 | 3 | 4 | 5 | 6): MarketScenario {
  activeScenarioMem = index;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(SCENARIO_STORAGE_KEY, String(index));
    } catch {
      // ignore storage errors
    }
  }
  scenarioListeners.forEach((fn) => fn());
  return SIMULATION_SCENARIOS[index - 1] || SIMULATION_SCENARIOS[0];
}

export function cycleNextScenario(): MarketScenario {
  const current = getActiveScenarioIndex();
  const next = ((current % SIMULATION_SCENARIOS.length) + 1) as 1 | 2 | 3 | 4 | 5 | 6;
  return setActiveScenarioIndex(next);
}

export function resetScenarioEngine(): MarketScenario {
  rotationCounterMem = 0;
  return setActiveScenarioIndex(1);
}

export function subscribeScenario(listener: () => void): () => void {
  scenarioListeners.add(listener);
  return () => {
    scenarioListeners.delete(listener);
  };
}

export function nextSimulationRotationTick(): number {
  rotationCounterMem += 1;
  return rotationCounterMem;
}

export function buildScenarioFixtures(scenarioIndex: 1 | 2 | 3 | 4 | 5 | 6): {
  scenario: MarketScenario;
  stores: Store[];
  listings: Listing[];
  gaps: DeficitGap[];
} {
  const scenario = SIMULATION_SCENARIOS[scenarioIndex - 1] || SIMULATION_SCENARIOS[0];
  const todayIso = getDynamicMarketDates()[0].date;

  const primaryStore: Store = {
    id: scenario.storeId,
    buyerId: '33333333-3333-3333-3333-333333333301',
    neighborhoodId: scenario.neighborhoodId,
    name: scenario.storeName,
    lat: scenario.storeLat,
    lng: scenario.storeLng,
  };

  const primaryListing: Listing = {
    id: scenario.listingId,
    growerId: '33333333-3333-3333-3333-333333333302',
    gradeId: scenario.gradeId,
    produce: scenario.produce,
    description: scenario.listingDescriptionEn,
    availableG: scenario.availableKg * 1000,
    askPaisaKg: scenario.askPkrKg * 100,
    pickupLat: scenario.pickupLat,
    pickupLng: scenario.pickupLng,
    pickupUntil: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
    status: 'open',
    version: 1,
    growerName: scenario.growerDisplayName,
  };

  // Pick 2 companion lots of the other produce types so Produce filter tabs always remain populated
  const otherProduces = (['tomato', 'spinach', 'guava'] as ProduceCode[]).filter(
    (p) => p !== scenario.produce
  );
  const companionScenarios = otherProduces.map(
    (p) => SIMULATION_SCENARIOS.find((s) => s.produce === p) || SIMULATION_SCENARIOS[0]
  );

  const companionStores: Store[] = companionScenarios.map((cs) => ({
    id: cs.storeId,
    buyerId: '33333333-3333-3333-3333-333333333301',
    neighborhoodId: cs.neighborhoodId,
    name: cs.storeName,
    lat: cs.storeLat,
    lng: cs.storeLng,
  }));

  const companionListings: Listing[] = companionScenarios.map((cs) => ({
    id: cs.listingId,
    growerId: '33333333-3333-3333-3333-333333333302',
    gradeId: cs.gradeId,
    produce: cs.produce,
    description: cs.listingDescriptionEn,
    availableG: cs.availableKg * 1000,
    askPaisaKg: cs.askPkrKg * 100,
    pickupLat: cs.pickupLat,
    pickupLng: cs.pickupLng,
    pickupUntil: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    status: 'open',
    version: 1,
    growerName: cs.growerDisplayName,
  }));

  const toGap = (s: MarketScenario): DeficitGap => ({
    neighborhoodId: s.neighborhoodId,
    neighborhoodName: s.neighborhoodName,
    storeId: s.storeId,
    storeName: s.storeName,
    produce: s.produce,
    date: todayIso,
    dayOfWeek: s.dayOfWeekLabel,
    estimatedDemandKg: s.estimatedDemandKg,
    plannedSupplyKg: s.plannedSupplyKg,
    committedInboundKg: 0,
    deliveredSupplyKg: 0,
    gapKg: s.gapKg,
    riskTier: s.riskTier,
    snowflakeReceipt: `Scenario-${s.index}`,
  });

  // Deduplicate stores by id
  const storeMap = new Map<string, Store>();
  [primaryStore, ...companionStores].forEach((st) => storeMap.set(st.id, st));

  return {
    scenario,
    stores: Array.from(storeMap.values()),
    listings: [primaryListing, ...companionListings],
    gaps: [toGap(scenario), ...companionScenarios.map(toGap)],
  };
}
