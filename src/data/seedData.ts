import { CropAdvisory, FarmerQuery, OrganicArticle, UserAccount } from '../types';

export const SEED_ADVISORIES: CropAdvisory[] = [
  {
    id: 'adv-paddy-stemborer',
    crop: 'Paddy (Rice)',
    season: 'Kharif / Rabi',
    pestOrDisease: 'Yellow Stem Borer',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Central shoot turns yellow and dries up at vegetative stage ("dead heart"). At flowering stage, panicles emerge white, empty, and chaffy ("white ear").',
    etlThreshold: '2 egg masses per sq.m or 10% dead hearts during tillering stage.',
    chemicalTreatment: 'Chlorantraniliprole 18.5% SC',
    activeIngredient: 'Chlorantraniliprole (Anthranilic diamide)',
    dosagePerLiter: 0.3,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Apply in early morning or late afternoon when ETL is crossed. Maintain 2–3 cm standing water in the field.',
    sprayIntervalDays: 21,
    waitingPeriodDays: 47,
    ppePrecautions: [
      'Wear nitrile gloves, long-sleeve cotton shirt, trousers, and face mask while mixing.',
      'Spray along the wind direction; avoid spraying during strong wind or midday heat.',
      'Triple-rinse empty containers and dispose safely away from wells and canals.',
      'Do not smoke, chew tobacco, or eat until hands and face are washed with soap.',
    ],
    overuseWarning:
      'Broad-spectrum pyrethroids or repeated single-mode sprays kill beneficial spiders and mirid bugs, triggering brown planthopper resurgence. Rotate modes of action and respect the 47-day harvest interval.',
    organicAlternative: 'Trichogramma japonicum Egg Parasitoid + Neem Seed Kernel Extract (NSKE 5%)',
    organicPreparation:
      'Release 50,000 Trichogramma japonicum parasitoid eggs/ha (2–3 Tricho cards) pinned to undersides of rice leaves. For NSKE 5%, soak 500 g crushed neem seed kernel in 10 L water overnight, filter through muslin cloth, and add 10 mL liquid soap.',
    organicApplication:
      'Release Tricho cards at 30, 37, and 44 days after transplanting. Install 5 pheromone traps/acre with Scirpophaga lure for early monitoring.',
    culturalPractice:
      'Clip seedling leaf tips before transplanting to remove egg masses. Avoid excessive nitrogen fertilizer and harvest close to the ground to destroy hibernating larvae.',
    sourceCitation: 'ICAR–IIRR / UAS Bengaluru Package of Practices',
    updatedAt: '2026-08-15',
  },
  {
    id: 'adv-paddy-blast',
    crop: 'Paddy (Rice)',
    season: 'Kharif / Rabi',
    pestOrDisease: 'Leaf & Neck Blast',
    issueType: 'Fungal Disease',
    riskLevel: 'High',
    symptoms:
      'Spindle-shaped lesions with greyish centers and dark brown margins on leaves. At panicle stage, dark necrotic rings appear at the neck causing broken, chaffy ears.',
    etlThreshold: '2–5% leaf area affected or first sighting of neck infection in susceptible varieties.',
    chemicalTreatment: 'Tricyclazole 75% WP',
    activeIngredient: 'Tricyclazole (Systemic melanin biosynthesis inhibitor)',
    dosagePerLiter: 0.6,
    dosageUnit: 'g',
    waterPerAcreLiters: 200,
    applicationTiming:
      'First spray at initial lesion notice; second protective spray at 5–10% panicle emergence if cool, humid weather persists.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 30,
    ppePrecautions: [
      'Use dust mask (N95) and goggles when measuring wettable powder formulations.',
      'Mix a smooth paste with a little water before pouring into the knapsack tank.',
      'Avoid spraying immediately before expected heavy rainfall (allow 4 hours drying).',
      'Store sealed packets in a locked, cool dry room out of reach of children.',
    ],
    overuseWarning:
      'Excessive nitrogen top-dressing makes leaves lush and highly vulnerable to blast. Do not exceed 2 sprays of Tricyclazole per crop cycle to prevent fungicide resistance.',
    organicAlternative: 'Pseudomonas fluorescens (10 g/L) Bio-Fungicide',
    organicPreparation:
      'Treat seeds with Pseudomonas fluorescens talc formulation at 10 g/kg seed before sowing. Prepare foliar spray by mixing 10 g formulation per litre of clean water.',
    organicApplication:
      'Apply as prophylactic foliar spray at 30 and 45 days after transplanting during cloudy or dewy weather.',
    culturalPractice:
      'Use blast-tolerant varieties, maintain proper spacing for airflow, split nitrogen doses into three stages, and avoid drying paddy bunds completely during flowering.',
    sourceCitation: 'ICAR–NRRI / KVK Karnataka Advisory',
    updatedAt: '2026-08-22',
  },
  {
    id: 'adv-tomato-fruitborer',
    crop: 'Tomato',
    season: 'All Seasons',
    pestOrDisease: 'Fruit Borer (Helicoverpa armigera)',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Circular bored holes on green and ripening fruits with caterpillar heads thrust inside and wet faecal pellets around the entry hole; affected fruits rot quickly.',
    etlThreshold: '1 larva per plant or 2% damaged fruits on random sampling.',
    chemicalTreatment: 'Indoxacarb 14.5% SC',
    activeIngredient: 'Indoxacarb (Oxadiazine insecticide)',
    dosagePerLiter: 1.0,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Spray at flowering-to-early-fruiting stage when eggs and young larvae appear. Target undersides of leaves and flower clusters.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 5,
    ppePrecautions: [
      'Wear chemical-resistant gloves, long sleeves, and eye protection.',
      'Strictly avoid harvesting any fruit for at least 5 full days after spraying.',
      'Keep bees safe by spraying late afternoon after pollinator foraging drops.',
      'Wash sprayer tank thoroughly with clean water away from drinking water sources.',
    ],
    overuseWarning:
      'Spraying right before harvest leaves dangerous residues directly on salad vegetables. Always observe the 5-day waiting period and harvest ripe fruits before applying treatment.',
    organicAlternative: 'HaNPV Bio-Pesticide + African Marigold Trap Crop',
    organicPreparation:
      'Mix 250 LE (Larval Equivalents) of Helicoverpa armigera Nuclear Polyhedrosis Virus (HaNPV) per hectare in 500 L water with 1 kg jaggery and 200 mL soap solution as a UV protectant.',
    organicApplication:
      'Spray strictly after 4:30 PM because direct sunlight degrades the virus. Repeat twice at 7-day intervals targeting young caterpillars.',
    culturalPractice:
      'Plant 1 row of African marigold for every 14–16 rows of tomato to lure moths away. Hand-pick and destroy bored fruits and install 5 pheromone traps per acre.',
    sourceCitation: 'ICAR–IIHR Bengaluru Technical Bulletin',
    updatedAt: '2026-09-02',
  },
  {
    id: 'adv-tomato-earlyblight',
    crop: 'Tomato',
    season: 'Kharif / Winter',
    pestOrDisease: 'Early Blight (Alternaria solani)',
    issueType: 'Fungal Disease',
    riskLevel: 'Moderate',
    symptoms:
      'Dark brown spots with distinct concentric rings ("target board" pattern) starting on older lower leaves, causing yellowing, leaf drop, and sunscald on exposed fruits.',
    etlThreshold: 'First appearance of concentric spots on lower 10% of leaves during humid weather.',
    chemicalTreatment: 'Azoxystrobin 23% SC',
    activeIngredient: 'Azoxystrobin (Strobilurin fungicide)',
    dosagePerLiter: 1.0,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Apply protectively after heavy dew or light rains once lower leaves show early lesions.',
    sprayIntervalDays: 12,
    waitingPeriodDays: 3,
    ppePrecautions: [
      'Wear gloves, protective mask, and closed footwear during preparation and spraying.',
      'Observe the 3-day pre-harvest interval strictly before sending tomatoes to market.',
      'Do not spray in calm, stagnant fog or extreme afternoon temperatures above 35°C.',
      'Keep leftover spray mix locked away; prepare only what is required for the plot.',
    ],
    overuseWarning:
      'Alternaria rapidly develops resistance to strobilurins if used continuously. Alternate with copper or bio-fungicides and prune infected basal leaves first.',
    organicAlternative: 'Trichoderma viride Foliar Spray & Sour Buttermilk Solution',
    organicPreparation:
      'Mix 5 g Trichoderma viride per litre of water for soil drenching and lower-canopy spray. Alternatively, dilute 1 L fermented sour buttermilk in 10 L water with a pinch of turmeric.',
    organicApplication:
      'Drench root zone at transplanting and repeat gentle foliar spray every 10 days during wet spells.',
    culturalPractice:
      'Stake plants cleanly to keep foliage off wet soil, mulch beds with dry straw, use drip irrigation instead of overhead sprinklers, and follow a 2-year non-solanaceous crop rotation.',
    sourceCitation: 'ICAR–IIHR / UAS Bengaluru Extension Guide',
    updatedAt: '2026-09-05',
  },
  {
    id: 'adv-brinjal-shootborer',
    crop: 'Brinjal (Eggplant)',
    season: 'All Seasons',
    pestOrDisease: 'Shoot and Fruit Borer',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Drooping, withered tender shoots in vegetative phase. Small entry holes plugged with excreta on fruits, rendering them bitter and unmarketable.',
    etlThreshold: '5% infested shoots or 1–2% bored fruits.',
    chemicalTreatment: 'Emamectin Benzoate 5% SG',
    activeIngredient: 'Emamectin benzoate (Avermectin derivative)',
    dosagePerLiter: 0.4,
    dosageUnit: 'g',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Apply after clipping all wilted shoots and harvesting mature fruits. Direct spray onto tender shoots and calyx.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 3,
    ppePrecautions: [
      'Measure soluble granules carefully using a calibrated spoon — never estimate by hand.',
      'Wear gloves, protective eyewear, and a cotton mask covering nose and mouth.',
      'Respect the 3-day waiting period before picking brinjal fruits.',
      'Rinse skin immediately with plenty of clean water if accidental contact occurs.',
    ],
    overuseWarning:
      'Many brinjal farmers spray twice a week, leaving toxic residues while destroying natural predators. Clipping damaged shoots and using pheromone traps cuts spray needs by over half.',
    organicAlternative: 'Neem Oil 2% Emulsion + Lucinure Pheromone Traps',
    organicPreparation:
      'Mix 20 mL cold-pressed neem oil (1500 ppm Azadirachtin) with 1 mL mild liquid soap or khadi soap solution in 1 L lukewarm water; shake vigorously until milky.',
    organicApplication:
      'Spray thoroughly every 10 days during evening hours. Install 12–15 Lucinure pheromone traps per acre at canopy height, changing lures every 30 days.',
    culturalPractice:
      'Weekly clipping and burying of wilted shoots at least 30 cm deep stops larval multiplication immediately without any chemicals.',
    sourceCitation: 'ICAR–IIVR Varanasi / KVK Bengaluru',
    updatedAt: '2026-08-29',
  },
  {
    id: 'adv-chilli-thrips',
    crop: 'Chilli',
    season: 'Kharif / Summer',
    pestOrDisease: 'Thrips & Leaf Curl Complex',
    issueType: 'Viral Vector',
    riskLevel: 'High',
    symptoms:
      'Upward curling and crinkling of young leaves ("boat-shaped" margins), silvery scarring on leaf undersides, stunted plants, and flower drop.',
    etlThreshold: '6 thrips per leaf or 10% plants showing upward leaf curl.',
    chemicalTreatment: 'Spinosad 45% SC',
    activeIngredient: 'Spinosad (Fermentation-derived biological metabolite)',
    dosagePerLiter: 0.3,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Spray during evening hours when pollinators are inactive, focusing mist beneath the upper tender canopy.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 3,
    ppePrecautions: [
      'Wear gloves and mask; avoid inhaling fine spray drift during application.',
      'Toxic to honeybees if wet — apply strictly after 5:00 PM.',
      'Wait at least 3 full days before harvesting green chillies.',
      'Clean nozzle tips with water or thin brush, never by blowing with your mouth.',
    ],
    overuseWarning:
      'Repeated synthetic insecticide sprays cause severe mite flare-ups ("downward curl") in chilli. Always identify upward curl (thrips) vs. downward curl (mites) before spraying.',
    organicAlternative: 'Blue Sticky Traps + NSKE 5% & Verticillium lecanii',
    organicPreparation:
      'Prepare NSKE 5% extract or mix 5 g Verticillium lecanii wettable powder per litre of water during humid evenings.',
    organicApplication:
      'Place 10–12 blue sticky traps per acre just above the chilli canopy to capture flying thrips continuously.',
    culturalPractice:
      'Raise 2 border rows of maize or sorghum around the chilli field as a living barrier against incoming wind-borne thrips and aphids.',
    sourceCitation: 'UAS Dharwad / ICAR Chilli Research',
    updatedAt: '2026-09-10',
  },
  {
    id: 'adv-ragi-blast',
    crop: 'Ragi (Finger Millet)',
    season: 'Kharif',
    pestOrDisease: 'Finger & Neck Blast',
    issueType: 'Fungal Disease',
    riskLevel: 'Moderate',
    symptoms:
      'Diamond-shaped brownish leaf spots followed by dark lesions on the stem below the earhead (neck blast) and shrinking of individual fingers (finger blast).',
    etlThreshold: 'First appearance on 5% of earheads during cloudy, drizzly conditions.',
    chemicalTreatment: 'Carbendazim 50% WP',
    activeIngredient: 'Carbendazim (Benzimidazole systemic fungicide)',
    dosagePerLiter: 1.0,
    dosageUnit: 'g',
    waterPerAcreLiters: 200,
    applicationTiming:
      'First spray at 50% flowering; second spray only if continuous drizzle occurs 10 days later.',
    sprayIntervalDays: 10,
    waitingPeriodDays: 21,
    ppePrecautions: [
      'Avoid direct powder inhalation; wear mask and eye shield when weighing.',
      'Do not graze cattle in freshly sprayed ragi fields until waiting period ends.',
      'Wash contaminated clothing separately from household laundry.',
      'Never wash empty containers in ponds or irrigation tanks.',
    ],
    overuseWarning:
      'Dryland ragi rarely needs heavy spraying. Focus first on seed treatment and balanced compost; apply fungicide only when persistent rain threatens flowering earheads.',
    organicAlternative: 'Trichoderma harzianum Seed Treatment + Panchagavya 3%',
    organicPreparation:
      'Coat seeds with 10 g Trichoderma harzianum per kg seed before sowing. Dilute 30 mL matured Panchagavya per litre of water for foliar immunity boost.',
    organicApplication:
      'Apply Panchagavya spray twice — at active tillering and at earhead initiation.',
    culturalPractice:
      'Adopt resistant Karnataka varieties (such as GPU-28, GPU-48, or ML-365) and sow within recommended Kharif window to avoid peak late-monsoon humidity.',
    sourceCitation: 'UAS Bengaluru AICRP on Small Millets',
    updatedAt: '2026-08-18',
  },
  {
    id: 'adv-cotton-bollworm',
    crop: 'Cotton',
    season: 'Kharif',
    pestOrDisease: 'Pink Bollworm',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Twisted petals forming "rosette flowers", tiny entry holes inside developing green bolls, stained lint, and prematurely opened damaged bolls.',
    etlThreshold: '8 moths per pheromone trap per night for 3 consecutive nights, or 10% rosette flowers.',
    chemicalTreatment: 'Profenofos 50% EC',
    activeIngredient: 'Profenofos (Organophosphate insecticide)',
    dosagePerLiter: 2.0,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Apply only after 60 days of sowing if trap counts exceed ETL; avoid preventive calendar sprays.',
    sprayIntervalDays: 15,
    waitingPeriodDays: 15,
    ppePrecautions: [
      'Use full protective gear including rubber gloves, apron, mask, and goggles — organophosphates require strict care.',
      'Limit spraying to 3 hours maximum per operator per day; shower immediately after.',
      'Keep atropine emergency medical contact numbers accessible at the village health centre.',
      'Keep livestock completely out of treated plots for 15 days.',
    ],
    overuseWarning:
      'Extending the cotton crop beyond 180 days allows pink bollworm populations to multiply catastrophically. Early calendar spraying destroys lacewings and ladybird beetles.',
    organicAlternative: 'PB-Knot Mating Disruption + Neem Oil 1% Spray',
    organicPreparation:
      'Install pheromone rope dispensers for mating disruption at flowering. For botanical deterrence, emulsify 10 mL neem oil (1500 ppm) per litre water with mild soap.',
    organicApplication:
      'Deploy 5–8 monitoring traps per acre from 45 days after sowing. Spray neem oil at 10-day intervals to deter egg laying on young bolls.',
    culturalPractice:
      'Terminate cotton crop strictly by 150–180 days, graze sheep/goats after final picking to clean fallen bolls, and shred stalks into compost instead of stacking them near fields.',
    sourceCitation: 'ICAR–CICR Nagpur / Karnataka Extension',
    updatedAt: '2026-09-01',
  },
  {
    id: 'adv-potato-lateblight',
    crop: 'Potato',
    season: 'Rabi / Kharif',
    pestOrDisease: 'Late Blight (Phytophthora infestans)',
    issueType: 'Fungal Disease',
    riskLevel: 'High',
    symptoms:
      'Water-soaked dark green to purplish-black blotches on leaf tips and margins, white cottony growth on the underside during cool foggy mornings, and rapid foliage collapse.',
    etlThreshold: 'Immediate protective action when night temperature stays 10–18°C with RH > 85% and initial spot appears.',
    chemicalTreatment: 'Cymoxanil 8% + Mancozeb 64% WP',
    activeIngredient: 'Cymoxanil + Mancozeb (Combined curative & contact fungicide)',
    dosagePerLiter: 2.5,
    dosageUnit: 'g',
    waterPerAcreLiters: 250,
    applicationTiming:
      'Ensure full coverage of both upper and lower leaf surfaces as soon as blight forecast alerts occur.',
    sprayIntervalDays: 10,
    waitingPeriodDays: 14,
    ppePrecautions: [
      'Avoid inhaling powder dust; wear a snug respirator mask and waterproof gloves.',
      'Do not apply within 14 days of harvesting tubers.',
      'Never store fungicide alongside food grains or animal feed.',
      'Dispose wash water on barren soil away from streams and ponds.',
    ],
    overuseWarning:
      'Unchecked continuous reliance on single fungicides causes rapid pathogen adaptation. Destroy infected haulms 10 days before harvest so spores do not wash onto tubers.',
    organicAlternative: 'Trichoderma viride + Copper-Permitted Bordeaux Mixture (1%)',
    organicPreparation:
      'Prepare 1% Bordeaux mixture in separate plastic/clay vessels (1 kg copper sulphate + 1 kg quicklime in 100 L water). Test acidity by dipping a clean iron knife blade — if reddish deposit appears, add more lime.',
    organicApplication:
      'Use strictly on the same day of preparation as a fine mist covering undersides of foliage before misty spells.',
    culturalPractice:
      'Plant certified disease-free seed tubers, maintain wide high ridges (earthing up) to protect tubers from spores, and avoid evening sprinkler irrigation.',
    sourceCitation: 'ICAR–CPRI Shimla / KVK Hassan',
    updatedAt: '2026-08-25',
  },
  {
    id: 'adv-maize-faw',
    crop: 'Maize',
    season: 'Kharif / Rabi',
    pestOrDisease: 'Fall Armyworm (Spodoptera frugiperda)',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Ragged window-pane feeding holes in young leaves, coarse sawdust-like wet frass stuffed deep inside the central whorl, and larval feeding on emerging cobs.',
    etlThreshold: '5% damaged seedlings or 10–20% whorl-damaged plants during early vegetative growth.',
    chemicalTreatment: 'Spinetoram 11.7% SC',
    activeIngredient: 'Spinetoram (Spinosyn insecticide)',
    dosagePerLiter: 0.5,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Direct nozzle straight into the central whorl of each maize plant during early morning hours.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 21,
    ppePrecautions: [
      'Wear gloves, long sleeves, and protective eyewear during whorl-directed spraying.',
      'Spray carefully so drift does not touch neighbouring fodder grass plots.',
      'Observe the 21-day waiting period before harvesting green cobs or cutting fodder.',
      'Thoroughly clean equipment and store bottle upright with cap locked.',
    ],
    overuseWarning:
      'Broadcast spraying across full maize leaves misses larvae hiding inside the whorl and wastes chemical. Always target the whorl precisely and start with low-cost organic sand/neem whorl checks.',
    organicAlternative: 'Neem Oil + Sand/Lime Whorl Application & Metarhizium anisopliae',
    organicPreparation:
      'Mix 5 g Metarhizium anisopliae bio-pesticide per litre water with 2 mL soap solution. For early stage manual control, mix 9 parts dry fine sand with 1 part slaked lime or wood ash.',
    organicApplication:
      'Drop a small pinch of dry sand-lime mix inside infested whorls; spray Metarhizium in late evening directly into whorls.',
    culturalPractice:
      'Intercrop maize with pulses (cowpea or red gram) to attract beneficial wasps, apply neem cake (100 kg/acre) to soil, and install 4–5 pheromone traps/acre from emergence.',
    sourceCitation: 'ICAR–IIMR / UAS Bengaluru Special Bulletin',
    updatedAt: '2026-09-08',
  },
  {
    id: 'adv-groundnut-tikka',
    crop: 'Groundnut',
    season: 'Kharif / Summer',
    pestOrDisease: 'Tikka Leaf Spot',
    issueType: 'Fungal Disease',
    riskLevel: 'Moderate',
    symptoms:
      'Circular dark brown leaf spots surrounded by bright yellow haloes (early leaf spot) and darker black spots on lower surfaces (late leaf spot), leading to severe defoliation.',
    etlThreshold: '25% defoliation or widespread spots on middle canopy before pod filling.',
    chemicalTreatment: 'Tebuconazole 25.9% EC',
    activeIngredient: 'Tebuconazole (Triazole systemic fungicide)',
    dosagePerLiter: 1.0,
    dosageUnit: 'mL',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Spray at first visible lesion cluster around 35–40 days after sowing; repeat once at 55 days only if disease expands.',
    sprayIntervalDays: 15,
    waitingPeriodDays: 21,
    ppePrecautions: [
      'Wear chemical-resistant gloves, face mask, and full-length trousers.',
      'Avoid spraying during high wind or hot midday sun to reduce leaf scorch and drift.',
      'Wait at least 21 days before uprooting pods or using haulms as cattle fodder.',
      'Wash exposed skin thoroughly with soap and clean water after finishing.',
    ],
    overuseWarning:
      'Defoliation reduces pod filling, while unnecessary sprays harm beneficial soil microbes. Proper calcium/gypsum application strengthens leaf cuticle naturally.',
    organicAlternative: 'Neem Leaf Extract (5%) + Trichoderma viride Soil Application',
    organicPreparation:
      'Boil 500 g fresh neem leaves in 2 L water until soft, cool overnight, strain, and dilute to 10 L with clean water plus 10 mL soap solution.',
    organicApplication:
      'Apply neem leaf extract spray at 30, 45, and 60 days after sowing; enrich farmyard manure with 2.5 kg Trichoderma/acre before sowing.',
    culturalPractice:
      'Remove volunteer groundnut plants, intercrop with pearl millet (bajra) or red gram, and rotate with cereals every alternate season.',
    sourceCitation: 'ICAR–DGR Junagadh / KVK Karnataka',
    updatedAt: '2026-08-19',
  },
  {
    id: 'adv-cabbage-dbm',
    crop: 'Cabbage',
    season: 'Rabi / Cool Season',
    pestOrDisease: 'Diamondback Moth (DBM)',
    issueType: 'Insect Pest',
    riskLevel: 'High',
    symptoms:
      'Small green caterpillars scrape underside leaf tissue creating translucent windows; severe feeding leaves shredded, skeletonized leaves and fouled cabbage heads.',
    etlThreshold: '2 larvae per plant during head initiation stage.',
    chemicalTreatment: 'Flubendiamide 20% WG',
    activeIngredient: 'Flubendiamide (Diamide insecticide)',
    dosagePerLiter: 0.25,
    dosageUnit: 'g',
    waterPerAcreLiters: 200,
    applicationTiming:
      'Target underside of outer wrapper leaves during head initiation if larval count reaches threshold.',
    sprayIntervalDays: 14,
    waitingPeriodDays: 7,
    ppePrecautions: [
      'Wear gloves, protective mask, and eyewear while measuring water-dispersible granules.',
      'Do not harvest cabbage heads for at least 7 days after spraying.',
      'Avoid spraying near fish ponds or open drainage channels.',
      'Record spray date in your farm log to ensure market-safe harvest timing.',
    ],
    overuseWarning:
      'Diamondback moth is notorious for developing rapid resistance to repeated sprays. Pair botanical Bt sprays with mustard trap cropping before choosing synthetic chemistry.',
    organicAlternative: 'Bacillus thuringiensis (Bt) kurstaki + Mustard Trap Crop',
    organicPreparation:
      'Dissolve 2 g Bacillus thuringiensis (Bt) wettable powder per litre of clean water (non-chlorinated, neutral pH) and add a drop of natural sticker.',
    organicApplication:
      'Spray thoroughly onto leaf undersides in the late evening so caterpillars ingest active spores before sunlight weakens them.',
    culturalPractice:
      'Sow 2 rows of Indian mustard for every 25 rows of cabbage — mustard germinates faster and attracts over 80% of laying moths away from cabbage heads.',
    sourceCitation: 'ICAR–IIHR Bengaluru IPM Manual',
    updatedAt: '2026-09-12',
  },
];

