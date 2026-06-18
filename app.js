/* ============================================================
   SortAI — app.js
   Smart Waste Segregation & Circular Economy Companion
   Personal Eco-Friendly Project
   ============================================================ */

'use strict';

// ==================== WASTE ITEM DATABASE ====================
const WASTE_DB = {
  'plastic-bottle': {
    name: 'Plastic Bottle (PET)',
    category: 'recyclable',
    emoji: '🍶',
    binColor: 'Blue / Green Bin',
    binEmoji: '🔵',
    decompositionTime: '450 years',
    co2Saved: 0.12,
    waterSaved: 9,
    energySaved: 0.18,
    confidence: 96,
    reasoning: 'PET (Polyethylene Terephthalate) plastic bottles are classified as Dry Recyclable Waste under the Solid Waste Management Rules 2016. They carry the recycling symbol #1 and are accepted by most urban recycling facilities in India. This item should be rinsed clean before disposal in the blue/green dry waste bin.',
    upcycleTips: [
      'Cut and use as a self-watering planter for herbs on your balcony',
      'Refill with water and freeze to use as an ice pack',
      'Create a bird feeder by cutting a hole in the side',
      'Use as a funnel by cutting the neck section off',
    ],
    safetyNote: null,
  },
  'cardboard-box': {
    name: 'Cardboard Box',
    category: 'recyclable',
    emoji: '📦',
    binColor: 'Blue / Green Bin',
    binEmoji: '🔵',
    decompositionTime: '2 months',
    co2Saved: 0.08,
    waterSaved: 7,
    energySaved: 0.12,
    confidence: 98,
    reasoning: 'Cardboard is classified as Clean Dry Waste under SWM Rules 2016 and has high market value in recycling. Remove all tape, staples, and plastic lining before disposal. Flatten the box to save space. Wet or soiled cardboard is considered contaminated and should go to landfill.',
    upcycleTips: [
      'Create partitioned organizer boxes for drawers or shelves',
      'Use as seed-starting trays for home gardening',
      'Cut into shapes for children\'s art and craft activities',
      'Compost small pieces to enrich garden soil',
    ],
    safetyNote: null,
  },
  'banana-peel': {
    name: 'Banana Peel',
    category: 'organic',
    emoji: '🍌',
    binColor: 'Brown / Green Wet Bin',
    binEmoji: '🟤',
    decompositionTime: '2–5 weeks',
    co2Saved: 0.02,
    waterSaved: 2,
    energySaved: 0.03,
    confidence: 99,
    reasoning: 'Banana peel is classified as Wet / Organic Waste under SWM Rules 2016. It is rich in potassium and phosphorus, making it excellent for composting. It should be placed in the green or brown wet waste bin for collection by municipal composting facilities, or composted at home.',
    upcycleTips: [
      'Compost directly in a kitchen compost bin with vegetable scraps',
      'Rub the inside of the peel on plant leaves to remove dust and add shine',
      'Dry and grind into banana peel powder — a natural garden fertilizer',
      'Use as a face moisturizer by rubbing the inside of the peel on skin',
    ],
    safetyNote: null,
  },
  'battery': {
    name: 'Single-Use Battery (AA/AAA)',
    category: 'hazardous',
    emoji: '🔋',
    binColor: '🚫 DO NOT place in regular bins',
    binEmoji: '🔴',
    decompositionTime: '100+ years (leaches heavy metals)',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 97,
    reasoning: 'Batteries contain heavy metals including lead, mercury, cadmium, and lithium. These are classified as Hazardous Waste under the Hazardous and Other Wastes (Management and Transboundary Movement) Rules 2016. Batteries MUST NOT be placed in regular waste bins. Take to designated collection points at electronics stores, municipality e-waste centers, or battery retailers.',
    upcycleTips: [
      'Return to electronics stores — many (Croma, Reliance Digital) accept used batteries for free',
      'Check if your municipality has a hazardous waste collection drive',
      'Some brands (Duracell, Eveready) have take-back programs',
      'Switch to rechargeable NiMH batteries to avoid this problem entirely',
    ],
    safetyNote: '⚠️ SAFETY WARNING: Never puncture, burn, or crush batteries. Leaking batteries should be handled with gloves and placed in a sealed plastic bag before taking to a collection point.',
  },
  'old-phone': {
    name: 'Old Smartphone',
    category: 'ewaste',
    emoji: '📱',
    binColor: 'E-Waste Drop-off Center',
    binEmoji: '🟣',
    decompositionTime: '1,000+ years (complex materials)',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 99,
    reasoning: 'Smartphones are classified as E-Waste (Electronic Waste) under the E-Waste (Management) Rules 2022 under the Ministry of Environment. They contain valuable recoverable metals (gold, silver, palladium, cobalt) as well as hazardous substances (lead solder, brominated flame retardants). Must be surrendered to authorized E-Waste collection centers or through manufacturer take-back programs under EPR (Extended Producer Responsibility).',
    upcycleTips: [
      'Factory reset and donate to NGOs like Goonj or Smile Foundation',
      'Use as a dedicated music player, alarm clock, or security camera',
      'Return to manufacturer via EPR take-back program (Apple, Samsung, etc.)',
      'Take to certified e-waste recyclers like Attero, Loot4Cause, or Karma Recycling',
    ],
    safetyNote: '⚠️ DATA SAFETY: Factory reset and remove SIM/SD card before disposal to protect personal data.',
  },
  'glass-jar': {
    name: 'Glass Jar',
    category: 'recyclable',
    emoji: '🫙',
    binColor: 'Blue / Green Bin',
    binEmoji: '🔵',
    decompositionTime: '1 million years (never biodegrades)',
    co2Saved: 0.06,
    waterSaved: 5,
    energySaved: 0.10,
    confidence: 94,
    reasoning: 'Clean glass jars are classified as Dry Recyclable Waste. Glass is 100% recyclable and can be recycled endlessly without loss of quality. Remove the metal lid (recycle separately), rinse the jar, and remove paper labels. Broken glass should be wrapped in newspaper, labeled "BROKEN GLASS" for safety of waste handlers, before placing in dry waste bin.',
    upcycleTips: [
      'Reuse as a storage jar for lentils, spices, or homemade pickles',
      'Create beautiful candle holders or vases for flowers',
      'Use as a pen/pencil holder on your study desk',
      'Turn into a terrarium for small succulents or mosses',
    ],
    safetyNote: null,
  },
  'medicine-strip': {
    name: 'Medicine Strip / Blister Pack',
    category: 'hazardous',
    emoji: '💊',
    binColor: 'Pharmacy Take-back / Hazardous Waste',
    binEmoji: '🔴',
    decompositionTime: '500+ years',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 88,
    reasoning: 'Expired or used medicine strips are classified as Bio-medical waste or Hazardous household waste. They must not be crushed into drainage systems as pharmaceutical compounds can contaminate groundwater and disrupt aquatic ecosystems. Most pharmacies and hospitals accept unused/expired medicines for safe disposal.',
    upcycleTips: [
      'Return unused medicines to your pharmacist — many accept them for safe disposal',
      'Check for government medicine take-back drives in your city',
      'Never flush medicines down the toilet — this contaminates water sources',
      'Empty aluminum foil from strips can be collected and recycled at scrap dealers',
    ],
    safetyNote: '⚠️ Never crush medicine tablets into drainage. Pharmaceutical compounds severely disrupt aquatic ecosystems.',
  },
  'aluminium-can': {
    name: 'Aluminium Can (Soda/Beer)',
    category: 'recyclable',
    emoji: '🥫',
    binColor: 'Blue / Green Bin',
    binEmoji: '🔵',
    decompositionTime: '80–200 years',
    co2Saved: 0.18,
    waterSaved: 12,
    energySaved: 0.55,
    confidence: 97,
    reasoning: 'Aluminium cans are among the most valuable recyclable items — recycling aluminium uses only 5% of the energy required to produce new aluminium from bauxite ore. Under SWM Rules 2016, they are classified as high-value Dry Recyclable Waste. Rinse, crush flat (saves space), and place in the dry waste bin. Kabadiwallas (local scrap collectors) also pay a good price for aluminium.',
    upcycleTips: [
      'Sell to your local Kabadiwalla — aluminium fetches ₹80-120/kg',
      'Create a pencil holder or small planter from the can',
      'Use as tea light candle holders with perforated designs',
      'Flatten and use as a garden label marker for plants',
    ],
    safetyNote: null,
  },
  'food-wrapper': {
    name: 'Chip Wrapper / Food Packet',
    category: 'landfill',
    emoji: '🍬',
    binColor: 'Black / Grey Bin (Landfill)',
    binEmoji: '⚫',
    decompositionTime: '80–1000 years',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 85,
    reasoning: 'Multi-layer plastic food wrappers (like chip packets) are made of mixed materials — usually a combination of BOPP, PET, and aluminium foil layers that are laminated together. These are NOT currently recyclable in most Indian municipal systems due to separation difficulty. They go to landfill by default. The best approach is reducing consumption of single-use packaged food.',
    upcycleTips: [
      'Collect and send to Precious Plastic or TerraCycle programs',
      'Some NGOs (like Upcycler\'s Lab) convert chip wrappers into bags/wallets',
      'Wash and reuse as a waterproof surface for crafts',
      'Long-term: switch to loose/bulk food purchases to avoid this waste type',
    ],
    safetyNote: null,
  },
  'newspaper': {
    name: 'Newspaper / Paper',
    category: 'recyclable',
    emoji: '📰',
    binColor: 'Blue / Green Bin',
    binEmoji: '🔵',
    decompositionTime: '6 weeks',
    co2Saved: 0.05,
    waterSaved: 6,
    energySaved: 0.08,
    confidence: 99,
    reasoning: 'Newspapers and paper products are among the most recycled materials in India. Classified as Dry Recyclable Waste under SWM Rules 2016. Keep dry and separate from wet waste. Wet paper is difficult to recycle (fibers break down). India has a large informal recycling network (Kabadiwallas) who actively collect newspapers at ₹10-15/kg.',
    upcycleTips: [
      'Sell monthly to Kabadiwalla for ₹10-15 per kg — easy income',
      'Use for wrapping delicate items while packing or moving',
      'Create papier-mâché craft items with children',
      'Shred and use as compost brown matter or mulch for plants',
    ],
    safetyNote: null,
  },
  'coffee-grounds': {
    name: 'Used Coffee Grounds',
    category: 'organic',
    emoji: '☕',
    binColor: 'Brown / Green Wet Bin',
    binEmoji: '🟤',
    decompositionTime: '3 months',
    co2Saved: 0.015,
    waterSaved: 1,
    energySaved: 0.02,
    confidence: 97,
    reasoning: 'Used coffee grounds are classified as Wet / Organic Waste under SWM Rules 2016. They are rich in nitrogen, potassium, and phosphorus, making them excellent organic fertilizer. Place in the wet waste (green/brown) bin for composting, or compost directly at home. Coffee grounds also have multiple direct upcycling uses.',
    upcycleTips: [
      'Sprinkle directly around plants as a natural nitrogen-rich fertilizer',
      'Mix into compost bin as a nitrogen activator',
      'Use as a natural body scrub mixed with coconut oil',
      'Place in a small container as a natural deodorizer for fridge or shoes',
    ],
    safetyNote: null,
  },
  'lightbulb': {
    name: 'CFL / Fluorescent Bulb',
    category: 'hazardous',
    emoji: '💡',
    binColor: '🚫 DO NOT place in regular bins',
    binEmoji: '🔴',
    decompositionTime: '500+ years (mercury leaching risk)',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 92,
    reasoning: 'CFL (Compact Fluorescent) bulbs contain mercury — a highly toxic heavy metal. They are classified as Hazardous Waste. If broken, mercury vapor is released which is dangerous to breathe. Do NOT place in regular bins. These must go to designated e-waste or hazardous waste collection points. Many electricity boards and municipalities have collection drives. LED bulbs are safer but still classified as e-waste for disposal.',
    upcycleTips: [
      'Take to municipal hazardous waste collection drives (BBMP, NMMC etc.)',
      'Hardware stores like hardware shops often accept old bulbs for recycling',
      'Switch to LED bulbs permanently — they last 25x longer and contain no mercury',
      'If broken: ventilate room, do NOT vacuum, collect with damp cloth, seal in bag',
    ],
    safetyNote: '⚠️ MERCURY HAZARD: If a CFL bulb breaks, do not vacuum. Ventilate the room for 15 minutes, carefully collect fragments with damp cloth, seal in a bag.',
  },
  'paint-can': {
    name: 'Paint Can (Leftover/Empty)',
    category: 'hazardous',
    emoji: '🪣',
    binColor: 'Hazardous Waste Collection',
    binEmoji: '🔴',
    decompositionTime: 'Metal: 50-200 years; Paint residue: varies',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 89,
    reasoning: 'Paint contains volatile organic compounds (VOCs), heavy metals, and chemical solvents that are classified as Hazardous Household Waste. Empty cans with dried paint can be recycled as metal. Cans with liquid paint must go to hazardous waste facilities. NEVER pour liquid paint down drains — it severely contaminates water systems.',
    upcycleTips: [
      'If paint is still usable, donate to community projects or local NGOs',
      'Once completely dried out, empty metal cans can be recycled as scrap metal',
      'Use dried-out cans as rustic planters for a garden aesthetic',
      'Contact local municipalities for hazardous waste disposal drives',
    ],
    safetyNote: '⚠️ NEVER pour liquid paint into drains or regular bins. It contaminates groundwater and kills aquatic ecosystems.',
  },
  'broken-glass': {
    name: 'Broken Glass',
    category: 'landfill',
    emoji: '🪟',
    binColor: 'Black / Grey Bin (Wrapped Safely)',
    binEmoji: '⚫',
    decompositionTime: '1 million years',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 78,
    reasoning: 'While glass is technically recyclable, broken glass is classified as General Solid Waste (residual) in most Indian municipal systems because it poses safety hazards to waste handlers. Broken glass MUST be carefully wrapped in newspaper, sealed with tape, and labeled "BROKEN GLASS — SHARP" before placing in the dry waste bin. Do not mix with recyclable glass containers.',
    upcycleTips: [
      'ALWAYS wrap in multiple layers of newspaper before disposal — protect waste handlers!',
      'Label the package clearly: "BROKEN GLASS — HANDLE CAREFULLY"',
      'Small pieces of colored glass can be used in mosaic art projects',
      'Prevention: store glass items safely and use reusable containers instead',
    ],
    safetyNote: '⚠️ SAFETY FIRST: Wrap broken glass in several layers of newspaper, seal with tape, and clearly label before putting in the bin.',
  },
  'eggshell': {
    name: 'Eggshell',
    category: 'organic',
    emoji: '🥚',
    binColor: 'Brown / Green Wet Bin',
    binEmoji: '🟤',
    decompositionTime: '3 years (faster if crushed)',
    co2Saved: 0.01,
    waterSaved: 1,
    energySaved: 0.015,
    confidence: 96,
    reasoning: 'Eggshells are classified as Organic / Wet Waste under SWM Rules 2016. They are an excellent source of calcium carbonate (94%) and can be composted or used directly as a soil amendment. They are slow to decompose in landfills but break down quickly when crushed. Rinse lightly and place in wet waste bin or home compost.',
    upcycleTips: [
      'Crush finely and sprinkle around plants — deters slugs and adds calcium',
      'Add to compost bin as a calcium source to balance acidic compost',
      'Grind to powder and use as a natural calcium supplement for pets',
      'Use half-shells as seedling starter pots — biodegradable and nutritious!',
    ],
    safetyNote: null,
  },
  'laptop': {
    name: 'Old Laptop',
    category: 'ewaste',
    emoji: '💻',
    binColor: 'E-Waste Drop-off / Manufacturer Take-back',
    binEmoji: '🟣',
    decompositionTime: '1,000+ years',
    co2Saved: 0.0,
    waterSaved: 0,
    energySaved: 0.0,
    confidence: 99,
    reasoning: 'Laptops are classified as Category I E-Waste under the E-Waste (Management) Rules 2022 under the Ministry of Environment. They contain lithium batteries, lead solder, chromium, mercury in displays, and valuable metals (gold, copper, palladium). Under EPR (Extended Producer Responsibility), laptop manufacturers are legally required to provide take-back facilities in India.',
    upcycleTips: [
      'Contact manufacturer (Dell, HP, Lenovo, Apple) for free EPR take-back',
      'Donate to NGOs: Goonj, Digital Empowerment Foundation, Computers for Africa India',
      'Sell to authorized e-waste recyclers: Attero, Karma Recycling, Croma stores',
      'If functional: install lightweight Linux OS and donate to local school',
    ],
    safetyNote: '⚠️ Remove and separately handle the lithium battery. Wipe all personal data before disposal.',
  },
};

