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
  {
    slug: "bloomfield",
    name: "Bloomfield",
    blurb: "Cleaner air for Bloomfield's older homes",
    heroImg: '/city-bloomfield.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Ducts Added to Pre-War Homes",
      body: "A large share of Bloomfield houses were built for radiator heat, then had forced-air furnaces and central AC added in the 1960s through the 1990s. Those retrofit ducts bend through old joist bays and wall cavities, and most have never been opened since the day they were installed. Decades of dust sit inside them.",
      points: ["Rotary brush reaches every bend in retrofit ductwork", "Before and after photos prove each duct came clean", "One flat price for the whole home"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Bloomfield, NJ",
    metaDescription:
      "Whole-home air duct cleaning and $98 dryer vent cleaning in Bloomfield, NJ. Before and after photos of every duct. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Bloomfield's housing runs the full range of older New Jersey construction: 1920s colonials near Watsessing Park, two-family homes off Bloomfield Avenue, and postwar Capes up in Brookdale. Many of these houses started with radiators and picked up forced-air systems decades later, which means ducts squeezed through old framing that have never been opened and cleaned. MOMO Air Care cleans every duct in the home for $179, running a rotary brush head the full length of each duct under vacuum, and sends you before and after photos of every single one. We serve all of Bloomfield with same-week scheduling. Call (838) 888-2626.",
    localNote:
      "Bloomfield basements tend to run damp in July and August, and a furnace blower pulls that humid basement air through the return side. Clean ducts and a clean blower keep that musty smell out of the bedrooms.",
    neighborhoods: ["Brookdale", "Watsessing", "Halcyon Park", "Oak View", "Bloomfield Center", "Ampere North"],
    faqs: [
      { q: "Do you clean ducts in Bloomfield two-family homes?", a: "Yes. We clean each unit's system separately and photograph every duct in both, so each household sees exactly what came out of its own vents. Landlords and owner-occupants both book us this way." },
      { q: "My Bloomfield colonial still has some radiators. Is duct cleaning worth it?", a: "If part of the house runs on forced air or central AC, yes. Retrofitted ducts in older homes are usually the dirtiest we see, because they were never cleaned after installation." },
      { q: "How much is dryer vent cleaning in Bloomfield?", a: "Dryer vent cleaning is $98. We clear the full run from the dryer to the exterior exit, which matters in older Bloomfield homes where vents travel a long way through the basement." },
    ],
  },
  {
    slug: "nutley",
    name: "Nutley",
    blurb: "Fresh air for Nutley's classic homes",
    heroImg: '/city-nutley.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "The Long Basement Dryer Run",
      body: "Nutley's compact pre-war homes almost always keep the washer and dryer in the basement, far from an exterior wall. The vent line snakes across the ceiling, turns several corners, and only then reaches daylight. Every corner slows the airflow and traps lint, which is why dryers here run hot and towels take two cycles.",
      points: ["Full run cleared, dryer to exterior exit, for $98", "Every elbow and corner brushed, not just the ends", "Shorter dry times and a cooler running machine"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Nutley, NJ",
    metaDescription:
      "MOMO Air Care cleans air ducts and dryer vents across Nutley, NJ. $98 dryer vent cleaning, photos of every duct. Same-week visits. Call (838) 888-2626.",
    intro:
      "Nutley grew up fast in the 1910s and 1920s, and the town is still full of the Dutch Colonials, foursquares, and tidy two-story homes from that era, set close together on compact lots. Houses like these hold on to dust: original framing, plaster walls, and ductwork added long after the house was built. MOMO Air Care cleans every duct in the home for $179, driving a rotary brush head the full length of each run under vacuum, with before and after photos of every duct. We schedule Nutley visits within the week, from Yantacaw to Avondale. Call (838) 888-2626.",
    localNote:
      "In most older Nutley homes the laundry sits in the basement, so the dryer vent runs a long way before it reaches outside air. After a cold snowy winter of heavy loads, those long runs are usually packed with lint.",
    neighborhoods: ["Yantacaw", "Spring Garden", "Radcliffe", "Avondale", "Kingsland Manor", "Downtown Nutley"],
    faqs: [
      { q: "How much does dryer vent cleaning cost in Nutley?", a: "It is $98, and it covers the whole run from the dryer connection to the outside exit. In Nutley's older homes that run often crosses most of the basement ceiling." },
      { q: "Can you clean ducts in a 1920s Nutley house without damaging plaster?", a: "Yes. We work through the existing vent openings and the main trunk lines, so there is no cutting into plaster walls or ceilings. The rotary brush travels inside the duct itself." },
      { q: "Do you serve all of Nutley?", a: "Yes, every section of the township, from Yantacaw and Spring Garden down to Avondale and Kingsland Manor. Most Nutley appointments are available within the same week you call." },
    ],
  },
  {
    slug: "livingston",
    name: "Livingston",
    blurb: "Even, clean airflow on every level",
    heroImg: '/city-livingston.jpg',
    variant: "split",
    spotlight: {
      title: "Sixty-Year-Old Ducts, Three Levels",
      body: "The classic Livingston split-level sends one duct system across three staggered floors, and the original sheet metal from the 1950s and 1960s is still doing the work in most homes. Decades of dust narrow the runs, so the family room freezes while the bedrooms bake. A full-length cleaning restores the airflow the system was designed for.",
      points: ["Every duct brushed end to end under vacuum", "Photo proof for each run on all levels", "Helps heating and cooling reach the farthest rooms"],
    },
    metaTitle: "Air Duct Cleaning in Livingston, NJ | MOMO Air Care",
    metaDescription:
      "Air duct cleaning with photo proof of every duct, plus $98 dryer vent cleaning in Livingston, NJ. Call MOMO Air Care at (838) 888-2626 for same-week visits.",
    intro:
      "Livingston filled in during the 1950s and 1960s, and the split-levels, ranches, and expanded colonials from those years still make up most of the township. Nearly all of them run central heat and air through ductwork that is now sixty or seventy years old. MOMO Air Care cleans every duct in the home for $179: a rotary brush head travels the full length of each duct under vacuum, and you get before and after photos of every one. From Riker Hill to Collins, we book Livingston homes on a same-week basis. Call (838) 888-2626 to set a time.",
    localNote:
      "Livingston's humid summers are hard on split-levels: the lowest rooms turn clammy while upstairs bedrooms stay warm. Clean ducts and a clean blower help the system push air evenly to all three levels.",
    neighborhoods: ["Riker Hill", "Burnet Hill", "Collins", "Hillside", "Broadlawn", "Livingston Town Center"],
    faqs: [
      { q: "We just renovated our Livingston home. Should we clean the ducts?", a: "Yes, renovation dust is the most common reason Livingston homeowners call us. Drywall and sanding dust settle deep in the ducts and keep blowing back out for months if left there." },
      { q: "Can duct cleaning help uneven temperatures in a split-level?", a: "It often helps. Lint, dust, and crushed flex lines restrict airflow to the farthest rooms. We clean every run and point out any damaged sections we find along the way." },
      { q: "Do you service heat pumps and mini-splits in Livingston?", a: "Yes. Many Livingston additions and converted garages use mini-splits, and we handle cleaning, inspection, and repair for them, along with the main ducted system in the rest of the house." },
    ],
  },
  {
    slug: "summit",
    name: "Summit",
    blurb: "Thorough care for Summit's grand homes",
    heroImg: '/city-summit.jpg',
    variant: "bordered",
    spotlight: {
      title: "A Century of Renovations, One System",
      body: "Summit homes built in the early 1900s have usually been renovated three or four times, and every renovation left its mark inside the ducts: plaster dust, sawdust, insulation fibers. The system keeps circulating that history through the house. Opening every run, brushing it full length, and photographing the result is the only way to truly reset it.",
      points: ["Multi-system homes covered under one whole-home price", "Renovation debris brushed out of every duct run", "Before and after photos document the whole job"],
    },
    metaTitle: "Dryer Vent & Air Duct Cleaning in Summit, NJ",
    metaDescription:
      "Duct cleaning for Summit's larger older homes, with before and after photos of every duct. Dryer vents too. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Summit's housing stock leans old and large: Victorian and shingle-style houses from the resort era near downtown, center-hall colonials across the Northside, and newer construction mixed in along the way. Big older homes like these often run two or three separate systems, with air handlers tucked into attics and basements and ductwork threaded through a century of renovations. MOMO Air Care cleans every duct in the home for $179, brushing each run full-length under vacuum and documenting every duct with before and after photos. We schedule Summit visits on a same-week basis. Call (838) 888-2626.",
    localNote:
      "Many Summit houses from the early 1900s still heat with radiators and cool with ducted systems added later in the attic. Those cooling-only ducts collect dust all winter, then blow it around on the first hot day of June.",
    neighborhoods: ["Northside", "Downtown Summit", "Brayton section", "Franklin section", "Lincoln-Hubbard section", "Canoe Brook area"],
    faqs: [
      { q: "Our Summit home has two separate HVAC systems. Can you clean both?", a: "Yes. Our whole-home cleaning covers every duct in the house, whichever system it belongs to. Each duct gets the full rotary brush treatment and its own before and after photos." },
      { q: "Can you reach ducts from an attic air handler?", a: "Yes. Attic systems are common in Summit, and we clean those runs the same way, full length under vacuum. We protect attic access points and leave the space as we found it." },
      { q: "How often should a large Summit home have its dryer vent cleaned?", a: "Once a year is a good rule, and our dryer vent cleaning is $98. Larger homes often have second-floor laundry rooms with long vertical vent runs, which clog faster than short ones." },
    ],
  },
  {
    slug: "cranford",
    name: "Cranford",
    blurb: "River town charm, healthy home air",
    heroImg: '/city-cranford.jpg',
    variant: "dark-card",
    spotlight: {
      title: "Air Care for a River Town",
      body: "The Rahway River gives Cranford its character and, some years, its basement water. Furnaces, ducts, and dryer runs that live below grade here deserve extra attention. We look for rust, sediment, and moisture damage on every visit, clean what water left behind, and help rebuilt basements breathe clean again.",
      points: ["Below-grade ducts checked for rust and storm sediment", "Post-flood cleanings that remove odors, not mask them", "Honest advice on replacing equipment water has reached"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Cranford, NJ",
    metaDescription:
      "Air duct and dryer vent cleaning for Cranford's river town homes, furnace and AC service too. Call MOMO Air Care at (838) 888-2626 for a same-week visit.",
    intro:
      "Cranford grew up along the Rahway River, and its homes show it: Victorians and colonials near the downtown train station, Sears kit houses in Sunny Acres, and capes and splits on the quieter streets toward the Clark line. Most of them keep the furnace, the ductwork, and the laundry in the basement, which in this town has sometimes meant water. MOMO Air Care cleans air ducts and dryer vents, services furnaces and AC, and installs heat pumps across Cranford. Our $179 whole-home duct cleaning covers every duct in the house, with before and after photos of each one. Call (838) 888-2626.",
    localNote:
      "Cranford basements have met the Rahway River more than once, and plenty of furnaces and duct runs here were replaced after past storms. We check below-grade systems for rust and lingering moisture on every visit.",
    neighborhoods: ["Downtown Cranford", "Indian Village", "Sunny Acres", "Osceola Park", "Lincoln Park", "Fairview Manor"],
    faqs: [
      { q: "Our basement flooded during a past storm. Should the ducts be checked?", a: "Yes. Ducts and furnaces that sat in floodwater can hold sediment, rust, and odors long after the cleanup. We inspect below-grade runs, clean what can be saved, and tell you plainly what cannot." },
      { q: "How much is dryer vent cleaning in Cranford?", a: "Dryer vent cleaning is $98. We clean the full run from the dryer to the exterior hood and verify airflow at the end, which matters in basement-laundry homes like Cranford's." },
      { q: "Do you work on the Sears kit houses in Sunny Acres?", a: "Often, and we enjoy them. These 1920s homes have tight joist bays and retrofit ductwork, so we adjust our equipment and work carefully around original plaster and trim." },
    ],
  },
  {
    slug: "piscataway",
    name: "Piscataway",
    blurb: "Boom-era homes, Rutgers roots, clean air",
    heroImg: '/city-piscataway.jpg',
    variant: "yellow-band",
    spotlight: {
      title: "Original Ductwork, Six Decades Later",
      body: "Most of Piscataway went up in one great wave, and the ductwork from that era is still on the job. Sixty-year-old sheet metal loosens at the joints, leaks into joist bays, and carries decades of dust. We clean it gently, seal what we find loose, and tell you honestly when a section needs more than cleaning.",
      points: ["Gentle rotary cleaning suited to aging sheet metal ducts", "Loose joints sealed before conditioned air escapes the system", "Straight answers on when ductwork deserves replacement"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Piscataway, NJ",
    metaDescription:
      "Duct and dryer vent cleaning for Piscataway homes and Society Hill townhomes. Furnace and AC service too. Call MOMO Air Care at (838) 888-2626.",
    intro:
      "Piscataway filled out in the 1960s and 70s, and the ranches, split-levels, and colonials from that boom still line New Market, Randolphville, and North Stelton. Many run on their original ductwork. Add the townhomes and condos of Society Hill and the rentals that serve Rutgers families, and you get a township with every kind of heating and cooling need. MOMO Air Care cleans air ducts and dryer vents, repairs furnaces and AC, and installs heat pumps across Piscataway. Our $179 whole-home duct cleaning covers every duct in the house and includes before and after photos. Call (838) 888-2626 to schedule a same-week visit.",
    localNote:
      "Many Piscataway homes from the 1960s boom still run their original sheet metal ductwork. After sixty years of summers and winters, joints loosen and dust settles deep, so a careful cleaning makes a difference you can feel.",
    neighborhoods: ["New Market", "Society Hill", "Possumtown", "Randolphville", "North Stelton", "Arbor", "Fieldville"],
    faqs: [
      { q: "Do you service Society Hill townhomes and condos?", a: "Yes, regularly. Utility closets there are compact and many furnaces date to the original construction, so we bring the right equipment and coordinate with associations when access requires it." },
      { q: "How much does dryer vent cleaning cost in Piscataway?", a: "It is $98, whether the run is a short ground-floor exit or a longer basement line. If the dryer has been slow to finish loads, cleaning usually restores normal drying times." },
      { q: "We rent our Piscataway house to Rutgers students. Can you work with tenants?", a: "Yes. With your okay we schedule directly with tenants, service the ducts, dryer vent, or furnace, and send you a written record of what was done." },
    ],
  },
  {
    slug: "parsippany",
    name: "Parsippany",
    blurb: "Lake sections, leafy hills, clean air",
    heroImg: '/city-parsippany.jpg',
    variant: "split",
    spotlight: {
      title: "Lake Cottages, Year-Round Homes",
      body: "Whole sections of Parsippany began as summer colonies, and the houses still carry the story: bungalows with added second floors, heating systems installed in stages, and crawl spaces that were never meant for winter. We clean the retrofit ducts, insulate the crawl spaces, and help lake cottages hold their heat like the year-round homes they became.",
      points: ["Retrofit duct runs cleaned through tight crawl spaces", "Crawl space insulation that keeps bungalow floors warm", "Heating sized for real Morris County winters"],
    },
    metaTitle: "Air Duct & Dryer Vent Cleaning in Parsippany, NJ",
    metaDescription:
      "Duct and dryer vent cleaning for Parsippany, Lake Hiawatha, and Mount Tabor homes. Call MOMO Air Care at (838) 888-2626 for a same-week visit.",
    intro:
      "Parsippany is a township of sections, and each one was built its own way. Lake Hiawatha and Lake Parsippany began as summer lake colonies, and many of their bungalows were winterized room by room over the decades. Mount Tabor's Victorian cottages sit nearly porch to porch, while Troy Hills and Powder Mill carry the colonials and split-levels of the post-war years. MOMO Air Care serves them all with air duct and dryer vent cleaning, furnace and AC repair, and heat pump installation sized for Morris County winters. Call (838) 888-2626 and tell us which section you call home.",
    localNote:
      "Converted lake bungalows in Lake Hiawatha and Lake Parsippany often heat through ducts added long after the house was built. Those retrofit runs squeeze through tight crawl spaces, so they collect dust quickly and reward a thorough cleaning.",
    neighborhoods: ["Lake Hiawatha", "Lake Parsippany", "Mount Tabor", "Troy Hills", "Powder Mill", "Rainbow Lakes", "Glacier Hills"],
    faqs: [
      { q: "Our Lake Hiawatha bungalow was winterized decades ago. Can you check how it is holding up?", a: "Gladly. We inspect the crawl space, the insulation, and any retrofit ductwork, then give you a plain list of what is working, what leaks heat, and what is worth fixing first." },
      { q: "Can you heat and cool a Mount Tabor cottage without big ductwork?", a: "Yes. Mini-splits suit these small Victorians well. We size each unit to the actual rooms and route lines carefully, because these cottages sit close together and their trim deserves respect." },
      { q: "What does dryer vent cleaning cost in Parsippany?", a: "It is $98 for the full line, cleaned from the dryer to the outside termination. Lake-section homes with additions often have longer runs than their owners expect, and we clean all of it." },
    ],
  },
  {
    slug: "rahway",
    name: "Rahway",
    blurb: "Arts district energy, pre-war comfort",
    heroImg: '/city-rahway.jpg',
    variant: "bordered",
    spotlight: {
      title: "Careful Work on Close-Set Blocks",
      body: "Rahway's older streets were laid out when houses stood shoulder to shoulder, and service work here has to respect that. We carry equipment through narrow driveways without scraping siding, place condensers where they will not hum at a neighbor's window, and leave shared fences and side yards exactly as we found them.",
      points: ["Equipment moved carefully through narrow shared driveways", "Condensers placed with the neighbors' windows in mind", "Side-yard vent hoods cleaned and checked for proper closure"],
    },
    metaTitle: "Dryer Vent & Air Duct Cleaning in Rahway, NJ",
    metaDescription:
      "Air duct and dryer vent cleaning for Rahway's pre-war homes and downtown apartments. Call MOMO Air Care at (838) 888-2626. Same-week visits available.",
    intro:
      "Rahway packs real variety into four square miles: 1920s colonials and capes on tree-lined blocks, two-family homes near the river, and new apartment buildings rising around the train station and the arts district. Most of the older houses sit close to their neighbors, with narrow driveways and basements that hold the furnace, the ductwork, and the laundry. MOMO Air Care works comfortably in those tight spaces. We clean air ducts and dryer vents, service furnaces and AC, and install heat pumps. Our $179 whole-home duct cleaning covers every duct and comes with before and after photos of each run. Call (838) 888-2626.",
    localNote:
      "On Rahway's close-set blocks, many dryer vents exit into narrow side yards just steps from the neighbor's house. When those hoods clog, moist air lingers between the homes, so we verify the flap opens and seals properly.",
    neighborhoods: ["Downtown Rahway", "The Arts District", "Milton Lake", "Cape Cod section", "East Rahway", "Transit Village"],
    faqs: [
      { q: "Our houses are close together and the dryer vent exits the side wall. Can you still clean it?", a: "Yes. Tight side yards are normal in Rahway and we work in them all the time. Dryer vent cleaning is $98, including the exterior hood and an airflow check." },
      { q: "We live in a new apartment near the train station. Do you service those buildings?", a: "Yes. We clean in-unit ducts and dryer vents in Rahway's newer buildings and can provide the insurance paperwork management companies ask for before work begins." },
      { q: "Our 1920s colonial has radiators downstairs and ducts in the attic. Is that normal?", a: "Very common in Rahway. Cooling was often added through attic ductwork years later. We clean those attic runs, check their insulation, and service both systems in one visit." },
    ],
  },
];

export function getCity(slug: string): CityContent | undefined {
  return CITIES_CONTENT.find((c) => c.slug === slug);
}