export const SEED_ARTICLES: OrganicArticle[] = [
  {
    id: 'org-nske-5',
    title: 'Neem Seed Kernel Extract (NSKE 5%)',
    category: 'Bio-Sprays',
    readMinutes: 4,
    summary:
      'A low-cost, farm-made botanical spray effective against leaf-eating caterpillars, stem borers, aphids, and thrips without harming beneficial pollinators.',
    materials: [
      '500 g mature dried neem seed kernels (outer shell removed)',
      '10 litres clean, non-alkaline water',
      '10 mL mild liquid soap or grated khadi soap (natural emulsifier)',
      'Muslin cloth for double filtration',
      'Clean plastic bucket and stone mortar for crushing',
    ],
    steps: [
      'Remove the hard outer shells from sun-dried neem seeds and gently pound the inner kernels into a coarse powder (do not grind into an oily paste).',
      'Tie the coarse powder loosely in a clean cotton or muslin cloth pouch.',
      'Soak the pouch inside 10 litres of water overnight (10 to 12 hours) in a shaded cool place.',
      'Next morning, squeeze the cloth pouch vigorously into the water until the liquid turns milky white.',
      'Strain once more through clean cloth so sprayer nozzles never clog, then stir in 10 mL mild liquid soap just before filling the tank.',
    ],
    applicationSchedule:
      'Spray freshly prepared NSKE 5% strictly in the late afternoon (after 4:00 PM) at 10–12 day intervals. Use within 24 hours of preparation for best Azadirachtin potency.',
    keyBenefits: [
      'Acts as an antifeedant, insect growth regulator, and egg-laying deterrent simultaneously.',
      'Leaves zero harmful chemical residue on vegetables, pulses, or grains.',
      'Costs a fraction of commercial synthetic insecticides using locally gathered neem seeds.',
      'Safe for earthworms, honeybees, spiders, and farm workers.',
    ],
    sourceCitation: 'ICAR / KVK Organic Inputs Guide',
    updatedAt: '2026-08-12',
  },
  {
    id: 'org-trichoderma',
    title: 'Trichoderma viride: Natural Soil & Root Guardian',
    category: 'Bio-Pesticides',
    readMinutes: 5,
    summary:
      'A beneficial soil fungus that protects roots against wilt, damping-off, and root rot while promoting stronger root growth and nutrient uptake.',
    materials: [
      '2.5 kg Trichoderma viride talc formulation (fresh batch within expiry)',
      '100 kg well-decomposed farmyard manure (FYM) or vermicompost',
      'Clean water (to maintain light dampness)',
      'Clean gunny bag or tarpaulin sheet for shade covering',
    ],
    steps: [
      'Spread 100 kg well-decomposed, cool farmyard manure under a shaded tree or shed (never in direct harsh sunlight).',
      'Sprinkle 2.5 kg Trichoderma viride powder evenly over the manure and mix thoroughly with a clean spade.',
      'Moisten lightly with clean water so the heap feels damp like a wrung sponge — avoid making it soggy or muddy.',
      'Cover tightly with moist gunny bags for 10 to 14 days, turning the pile gently every 3 days to boost fungal colonization.',
      'Apply the enriched compost near crop root zones before final ploughing or around plant basins.',
    ],
    applicationSchedule:
      'Use 10 g/kg seed for seed treatment before sowing, 5–10 g/L for seedling root dip, and 100 kg enriched FYM per acre as basal soil application.',
    keyBenefits: [
      'Directly suppresses Fusarium, Pythium, and Rhizoctonia soil-borne pathogens.',
      'Eliminates reliance on harsh chemical soil drenches.',
      'Improves root hair density and plant drought resilience.',
    ],
    sourceCitation: 'ICAR–NBAIR Bengaluru Technical Series',
    updatedAt: '2026-08-20',
  },
  {
    id: 'org-vermicompost',
    title: 'Vermicompost Production Guide',
    category: 'Soil Health',
    readMinutes: 6,
    summary:
      'Step-by-step method to transform crop residues and cattle dung into nutrient-rich humus using Eisenia fetida earthworms in 60–75 days.',
    materials: [
      'Shaded pit or raised brick bed (3 m × 1 m × 0.6 m)',
      'Partially decomposed cattle dung (15–20 days old, cooled)',
      'Chopped dry crop residue, dry leaves, and vegetable waste',
      '1.5–2 kg earthworms (Eisenia fetida or Eudrilus eugeniae)',
      'Old jute sacks to retain surface moisture',
    ],
    steps: [
      'Line the bottom of the shaded bed with a 5 cm layer of broken bricks, coarse sand, or coconut husk for drainage.',
      'Add a 10 cm bedding layer of chopped dry leaves and crop residue, sprinkled lightly with water.',
      'Layer partially decomposed, cooled cattle dung (fresh hot dung harms earthworms) mixed with green kitchen/farm waste.',
      'Release earthworms gently on the top surface; they will naturally burrow down into the cool bedding.',
      'Cover with moist gunny bags and sprinkle water lightly every 2–3 days to keep moisture around 40–50%. Harvest dark, tea-leaf-textured castings after 60–75 days by stopping watering for 4 days.',
    ],
    applicationSchedule:
      'Apply 1.5–2 tonnes per acre for field crops at sowing, or 500 g to 2 kg per tree basin twice a year before monsoon.',
    keyBenefits: [
      'Rich in slow-release NPK, humus, beneficial microbes, and growth enzymes.',
      'Boosts soil water retention by up to 25% in dryland farms.',
      'Recycles farm biomass cleanly and cuts synthetic urea dependence.',
    ],
    sourceCitation: 'UAS Bengaluru Soil Science Department',
    updatedAt: '2026-08-26',
  },
  {
    id: 'org-aerobic-compost',
    title: 'Aerobic Heap Composting on Small Farms',
    category: 'Soil Health',
    readMinutes: 5,
    summary:
      'A practical layering technique balancing dry carbon waste and green nitrogen matter to produce pathogen-free farm compost without foul odour.',
    materials: [
      'Dry brown waste (straw, dry leaves, stalks, husk) — 2 parts',
      'Green wet waste (weeds before flowering, green leaves, dung) — 1 part',
      'Thin layer of native garden soil (microbial starter)',
      'Water source and wooden pole for airflow vent',
    ],
    steps: [
      'Choose a level, shaded, well-drained corner and stand a 1.5 m wooden pole vertically in the center.',
      'Build alternating 15 cm layers of chopped dry waste ("browns") and 8 cm layers of green waste or cattle dung ("greens").',
      'Sprinkle a thin handful of garden soil and clean water after each layer so the heap stays moist but never drips.',
      'Remove the central wooden pole after reaching 1.2 m height to leave an aeration chimney through the middle.',
      'Turn the pile completely inside-out on days 15, 30, and 45. Mature compost is dark brown, crumbly, and smells like fresh forest earth.',
    ],
    applicationSchedule:
      'Incorporate 3–5 tonnes per acre into topsoil 2–3 weeks before sowing to condition soil structure.',
    keyBenefits: [
      'High internal heat destroys dormant weed seeds and many plant pathogens.',
      'Restores soil organic carbon essential for resilient long-term yields.',
      'Requires zero purchased machinery or chemical accelerators.',
    ],
    sourceCitation: 'ICAR–IISS Bhopal Composting Manual',
    updatedAt: '2026-08-14',
  },
  {
    id: 'org-crop-rotation',
    title: 'Three-Season Crop Rotation Planning',
    category: 'Crop Planning',
    readMinutes: 5,
    summary:
      'Break pest and disease cycles naturally while restoring soil nitrogen by alternating legumes, cereals, and deep-rooted vegetables across seasons.',
    materials: [
      'Simple field map dividing your plot into 3 equal blocks',
      'Seed inventory across Cereals (Ragi, Maize, Paddy), Legumes (Green gram, Cowpea, Groundnut), and Vegetables/Oilseeds',
    ],
    steps: [
      'Divide your land into three manageable zones (Plot A, Plot B, Plot C) and record the crop grown in the previous two seasons.',
      'Never grow two crops from the same botanical family back-to-back (e.g., avoid Tomato followed by Brinjal or Chilli).',
      'Follow heavy nitrogen feeders (Maize, Paddy, Tomato) immediately with nitrogen-fixing legumes (Cowpea, Green gram, Groundnut).',
      'Include one deep-rooted crop or marigold trap border once a year to pull subsoil nutrients and deter root-knot nematodes.',
      'Keep a seasonal notebook tracking pest pressure changes in each block year over year.',
    ],
    applicationSchedule:
      'Example cycle: Kharif Paddy → Rabi Pulse (Green gram) → Summer Vegetable/Fallow mulch; or Ragi → Groundnut → Leafy greens.',
    keyBenefits: [
      'Starves host-specific pests like stem borers, root-knot nematodes, and soil wilt fungi.',
      'Fixes 25–45 kg atmospheric nitrogen per acre naturally through legume root nodules.',
      'Spreads market and weather risk across diverse crops.',
    ],
    sourceCitation: 'KVK Karnataka Agro-Ecosystem Guide',
    updatedAt: '2026-09-01',
  },
  {
    id: 'org-ipm-framework',
    title: 'Integrated Pest Management (IPM): Step-by-Step',
    category: 'IPM',
    readMinutes: 6,
    summary:
      'A science-backed decision ladder that puts prevention, mechanical traps, and biological allies first — keeping chemical sprays strictly as the last resort.',
    materials: [
      'Yellow and blue sticky traps (10–12 per acre)',
      'Crop-specific pheromone monitoring traps (4–5 per acre)',
      'Magnifying lens or clear visual scouting notebook',
      'Certified bio-agents (Trichoderma, Neem oil, Bt)',
    ],
    steps: [
      'Step 1 — Cultural Prevention: Start with clean resistant seeds, summer deep ploughing, balanced compost, and timely spacing.',
      'Step 2 — Regular Scouting: Walk your field weekly in a Z-pattern, checking 20 random plants for eggs, beneficial insects, and damage level.',
      'Step 3 — Mechanical & Physical Controls: Hand-pick egg masses and bored shoots; deploy light traps, sticky traps, and bird perches.',
      'Step 4 — Biological Allies: Protect ladybird beetles and spiders; apply NSKE 5%, Bt, HaNPV, or Trichoderma when pests first rise.',
      'Step 5 — Last-Resort Targeted Chemical Use: Only when pest count crosses Economic Threshold Level (ETL), pick the recommended low-toxicity molecule, exact dose, PPE, and waiting period.',
    ],
    applicationSchedule:
      'Continuous season-long habit — spend 30 minutes each week scouting before deciding on any input.',
    keyBenefits: [
      'Reduces chemical pesticide spending by 35–60% in documented KVK field trials.',
      'Delays pest resistance and keeps soil and groundwater uncontaminated.',
      'Protects farmer health, family food safety, and pollinator populations.',
    ],
    sourceCitation: 'ICAR–NCIPM New Delhi Guidelines',
    updatedAt: '2026-09-09',
  },
  {
    id: 'org-beauveria',
    title: 'Beauveria bassiana Bio-Insecticide',
    category: 'Bio-Pesticides',
    readMinutes: 4,
    summary:
      'A naturally occurring white muscardine fungus that infects soft-bodied sucking pests, beetles, and caterpillars on contact without harming humans or bees.',
    materials: [
      '5 g Beauveria bassiana wettable powder per litre of water',
      'Clean sprayer tank thoroughly washed of any previous chemical fungicide',
      '1 mL natural sticker or soap solution per litre',
    ],
    steps: [
      'Flush the knapsack sprayer twice with clean water to remove chemical fungicide residues (fungicides kill Beauveria).',
      'Prepare a slurry with 5 g Beauveria powder per litre water and stir evenly.',
      'Add 1 mL mild liquid sticker per litre so fungal spores adhere firmly to insect cuticles.',
      'Wait until cool humid evening conditions (after 4:30 PM) to avoid ultraviolet sunlight inactivation.',
      'Spray thoroughly onto leaf undersides where whiteflies, aphids, mites, and young larvae shelter.',
    ],
    applicationSchedule:
      'Apply twice at 7–10 day intervals at initial pest sighting. Avoid mixing with chemical fungicides within 7 days before or after.',
    keyBenefits: [
      'Self-sustaining in humid crop canopies; spores spread between target insects.',
      'Zero pre-harvest waiting period required for fruits and leafy vegetables.',
      'Excellent rotational partner to avoid synthetic resistance.',
    ],
    sourceCitation: 'ICAR–NBAIR Bio-Control Bulletin',
    updatedAt: '2026-08-30',
  },
  {
    id: 'org-traps',
    title: 'Pheromone & Sticky Traps for Early Monitoring',
    category: 'IPM',
    readMinutes: 3,
    summary:
      'Simple, visual, chemical-free tools that detect pest arrivals early and trap flying adults before they lay hundreds of damaging eggs.',
    materials: [
      'Yellow sticky cards (for whiteflies, aphids, leaf miners)',
      'Blue sticky cards (for thrips in chilli, onion, and tomato)',
      'Funnel or delta pheromone traps with species-specific rubber septum lure',
      'Bamboo stakes tied with twine',
    ],
    steps: [
      'Fix bamboo stakes around the plot in a uniform grid roughly 10–15 meters apart.',
      'Mount sticky traps just 15–20 cm above the growing crop canopy and raise them as plants grow taller.',
      'Place pheromone traps slightly above canopy height facing prevailing wind direction.',
      'Check traps twice weekly and record moth counts — spikes signal when to release bio-agents or prepare NSKE 5%.',
      'Replace pheromone rubber lures every 25–30 days and clean/replace saturated sticky sheets.',
    ],
    applicationSchedule:
      'Install 15–20 days after transplanting or seedling emergence and maintain throughout flowering and fruiting.',
    keyBenefits: [
      'Replaces guesswork calendar spraying with real field evidence.',
      'Zero residue, zero toxicity to livestock or water.',
      'Low investment reusable across multiple crop seasons.',
    ],
    sourceCitation: 'ICAR–IIHR Bengaluru Trap Placement Guide',
    updatedAt: '2026-09-04',
  },
];