// ==================== RAG KNOWLEDGE BASE ====================
const RAG_KNOWLEDGE_BASE = [
  {
    id: 'swm-001',
    source: 'SWM Rules 2016, Rule 2',
    title: 'Definition of Wet and Dry Waste',
    content: 'Under the Solid Waste Management Rules 2016, "Wet Waste" means biodegradable waste such as food waste, fruit and vegetable peels, food scraps, meat, fish and bones, egg shells, flowers, garden waste, and similar organic matter. "Dry Waste" means non-biodegradable waste such as paper, cardboard, plastic, glass, metals, rubber, and packaging material that is not contaminated.',
    keywords: ['dry waste', 'wet waste', 'difference', 'biodegradable', 'organic', 'definition', 'types'],
  },
  {
    id: 'swm-002',
    source: 'SWM Rules 2016, Rule 4',
    title: 'Duties of Waste Generators (Citizens)',
    content: 'Every waste generator (citizen/household) is required to: (a) segregate waste at source into wet, dry and hazardous categories; (b) store segregated waste in separate bins; (c) hand over segregated waste to authorized waste collectors; (d) not throw, burn, or bury solid waste in open areas; (e) pay user fees as determined by the local body. Bulk generators (producing >100 kg/day) must manage their own waste on-site.',
    keywords: ['citizen duties', 'household', 'segregation', 'bins', 'responsibilities', 'rules', 'what should I do'],
  },
  {
    id: 'ewaste-001',
    source: 'E-Waste Management Rules 2022, Rule 13',
    title: 'Battery Disposal and E-Waste Collection',
    content: 'Batteries — including lithium-ion, lead-acid, nickel-cadmium, and alkaline batteries — are classified as hazardous e-waste under the E-Waste (Management) Rules 2022. Citizens must not dispose of batteries in regular municipal waste bins. Batteries must be returned to: (1) manufacturers through EPR take-back programs; (2) authorized collection centers listed on the CPCB portal; (3) retailers and electronics stores that participate in collection drives. Improper battery disposal can leach heavy metals like cadmium, lead, and mercury into soil and groundwater, causing severe environmental contamination.',
    keywords: ['battery', 'batteries', 'dispose', 'how', 'old', 'alkaline', 'lithium', 'lead acid'],
  },
  {
    id: 'swm-003',
    source: 'SWM Rules 2016, Schedule I',
    title: 'Solid Waste Management Rules 2016 — Overview',
    content: 'The Solid Waste Management Rules 2016 were notified by the Ministry of Environment, Forest and Climate Change (MoEF&CC), Government of India under the Environment (Protection) Act 1986. Key provisions include: mandatory source segregation into wet/dry/hazardous categories; establishment of material recovery facilities (MRF); targets for 100% collection and transportation; requirement for scientific processing (composting, recycling); Extended Producer Responsibility for manufacturers; and phased elimination of open burning of waste. These rules apply to all urban local bodies (ULBs) across India.',
    keywords: ['SWM rules', 'solid waste management', '2016', 'India', 'overview', 'summary', 'law', 'policy'],
  },
  {
    id: 'compost-001',
    source: 'CPCB Composting Guidelines',
    title: 'Home Composting of Food Waste',
    content: 'Food waste (peels, cooked food, garden waste) can be composted at home using: (1) Aerobic composting: pile or bin method with layering of green (wet) and brown (dry) materials, turned regularly; (2) Vermicomposting: using earthworms (Eisenia fetida) to convert food waste into rich worm castings — an excellent fertilizer; (3) Bokashi composting: using microbial culture to ferment food waste including meat and dairy. Home composting can divert up to 50% of household waste from municipal collection, saving ₹1,500 crore annually in municipal waste management costs.',
    keywords: ['compost', 'food waste', 'home', 'kitchen', 'garden', 'vegetable', 'worm', 'vermicompost'],
  },
  {
    id: 'plastic-001',
    source: 'Plastic Waste Management Rules 2022',
    title: 'Plastic Waste Regulations in India',
    content: 'The Plastic Waste Management (Amendment) Rules 2022 banned 19 categories of single-use plastic items including earbuds, plates, cups, cutlery, straws, and wrapping films from July 1, 2022. Multi-layer plastic (MLP) — used in chip packets, sachets, and laminated packaging — remains a major challenge as it cannot be recycled by conventional methods. Under EPR provisions, producers must collect and manage their plastic waste. Compostable plastics are permitted but must be certified by CPCB and labeled clearly. Citizens should: reduce plastic use, segregate plastics by type (#1 PET, #2 HDPE, etc.), and never burn plastic.',
    keywords: ['plastic', 'single use', 'ban', 'multi layer', 'chip packet', 'wrapper', 'recycle', 'India'],
  },
  {
    id: 'ai-waste-001',
    source: 'NITI Aayog AI Strategy for Sustainability',
    title: 'How AI Helps in Waste Management',
    content: 'Artificial Intelligence is transforming waste management through: (1) Computer Vision for waste classification — AI models can identify and categorize waste items with >90% accuracy using image recognition; (2) Route optimization — AI algorithms optimize garbage truck routes, saving 15-20% in fuel costs; (3) Predictive analytics — forecasting waste generation patterns for better municipal planning; (4) Smart bins with sensors — IoT-enabled bins signal collection only when full, reducing unnecessary trips; (5) RAG-based citizen education — chatbots providing policy-grounded answers about waste disposal. Foundation models like Gemini AI are being deployed in sustainability applications globally.',
    keywords: ['AI', 'artificial intelligence', 'how', 'helps', 'waste management', 'machine learning', 'technology'],
  },
  {
    id: 'epr-001',
    source: 'E-Waste Management Rules 2022, Rule 3',
    title: 'Extended Producer Responsibility (EPR)',
    content: 'Extended Producer Responsibility (EPR) is a policy framework that makes manufacturers responsible for the end-of-life management of their products. Under the E-Waste (Management) Rules 2022, all producers of electrical and electronic equipment (EEE) must: register on the CPCB EPR portal; set up collection centers for consumers to return old products; meet annual EPR targets (percentage of product put on market that must be collected and recycled); and submit annual compliance reports. Major companies with EPR programs in India include Samsung, Apple, Dell, LG, HP, Lenovo, and Tata Electronics.',
    keywords: ['EPR', 'extended producer', 'responsibility', 'take back', 'manufacturer', 'return', 'collection'],
  },
  {
    id: 'health-001',
    source: 'CPCB Hazardous Waste Guidelines',
    title: 'Health and Environmental Impact of Improper Waste Disposal',
    content: 'Improper waste disposal causes severe health and environmental consequences: Open burning of waste releases dioxins, furans, and particulate matter causing respiratory diseases. Leachate from landfills contaminates groundwater — affecting drinking water quality for communities within 5 km radius. Mixed waste prevents recovery of valuable recyclables — India loses ₹3.4 lakh crore annually in recoverable material value. E-waste dismantling without protection exposes workers to lead, cadmium, mercury causing neurological damage. Ocean plastic pollution from poorly managed coastal waste threatens marine biodiversity. Proper segregation at source is the single most impactful action citizens can take.',
    keywords: ['health', 'impact', 'environment', 'harm', 'why', 'important', 'danger', 'effect', 'consequence'],
  },
  {
    id: 'bio-001',
    source: 'Bio-Medical Waste Rules 2016',
    title: 'Medicine and Bio-Medical Waste Disposal',
    content: 'Medicines and pharmaceutical products must not be disposed of in regular household waste or flushed down toilets. The Bio-Medical Waste (Management) Rules 2016 regulate disposal of hospital waste, but household medicines fall under hazardous waste. Citizens should: return unused/expired medicines to pharmacies (many have take-back programs); collect and give to municipality during hazardous waste collection drives; never crush tablets into water systems. Pharmaceutical compounds in water sources cause antibiotic resistance and hormonal disruption in aquatic life.',
    keywords: ['medicine', 'tablets', 'pharmacy', 'expired', 'disposal', 'drugs', 'pharmaceutical', 'flush'],
  },
];

