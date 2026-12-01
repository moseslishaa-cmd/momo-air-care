// Original local-page content for New Jersey service-area cities.
// Each city carries its own hero image, motto, and signature spotlight (4 visual variants).

export interface CityContent {
  slug: string;
  name: string;
  blurb: string;
  heroImg: string;
  variant: 'dark-card' | 'yellow-band' | 'split' | 'bordered';
  spotlight: { title: string; body: string; points: string[] };
  metaTitle: string;
  metaDescription: string;
  intro: string;
  localNote: string;
  neighborhoods: string[];
  faqs: { q: string; a: string }[];
}

export const CITIES_CONTENT: CityContent[] = [
  {
    slug: "newark",
    name: "Newark",
    blurb: "Brick, three-families, and hardworking furnaces",
    heroImg: '/city-newark.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Built for Multi-Family Newark",
      body: "Two- and three-family houses are Newark's backbone, and their systems are shared in ways single-family homes never deal with. One basement, several furnaces, stacked dryer vents, one roofline. We plan visits around that reality, so every unit gets cleaned, inspected, and documented without three separate service calls.",
      points: ["One visit covers every unit in the building", "Per-system pricing that owners can plan around", "Stacked dryer vents cleared from basement to exit"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Newark, NJ",
    metaDescription:
      "Air duct, dryer vent, and furnace cleaning for Newark's two- and three-family homes. AC service too. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Newark homes work hard. In the Ironbound, two- and three-family houses share walls, basements, and decades of history. Forest Hill colonials and the 1920s homes of Weequahic still run on boilers and furnaces that predate most of us. MOMO Air Care cleans air ducts and dryer vents across the city, and we service furnaces, heat pumps, and AC systems built for New Jersey's humid summers and snowy winters. Whether you own one unit or three, we treat the whole system, from the basement mechanicals to the rooftop termination. Call (838) 888-2626 to schedule.",
    localNote:
      "Many Newark multi-families keep every unit's furnace in one shared basement, with dryer vents stacked toward the same wall. A fall service that covers each system in a single visit keeps every unit heating safely and gives owners one clear record instead of three.",
    neighborhoods: ["Ironbound", "Forest Hill", "Weequahic", "Vailsburg", "Roseville", "University Heights", "Lincoln Park"],
    faqs: [
      { q: "Do you clean ducts in two- and three-family homes?", a: "Yes. We schedule all units in one visit when possible, work with tenants directly if you prefer, and quote per system so owners know costs up front." },
      { q: "Our furnace sits in a basement shared by all three units. How does service work?", a: "We service each system separately and label what belongs to which unit. Owners get one documented visit covering every furnace, and tenants only need to be present if access runs through their unit." },
      { q: "How fast can you get to Newark?", a: "We serve Newark year-round and can usually offer a same-week appointment. Mornings book fastest in fall and early winter, so call a few days ahead when you can." },
    ],
  },
  {
    slug: "jersey-city",
    name: "Jersey City",
    blurb: "Brownstones, high-rises, and Heights rowhouses",
    heroImg: '/city-jersey-city.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "In-Unit Systems, Done Right",
      body: "Much of Jersey City lives in towers where the equipment that matters sits inside the unit: heat pumps, fan coils, in-unit ducts, and dryer runs that stretch to a distant wall. We service all of it, coordinate access with building management, and arrive with the paperwork front desks ask for before anyone opens a mechanical closet.",
      points: ["In-unit ducts and dryer vents cleaned without disturbing neighbors", "Heat pump and fan coil service for condo and co-op units", "Building paperwork and access windows handled before arrival"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Jersey City, NJ",
    metaDescription:
      "Duct and dryer vent service for Jersey City brownstones, rowhouses, and high-rises. MOMO Air Care, (838) 888-2626. Same-week visits available.",
    intro:
      "Jersey City runs on contrast. Brownstones in Paulus Hook and Van Vorst Park keep their original radiators, while glass towers along the Newport waterfront move air through long shared duct runs. Up in the Heights, frame rowhouses mix radiator heat with window units and, increasingly, mini-splits. MOMO Air Care works across all of it: air duct and dryer vent cleaning, furnace and AC repair, and heat pump installation. We know the difference between an 1880s rowhouse and a 2020s vent stack, and we service both. Call (838) 888-2626.",
    localNote:
      "In downtown brownstones, ducts and dryer vents were threaded through brick and plaster long after the houses went up. Those retrofit runs bend through tight spaces, collect dust and lint quickly, and deserve a cleaning that respects the old walls around them.",
    neighborhoods: ["Paulus Hook", "Van Vorst Park", "Hamilton Park", "The Heights", "Journal Square", "Bergen-Lafayette", "Greenville", "Newport"],
    faqs: [
      { q: "Do you work in condo and co-op buildings?", a: "Yes. We handle in-unit duct and dryer vent cleaning regularly and can provide the insurance certificates most Jersey City building managers require before work begins." },
      { q: "Can you add real cooling to a brownstone without ducts?", a: "Often, yes. Heat pumps and mini-splits cool these homes well without major construction. We plan line routes to protect plaster and trim, and you get a clear written scope before any work." },
      { q: "Is duct cleaning worth it in a newer high-rise unit?", a: "Usually after renovations, a previous owner with pets, or visible dust at registers. We inspect first and tell you honestly whether cleaning will help your unit." },
    ],
  },
  {
    slug: "hoboken",
    name: "Hoboken",
    blurb: "One square mile, countless dryer vents",
    heroImg: '/city-hoboken.jpg',
    variant: "split",
    spotlight: {
      title: "The Long Vent Run Problem",
      body: "Hoboken's housing stock is vertical and narrow, and dryer vents pay the price. Ducts snake through joist bays, turn multiple corners, and sometimes terminate on a roof four stories up. We clean the full run, verify airflow at the termination, and tell you exactly what we found.",
      points: ["Full-length cleaning, from dryer to termination", "Airflow verified at the exterior exit point", "Roof terminations reached and cleaned safely"],
    },
    metaTitle: "Dryer Vent & Air Duct Cleaning in Hoboken, NJ",
    metaDescription:
      "Dryer vent and air duct cleaning for Hoboken rowhouses, walk-ups, and condos. Furnace and AC service too. MOMO Air Care, (838) 888-2626.",
    intro:
      "Hoboken packs a lot of laundry into one square mile. Most of the city's rowhouses and walk-ups were never designed for in-unit washers and dryers, so vents travel long, twisting paths to reach a wall or roof. That makes lint buildup a real fire concern here, not a sales pitch. MOMO Air Care cleans dryer vents and air ducts throughout Hoboken and services furnaces, AC, and heat pumps. From uptown brownstones to new buildings near the waterfront, we work with your super, your HOA, and your schedule. Call (838) 888-2626.",
    localNote:
      "A dryer on the third floor of a Hoboken walk-up can push air through thirty feet of duct with multiple elbows. Runs like that clog faster and deserve a yearly cleaning, not an occasional one.",
    neighborhoods: ["Uptown", "Midtown", "Downtown Hoboken", "The Waterfront", "Southwest Hoboken", "Castle Point"],
    faqs: [
      { q: "My dryer takes two cycles to finish. Is that the vent?", a: "Very often, yes. Long rowhouse vent runs trap lint at every elbow. Cleaning usually restores drying times and lowers the fire risk that comes with a blocked duct." },
      { q: "Do you coordinate with building supers and HOAs?", a: "Yes. We provide certificates of insurance, confirm access windows in advance, and leave shared hallways and roofs the way we found them." },
      { q: "Can you service the heat pump or mini-split in my condo?", a: "Yes. We clean coils and filters, check refrigerant performance, and handle repairs. Mini-splits are common in Hoboken conversions and benefit from a yearly service." },
    ],
  },
  {
    slug: "paterson",
    name: "Paterson",
    blurb: "Great Falls grit, dependable home heat",
    heroImg: '/city-paterson.jpg',
    variant: "bordered",
    spotlight: {
      title: "Keeping Older Furnaces Honest",
      body: "A lot of Paterson homes heat with furnaces and boilers that have already outlived their warranties. Our job is to keep them safe and efficient for as long as that makes sense, and to tell you plainly when it no longer does. No scare tactics, just measurements and options.",
      points: ["Safety checks on heat exchangers and venting", "Repair and replacement quotes side by side", "Straight talk, no pressure, no upselling"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Paterson, NJ",
    metaDescription:
      "Furnace, duct, and dryer vent service for Paterson's two-family homes and colonials. MOMO Air Care, (838) 888-2626. Same-week scheduling.",
    intro:
      "Paterson built its name on the Great Falls and the mills they powered, and the city's homes carry that same working character. Frame two-family houses in the Eastside and South Paterson, solid colonials in Hillcrest, and apartments near downtown all depend on heating systems that run hard from November through March. MOMO Air Care repairs and replaces furnaces, cleans air ducts and dryer vents, and services AC for the humid months. If your heat is aging, we give you a straight answer about repairing versus replacing, with numbers you can compare. Call (838) 888-2626.",
    localNote:
      "Paterson sits along the Passaic River, and many basements here hold moisture well into spring. Damp basements are hard on furnaces and ductwork, so we check for corrosion and rust whenever we service a system below grade.",
    neighborhoods: ["Eastside", "South Paterson", "Hillcrest", "Lakeview", "Riverside", "Great Falls Historic District", "Sandy Hill"],
    faqs: [
      { q: "My furnace is over 20 years old. Should I repair or replace it?", a: "We quote both honestly. If a repair buys years of reliable heat, we say so. If the heat exchanger or the costs point to replacement, you see the math first." },
      { q: "Does basement moisture really affect my heating system?", a: "Yes. Damp air corrodes burners, rusts cabinets, and shortens furnace life. We note moisture issues during service and suggest practical fixes, from drainage to dehumidification." },
      { q: "Do you clean ducts after a renovation?", a: "Yes, and it is one of the best times to do it. Construction dust settles deep in duct runs and keeps circulating until the system is properly cleaned." },
    ],
  },
  {
    slug: "clifton",
    name: "Clifton",
    blurb: "Capes, two-families, and hardworking city air",
    heroImg: '/city-clifton.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Two Families, Two Systems, One Visit",
      body: "A big share of Clifton housing is two-family by design, which means two furnaces, two duct systems, and two dryer runs under one roof. We service both units in a single appointment, coordinate timing with tenants, and leave each system clean and documented so owners know exactly what was done.",
      points: ["Both units cleaned in one scheduled appointment", "Timing coordinated with tenants in occupied units", "Separate findings reported for each furnace and duct system"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Clifton, NJ",
    metaDescription:
      "Air duct, dryer vent, and furnace cleaning for Clifton homes, from Athenia to Botany Village. Call MOMO Air Care at (838) 888-2626 to schedule.",
    intro:
      "Clifton packs a lot of housing history into its neighborhoods. Post-war capes and split-levels fill Richfield and Allwood, older two-family homes line the streets around Botany Village and Lakeview, and newer townhomes have grown up along the Route 3 corridor. MOMO Air Care serves all of them with air duct cleaning, dryer vent cleaning, and furnace service. Many Clifton homes have been heating and cooling families for sixty or seventy years, and the ductwork shows it. We clean out decades of dust, check the system honestly, and tell you exactly what we found. Call (838) 888-2626 to set up a visit.",
    localNote:
      "Clifton capes often vent their dryers through long runs to a side wall, and lint builds fast in the elbows. Spring pollen plus a humid New Jersey summer means filters and coils work overtime here.",
    neighborhoods: ["Athenia", "Allwood", "Botany Village", "Lakeview", "Richfield", "Delawanna", "Montclair Heights"],
    faqs: [
      { q: "Do you clean ducts in two-family homes with separate furnaces?", a: "Yes. Many homes around Botany Village and Lakeview have two separate systems, and we can clean both in one visit so the whole house gets done at once." },
      { q: "My Clifton cape has a long dryer vent run. Is that a problem?", a: "Long runs with multiple elbows trap lint faster than short ones. We clean the full line from the dryer to the exterior hood and check airflow when we finish." },
      { q: "How soon can you get to a house in Richfield or Allwood?", a: "We can usually schedule within the same week. Tell us what you need cleaned and we will give you a clear arrival window when we book the visit." },
    ],
  },
  {
    slug: "hackensack",
    name: "Hackensack",
    blurb: "County seat living, from towers to two-families",
    heroImg: '/city-hackensack.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "Built for Apartment and Condo Living",
      body: "From Prospect Avenue towers to garden apartment courts, much of Hackensack lives in multi-family buildings. Those buildings carry long dryer vent runs, shared mechanical rooms, and duct systems that serve unit after unit. We bring the right equipment for long lines and the patience to coordinate with boards, supers, and managers.",
      points: ["Long-run dryer vent cleaning for multi-story buildings", "Scheduling coordinated with supers and property managers", "Single units or whole buildings, cleaned and documented"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Hackensack, NJ",
    metaDescription:
      "Duct, dryer vent, and HVAC cleaning for Hackensack houses, condos, and apartments. Call MOMO Air Care at (838) 888-2626 for same-week scheduling.",
    intro:
      "Hackensack is the seat of Bergen County, and its housing is as varied as any town in North Jersey. High-rises line Prospect Avenue, new apartment buildings keep rising near Main Street, and quiet blocks in Fairmount still hold older colonials and two-family homes. MOMO Air Care works across all of it: air duct cleaning, dryer vent cleaning, and HVAC inspection and repair. We handle single condo units, coordinate with building managers on shared vent lines, and give older houses the deep duct cleaning they usually have never had. Call (838) 888-2626 and tell us what kind of building you are in.",
    localNote:
      "Apartment and condo dryer vents in Hackensack often run long distances to reach an outside wall, and a clogged line in a multi-story building is a real fire concern. We clean them unit by unit.",
    neighborhoods: ["Fairmount", "Prospect Avenue", "Main Street", "Anderson Street", "Summit Avenue", "Essex Street"],
    faqs: [
      { q: "Can you clean the dryer vent for a single condo on Prospect Avenue?", a: "Yes. We service individual units in high-rise and mid-rise buildings, and when the run is shared we can coordinate access with your building manager before the visit." },
      { q: "Do older Fairmount houses really need duct cleaning?", a: "If the ducts have never been opened, decades of dust, pet hair, and renovation debris sit inside them. One thorough cleaning makes a noticeable difference in airflow and dust levels." },
      { q: "Do you offer HVAC inspection for a building we manage in Hackensack?", a: "We do. We can inspect and service systems across multiple units, schedule within the same week, and give management a written summary of what each unit needs." },
    ],
  },
  {
    slug: "wayne",
    name: "Wayne",
    blurb: "Lake communities, split-levels, and busy basements",
    heroImg: '/city-wayne.jpg',
    variant: "split",
    spotlight: {
      title: "Basements, Moisture, and Cleaner Air",
      body: "Between the rivers, the lakes, and a genuinely wet climate, Wayne basements work hard. Furnaces, ducts, and dryer runs all live down there, and damp air carries dust and odors through the house. We clean the mechanical heart of the home so the basement stops setting the tone upstairs.",
      points: ["Furnace and blower cleaning for basement systems", "Duct cleaning that clears musty, recirculated air", "Straightforward inspections after water events or damp seasons"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Wayne, NJ",
    metaDescription:
      "Air duct, dryer vent, and furnace cleaning for Wayne homes, from Packanack Lake to Preakness. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Wayne grew up around its lakes and rivers. Packanack Lake, Pines Lake, and Lionshead Lake began as summer colonies and became year-round neighborhoods, while Preakness and Mountain View filled in with split-levels, ranches, and colonials through the postwar decades. MOMO Air Care brings air duct cleaning, dryer vent cleaning, furnace and blower service, and AC repair to all of them. Water is part of life in Wayne, and damp basements feed dust and musty air into the whole house. We clean the system end to end and help the air upstairs match the effort you put into your home. Call (838) 888-2626.",
    localNote:
      "Parts of Wayne sit close to the Passaic and Pompton rivers, and basements here see real moisture. After a wet spring, duct and furnace cleaning helps clear the musty smell that creeps upstairs.",
    neighborhoods: ["Packanack Lake", "Pines Lake", "Lionshead Lake", "Preakness", "Mountain View", "Pompton Falls"],
    faqs: [
      { q: "Our Wayne basement flooded in the past. Should the ducts be checked?", a: "Yes. Ducts and furnace compartments that sat in damp air can hold dust, debris, and odors long after the water is gone. A cleaning and inspection tells you where things stand." },
      { q: "Do lake community homes have different cleaning needs?", a: "Often, yes. Many started as seasonal cottages and were expanded over time, so vent runs can take odd paths and older additions sometimes sit over crawl spaces. We inspect first, then clean accordingly." },
      { q: "Can you service our AC before the humid season?", a: "We can. A pre-summer inspection and blower cleaning helps the system keep up in July. We usually have same-week openings in spring if you call ahead." },
    ],
  },
  {
    slug: "montclair",
    name: "Montclair",
    blurb: "Victorians, radiators, and modern mini-splits",
    heroImg: '/city-montclair.jpg',
    variant: "bordered",
    spotlight: {
      title: "Steam Heat, Modern Cooling",
      body: "Montclair never gave up its radiators, and it should not have to. We add what these homes are missing: mini-splits for the humid months, heat pump coverage for the shoulder seasons, and dryer vent service for the one duct every radiator house still has. The radiators stay. The window units can finally go.",
      points: ["Mini-splits sized for tall ceilings and generous rooms", "Radiator heat kept as part of the plan, not ripped out", "Window units retired, sills and views opened back up"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Montclair, NJ",
    metaDescription:
      "Duct and dryer vent cleaning plus mini-split installation for Montclair's older homes. Call MOMO Air Care at (838) 888-2626 to book a same-week visit.",
    intro:
      "Montclair's housing stock reads like a century of American architecture. Victorians and grand colonials climb the hill toward the Estate Section, pre-war homes surround Watchung Plaza and Walnut Street, and apartments cluster near Montclair Center. Many of these houses still heat with steam or hot-water radiators and cool with window units or newer mini-splits. MOMO Air Care cleans dryer vents and ducts and installs and services heat pumps and mini-splits built for homes that never had ductwork. Call (838) 888-2626 and we will talk through what your house actually needs.",
    localNote:
      "Many Montclair homes still heat beautifully with steam or hot-water radiators, but July asks a different question. Mini-splits add quiet, efficient cooling without ductwork, and careful line routing protects the plaster, trim, and proportions that make these houses special.",
    neighborhoods: ["Upper Montclair", "Montclair Center", "Watchung Plaza", "Walnut Street", "South End", "Estate Section"],
    faqs: [
      { q: "Our Montclair Victorian heats with steam radiators. Can you add central cooling?", a: "Yes, without ducts. Mini-splits cool room by room and help in the shoulder seasons too. We size the system to the actual house and plan every line route before any drilling starts." },
      { q: "We have steam radiators and no ducts. Can you still help?", a: "Yes. Radiator homes still have dryer vents to clean, and we install heat pumps and mini-splits that add cooling without tearing the house apart." },
      { q: "Do you clean dryer vents when the dryer sits in the basement?", a: "We do. Basement dryers often push air through long, winding runs to reach daylight, and those lines clog quietly. We clean the full run and verify airflow at the exit." },
    ],
  },
  {
    slug: "elizabeth",
    name: "Elizabeth",
    blurb: "Pre-war brick, busy port, cleaner air",
    heroImg: '/city-elizabeth.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Built Before Ductwork Was Common",
      body: "Much of Elizabeth went up before forced-air heat existed, so ducts, dryer vents, and AC lines were threaded into these buildings long after they were built. Those retrofits bend around brick and plaster in ways new construction never does. We clean them carefully, because shortcuts in an old house cause real damage.",
      points: ["Gentle cleaning methods for plaster walls and old masonry", "Experience with retrofit duct runs in pre-war buildings", "Honest advice on aging boilers, radiators, and retrofit AC"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Elizabeth, NJ",
    metaDescription:
      "Duct and dryer vent cleaning for Elizabeth's two-family and pre-war homes. Call MOMO Air Care at (838) 888-2626 to book same-week service.",
    intro:
      "Elizabeth is one of New Jersey's oldest and densest cities, and its housing shows it: two- and three-family homes in Peterstown and Elizabethport, pre-war apartment buildings along the Midtown corridor, and tidy colonials in Elmora Hills. Many of these buildings still heat with boilers and radiators while window units and newer ductwork handle summer. Add constant traffic from the port and the Turnpike, and filters, ducts, and dryer vents fill up faster here than in quieter towns. MOMO Air Care cleans and services all of it, with crews who are comfortable working in tight basements, shared utility rooms, and pre-war mechanical spaces. Call (838) 888-2626.",
    localNote:
      "Many Elizabeth two-family homes run two dryers into vents that were added decades after the house was built. Long, kinked runs through old brick trap lint quickly, so we recommend a cleaning before the heavy winter laundry season.",
    neighborhoods: ["Elmora Hills", "Peterstown", "Elizabethport", "North Elizabeth", "Bayway", "Westminster", "Midtown"],
    faqs: [
      { q: "Can you service a multi-family building in Elizabeth where I only own one unit?", a: "Yes. We regularly work in two- and three-family homes. We only need access to your unit, your dryer run, and the shared basement or utility area if your equipment sits there." },
      { q: "Our pre-war house got central air added decades after it was built. Does that need special care?", a: "Retrofit systems do benefit from regular checks. Ducts added to old houses take tight turns that collect dust, and aging air handlers work harder than they should. We clean and inspect both." },
      { q: "Does living near the port and airport really affect indoor air?", a: "It adds fine dust and soot that settles in ductwork over time. Regular duct cleaning and a good filter schedule make a noticeable difference in homes near Bayway and Elizabethport." },
    ],
  },
  {
    slug: "union",
    name: "Union",
    blurb: "Post-war capes with hard-working furnaces",
    heroImg: '/city-union.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "The Fifty-Year Furnace Question",
      body: "Union's housing stock was mostly built in one great push after the war, which means thousands of furnaces, ducts, and dryer vents are aging on roughly the same schedule. A blower cleaning and inspection now often buys years of reliable heat, and tells you honestly when replacement is the smarter spend.",
      points: ["Furnace and blower cleaning tuned to post-war systems", "Straight answers on repair versus replacement, no pressure", "Duct and dryer vent checks done in the same visit"],
    },
    metaTitle: "Duct & Dryer Vent Cleaning in Union, NJ",
    metaDescription:
      "MOMO Air Care cleans ducts and dryer vents across Union Township, from Battle Hill to Vauxhall. Call (838) 888-2626 for same-week scheduling.",
    intro:
      "Union Township grew fast after World War II, and you can read that history on almost every block: cape cods in Battle Hill, split-levels near Putnam Manor, and solid colonials around Connecticut Farms, where the town's story goes back to the Revolution. Most of these houses are on their second or third furnace, and many still use the original duct layout from the 1950s. MOMO Air Care helps Union homeowners get more from those systems with thorough duct cleaning, dryer vent service, and honest furnace and AC work. One call to (838) 888-2626 covers all of it.",
    localNote:
      "In a classic Union cape, the laundry sits in the basement and the dryer vent travels a long run to daylight. Those long runs clog faster than short ones, and they are the single most common fire risk we find here.",
    neighborhoods: ["Battle Hill", "Vauxhall", "Connecticut Farms", "Townley", "Putnam Manor", "Galloping Hill"],
    faqs: [
      { q: "My Union cape still has its original 1950s ductwork. Is cleaning safe for it?", a: "Yes, when it is done properly. We inspect the ducts first, adjust our equipment for older sheet metal, and seal any loose joints we find along the way." },
      { q: "How often should the dryer vent be cleaned in a basement-laundry home?", a: "Once a year for most families. If the run is long, crosses the basement ceiling, or the dryer takes two cycles to finish a load, do not wait." },
      { q: "Can you look at the furnace while you clean the ducts?", a: "Yes. We offer furnace and blower cleaning plus a full inspection in the same visit, which is the most practical option for Union's aging heating systems." },
    ],
  },
  {
    slug: "edison",
    name: "Edison",
    blurb: "Mid-century splits to brand-new townhomes",
    heroImg: '/city-edison.jpg',
    variant: "split",
    spotlight: {
      title: "Two Generations of Edison Housing",
      body: "Half of Edison was built when furnaces were oversized and ducts were an afterthought. The other half is new construction with tight envelopes and builder-grade equipment. These homes fail in different ways, and we service both: deep cleaning and tune-ups for the mid-century stock, airflow fixes and honest warranty-era advice for the new.",
      points: ["Post-move-in duct cleanings for new townhome construction", "Airflow balancing help for split-levels and ranches", "Heat pump and mini-split installs for additions"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Edison, NJ",
    metaDescription:
      "Duct, dryer vent, and HVAC service for Edison homes, from Clara Barton to North Edison. Call MOMO Air Care at (838) 888-2626 to schedule this week.",
    intro:
      "Edison stretches from the older streets of Clara Barton and Bonhamtown to the wooded colonials of North Edison and the townhome communities that keep rising near the train lines. That range means we see everything here: 1950s ranches with original ductwork, split-levels with rooms that never cool evenly, and newer construction where builder-grade ducts still hold drywall dust. MOMO Air Care services all of it, cleaning ducts and dryer vents and repairing or replacing furnaces, AC systems, heat pumps, and mini-splits. Call (838) 888-2626 and tell us what kind of house you have.",
    localNote:
      "Spring hits Edison hard. Oak and maple pollen from the township's older tree-lined sections works into ductwork and filters by May, so late spring is the smartest time for a duct cleaning before the AC runs all summer.",
    neighborhoods: ["Clara Barton", "Menlo Park", "Oak Tree", "North Edison", "Bonhamtown", "Nixon"],
    faqs: [
      { q: "Our Edison townhome is only a few years old. Do the ducts really need cleaning?", a: "Often yes, once. Construction debris and drywall dust commonly sit in new ductwork. One thorough cleaning after move-in, then a normal schedule afterward, is usually all newer homes need." },
      { q: "Our split-level never cools evenly. Can duct cleaning fix that?", a: "Sometimes. Blocked or dirty ducts make uneven cooling worse. We clean first, then check airflow and the system itself, and tell you whether the remaining issue is ductwork or equipment." },
      { q: "Do you install mini-splits for additions and converted garages?", a: "Yes. Heat pumps and mini-splits are a good fit for Edison additions and sunrooms that the main system never reached. We handle sizing, installation, and service." },
    ],
  },
  {
    slug: "woodbridge",
    name: "Woodbridge",
    blurb: "Ten sections, one standard of clean air",
    heroImg: '/city-woodbridge.jpg',
    variant: "bordered",
    spotlight: {
      title: "Damp Basements, Dry Ducts",
      body: "Between the Raritan River, the Arthur Kill, and low-lying waterfront ground, many Woodbridge basements carry moisture most of the year. Ducts and insulation that sit in damp air spread that mustiness upstairs. We clean the ductwork, assess the insulation, and help you break the cycle instead of masking it.",
      points: ["Duct cleaning that targets basement mustiness at its source", "Insulation checks in damp below-grade spaces", "Honest guidance on moisture, mold, and ventilation"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Woodbridge, NJ",
    metaDescription:
      "Duct and dryer vent service across Woodbridge Township, Iselin, Colonia, Fords, and Avenel included. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Woodbridge is really ten towns wearing one name, and each section has its own housing character: commuter capes in Iselin near Metropark, broad colonials in Colonia, post-war homes in Fords and Avenel, and older streets around downtown Woodbridge proper. What they share is age, basements, and heating systems that work hard through New Jersey winters. MOMO Air Care covers the whole township with duct and dryer vent cleaning, furnace and AC repair, and heat pump installation. Wherever you are in Woodbridge, call (838) 888-2626 and we will know the housing on your street.",
    localNote:
      "Sections near the water, Sewaren and Port Reading especially, deal with damp basements for much of the year. Moisture feeds mold in ductwork and insulation, so we check both whenever we work in a waterfront-adjacent home.",
    neighborhoods: ["Iselin", "Colonia", "Avenel", "Fords", "Sewaren", "Port Reading", "Menlo Park Terrace", "Woodbridge proper"],
    faqs: [
      { q: "Do you cover every section of Woodbridge Township?", a: "Yes, all of them: Woodbridge proper, Iselin, Colonia, Avenel, Fords, Sewaren, Port Reading, Keasbey, Hopelawn, and Menlo Park Terrace. Same-week appointments are usually available." },
      { q: "I rent in a garden apartment in Avenel. Can you clean my dryer vent?", a: "Yes, with your landlord's okay for shared systems. Garden apartment vents are often short but badly clogged, and a cleaning takes little time once we have access." },
      { q: "Our basement near Sewaren always feels damp. Is that an air quality problem?", a: "It can be. Damp basements push musty air into the ducts above them. We inspect the ductwork and insulation and tell you what is actually worth fixing." },
    ],
  },
  {
    slug: "new-brunswick",
    name: "New Brunswick",
    blurb: "College town homes, hardworking city air",
    heroImg: '/city-new-brunswick.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Built for Busy Rental Housing",
      body: "A big share of New Brunswick housing is two and three family homes that work hard year round. Tenants move in and out, but the ducts, dryer vents, and furnaces stay behind. We help owners keep those shared systems clean, safe, and documented, so every new lease starts with healthy air.",
      points: ["Turnover cleanings scheduled between leases, with written records", "Shared dryer vent lines cleared before lint becomes a hazard", "Furnace and blower service that keeps older systems reliable"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in New Brunswick, NJ",
    metaDescription:
      "Air duct and dryer vent cleaning for New Brunswick homes and rentals. Careful work and honest answers. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "New Brunswick is a working city with a lot going on above and below its rooflines. Student rentals near College Avenue turn over every spring, older two and three family homes line the Fifth Ward, and new apartment buildings keep rising downtown. All of that housing breathes through ducts, dryer vents, and filters that rarely get a second look. MOMO Air Care cleans and services them properly: air ducts, dryer vents, furnaces, and the heating and cooling equipment behind them. Whether you own one home near Buccleuch Park or a row of rentals off Easton Avenue, we show up, do careful work, and explain what we found.",
    localNote:
      "Many New Brunswick basements hold the laundry for an entire two or three family house. When one vent line serves back to back loads all week, lint builds fast, and humid Raritan Valley summers only slow drying further.",
    neighborhoods: ["Downtown New Brunswick", "College Avenue", "Hiram Market", "Fifth Ward", "Esperanza", "Feaster Park"],
    faqs: [
      { q: "Do you work with landlords who own several rental properties in New Brunswick?", a: "Yes. We can schedule multiple units in one visit, including between tenant turnovers, and we provide clear records of what was cleaned or repaired at each address." },
      { q: "Our basement dryer takes two cycles to dry a load. Is the vent the problem?", a: "Very often, yes. Long basement vent runs in older New Brunswick homes collect lint at every bend. A thorough cleaning usually restores normal drying times and lowers fire risk." },
      { q: "The AC smells musty when it starts up. Can duct cleaning help?", a: "It often can. Humid summers push moisture into basement ductwork, where dust holds odors. We inspect first, then clean the ducts and check the system before recommending anything more." },
    ],
  },
  {
    slug: "morristown",
    name: "Morristown",
    blurb: "Where history keeps its homes warm",
    heroImg: '/city-morristown.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "Respect for Historic Homes",
      body: "A house that has stood since the 1800s needs more than a quick once-over. In Morristown's older neighborhoods we take time with each visit: careful work around plaster and original trim, and honest advice about what is worth doing now and what can wait. The goal is simple, keep historic homes comfortable for another generation.",
      points: ["Gentle methods suited to plaster and original trim", "Plain language findings, with photos when useful", "Radiator and boiler homes serviced with equal care"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Morristown, NJ",
    metaDescription:
      "Duct and dryer vent cleaning, furnace service, and heat pump installs for Morristown's historic homes. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Morristown wears its history well. Victorian and colonial era homes ring the Green, The Hollow climbs the blocks off Spring Street with some of the town's oldest housing, and new apartments near the train station fill with commuters. That mix means steam and hot water radiators, retrofit ductwork, and heating equipment of every age, often on the same block. MOMO Air Care serves all of it: air duct and dryer vent cleaning, furnace service, and modern heat pump installation. We treat older homes with the patience they require and leave every work area as clean as we found it.",
    localNote:
      "Plenty of Morristown homes still heat with steam or hot water radiators, and the boilers behind them run hard from the first cold nor'easter until spring. A service visit before the heating season keeps that warmth steady through the coldest nights.",
    neighborhoods: ["The Green", "The Hollow", "Speedwell Avenue", "Burnham Park", "Downtown Morristown"],
    faqs: [
      { q: "We just bought an older home near the Green. Where should we start?", a: "Start with an inspection. We look over the heating equipment, the dryer vent, and any ductwork, then give you a plain list of what needs attention now and what can wait a season." },
      { q: "Our house has radiators, not ducts. What services apply to us?", a: "Quite a few. Dryer vent cleaning and heating system service apply, and we install heat pumps and mini-splits that add cooling without tearing walls open." },
      { q: "How soon can you get to Morristown?", a: "We can usually offer same-week appointments. Mornings go quickly in fall, when heating season starts, so booking a few days ahead is the safest bet." },
    ],
  },
  {
    slug: "princeton",
    name: "Princeton",
    blurb: "Old trees, older houses, fresh air",
    heroImg: '/city-princeton.jpg',
    variant: "split",
    spotlight: {
      title: "Comfort Without Tearing Out Walls",
      body: "Many Princeton houses predate ductwork entirely, and their owners want modern comfort without losing historic character. Heat pumps and mini-splits answer that need. We size each system to the actual rooms, route lines discreetly, and leave radiators in place for homeowners who want them as backup heat.",
      points: ["Mini-splits sized room by room, never guessed", "Discreet line routing that protects plaster and trim", "Quiet outdoor units placed with neighbors in mind"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Princeton, NJ",
    metaDescription:
      "Duct cleaning, dryer vent care, and mini-split installation for Princeton's older homes. Honest inspections first. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Princeton homes are rarely simple. A stone colonial in the Western Section might carry a century of additions and three generations of heating equipment, while a mid-century ranch in Littlebrook runs ductwork its builder never imagined supporting central air. We work comfortably across that range. MOMO Air Care cleans air ducts and dryer vents, services furnaces, and installs heat pumps and mini-splits in homes that never had ducts at all. We explain our findings plainly, with photos when useful, and we respect the plaster, floors, and gardens that make these houses worth caring for.",
    localNote:
      "Princeton's tree canopy is beautiful and generous with pollen. Every spring, oak and maple dust works its way into returns and filters, which is why many local families schedule duct cleaning for late spring or early summer.",
    neighborhoods: ["Witherspoon-Jackson", "Western Section", "Riverside", "Littlebrook", "Jugtown", "Palmer Square"],
    faqs: [
      { q: "Our pre-war home has radiators and window units. Are mini-splits realistic here?", a: "Yes, and they suit older Princeton homes well. Mini-splits cool and heat without ductwork, and we plan line routes carefully to protect plaster walls and original trim." },
      { q: "Spring allergies hit our family hard. Does duct cleaning actually help?", a: "It helps most when ducts are genuinely dirty. We inspect first and show you what is inside. Fresh filters and clean returns reduce the pollen and dust your system recirculates." },
      { q: "The rooms above our crawl space never warm up. Can you fix that?", a: "Usually, yes. An uninsulated crawl space pulls heat from the floors above it. We inspect the space, air seal and insulate where it counts, and the rooms upstairs finally hold their temperature." },
    ],
  },
  {
    slug: "westfield",
    name: "Westfield",
    blurb: "Colonials, capes, and commuter town comfort",
    heroImg: '/city-westfield.jpg',
    variant: "bordered",
    spotlight: {
      title: "The Long Vent Run Problem",
      body: "Post-war builders put Westfield's laundry rooms in the basement and ran dryer vents wherever they fit, often twenty feet or more with multiple elbows. Lint settles at every turn. We clean the full run, verify airflow at the exterior hood, and flag crushed or disconnected sections before they become hazards.",
      points: ["Full-length cleaning from dryer to exterior hood", "Airflow verified after cleaning, not assumed", "Damaged or crushed duct sections flagged with photos"],
    },
    metaTitle: "Dryer Vent & Air Duct Cleaning in Westfield, NJ",
    metaDescription:
      "Dryer vent and air duct cleaning plus furnace service for Westfield homes. Same-week scheduling. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Westfield is a town of front porches, train schedules, and houses that have been loved for generations. Center-hall colonials and Tudors fill Wychwood and The Gardens, while capes and split-levels from the post-war years line the streets farther from downtown. Those homes share a few quiet needs: dryer vents that snake through basements, furnaces working long winters, and air conditioning that earns its keep in humid July. MOMO Air Care handles all of it, from duct and dryer vent cleaning to furnace service and full heating and cooling repair. We arrive on time and treat your home like our own.",
    localNote:
      "In Westfield's post-war capes and split-levels, the laundry often sits a full floor below grade, so dryer vents run long and turn several corners before reaching daylight. Those runs need cleaning more often than short, straight ones.",
    neighborhoods: ["Wychwood", "The Gardens", "Stoneleigh Park", "Indian Forest", "Manor Park", "Downtown Westfield"],
    faqs: [
      { q: "Our split-level's dryer vent runs the width of the basement. How often should it be cleaned?", a: "Once a year is right for long runs like that. Every elbow slows airflow and traps lint, so Westfield's stretched basement vents clog faster than short ones." },
      { q: "We just finished our basement. Anything we should watch with the furnace down there?", a: "Yes, keep returns unblocked and filters fresh. Finished basements change airflow around the furnace, so a quick inspection confirms the system still breathes and vents the way it should." },
      { q: "Can you look at our furnace before the holidays?", a: "We would be glad to. Fall books up quickly in Westfield, so call a week or two ahead and we can usually find a same-week slot." },
    ],
  },
];

export function getCity(slug: string): CityContent | undefined {
  return CITIES_CONTENT.find((c) => c.slug === slug);
}