export const SEED_USERS: UserAccount[] = [
  {
    id: 'user-admin-1',
    name: 'Dr. Kavitha Rao (Admin)',
    email: 'admin@krishisathi.edu.in',
    password: 'admin123',
    role: 'admin',
    phone: '9845011223',
    location: 'M.S. Palya, Bengaluru',
    state: 'Karnataka',
    farmSizeAcres: 0,
    primaryCrops: ['Advisory Management'],
    createdAt: '2026-08-01',
  },
  {
    id: 'user-farmer-1',
    name: 'Mahesh Gowda',
    email: 'mahesh@farm.in',
    password: 'farmer123',
    role: 'farmer',
    phone: '9448123456',
    location: 'Devanahalli, Bengaluru Rural',
    state: 'Karnataka',
    farmSizeAcres: 4.5,
    primaryCrops: ['Tomato', 'Ragi (Finger Millet)', 'Brinjal (Eggplant)'],
    createdAt: '2026-08-10',
  },
];

export const SEED_QUERIES: FarmerQuery[] = [
  {
    id: 'qry-1',
    userId: 'user-farmer-1',
    farmerName: 'Mahesh Gowda',
    location: 'Devanahalli, Bengaluru Rural',
    crop: 'Tomato',
    subject: 'Leaves curling upward after dry spell',
    message:
      'My 35-day-old tomato plants show slight upward leaf curling along the edges with a few tiny pale insects on the underside. Should I spray chemical insecticide immediately or try organic first?',
    status: 'Answered',
    adminReply:
      'Check leaf undersides carefully using a lens. If thrips are present (< 6 per leaf), start by installing 10 blue sticky traps/acre and spraying NSKE 5% in the late evening. Only consider targeted Spinosad 45% SC (0.3 mL/L) if curling spreads rapidly to >10% plants, and observe the 3-day waiting period before harvest.',
    repliedAt: '2026-09-11',
    createdAt: '2026-09-10',
  },
  {
    id: 'qry-2',
    userId: 'user-farmer-1',
    farmerName: 'Mahesh Gowda',
    location: 'Devanahalli, Bengaluru Rural',
    crop: 'Ragi (Finger Millet)',
    subject: 'Mixing Trichoderma with farmyard manure',
    message:
      'Can I mix Trichoderma viride into fresh cow dung straight from the shed, or should it be aged first?',
    status: 'Answered',
    adminReply:
      'Always use cooled, well-decomposed farmyard manure (at least 3–4 weeks old). Fresh dung heats up during breakdown and can kill the beneficial Trichoderma fungus. Keep the mixture lightly moist under shade for 10–14 days before applying.',
    repliedAt: '2026-09-07',
    createdAt: '2026-09-06',
  },
  {
    id: 'qry-3',
    userId: 'user-farmer-1',
    farmerName: 'Mahesh Gowda',
    location: 'Devanahalli, Bengaluru Rural',
    crop: 'Brinjal (Eggplant)',
    subject: 'Safe waiting period before weekly market harvest',
    message:
      'We harvest brinjal every Thursday for the local mandi. If we clip damaged shoots on Sunday and apply Neem oil, is it safe to harvest on Thursday?',
    status: 'Open',
    createdAt: '2026-09-18',
  },
];

export const INDIAN_CROPS = [
  'Paddy (Rice)',
  'Tomato',
  'Brinjal (Eggplant)',
  'Ragi (Finger Millet)',
  'Cotton',
  'Chilli',
  'Potato',
  'Maize',
  'Groundnut',
  'Cabbage',
  'Mango',
  'Sugarcane',
];