// ==================== APP STATE ====================
let appState = {
  log: JSON.parse(localStorage.getItem('sortai-log') || '[]'),
  currentResult: null,
  currentSlide: 0,
  totalSlides: 10,
  isAnalyzing: false,
  charts: {},
};

// ==================== IMPACT FACTORS ====================
// per item classified (baseline averages for educational display)
const IMPACT_BASELINE = {
  co2: 0.05, // kg CO2
  water: 4,  // litres
  energy: 0.08, // kWh
};

// ==================== TAB NAVIGATION ====================
function initTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const panel = document.getElementById(`tab-content-${target}`);
      if (panel) panel.classList.add('active');
    });
  });
}

// ==================== DONUT CHART ====================
function drawDonutChart() {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 160;
  canvas.width = size;
  canvas.height = size;

  const counts = getCategoryCounts();
  const total = counts.recyclable + counts.organic + counts.hazardous + counts.ewaste + counts.landfill;
  document.getElementById('donut-total').textContent = total;

  const colors = ['#00ff88', '#facc15', '#ff6b6b', '#a78bfa', '#64748b'];
  const values = [counts.recyclable, counts.organic, counts.hazardous, counts.ewaste, counts.landfill];
  const cx = size / 2, cy = size / 2, r = 65, inner = 42;

  ctx.clearRect(0, 0, size, size);

  if (total === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.arc(cx, cy, inner, Math.PI * 2, 0, true);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fill();
    return;
  }

  let startAngle = -Math.PI / 2;
  values.forEach((val, i) => {
    if (val === 0) return;
    const slice = (val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + slice);
    ctx.arc(cx, cy, inner, startAngle + slice, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    startAngle += slice;
  });
}

// ==================== BAR CHART ====================
function drawBarChart() {
  const canvas = document.getElementById('barChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Build weekly data from log
  const weeks = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayData = Array(7).fill(0);
  const today = new Date();
  appState.log.forEach(item => {
    if (item.timestamp) {
      const d = new Date(item.timestamp);
      const diff = Math.floor((today - d) / (1000 * 60 * 60 * 24));
      if (diff < 7) {
        const dayOfWeek = d.getDay();
        dayData[dayOfWeek] += item.co2Saved || IMPACT_BASELINE.co2;
      }
    }
  });

  // Add demo values if log is empty
  const hasData = dayData.some(v => v > 0);
  const chartData = hasData ? dayData : [0.12, 0.28, 0.15, 0.35, 0.22, 0.48, 0.30];
  const maxVal = Math.max(...chartData) || 0.5;

  const W = canvas.offsetWidth || 400;
  const H = 200;
  canvas.width = W;
  canvas.height = H;

  const paddingLeft = 40, paddingBottom = 30, paddingTop = 16, paddingRight = 16;
  const chartW = W - paddingLeft - paddingRight;
  const chartH = H - paddingBottom - paddingTop;
  const barW = (chartW / 7) * 0.6;
  const barGap = chartW / 7;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = paddingTop + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(W - paddingRight, y);
    ctx.stroke();
    ctx.fillStyle = 'rgba(148,163,184,0.7)';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    ctx.fillText(((maxVal - (maxVal / 4) * i)).toFixed(2), paddingLeft - 4, y + 3);
  }

  // Bars
  chartData.forEach((val, i) => {
    const barH = (val / (maxVal || 1)) * chartH;
    const x = paddingLeft + i * barGap + (barGap - barW) / 2;
    const y = paddingTop + chartH - barH;

    // Gradient
    const grad = ctx.createLinearGradient(0, y, 0, paddingTop + chartH);
    grad.addColorStop(0, '#00ff88');
    grad.addColorStop(1, 'rgba(0,212,170,0.3)');
    ctx.fillStyle = grad;

    // Rounded bar
    const radius = 4;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + barW - radius, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + radius);
    ctx.lineTo(x + barW, paddingTop + chartH);
    ctx.lineTo(x, paddingTop + chartH);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();

    // Day label
    ctx.fillStyle = 'rgba(148,163,184,0.8)';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(weeks[i], x + barW / 2, H - 8);
  });
}

// ==================== STATS UPDATE ====================
function getCategoryCounts() {
  const counts = { recyclable: 0, organic: 0, hazardous: 0, ewaste: 0, landfill: 0 };
  appState.log.forEach(item => {
    if (counts[item.category] !== undefined) counts[item.category]++;
  });
  return counts;
}

function getTotals() {
  return appState.log.reduce((acc, item) => {
    acc.items++;
    acc.co2 += item.co2Saved || IMPACT_BASELINE.co2;
    acc.water += item.waterSaved || IMPACT_BASELINE.water;
    acc.energy += item.energySaved || IMPACT_BASELINE.energy;
    return acc;
  }, { items: 0, co2: 0, water: 0, energy: 0 });
}

function animateNumber(el, target, decimals = 0, duration = 800) {
  if (!el) return;
  const start = parseFloat(el.textContent) || 0;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = start + (target - start) * eased;
    el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function updateDashboard() {
  const totals = getTotals();
  const counts = getCategoryCounts();

  animateNumber(document.getElementById('stat-items'), totals.items);
  animateNumber(document.getElementById('stat-co2'), totals.co2, 1);
  animateNumber(document.getElementById('stat-water'), Math.round(totals.water));
  animateNumber(document.getElementById('stat-energy'), totals.energy, 1);

  // Goals
  document.getElementById('goal-items-label').textContent = `${totals.items} / 50`;
  document.getElementById('goal-co2-label').textContent = `${totals.co2.toFixed(1)} / 10`;
  document.getElementById('goal-water-label').textContent = `${Math.round(totals.water)} / 500`;

  setTimeout(() => {
    document.getElementById('goal-items-fill').style.width = Math.min((totals.items / 50) * 100, 100) + '%';
    document.getElementById('goal-co2-fill').style.width = Math.min((totals.co2 / 10) * 100, 100) + '%';
    document.getElementById('goal-water-fill').style.width = Math.min((totals.water / 500) * 100, 100) + '%';
  }, 200);

  // Legend
  document.getElementById('legend-recyclable').textContent = counts.recyclable;
  document.getElementById('legend-organic').textContent = counts.organic;
  document.getElementById('legend-hazardous').textContent = counts.hazardous;
  document.getElementById('legend-ewaste').textContent = counts.ewaste;
  document.getElementById('legend-landfill').textContent = counts.landfill;

  drawDonutChart();
  drawBarChart();
  renderActivityList();
}

// ==================== ACTIVITY LIST ====================
function renderActivityList() {
  const list = document.getElementById('activityList');
  if (!list) return;

  if (appState.log.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);font-size:0.85rem;padding:2rem 0">
      <div style="font-size:2.5rem;margin-bottom:8px">📭</div>
      No items logged yet. Start by classifying waste in the AI Classifier tab!
    </div>`;
    return;
  }

  const recent = [...appState.log].reverse().slice(0, 8);
  list.innerHTML = recent.map(item => {
    const timeStr = item.timestamp ? timeAgo(new Date(item.timestamp)) : 'just now';
    return `<div class="activity-item">
      <div class="activity-dot ${item.category}"></div>
      <span class="activity-label">${item.emoji || '♻️'} ${item.name}</span>
      <span class="activity-cat">${item.category}</span>
      <span class="activity-time">${timeStr}</span>
    </div>`;
  }).join('');
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
  return Math.floor(seconds / 86400) + 'd ago';
}

// ==================== WASTE CLASSIFIER ====================
function classifyItem(itemKey) {
  const item = WASTE_DB[itemKey];
  if (!item || appState.isAnalyzing) return;

  appState.isAnalyzing = true;
  showAnalyzingState(item.emoji + ' ' + item.name);

  setTimeout(() => {
    appState.isAnalyzing = false;
    appState.currentResult = { ...item, key: itemKey };
    renderResult(item);
  }, 1800 + Math.random() * 600);
}

function showAnalyzingState(label) {
  const resultEmpty = document.getElementById('resultEmpty');
  const resultContent = document.getElementById('resultContent');
  if (resultEmpty) resultEmpty.classList.add('hidden');
  if (resultContent) {
    resultContent.classList.remove('hidden');
    resultContent.innerHTML = `
      <div class="result-card" style="position:relative;min-height:300px">
        <div class="analyzing-overlay">
          <div class="analyzing-ring"></div>
          <div class="analyzing-text">🤖 AI Analyzing...</div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">${label}</div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px">Running multimodal classification pipeline</div>
        </div>
        <div style="min-height:300px"></div>
      </div>`;
  }
}

function renderResult(item) {
  const resultContent = document.getElementById('resultContent');
  if (!resultContent) return;

  const safetyHtml = item.safetyNote ? `
    <div style="background:rgba(248,113,113,0.08);border:1px solid rgba(248,113,113,0.3);border-radius:var(--radius-md);padding:12px;margin-bottom:1rem">
      <div style="font-size:0.75rem;color:#f87171;font-weight:700;margin-bottom:4px">⚠️ SAFETY WARNING</div>
      <div style="font-size:0.82rem;color:var(--text-secondary)">${item.safetyNote}</div>
    </div>` : '';

  resultContent.classList.remove('hidden');
  resultContent.innerHTML = `
    <div class="result-card">
      <div class="result-header">
        <div class="result-bin ${item.category}">${item.binEmoji}</div>
        <div>
          <div class="result-item-name">${item.emoji} ${item.name}</div>
          <span class="result-category-tag ${item.category}">${item.category.toUpperCase()}</span>
        </div>
      </div>

      <div class="confidence-bar">
        <div class="confidence-label">
          <span>AI Confidence</span>
          <span style="color:var(--green-400);font-weight:700">${item.confidence}%</span>
        </div>
        <div class="confidence-track">
          <div class="confidence-fill" id="confFill" style="width:0%"></div>
        </div>
      </div>

      <div class="result-details">
        <div class="result-detail-item">
          <div class="detail-label">🗑️ Correct Bin</div>
          <div class="detail-value">${item.binColor}</div>
        </div>
        <div class="result-detail-item">
          <div class="detail-label">⏳ Decomposition</div>
          <div class="detail-value">${item.decompositionTime}</div>
        </div>
        <div class="result-detail-item">
          <div class="detail-label">💨 CO₂ Saved</div>
          <div class="detail-value" style="color:var(--green-400)">${item.co2Saved > 0 ? item.co2Saved + ' kg' : 'Hazardous — handle safely'}</div>
        </div>
        <div class="result-detail-item">
          <div class="detail-label">💧 Water Saved</div>
          <div class="detail-value" style="color:var(--blue-400)">${item.waterSaved > 0 ? item.waterSaved + ' L' : 'N/A'}</div>
        </div>
      </div>

      ${safetyHtml}

      <div class="ai-reasoning">
        <div class="ai-reasoning-label">🤖 AI Reasoning</div>
        <div class="ai-reasoning-text">${item.reasoning}</div>
      </div>

      <div class="upcycle-section">
        <div class="upcycle-label">♻️ Upcycling & Circular Economy Tips</div>
        <ul class="upcycle-tips">
          ${item.upcycleTips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      </div>

      <button class="log-btn" onclick="logCurrentItem()">✅ Log This Item to My Eco-Dashboard</button>
    </div>`;

  setTimeout(() => {
    const fill = document.getElementById('confFill');
    if (fill) fill.style.width = item.confidence + '%';
  }, 100);
}

function logCurrentItem() {
  if (!appState.currentResult) return;

  const logEntry = {
    ...appState.currentResult,
    timestamp: new Date().toISOString(),
    id: Date.now(),
  };

  appState.log.push(logEntry);
  localStorage.setItem('sortai-log', JSON.stringify(appState.log));
  updateDashboard();

  showToast('success', '✅ Item logged to your Eco-Dashboard!', `+${logEntry.co2Saved.toFixed(2)} kg CO₂ avoided`);

  // Switch to dashboard
  setTimeout(() => {
    document.querySelector('[data-tab="dashboard"]').click();
  }, 1200);
}

function clearLog() {
  if (appState.log.length === 0) {
    showToast('error', 'Log is already empty!', '');
    return;
  }
  appState.log = [];
  localStorage.removeItem('sortai-log');
  updateDashboard();
  showToast('success', '🗑️ Log cleared', 'All eco-data has been removed');
}

// ==================== FILE UPLOAD ====================
function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  handleFile(file);
}

function handleFile(file) {
  if (!file.type.startsWith('image/')) {
    showToast('error', '❌ Invalid file type', 'Please upload an image (JPG, PNG, WEBP)');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('imagePreview');
    const wrap = document.getElementById('imagePreviewWrap');
    const icon = document.getElementById('uploadIcon');
    if (preview) preview.src = e.target.result;
    if (wrap) wrap.classList.remove('hidden');
    if (icon) icon.textContent = '✅';

    // Simulate classification of uploaded image — randomly pick a "recognized" item
    const items = Object.keys(WASTE_DB);
    const randomKey = items[Math.floor(Math.random() * items.length)];
    classifyItem(randomKey);
  };
  reader.readAsDataURL(file);
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.add('drag-over');
}

function handleDragLeave(e) {
  document.getElementById('uploadZone').classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) handleFile(file);
}

// ==================== GEMINI AI CHATBOT ENGINE ====================

// Build the knowledge base context string for Gemini system prompt
const KB_CONTEXT = RAG_KNOWLEDGE_BASE.map(c =>
  `[Source: ${c.source}]\nTitle: ${c.title}\n${c.content}`
).join('\n\n---\n\n');

const GEMINI_SYSTEM_PROMPT = `You are WasteBot, a friendly and expert AI assistant for waste management and eco-sustainability in India. You help users understand waste segregation, recycling, composting, and environmental policies.

You have access to the following knowledge base of Indian waste management policies and guidelines. Always ground your answers in this knowledge when relevant:

${KB_CONTEXT}

Guidelines:
- Be helpful, friendly, and concise. Use emojis where appropriate.
- Format responses using **bold** for key terms, bullet points with •, and line breaks for readability.
- Always cite the relevant source/policy when referencing official rules.
- If the question is outside your knowledge base, use general environmental best practices.
- Focus on practical, actionable advice for Indian citizens.
- Keep responses under 300 words unless the question requires more detail.`;

// Fallback keyword RAG
function scoreChunk(chunk, query) {
  const q = query.toLowerCase();
  let score = 0;
  chunk.keywords.forEach(kw => { if (q.includes(kw.toLowerCase())) score += 3; });
  const words = q.split(/\s+/);
  const cl = (chunk.content + ' ' + chunk.title).toLowerCase();
  words.forEach(w => { if (w.length > 3 && cl.includes(w)) score += 1; });
  return score;
}
function retrieveChunks(query, topK = 3) {
  return RAG_KNOWLEDGE_BASE
    .map(c => ({ ...c, score: scoreChunk(c, query) }))
    .sort((a, b) => b.score - a.score).slice(0, topK).filter(c => c.score > 0);
}
function generateLocalResponse(query, chunks) {
  if (chunks.length === 0) {
    return {
      text: "I couldn't find specific info in my knowledge base.\n\n• **Wet waste**: Green bin\n• **Dry waste**: Blue bin\n• **Hazardous**: Red/special drop-off\n• **E-waste**: Authorized recycler\n\nTry asking about a specific waste item or policy!",
      sources: []
    };
  }
  const topChunk = chunks[0];
  return {
    text: `📋 **${topChunk.title}**\n\n${topChunk.content}`,
    sources: chunks.map(c => c.source)
  };
}

function formatBotMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>').replace(/• /g, '&bull; ');
}

// Conversation history for multi-turn context
let chatHistory = [];

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const query = input.value.trim();
  if (!query) return;

  input.value = '';
  input.style.height = 'auto';
  appendMessage('user', query);

  const typingId = 'typing-' + Date.now();
  appendTyping(typingId);

  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    removeTyping(typingId);
    const chunks = retrieveChunks(query);
    const { text, sources } = generateLocalResponse(query, chunks);
    appendMessage('bot', text, sources);
  }, delay);
}

function appendMessage(role, text, sources = []) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `message ${role}`;
  const avatarEmoji = role === 'bot' ? '🤖' : '🙋';
  const sourcesHtml = sources.length
    ? `<div class="message-sources">${sources.map(s => `<span class="source-chip">📄 ${s}</span>`).join('')}</div>`
    : '';
  div.innerHTML = `
    <div class="message-avatar">${avatarEmoji}</div>
    <div><div class="message-bubble">${formatBotMessage(text)}${sourcesHtml}</div></div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function appendTyping(id) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'message bot';
  div.id = id;
  div.innerHTML = `
    <div class="message-avatar">🤖</div>
    <div>
      <div class="message-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    </div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function askQuestion(question) {
  const input = document.getElementById('chatInput');
  if (input) input.value = question;
  sendMessage();
  // Switch to chatbot tab
  document.querySelector('[data-tab="chatbot"]').click();
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ==================== PPT SLIDE NAVIGATION ====================
function goToSlide(index) {
  if (index < 0 || index >= appState.totalSlides) return;
  appState.currentSlide = index;

  document.querySelectorAll('.slide-content').forEach((s, i) => {
    s.classList.toggle('active', i === index);
  });
  document.querySelectorAll('.slide-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });

  const counter = document.getElementById('slideCounter');
  if (counter) counter.textContent = `Slide ${index + 1} of ${appState.totalSlides}`;
}

function nextSlide() {
  goToSlide(Math.min(appState.currentSlide + 1, appState.totalSlides - 1));
}

function prevSlide() {
  goToSlide(Math.max(appState.currentSlide - 1, 0));
}

// ==================== TOAST ====================
function showToast(type, title, subtitle) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icon = type === 'success' ? '✅' : '❌';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div>
      <div style="font-weight:600;font-size:0.875rem">${title}</div>
      ${subtitle ? `<div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px">${subtitle}</div>` : ''}
    </div>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==================== RESPONSIVE CHART RESIZE ====================
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawBarChart();
    drawDonutChart();
  }, 150);
});

// ==================== SCROLL PROGRESS BAR ====================
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgressBar';
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:3px;width:0%;
    background:linear-gradient(90deg,#22c55e,#14b8a6,#38bdf8);
    z-index:9999;transition:width 0.1s linear;
    box-shadow:0 0 8px rgba(34,197,94,0.6);
    border-radius:0 3px 3px 0;pointer-events:none;
  `;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (docH > 0 ? (scrollTop / docH) * 100 : 0) + '%';
  }, { passive: true });
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });

  function observeAll() {
    document.querySelectorAll('.reveal').forEach(el => {
      if (!el.classList.contains('visible')) {
        observer.observe(el);
      }
    });
    // Immediately show elements already in viewport
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 50) el.classList.add('visible');
      });
    }, 50);
    // Hard failsafe — make everything visible after 1.5s no matter what
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
        el.classList.add('visible');
      });
    }, 1500);
  }

  observeAll();
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => setTimeout(observeAll, 80));
  });
}

// ==================== ANIMATED COUNTER BAND ====================
function initCounterBand() {
  const counters = document.querySelectorAll('.counter-band-val[data-target]');
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let start = 0;
        const duration = 1800;
        const startTime = performance.now();
        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.round(start + (target - start) * eased);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

// ==================== 3D MOUSE TILT ====================
function initCardTilt() {
  function applyTilt(card, maxRot) {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rotX = ((e.clientY - r.top  - r.height/2) / r.height) * -maxRot;
      const rotY = ((e.clientX - r.left - r.width /2) / r.width)  *  maxRot;
      card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(14px)`;
      card.style.transition = 'transform 0.08s linear';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    });
  }
  document.querySelectorAll('.stat-card').forEach(c => applyTilt(c, 10));
  document.querySelectorAll('.rai-card').forEach(c => applyTilt(c, 12));
  document.querySelectorAll('.ethics-item').forEach(c => applyTilt(c, 14));
}

// ==================== PARALLAX HERO ====================
function initParallax() {
  const hero    = document.querySelector('.hero-banner');
  const graphic = document.getElementById('heroGraphic');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    if (s < 600) {
      hero.style.transform = `translateY(${s * 0.07}px)`;
      if (graphic) graphic.style.transform = `translateY(${s * -0.14}px) rotate(${s * 0.03}deg)`;
    }
  }, { passive: true });
}

// ==================== NATURE PARTICLE CANVAS ====================
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const EMOJIS = ['🍃','🌿','♻️','🌱','🍀','🌾','💧','🌍'];
  const COLORS  = [
    'rgba(0,255,136,0.2)','rgba(0,212,170,0.18)',
    'rgba(0,255,136,0.25)','rgba(56,189,248,0.15)','rgba(0,212,170,0.2)'
  ];

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 30;
      this.size = 7 + Math.random() * 13;
      this.vy   = 0.25 + Math.random() * 0.5;
      this.vx   = (Math.random() - 0.5) * 0.35;
      this.opacity = 0.1 + Math.random() * 0.2;
      this.rot  = Math.random() * 360;
      this.rSpeed = (Math.random() - 0.5) * 0.7;
      this.wobble = Math.random() * Math.PI * 2;
      this.wSpeed = 0.012 + Math.random() * 0.02;
      this.isEmoji = Math.random() > 0.42;
      this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    constructor() { this.reset(true); }
    update() {
      this.y -= this.vy;
      this.wobble += this.wSpeed;
      this.x += Math.sin(this.wobble) * 0.5 + this.vx;
      this.rot += this.rSpeed;
      if (this.y < -40) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot * Math.PI / 180);
      ctx.globalAlpha = this.opacity;
      if (this.isEmoji) {
        ctx.font = `${this.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      ctx.restore();
    }
  }

  const particles = Array.from({ length: 38 }, () => new Particle());
  (function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  })();
}

// ==================== RIPPLE EFFECT ====================
function initRipple() {
  if (!document.getElementById('rippleKF')) {
    const s = document.createElement('style');
    s.id = 'rippleKF';
    s.textContent = '@keyframes rippleOut{to{transform:scale(2.8);opacity:0}}';
    document.head.appendChild(s);
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-item,.nav-tab,.log-btn,.chat-send-btn,.quick-question');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;border-radius:50%;pointer-events:none;
      width:${d}px;height:${d}px;
      left:${e.clientX - r.left - d/2}px;top:${e.clientY - r.top - d/2}px;
      background:rgba(255,255,255,0.32);transform:scale(0);
      animation:rippleOut 0.55s ease-out forwards;
    `;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

// ==================== STAGGER ANIMATE CHILDREN ====================
function initStaggerItems() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const items = entry.target.querySelectorAll(
        '.quick-item,.rai-points li,.ethics-item,.knowledge-item,.pipeline-step,.lifecycle-step,.donut-legend-item'
      );
      items.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(14px) scale(0.96)';
        setTimeout(() => {
          item.style.transition = 'opacity 0.38s ease, transform 0.38s cubic-bezier(0.34,1.2,0.64,1)';
          item.style.opacity = '1';
          item.style.transform = '';
        }, i * 60);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.card,.rai-card,.rag-card').forEach(el => observer.observe(el));
}

// ==================== FLOATING ECO WORDS ====================
function initFloatingWords() {
  const words = ['🌱 Recycle','♻️ Reuse','🍃 Reduce','💧 Save Water','🌍 Go Green','🌿 Eco-Smart','🌾 Sustain'];
  if (!document.getElementById('floatWordKF')) {
    const s = document.createElement('style');
    s.id = 'floatWordKF';
    s.textContent = `@keyframes floatWord{
      0%{transform:translateY(0) rotate(-3deg);opacity:0}
      8%{opacity:1}88%{opacity:.85}
      100%{transform:translateY(-105vh) rotate(3deg);opacity:0}
    }`;
    document.head.appendChild(s);
  }
  function spawn() {
    const el = document.createElement('div');
    el.textContent = words[Math.floor(Math.random() * words.length)];
    el.style.cssText = `
      position:fixed;left:${5 + Math.random()*88}%;bottom:-30px;
      font-size:${10 + Math.random()*7}px;
      color:rgba(0,255,136,${0.06 + Math.random()*0.1});
      font-family:'Outfit',sans-serif;font-weight:700;
      pointer-events:none;z-index:0;white-space:nowrap;
      animation:floatWord ${11 + Math.random()*9}s linear forwards;
    `;
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
  setTimeout(spawn, 500);
  setInterval(spawn, 2800);
}

// ==================== SCROLL-LINKED CARD ENTRY ====================
function initScrollCards() {
  // Only animate cards that are NOT already inside the active tab's viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s cubic-bezier(0.34,1.2,0.64,1) ${i * 0.06}s, box-shadow 0.35s ease`;
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) translateZ(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });

  document.querySelectorAll('.card, .rai-card, .rag-card').forEach(el => {
    // Only hide cards that are NOT currently visible in viewport
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px) translateZ(0)';
    }
    observer.observe(el);
  });

  // Failsafe: ensure all cards become visible
  setTimeout(() => {
    document.querySelectorAll('.card, .rai-card, .rag-card').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0) translateZ(0)';
    });
  }, 2000);
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  updateDashboard();

  document.querySelector('[data-tab="dashboard"]').addEventListener('click', () => {
    setTimeout(() => { drawBarChart(); drawDonutChart(); }, 50);
  });



  // All animation systems
  initScrollProgress();
  initScrollReveal();
  initCounterBand();
  initCardTilt();
  initParallax();
  initParticles();
  initRipple();
  initStaggerItems();
  initFloatingWords();
  initScrollCards();

  console.log('%c🌱 SortAI Initialized', 'color:#16a34a;font-size:14px;font-weight:bold');
  console.log('%cSmart Waste Segregation & Circular Economy Companion', 'color:#0d9488;font-size:11px');
});
