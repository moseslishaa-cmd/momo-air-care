// City x Service landing pages: the long-tail layer no local competitor has
// built for duct/dryer/heat-pump terms. Every page is genuinely distinct
// (that city's housing stock meeting that service); never name-swapped.

export interface CityServiceSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CityServiceContent {
  /** City slug, must exist in CITIES_CONTENT. */
  city: string;
  /** Service slug, must exist in SERVICES_CONTENT. */
  service: 'air-duct-cleaning' | 'dryer-vent-cleaning' | 'heat-pump-services';
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: CityServiceSection[];
  faqs: { q: string; a: string }[];
}

export const CITY_SERVICES_CONTENT: CityServiceContent[] = [
  {
    city: "newark",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Newark, NJ: $179 Whole Home",
    metaDescription:
      "Every duct in your Newark home cleaned for $179, rotary brush under vacuum, photos of each duct included. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Newark, NJ",
    intro: [
      "If you live in one of Newark's older two or three family homes, in the Ironbound, Forest Hill, or Weequahic, your ductwork has likely been collecting dust since long before you moved in. MOMO Air Care's whole home air duct cleaning covers every duct in the house for $179: a rotary brush head runs the full length of each duct while a vacuum pulls the loosened debris out, and we photograph every duct before and after.",
      "A lot of Newark houses started life with radiators or gravity furnaces and picked up forced air decades later, which means ducts that were cut into old walls and have never once been opened for cleaning. Add a damp basement, a cold snowy winter with the furnace running day and night, and a humid summer with the AC doing the same, and that dust gets pushed through your rooms all year. A thorough cleaning gives the system a clean starting point.",
    ],
    sections: [
      {
        h2: "What $179 covers in a Newark home",
        paragraphs: [
          "The price covers every duct in the home, not a sample or a set number of vents. Our technician drives a rotary brush head down the full length of each supply and return run while the vacuum holds the line under suction, so dislodged dust travels into the collector instead of into your rooms. Before we start and after we finish, we photograph the inside of every duct and send you the full set.",
        ],
        bullets: [
          "Every duct in the home covered by one flat $179",
          "Rotary brush head driven the full length of each duct",
          "Vacuum suction on the line the entire time",
          "Before and after photos of every duct, sent to you",
          "Same week scheduling for most Newark appointments",
        ],
      },
      {
        h2: "Why Newark's older housing makes duct cleaning worth it",
        paragraphs: [
          "Pre-war rowhouses in the Ironbound and the big wood-frame multifamilies off South Orange Avenue tend to have long duct runs squeezed through old joist bays, with plenty of seams where dust settles and sticks. Many Weequahic and Vailsburg homes still heat with the original trunk lines from a mid-century conversion. Renters and owners both notice the same things: gray dust back on the furniture a day after cleaning, and vents that smell musty when the heat first kicks on in November.",
        ],
      },
    ],
    faqs: [
      { q: "My Newark two family has two furnaces. Does the $179 cover both units?", a: "The $179 covers every duct served by one system in one home. If your building has two separate furnaces, call (800) 260-2626 and we will give you a clear price for both before booking." },
      { q: "Will the cleaning disturb plaster walls in an older Newark home?", a: "No. The brush and vacuum work inside the ducts through your existing vent openings. We do not cut into plaster or drywall, and we photograph each duct so you can see the result." },
      { q: "How soon can you get to the Ironbound or Forest Hill?", a: "We schedule Newark jobs within the same week in most cases. Call (800) 260-2626, tell us your cross streets, and we will find a slot that fits around your work hours." },
    ],
  },
  {
    city: "jersey-city",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Jersey City, NJ: $179 Whole Home",
    metaDescription:
      "Whole home air duct cleaning in Jersey City for $179. Every duct brushed under vacuum with photos to prove it. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Jersey City, NJ",
    intro: [
      "Jersey City homes hide their ductwork well. In a renovated Heights rowhouse the runs snake through closets and soffits, and in a Greenville two family they ride the basement joists the same way they have since the furnace went in. MOMO Air Care's $179 whole home air duct cleaning covers every duct, whatever the layout: a rotary brush driven the full length of each run, a vacuum carrying the dust out, and before and after photos of every single duct.",
      "Renovation is the story of this city. Brownstones in Bergen-Lafayette and Van Vorst Park have been opened up, re-floored, and fitted with central air, and construction dust loves to settle in brand new ductwork. Meanwhile the humid summers push the AC hard and the cold winters do the same to the furnace, so whatever is sitting in those ducts keeps circulating. A full cleaning clears out what the contractors left behind and what the years added after.",
    ],
    sections: [
      {
        h2: "Retrofit ductwork needs a careful hand",
        paragraphs: [
          "When central air gets added to a Jersey City rowhouse, installers work with the space they have. That means tight bends, flexible duct in closet chases, and long vertical runs between floors. Our rotary brush head is driven the full length of each duct, bends included, while the vacuum keeps the line under suction so nothing escapes into the room. The before and after photos show you every section we touched, including the runs you cannot see from any vent.",
        ],
      },
      {
        h2: "Signs your Jersey City ducts are due",
        paragraphs: [
          "Most people call us after noticing one of a few things. The Heights and Journal Square have plenty of pre-war buildings where systems were added long ago and never serviced, and Greenville has two families where one furnace has fed the same trunk line for fifty years. If any of the following sounds familiar, a cleaning is likely overdue.",
        ],
        bullets: [
          "Dust reappears on shelves within a day or two of cleaning",
          "A musty smell when the heat first comes on in fall",
          "Vents that blow noticeably weaker in some rooms than others",
          "Renovation finished within the last year, dust still showing up",
          "Sneezing that seems worse at home than anywhere else",
        ],
      },
    ],
    faqs: [
      { q: "Can you clean ducts in a Jersey City condo building?", a: "Yes, as long as your unit has its own air handler and duct runs, which is typical in condo conversions. The $179 covers every duct belonging to your unit. Call (800) 260-2626 to confirm your setup." },
      { q: "We just renovated our brownstone. Should we wait before cleaning the ducts?", a: "Clean after the dust has fully settled, usually a few weeks after the last trade leaves. Construction debris in new ductwork is one of the most common things we find in Jersey City homes." },
      { q: "How long does a whole home cleaning take in a three story rowhouse?", a: "Plan on a few hours. Vertical runs between floors take longer to brush properly, and we do not rush them. You will have the before and after photos the same day." },
    ],
  },
  {
    city: "hoboken",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Hoboken, NJ: $179 Every Duct",
    metaDescription:
      "Every duct in your Hoboken condo or walkup cleaned for $179, with before and after photos of each run. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Hoboken, NJ",
    intro: [
      "Hoboken packs a lot of living into one square mile, and its ductwork is just as compressed. Condo conversions along Washington Street and the numbered streets thread supply runs through ceiling soffits and closet chases, where dust builds up out of sight. MOMO Air Care's whole home air duct cleaning covers every duct in your Hoboken place for $179: a rotary brush head run the full length of each duct under vacuum, with before and after photos of every single run.",
      "Most Hoboken buildings went up before anyone imagined central air, so the systems inside them were added during gut renovations, often decades ago by now. A compact condo system cycles the same air many times a day, so whatever sits in the ducts gets plenty of chances to blow back into your rooms. Add street dust from busy blocks, a humid summer by the river, and construction next door more often than not, and a periodic cleaning makes plain sense.",
    ],
    sections: [
      {
        h2: "Built for Hoboken's tight spaces",
        paragraphs: [
          "Cleaning ducts in a Hoboken walkup is different from cleaning a suburban colonial. Air handlers sit in hall closets, returns hide behind louvered doors, and supply runs make sharp turns to fit old framing. Our rotary brush is sized for these runs and driven their full length while the vacuum holds suction, so the work is thorough without being messy. Your $179 covers every duct in the unit, no matter how the installer routed them.",
        ],
      },
      {
        h2: "What Hoboken renters and owners ask us to solve",
        paragraphs: [
          "The calls we get from Hoboken follow a pattern. Someone notices the same film of dust on a dresser two days after wiping it, or a stale smell when the heat starts in late fall. Dense living means shared hallways, shared walls, and plenty of airborne dust from the street below. Here is what a whole home cleaning addresses:",
        ],
        bullets: [
          "Dust that returns to surfaces within a day or two",
          "A stale or musty smell when heat or AC kicks on",
          "Weak airflow from one or two supply vents",
          "Buildup visible on the return grille behind the louvered door",
        ],
      },
    ],
    faqs: [
      { q: "Do you clean ducts in Hoboken condo buildings with shared systems?", a: "If your unit has its own air handler and dedicated ducts, yes, and most Hoboken conversions do. Shared building trunk lines belong to the association, so check with them first. Call (800) 260-2626 if you are unsure." },
      { q: "Is there room to work in a small Hoboken apartment?", a: "Yes. The equipment stages in one spot near the air handler and the brush reaches each duct from there or from the vents. We work cleanly and leave the place as we found it." },
      { q: "What does the $179 include for a one bedroom in Hoboken?", a: "The same thing it includes everywhere: every duct in the home, the rotary brush run the full length of each one under vacuum, and before and after photos of every duct. Dryer vent cleaning is a separate service, $98 on the same visit." },
    ],
  },
  {
    city: "paterson",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Paterson, NJ: $179 Whole Home",
    metaDescription:
      "Whole home air duct cleaning in Paterson for $179. Rotary brush cleaning of every duct, photos included. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Paterson, NJ",
    intro: [
      "Paterson's housing stock has real age on it. The two family homes around Eastside Park and the frame houses in Hillcrest and the Totowa section have been heating families for a century, and many of their ducts date back to a furnace conversion done generations ago. MOMO Air Care's whole home air duct cleaning covers every duct for $179: a rotary brush head driven the full length of each run under vacuum, with every duct photographed before and after.",
      "Old ducts in Paterson have usually seen it all: soot left from an oil furnace era, decades of renovation grit, and the everyday buildup from a basement that gets damp in summer. When the furnace runs through a cold snowy winter, all of that circulates through the bedrooms upstairs. Cleaning does not make a hundred year old house new, but it does give you ducts that move clean air, and the photos prove exactly what came out of them.",
    ],
    sections: [
      {
        h2: "One price for the whole house, photographed duct by duct",
        paragraphs: [
          "The $179 covers every duct in the home. Our technician drives the rotary brush the full length of each supply and return while the vacuum keeps the line under suction, then photographs the inside of every duct before and after. In Paterson two families, where a landlord often books the work, those photos matter: you can show a tenant exactly what was done without being there for the appointment.",
        ],
      },
      {
        h2: "What a century of heating leaves behind",
        paragraphs: [
          "Paterson houses built before the war were designed around radiators or gravity heat, and the ductwork that replaced those systems was fitted into whatever space the walls allowed. Long trunk lines running through damp basements collect more than dust. Here is what we commonly pull out of older Paterson ducts:",
        ],
        bullets: [
          "Fine gray dust packed into seams and joints",
          "Debris from past renovations, sawdust and plaster included",
          "Pet hair and carpet fibers matted along the duct floor",
          "Rust flakes from older sheet metal runs",
        ],
      },
    ],
    faqs: [
      { q: "Our Paterson two family has one furnace feeding both floors. Is that one $179 cleaning?", a: "Yes. If a single system serves the whole house, the $179 covers every duct on both floors. Separate furnaces for each unit get priced per system, so call (800) 260-2626 with your setup." },
      { q: "The basement gets damp every summer. Does that affect the ducts?", a: "Damp air makes dust cling to duct walls and can leave a musty smell when the heat starts up. Cleaning removes the buildup, and we will point out any moisture issues we see while working." },
      { q: "Can you come out to Hillcrest or the Eastside this week?", a: "Usually yes. We schedule Paterson within the same week in most cases. Call (800) 260-2626 and we will set a time that works around your schedule." },
    ],
  },
  {
    city: "elizabeth",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Elizabeth, NJ: $179 Whole Home",
    metaDescription:
      "Every duct in your Elizabeth home cleaned for $179 with photos of each duct before and after. Call MOMO Air Care at (800) 260-2626 to book this week.",
    h1: "Air Duct Cleaning in Elizabeth, NJ",
    intro: [
      "Elizabeth homes work hard. The rowhouses in Peterstown, the colonials of Elmora, and the multifamilies of Elizabethport sit on busy blocks where traffic dust is a daily fact, and their heating systems run long and hard from November through March. MOMO Air Care's whole home air duct cleaning covers every duct for $179: a rotary brush head driven the full length of each duct while a vacuum pulls the debris out, with before and after photos of every duct included.",
      "A lot of Elizabeth housing predates forced air entirely. Homes near the Turnpike and Routes 1 and 9 pick up fine road dust year round, and once it is inside the return side of the system it settles through every duct in the house. Humid summers make it stick, cold winters blow it around. A thorough cleaning resets the whole system, and because you receive photos of every duct, you are never left taking our word for it.",
    ],
    sections: [
      {
        h2: "Dense blocks, older ducts, one straightforward price",
        paragraphs: [
          "Peterstown and Elizabethport homes often share walls, and their duct runs squeeze through narrow framing with more bends than a suburban layout would ever need. Our rotary brush handles the turns and still reaches the full length of every run, with the vacuum holding suction the entire time. The $179 covers every duct in the home, and the before and after photos show each one, so a cleaning here is as complete as one in a wide open colonial.",
        ],
      },
      {
        h2: "When Elizabeth homeowners book a cleaning",
        paragraphs: [
          "There is no single right schedule, but patterns show up across the city. Elmora families often call before the heating season so winter air starts clean. Landlords in Elizabethport book between tenants. And plenty of calls come right after someone looks behind a return grille for the first time. Good reasons to pick up the phone:",
        ],
        bullets: [
          "You are moving into a home and want to start fresh",
          "Heating season is coming and the vents smell dusty",
          "Dust builds back up within days of cleaning surfaces",
          "The return grille shows visible gray buildup",
          "Renovation or roadwork dust has been heavy on your block",
        ],
      },
    ],
    faqs: [
      { q: "Does road dust from the Turnpike really end up in my ducts?", a: "Fine dust enters through windows, doors, and the return side of your system, then settles in the ductwork. Homes near heavy traffic collect it faster. The before and after photos will show you how much was sitting there." },
      { q: "I own a three family in Elizabethport. How does pricing work?", a: "The $179 covers every duct served by one system. A three family with separate furnaces is priced per system. Call (800) 260-2626 with the address and we will quote it clearly before you book." },
      { q: "How often should ducts be cleaned in an older Elizabeth home?", a: "There is no fixed rule. If dust returns fast, vents smell musty, or it has been many years since the last cleaning, it is time. The photos from each visit help you judge the interval." },
    ],
  },
  {
    city: "edison",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Edison, NJ: $179 Whole Home",
    metaDescription:
      "Whole home air duct cleaning in Edison for $179. Rotary brush cleaning of every duct with before and after photos. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Edison, NJ",
    intro: [
      "Edison grew fast after the war, and thousands of its split levels, ranches, and colonials still breathe through their original ductwork. If your home in North Edison or the Clara Barton section went up in the 1950s or 1960s, those ducts may never have been cleaned once. MOMO Air Care's whole home air duct cleaning covers every duct for $179: a rotary brush head driven the full length of each run under vacuum, with before and after photos of every duct.",
      "Postwar construction gave Edison long, low duct runs: trunk lines across finished basements, branches reaching out to every bedroom, and returns that have quietly collected sixty years of household dust. Central air was often added later, pushing summer humidity through the same metal. Because the runs are long and mostly straight, they clean up beautifully with a rotary brush, and the before and after photos from these houses tend to be the most dramatic ones we take.",
    ],
    sections: [
      {
        h2: "Original ducts, first cleaning",
        paragraphs: [
          "Plenty of Edison homes are still on their first set of ducts, and a first cleaning is the one that makes the biggest difference. Sixty years of dust does not sit loose, it mats down in layers, which is why we use a rotary brush driven the full length of each duct rather than vacuum suction alone. The brush lifts what the years packed in, the vacuum carries it out, and the $179 covers every duct in the house.",
        ],
      },
      {
        h2: "A good fit for how Edison families live",
        paragraphs: [
          "Edison households run their systems nearly year round: furnace through the cold snowy winters, AC through the humid summers, and fans in between. That constant airflow is exactly what keeps duct dust moving through bedrooms and living spaces. A whole home cleaning suits a few common Edison situations especially well:",
        ],
        bullets: [
          "You just bought a 1950s or 1960s house and want a clean start",
          "A finished basement project left construction dust in the trunk line",
          "Family members notice more dust or sneezing at home",
          "The system is original and nobody remembers a cleaning",
        ],
      },
    ],
    faqs: [
      { q: "Our Edison split level has vents on three levels. Does $179 still cover everything?", a: "Yes. The price covers every duct in the home regardless of how many levels the house has. Split levels just take a bit more time, and we plan the appointment accordingly." },
      { q: "Will cleaning help our central air in the summer?", a: "Cleaner ducts let air move with less resistance, and the photos will show whether buildup was narrowing your runs. If we spot a mechanical issue, we handle HVAC inspection and repair too." },
      { q: "How far ahead do we need to book in Edison?", a: "Usually only days. We offer same week appointments across Edison in most cases. Call (800) 260-2626 and we will find a time, including around school pickup schedules." },
    ],
  },
  {
    city: "montclair",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Montclair, NJ: $179 Whole Home",
    metaDescription:
      "Montclair air duct cleaning for $179, every duct in the home, attic retrofits included, photos of each run. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Montclair, NJ",
    intro: [
      "Montclair's Victorians and Colonial Revivals were built for radiator heat, so when central air arrived it came by retrofit: an air handler in the attic, flexible ducts snaking between rafters, and vents cut into century old ceilings. MOMO Air Care's whole home air duct cleaning covers every duct for $179. A rotary brush head travels the full length of each duct under vacuum, and you receive before and after photos of every run, attic sections included.",
      "Attic duct systems collect dust differently than basement ones. Montclair attics swing from freezing in winter to baking in the humid summer, and that temperature cycling can loosen insulation fibers and draw fine dust into flexible duct runs. Homes near Watchung Plaza and in the South End also see steady renovation work, which adds plaster and sanding dust to the mix. A careful whole home cleaning deals with all of it, and the photos show you each duct's result.",
    ],
    sections: [
      {
        h2: "Flexible duct takes a gentler, thorough approach",
        paragraphs: [
          "Flexible duct, the kind used in most Montclair attic retrofits, cannot be scraped the way rigid metal can. Our rotary brush head is run at the right speed for the material and still travels the full length of every run while the vacuum holds suction, so the lining stays intact and the dust leaves. The $179 covers every duct in the house, rigid and flexible alike, with photos of each one before and after.",
        ],
      },
      {
        h2: "Old house, new air: what Montclair owners notice",
        paragraphs: [
          "People who buy an older Montclair home usually spend their first year discovering what the previous owners deferred. Duct cleaning sits high on that list because nobody can see inside the runs without equipment, and a century old house keeps its secrets well. These are the signs that bring Montclair homeowners to the phone:",
        ],
        bullets: [
          "Dust streaks forming around ceiling vents",
          "A musty attic smell when the AC runs in summer",
          "Uneven cooling between the second floor and the first",
          "Sneezing or stuffiness that eases outside the house",
          "No record of the ducts ever being cleaned",
        ],
      },
    ],
    faqs: [
      { q: "Our vents are in the ceiling. Can you still photograph every duct?", a: "Yes. Ceiling vents are standard in Montclair attic systems and the camera documents each run from the vent opening. You receive the complete photo set, before and after, the same day." },
      { q: "Will the brush damage flexible attic ductwork?", a: "No. The brush head is matched to the duct material and run under vacuum at a speed flexible duct handles well. If we find a run that is torn or crushed, we show you photos and explain the options." },
      { q: "We still heat with radiators and only use the ducts for AC. Is cleaning worth it?", a: "Yes, AC only systems in Montclair collect plenty of attic dust, and summer humidity helps it cling. Cleaning before cooling season means the first warm week starts with clean air." },
    ],
  },
  {
    city: "clifton",
    service: "air-duct-cleaning",
    metaTitle: "Air Duct Cleaning in Clifton, NJ: $179 Whole Home",
    metaDescription:
      "Whole home air duct cleaning in Clifton for $179. Every duct brushed under vacuum, before and after photos included. Call MOMO Air Care at (800) 260-2626.",
    h1: "Air Duct Cleaning in Clifton, NJ",
    intro: [
      "Clifton's Cape Cods and postwar colonials, the ones filling the blocks of Athenia, Allwood, and Richfield, were built with compact duct runs tucked into tight chases and knee walls. Dust settles into those narrow runs and stays there. MOMO Air Care's whole home air duct cleaning covers every duct for $179: a rotary brush head driven the full length of each duct under vacuum, with every duct photographed before and after so you see precisely what was removed.",
      "Clifton also lives with highways. Route 3, Route 46, and the Garden State Parkway all cross the city, and homes near them collect fine road dust that works its way indoors and into return ducts. Botany Village adds another layer: housing old enough that ducts often arrived decades after the house did. Between the cold snowy winters and the humid summers, systems here rarely rest, so whatever the ducts hold keeps moving through your rooms.",
    ],
    sections: [
      {
        h2: "Cape Cod ductwork, cleaned end to end",
        paragraphs: [
          "A Clifton Cape usually hides its ducts in floor chases and behind knee walls, with the upstairs rooms fed by narrow runs that no shop vacuum could ever reach. Our rotary brush head travels the full length of each of those runs while the vacuum keeps the line under suction, upstairs and down. The $179 covers every duct in the house, and the before and after photos include the runs you have never seen.",
        ],
      },
      {
        h2: "Booking a cleaning around Clifton's seasons",
        paragraphs: [
          "Clifton systems switch from heating to cooling with barely a pause in spring, and back again in fall. The weeks around those changeovers are the natural time to clean, because the system is about to run hard for months. Any season works, though, and these situations make the call easy:",
        ],
        bullets: [
          "Moving into an Athenia or Allwood Cape with original ducts",
          "Dust returning to windowsills within a day or two",
          "A dusty smell on the first cold night the furnace runs",
          "Weak airflow to the upstairs bedrooms",
          "Heavy road dust on your block near Route 3 or 46",
        ],
      },
    ],
    faqs: [
      { q: "The upstairs bedrooms in our Cape get weak airflow. Will cleaning fix that?", a: "If buildup is narrowing the runs, cleaning restores the airflow those small ducts can deliver. If the photos show a design or mechanical limit instead, we will tell you plainly rather than overpromise." },
      { q: "We are near Route 3 and the dust is constant. How often should we clean the ducts?", a: "Homes near heavy traffic usually need cleaning more often than quiet blocks. Use your photo set as the baseline: when surfaces start collecting dust that fast again, it is time for the next visit." },
      { q: "Can you schedule a Clifton cleaning this week?", a: "In most cases yes, we book Clifton appointments within the same week. Call (800) 260-2626, and if you are switching from heat to AC soon, mention it so we time the visit right." },
    ],
  },
  {
    city: "newark",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Newark, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Newark. Full-length rotary brushing for two and three family homes. Same-week visits. Call MOMO Air Care at (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Newark",
    intro: [
      "Most Newark homes were not built with a dryer in mind. The two and three family houses in Vailsburg, Weequahic, and the Ironbound went up decades before machine drying was common, so dryers were added later, usually in the basement, with vents that run a long way before they reach outside air. Our $98 dryer vent cleaning clears that whole run, from the connection behind the dryer to the exterior hood, so lint stops building up where you cannot see it.",
      "Lint is the part people underestimate. A clogged vent makes every load take longer, raises your gas or electric bill, and puts hot, lint-heavy air exactly where a fire can start. Newark's older housing adds a wrinkle: many basement vents were extended with flexible duct that sags and traps lint at every bend. We serve all of Newark, from Forest Hill down to the South Ward, and we can usually get to you the same week you call (800) 260-2626.",
    ],
    sections: [
      {
        h2: "Why Newark's two and three family homes clog faster",
        paragraphs: [
          "When a dryer sits in the basement of a Weequahic or Vailsburg two family, the vent often travels fifteen feet or more before it exits through the foundation or rim joist. Every foot of that run collects lint, and every elbow collects more. In multi family houses the problem doubles: two or three dryers, each with its own aging vent line, often sharing one utility space. One blocked line can push moist air into the basement and feed mold on top of the fire risk.",
        ],
      },
      {
        h2: "What the $98 cleaning includes",
        paragraphs: [
          "We clean the vent from both ends, not just the few feet behind the machine. The price is the same whether your dryer is in an Ironbound rowhouse or a Forest Hill single family, and it covers the full length of the run. You see the lint we pull out before we leave, so you know the job was real.",
        ],
        bullets: [
          "Rotary brushing of the entire vent line, from dryer to exterior hood",
          "Vacuum capture of loosened lint so it does not end up in your basement",
          "Check of the exterior hood and flap for bird nests and blockages",
          "Inspection of the transition hose behind the dryer, with a note if it needs replacing",
          "Airflow check before and after so you can see the difference",
        ],
      },
    ],
    faqs: [
      { q: "How often should a Newark two family have its dryer vents cleaned?", a: "Once a year per dryer is a good baseline. If your tenants run daily loads, or the vent line is longer than ten feet with multiple elbows, consider every six to nine months." },
      { q: "My dryer is in the basement and the vent exits near the ground. Does that matter?", a: "Yes. Low exterior hoods in Newark basements collect leaves, snow, and even nesting birds. We clear the hood, check the flap closes properly, and make sure air actually moves out of it." },
      { q: "Is $98 the real price for Newark, or does a long vent cost more?", a: "It is the real price. The $98 covers the full length of one vent line, however long the run is. If you own a multi family with several dryers, each line is priced the same." },
    ],
  },
  {
    city: "jersey-city",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Jersey City, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Jersey City: brownstones, condos, and two family homes. Full-length brushing, same-week visits. Call (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Jersey City",
    intro: [
      "In Jersey City, the dryer is often the newest appliance in a very old building. Downtown brownstones and Heights two families were framed long before anyone planned for laundry, so vents snake through closets, behind walls, and up through roofs to find a way out. Our $98 dryer vent cleaning covers the entire run, no matter how far your installer had to stretch it, and we show you the lint that comes out.",
      "Long, hidden vent runs are exactly where lint fires start, because nobody notices the buildup until clothes stop drying. If your loads in a Hamilton Park condo or a Greenville two family now take two cycles, the vent is the first thing to check. We work across Jersey City, from Paulus Hook to Journal Square to the Heights, and we can usually schedule you within the same week. Call (800) 260-2626 and tell us where the dryer sits, we will handle the rest.",
    ],
    sections: [
      {
        h2: "Brownstone laundry closets and the long vents behind them",
        paragraphs: [
          "A stacked washer and dryer in a Downtown or Bergen-Lafayette rowhouse usually lives in a closet in the middle of the floor plan. The vent has to travel through framing to the rear wall or all the way to the roof, often twenty feet or more with several elbows. Each elbow slows the air and catches lint. By the time the airflow drops enough to notice, the line can be half blocked, and a half blocked line is what turns ordinary lint into a fire hazard.",
        ],
      },
      {
        h2: "What you get for $98",
        paragraphs: [
          "The $98 covers one complete vent line, cleaned with a rotary brush under vacuum from the dryer connection to the exit point, whether that exit is a rear wall in the Heights or a roof cap Downtown. Landlords with multiple units get the same per-line price, and we leave each laundry area the way we found it.",
        ],
        bullets: [
          "Rotary brushing the full length of the vent, including vertical roof runs",
          "Vacuum capture so lint does not blow into the closet or hallway",
          "Exterior or roof termination checked and cleared",
          "Airflow measured before and after at the dryer",
        ],
      },
    ],
    faqs: [
      { q: "My Jersey City condo vents through the roof. Can you still clean it?", a: "Yes. Vertical runs to the roof are common in brownstone conversions, and they clog faster because wet lint clings on the way up. We brush the full vertical run and clear the roof cap." },
      { q: "Do you work with landlords in the Heights and Greenville?", a: "All the time. Many two and four family owners book every unit in one visit. Each vent line is $98, and we can coordinate access with tenants so you do not have to be there." },
      { q: "How fast can you get to Jersey City?", a: "We usually have same-week openings across Jersey City. Call (800) 260-2626, tell us the neighborhood and where the dryer sits, and we will give you a window that works around your schedule." },
    ],
  },
  {
    city: "hoboken",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Hoboken, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Hoboken walk-ups and condos. We brush the full run, even roof vents. Same-week visits. Call MOMO Air Care at (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Hoboken",
    intro: [
      "Hoboken laundry lives in closets. Many of the rowhouses and walk-up condos between the waterfront and the Palisades were converted one floor at a time, and each conversion tucked a stacked washer and dryer wherever a closet could spare the space. The vent then has to find its own way out, often up to the roof. Our $98 dryer vent cleaning brushes that entire run, from the connection behind the machine to the cap where it finally meets outside air.",
      "A long vent in a shared building is not just your problem. When lint builds up in a Hoboken walk-up, the fire risk sits inside walls that your neighbors share, and the moist exhaust can dampen framing that belongs to the whole association. Keeping the line clear is cheap insurance for everyone in the building. We serve all of Hoboken, from the blocks near the PATH terminal to the uptown streets around Elysian Park, usually with same-week appointments. Call (800) 260-2626 to set one up.",
    ],
    sections: [
      {
        h2: "Why Hoboken condo vents clog faster than suburban ones",
        paragraphs: [
          "A suburban dryer often vents straight through the wall behind it. A Hoboken dryer rarely gets that luxury. In a typical Washington Street walk-up, the vent leaves the laundry closet, turns two or three times inside the framing, and climbs toward the roof. Wet lint is heavy, and every turn and vertical foot gives it a place to settle. That is why a five year old Hoboken vent can be more clogged than a fifteen year old suburban one.",
        ],
      },
      {
        h2: "The $98 visit, step by step",
        paragraphs: [
          "We bring everything into the unit, protect the floors, and clean the entire line with a rotary brush running under vacuum. The price is $98 for the full run, even when it goes to the roof, and we check the results with an airflow reading at the machine before we pack up.",
        ],
        bullets: [
          "Pull and reconnect the stacked unit safely in tight closets",
          "Rotary brush the full vent, horizontal and vertical sections alike",
          "Clear the roof cap or rear wall hood and confirm the flap moves",
          "Vacuum capture so no lint ends up in your unit or the hallway",
          "Before and after airflow check at the dryer connection",
        ],
      },
    ],
    faqs: [
      { q: "My Hoboken building has one shared laundry room. Do you clean those vents too?", a: "Yes. Shared laundry rooms in walk-ups usually have several machines feeding separate lines. We clean each line at the same $98 rate and can work with your condo board or managing agent on access." },
      { q: "The dryer is ventless. Do I still need anything cleaned?", a: "Ventless condensing dryers are common in newer Hoboken buildings and have no duct to clean. If you are not sure which type you have, call (800) 260-2626 and we will help you check." },
      { q: "How do I know the vent is actually clogged?", a: "Loads need a second cycle, the laundry closet gets hot and humid, or the machine smells faintly like burning dust. Any one of those in a Hoboken walk-up means the vent needs attention." },
    ],
  },
  {
    city: "paterson",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Paterson, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Paterson. End-to-end brushing for frame multi-family homes. Same-week scheduling. Call MOMO Air Care at (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Paterson",
    intro: [
      "Paterson's housing went up for mill workers, not for laundry machines. The big frame houses in Hillcrest, the Eastside, and South Paterson were built with basements meant for coal and storage, and that is where most dryers ended up decades later. The vents added to reach outside air are long, old, and rarely cleaned. Our $98 dryer vent cleaning clears one full line, from the dryer connection to the exterior hood, with a rotary brush running the whole length under vacuum.",
      "Lint fires do their worst damage in exactly this kind of housing: wood frame construction, multiple families under one roof, and a dryer running every day. A clogged vent also makes the machine work harder, which shows up on the utility bill long before anything dangerous happens. If your loads in Riverside or the Totowa section take longer than they used to, that is the early warning. Call (800) 260-2626 and we can usually be at your door within the week.",
    ],
    sections: [
      {
        h2: "Wood frame multi-families need clean vents more than most homes",
        paragraphs: [
          "A dryer fire in a brick single family is bad. The same fire in a three family frame house in Hillcrest can involve three households in minutes, because the walls and floors feed it. That is the honest reason dryer vent cleaning matters more in Paterson than in newer suburbs: the housing stock is older, the construction is wood, and many basements hold more than one dryer. Clearing the lint removes the fuel before anything can light it.",
        ],
      },
      {
        h2: "What $98 covers in a Paterson home",
        paragraphs: [
          "One vent line, cleaned end to end. We brush the full run with a rotary head while a vacuum captures the lint, then check the exterior hood and confirm the airflow improved. Owners of two and three family houses can book every line in a single visit at the same price per line.",
        ],
        bullets: [
          "Full-length rotary brushing, not just the section behind the machine",
          "Vacuum capture so basement storage stays clean",
          "Exterior hood cleared of lint, leaves, and nests",
          "Transition hose behind the dryer inspected",
          "Same per-line price for multi family owners",
        ],
      },
    ],
    faqs: [
      { q: "I own a three family near Eastside Park. Can you clean all three vents in one visit?", a: "Yes, and most owners do exactly that. Each line is $98, we coordinate timing with your tenants, and the whole visit usually takes under two hours for three dryers." },
      { q: "The dryer vents into the basement, not outside. Is that a problem?", a: "Yes, and it is common in older Paterson homes. Venting indoors dumps moisture and lint into the basement. We can tell you what a proper exterior connection would involve while we are there." },
      { q: "How often should Paterson landlords schedule dryer vent cleaning?", a: "Once a year per dryer is the baseline. With tenants running daily loads, especially in winter when everything dries indoors, every six to nine months keeps the lines safely clear." },
    ],
  },
  {
    city: "elizabeth",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Elizabeth, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Elizabeth: Elmora, Peterstown, Bayway, and more. Full-length brushing, same-week visits. Call (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Elizabeth",
    intro: [
      "Elizabeth homes keep their dryers close together. In Peterstown and Elizabethport, houses sit a few feet apart, and many hold two or three families, each with laundry in the basement or on a back porch. When one of those vents clogs, hot lint-filled air backs up in a building full of people. Our $98 dryer vent cleaning clears the entire line, however it was routed, and you get to see the lint pile that comes out of it.",
      "Elmora's capes and colonials have their own version of the problem. Many were built in the twenties and thirties, so the dryer vent was added wherever a path existed, often a long run across the basement ceiling to a side wall. Those long horizontal runs sag, and sagging duct collects lint fast. We serve every part of Elizabeth, from North Elizabeth down to Bayway, with same-week appointments in most cases. Call (800) 260-2626 and we will find a time that fits.",
    ],
    sections: [
      {
        h2: "Close-set houses raise the stakes",
        paragraphs: [
          "Fire officials talk about exposure: how close the next building is when something ignites. In Peterstown and Elizabethport, the next building is often an arm's length away. A dryer fire that starts in one basement does not stay one family's problem for long. Clean vents will not fix everything about older wiring or crowded blocks, but they remove the single most preventable fire fuel in the house, the lint sitting in a warm duct.",
        ],
      },
      {
        h2: "The $98 cleaning, done properly",
        paragraphs: [
          "Plenty of outfits vacuum the first few feet and call it done. We run a rotary brush the full length of the line while the vacuum captures what it knocks loose, then we verify airflow at the machine. The price is $98 per line in every Elizabeth neighborhood, no surcharges for long basement runs.",
        ],
        bullets: [
          "Rotary brushing from the dryer connection to the exterior hood",
          "Sagging flexible duct flagged, with a straightforward replacement quote if you want one",
          "Exterior hood cleared and the flap tested",
          "Airflow checked before and after",
        ],
      },
    ],
    faqs: [
      { q: "My Elmora house has a vent run over twenty feet long. Is that still $98?", a: "Yes. The $98 covers the full length of one vent line, whatever that length is. Long basement runs are normal in Elmora, and our rotary brush reaches the entire way." },
      { q: "We rent the second floor and the landlord will not deal with the dryer. Can we book you?", a: "Yes, tenants book us directly all the time. We just need access to the dryer and, ideally, to the outside hood. If the hood is hard to reach, we can still clean from inside." },
      { q: "Our dryer is on an enclosed back porch. Can you still clean the vent?", a: "Yes. Porch installations are common in Elizabeth two families and usually have short runs that clog at the hood. We clean the line, clear the hood, and check the connection behind the machine." },
    ],
  },
  {
    city: "edison",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Edison, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Edison: capes, split levels, and townhomes. Full-run brushing with airflow checks. Same-week visits. Call (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Edison",
    intro: [
      "Edison grew in waves, and each wave put the dryer somewhere different. The postwar capes and ranches around Clara Barton and Menlo Park usually vent from a basement or a first floor closet, while newer townhomes off Oak Tree Road often send the vent up through the roof. Our $98 dryer vent cleaning covers the full line in either case: rotary brush down the whole run, vacuum capturing the lint, and an airflow check at the machine when we finish.",
      "The townhouse roof vent is the one that worries us most. Wet lint has to climb fifteen or twenty vertical feet, and whatever does not make it out settles back into the duct. Over a few years that becomes a packed column of fuel above a running heat source. Homeowners in North Edison split levels face a milder version with long horizontal runs. Either way, a yearly cleaning keeps it harmless. Call (800) 260-2626 and we can usually schedule within the week.",
    ],
    sections: [
      {
        h2: "Edison's housing mix, and what it means for your vent",
        paragraphs: [
          "No two Edison neighborhoods route their dryer vents the same way, so we start every visit by tracing where yours actually goes before any cleaning begins. Knowing the route tells us how many elbows to expect, where lint tends to pack, and whether the termination is a wall hood or a roof cap. A few patterns come up again and again across town:",
        ],
        bullets: [
          "Capes and ranches: short runs, but hoods near ground level that clog with leaves and snow",
          "Split levels: long horizontal runs across the lower level that sag and trap lint",
          "Townhomes: vertical roof runs where wet lint settles back down the duct",
          "Homes with first floor laundry rooms added in renovations: flexible duct with tight bends",
        ],
      },
      {
        h2: "Why we pair the cleaning with a hard look at the duct itself",
        paragraphs: [
          "Plenty of Edison homes still have the original white vinyl or thin foil duct from the eighties behind the dryer. Both trap lint badly and neither belongs on a modern dryer. During the $98 cleaning we inspect the whole connection, and if the material should be upgraded to smooth metal, we tell you plainly, with a price, and leave the decision to you. No pressure, no scare tactics, just what we found.",
        ],
      },
    ],
    faqs: [
      { q: "Our Edison townhouse vents through the roof. Do you go up there?", a: "When the roof is safely accessible we clear the cap from above, and we always brush the full vertical run from inside. Either way the blockage comes out and airflow is verified at the dryer." },
      { q: "Can you clean the vent and check our ducts in the same visit?", a: "Yes. You can combine the $98 dryer vent cleaning with our $179 whole-home air duct cleaning, which covers every duct in the house and includes before and after photos of each one." },
      { q: "The dryer works fine. Why would we pay for cleaning?", a: "A vent can be half blocked while the dryer still runs. You pay for it in longer cycles and higher bills, and the packed lint sits there as fire fuel until someone removes it." },
    ],
  },
  {
    city: "montclair",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Montclair, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning for Montclair's older homes. Full-length brushing, careful work around original floors. Same-week visits. Call (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Montclair",
    intro: [
      "Montclair's Victorians and pre-war colonials were never meant to hold a dryer, which is why the vents in them take such strange paths. In Upper Montclair and around Watchung Plaza, a vent may cross a stone basement, pass through an old coal room, and exit a foundation wall three rooms away from the machine. Our $98 dryer vent cleaning follows the whole route with a rotary brush under vacuum, so the entire line comes clean, not just the first stretch.",
      "Renovations created the second pattern: laundry moved up to the second floor. A bedroom-level laundry closet is convenient, but its vent often drops inside a wall and travels a long way before finding daylight, and in a hundred year old house those cavities are framed in dry old wood. Keeping that line clear is basic fire sense. We book same-week visits across Montclair, from the South End to Upper Montclair. Call (800) 260-2626 to get on the schedule.",
    ],
    sections: [
      {
        h2: "Old houses hide long vents, and long vents hide lint",
        paragraphs: [
          "The charm of a Montclair Victorian is everything you cannot see: thick plaster, deep wall cavities, framing that has dried for a century. Those same hidden spaces carry the dryer vent, which means lint builds where no one can glance at it. A long run with several elbows can lose half its airflow before the dryer shows any obvious symptom. The fix is not complicated, it is simply mechanical cleaning done along the full length, once a year.",
        ],
      },
      {
        h2: "What the $98 visit looks like in a Montclair home",
        paragraphs: [
          "We treat older houses carefully: floor protection down, machine moved gently, everything reconnected and tested before we leave. The $98 covers one vent line cleaned end to end, whatever route the original installer chose. If we find crushed or disconnected duct inside a wall or ceiling, we show you exactly where and explain the options before touching anything beyond the cleaning.",
        ],
        bullets: [
          "Rotary brushing of the complete run, including sections inside walls",
          "Vacuum capture so plaster rooms and finished basements stay clean",
          "Exterior hood cleared and checked, even behind shrubs and additions",
          "Airflow reading at the dryer before and after",
        ],
      },
    ],
    faqs: [
      { q: "Our laundry is on the second floor of a 1910 colonial. Is the vent harder to clean?", a: "It takes longer because the run drops inside a wall, but the price stays $98. We brush from both ends and confirm the airflow afterward so you know the full line is clear." },
      { q: "Can you clean a vent without scratching original floors?", a: "Yes. We lay protection before moving the machine and lift rather than drag where possible. Montclair homes with original heart pine or oak floors are exactly why we work that way." },
      { q: "We have radiators, not ducts. Is dryer vent cleaning still relevant?", a: "Completely. The dryer vent is separate from heating. Radiator homes all over Montclair still have a lint-filled duct running from the dryer to the outdoors, and that line needs the same yearly attention." },
    ],
  },
  {
    city: "clifton",
    service: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Clifton, NJ ($98)",
    metaDescription:
      "$98 dryer vent cleaning in Clifton: full-length brushing plus cleared exterior hoods on low cape vents. Same-week visits. Call (800) 260-2626.",
    h1: "Dryer Vent Cleaning in Clifton",
    intro: [
      "Clifton is a city of Cape Cods, and Cape Cods do something specific to dryer vents. In Athenia, Richfield, and Allwood, the laundry usually sits in the basement, and the vent exits through the foundation just above grade, low enough to catch leaves in fall and drifted snow in a hard winter. A blocked hood stops airflow just as surely as a packed duct. Our $98 dryer vent cleaning clears both, the full line and the exit point, in one visit.",
      "The older two families in Botany Village and Lakeview have the other common Clifton setup: two dryers sharing one basement, each with its own aging line. Lint builds quietly in both until one load comes out damp and somebody finally looks. The simpler path is a yearly cleaning for each line, before the symptoms start. We cover every Clifton neighborhood, from Delawanna to Montclair Heights, with same-week openings in most cases. Call (800) 260-2626 to book yours.",
    ],
    sections: [
      {
        h2: "Winter is when Clifton vents fail",
        paragraphs: [
          "Cold months are the worst combination for a Cape Cod's low vent: the dryer runs more because nothing dries outside, the warm moist exhaust meets freezing air at the hood, and condensation makes lint stick harder. Add snow piled against the foundation and the flap can freeze partly shut. That is why we suggest a cleaning in fall, before the heavy drying season, so the line enters winter with nothing in it.",
        ],
      },
      {
        h2: "What $98 buys in Clifton",
        paragraphs: [
          "One vent line, cleaned the whole way through with a rotary brush under vacuum, plus a cleared and tested exterior hood. It is the same price for a short cape run in Richfield or a longer two family line in Botany Village, and we show you the lint we removed before we go.",
        ],
        bullets: [
          "Full-length rotary brushing of the duct",
          "Low exterior hoods cleared of leaves, lint, and nest material",
          "Flap tested so it closes against winter drafts and pests",
          "Transition hose behind the dryer checked for crushing",
          "Airflow compared before and after",
        ],
      },
    ],
    faqs: [
      { q: "Snow keeps burying our vent hood. Can anything be done?", a: "Along with the cleaning, we check the hood's height and condition. If it sits too close to grade, we can explain what relocating or shielding it would involve, and what it would cost." },
      { q: "Birds nested in our Clifton vent last spring. Will cleaning stop that?", a: "We remove the nest material, clean the line, and make sure the flap closes properly, which is what keeps birds out. If the flap is broken, we will tell you before replacing anything." },
      { q: "Is $98 per dryer or per house?", a: "Per vent line. A single family cape pays $98 total. A Botany Village two family with two dryers has two lines, so the visit is $98 for each one." },
    ],
  },
  {
    city: "newark",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Services in Newark, NJ: Cold-Climate Units",
    metaDescription:
      "Cold-climate heat pumps and mini-splits for Newark homes, from Ironbound rowhouses to Forest Hill colonials. Call MOMO Air Care at (800) 260-2626.",
    h1: "Heat Pump Installation and Service in Newark, NJ",
    intro: [
      "Newark winters ask a lot of a heating system, and a modern cold-climate heat pump is finally up to the job. MOMO Air Care installs and services heat pumps across Newark, from Ironbound rowhouses to the big pre-war colonials of Forest Hill. If your home already has ductwork, we can pair a new ducted heat pump with our $179 whole-home air duct cleaning, so the first air through your new system moves through ducts we have brushed end to end and documented with before and after photos. Call (800) 260-2626 to talk it through.",
      "A lot of Newark housing was built before central air was even an idea. Steam radiators keep the heat side covered in Weequahic and Vailsburg, but summers mean window units in every room. Ductless mini-splits solve both problems at once: quiet wall units that cool and dehumidify in July and keep heating efficiently when January drops below freezing. Cold-climate models hold their output well below zero degrees Fahrenheit, so the old boiler can stay as backup or retire entirely. We size every system room by room instead of guessing from square footage.",
    ],
    sections: [
      {
        h2: "Mini-Splits for Newark's Radiator Homes",
        paragraphs: [
          "Rowhouses in the Ironbound share walls with the neighbors, which rules out most ductwork routes. Mini-splits need only a three-inch opening for the lines, so we can mount indoor heads where they make sense and run the lines cleanly down the exterior. For two-family and three-family homes, each unit can get its own zone, so tenants control their own comfort and owners stop paying to heat empty floors.",
        ],
      },
      {
        h2: "Dual-Fuel Setups That Respect Your Boiler",
        paragraphs: [
          "Plenty of Newark homeowners are not ready to give up a gas boiler that still runs fine. A dual-fuel setup lets the heat pump carry the mild and moderate days, which is most of the New Jersey winter, and hands off to the boiler only during the deepest cold snaps. Here is what we handle:",
        ],
        bullets: [
          "Room-by-room load calculation before we recommend any equipment",
          "Cold-climate heat pump installation, ducted or ductless",
          "Changeover settings tuned so the boiler fires only when it should",
          "Repairs and seasonal checkups on systems we did not install",
        ],
      },
    ],
    faqs: [
      { q: "Will a heat pump really keep a drafty pre-war Newark home warm?", a: "Yes, if it is sized honestly. Cold-climate models hold capacity in single digits, and we calculate the load for each room. In very leaky homes we often recommend pairing the install with air sealing or insulation work." },
      { q: "Can you put mini-splits in an Ironbound rowhouse with no side yard?", a: "Yes. Condensers can sit in a small rear yard, on wall brackets, or on a flat roof with proper mounts. We plan line routes during the estimate so nothing is improvised on install day." },
      { q: "How fast can you get to a heat pump repair in Newark?", a: "We schedule repairs within the same week across Newark, including Forest Hill, Vailsburg, and the Ironbound. Call (800) 260-2626 and we will give you a real arrival window, not a whole-day wait." },
    ],
  },
  {
    city: "jersey-city",
    service: "heat-pump-services",
    metaTitle: "Heat Pump & Mini-Split Service in Jersey City, NJ",
    metaDescription:
      "Mini-splits for Jersey City brownstones and cold-climate heat pumps for the Heights. MOMO Air Care installs and repairs. Call (800) 260-2626.",
    h1: "Heat Pump and Mini-Split Services in Jersey City, NJ",
    intro: [
      "Jersey City went from steam radiators to window units to, finally, something better. MOMO Air Care installs and services heat pumps and ductless mini-splits across Jersey City, from Hamilton Park brownstones to two-family homes in the Heights. A cold-climate heat pump heats and cools from one system, with no ducts required. While we are on site, many customers add our $98 dryer vent cleaning, since stacked washer-dryers in rowhouses and brownstones tend to push lint through long, winding vent runs. Call (800) 260-2626 for same-week scheduling.",
      "The housing mix here is unlike anywhere else in New Jersey. Downtown brownstones have plaster walls and crown molding nobody wants to cut open. The Heights and Greenville are full of two-family and three-family homes where each floor needs its own heating and cooling. Mini-splits handle both cases: slim refrigerant lines instead of bulky ducts, individual zones for each unit or floor, and real dehumidification during the sticky Hudson County summer. In winter, cold-climate models keep producing full heat through the kind of cold snaps that roll down the Hudson.",
    ],
    sections: [
      {
        h2: "Brownstones Deserve Better Than Window Units",
        paragraphs: [
          "A wall unit dripping over the stoop every summer is the Jersey City tradition nobody asked for. Ductless heads mount high on an interior wall, need a single small penetration for the line set, and leave the original windows and trim alone. For landmarked blocks around Van Vorst Park and Paulus Hook, we plan condenser placement carefully: rear yards, roof mounts, or side alleys, wherever the sightlines and the building allow.",
        ],
      },
      {
        h2: "What We Do for Jersey City Heat Pumps",
        paragraphs: [
          "Whether you own a floor-through near Hamilton Park or a three-family in the Heights, the work starts the same way: a load calculation and a walkthrough that looks at your actual walls, electrical panel, and outdoor options before anyone talks equipment. Buildings this old always have surprises, so we plan for them up front instead of discovering them on install day. Here is the range of work we take on:",
        ],
        bullets: [
          "Single-zone and multi-zone mini-split installation",
          "Cold-climate heat pump systems that heat below zero Fahrenheit",
          "Repairs on existing mini-splits, including units other companies installed",
          "Replacing electric baseboard in condo conversions with efficient heat pump zones",
          "Seasonal cleanings that keep indoor heads from souring with mold",
        ],
      },
    ],
    faqs: [
      { q: "Can you install a mini-split in a Jersey City brownstone without wrecking the plaster?", a: "Yes. Indoor heads mount on the wall surface, and the line set exits through one small opening. We route lines along the exterior rear wall whenever we can, so original plaster and trim stay untouched." },
      { q: "Where does the outdoor condenser go if I have no yard?", a: "Common Jersey City answers: a flat roof with vibration-isolating mounts, wall brackets on the rear facade, or a shared rear alley. We confirm placement and any building approvals before work begins." },
      { q: "My top-floor unit in the Heights roasts in summer. Will one head fix it?", a: "Usually a single-zone mini-split handles a top floor well, since that is where heat collects. We measure the space first, because an undersized head runs constantly and an oversized one short-cycles without pulling humidity." },
    ],
  },
  {
    city: "hoboken",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Services in Hoboken, NJ: Mini-Splits & More",
    metaDescription:
      "Ductless mini-splits and cold-climate heat pumps for Hoboken rowhouses and condos. Quiet, zoned comfort with no ducts. Call MOMO Air Care: (800) 260-2626.",
    h1: "Heat Pump and Mini-Split Services in Hoboken, NJ",
    intro: [
      "Hoboken packs more pre-war rowhouses into one square mile than almost anywhere in New Jersey, and almost none of them were built with ductwork. MOMO Air Care brings heat pump service to Hoboken: ductless mini-splits for brownstones and condos, cold-climate units that heat through January, and repairs on systems already in place. Since most Hoboken laundry setups vent through long horizontal runs, plenty of customers add our $98 dryer vent cleaning to the same visit. Call (800) 260-2626 to set up a same-week appointment.",
      "Steam radiators still carry the winter in much of Hoboken, and they do it loudly, with one temperature for the whole building. Summer is worse: window units blocking light, dripping on the sidewalk, and straining old wiring. A mini-split system replaces both problems with wall-mounted heads that run quietly, cool and dehumidify through the humid months, and heat efficiently even when the wind comes off the Hudson in February. Each room gets its own control, which matters in narrow three-story homes where the top floor and the garden level never agree.",
    ],
    sections: [
      {
        h2: "Where the Condenser Goes in a City With No Yards",
        paragraphs: [
          "The honest question for any Hoboken install is placement. Most rowhouses have a small rear yard, a flat roof, or neither, and condo associations have rules about all of it. We scout the options during the estimate: roof mounts with proper flashing and vibration isolation, wall brackets on the rear facade, or a corner of the yard that keeps the unit clear of snow drift. You approve the exact spot before we order equipment.",
        ],
      },
      {
        h2: "Heat Pump Work We Handle in Hoboken",
        paragraphs: [
          "From uptown rowhouses near Columbus Park to condo buildings along the waterfront, Hoboken homes throw every complication at an installer: shared walls, flood-zone ground floors, boards that need paperwork. We plan for all of it up front and put the full scope in writing before anything starts. The work we take on includes:",
        ],
        bullets: [
          "Multi-zone mini-splits sized floor by floor, not by guesswork",
          "Cold-climate heat pumps rated for below-zero operation",
          "Condenser relocation when a roof replacement or renovation forces a move",
          "Repairs, refrigerant diagnostics, and deep cleanings of indoor heads",
        ],
      },
    ],
    faqs: [
      { q: "Do Hoboken condo associations allow mini-split condensers on the roof?", a: "Most do, with conditions on placement and mounting. We prepare the specification sheet and photos your board asks for, and we schedule the install only after the approval is in hand." },
      { q: "Can a heat pump replace my radiators completely in a Hoboken rowhouse?", a: "Often yes. Cold-climate mini-splits hold full capacity well below freezing. Some owners keep the steam system as backup for the coldest nights, and we set up the controls so the two never fight each other." },
      { q: "Will the install disturb my downstairs neighbor?", a: "We keep penetrations to a minimum and isolate condenser vibration with proper mounts. Most single-zone installs finish in one day, and we walk the finished work with you, including noise checks." },
    ],
  },
  {
    city: "paterson",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Installation & Repair in Paterson, NJ",
    metaDescription:
      "Cold-climate heat pumps and mini-splits for Paterson two-family and three-family homes. Zone each floor, cut heating bills. Call (800) 260-2626.",
    h1: "Heat Pump Installation and Repair in Paterson, NJ",
    intro: [
      "Paterson's two-family and three-family homes were built for radiator heat, and many still run on boilers that drink fuel all winter. MOMO Air Care installs and repairs heat pumps across Paterson, from Hillcrest to the Eastside to South Paterson. A cold-climate heat pump gives each floor its own heating and cooling, which means no more arguing over one thermostat. And if any part of your home does have ductwork, our $179 whole-home air duct cleaning gets it brushed clean, end to end, with before and after photos of every duct. Call (800) 260-2626.",
      "For owners who rent out a floor or two, the math matters as much as the comfort. Heat pumps let you put each apartment on its own zone and, where the wiring allows, its own meter, so tenants control and pay for what they actually use. Summers in Passaic County are humid, and winters bring real snow, so we only install cold-climate models that keep heating when the temperature drops near zero. We size each system from the actual rooms, window counts, and insulation, not from a one-size chart.",
    ],
    sections: [
      {
        h2: "One Zone Per Floor in Paterson's Multi-Family Homes",
        paragraphs: [
          "The classic Paterson setup is one boiler in the basement heating three floors on one loop, with the top floor cooking and the first floor cold. Mini-splits break that pattern. Each floor gets its own outdoor unit or shares a multi-zone condenser, each living room and bedroom gets a head, and every apartment finally holds its own temperature. Owners stop fielding heat complaints, and the summer window-unit shuffle ends for good.",
        ],
      },
      {
        h2: "Straight Answers Before Any Equipment Goes In",
        paragraphs: [
          "Paterson homes vary block by block: a Lakeview colonial, a brick two-family near Great Falls, a frame three-family off Market Street. We visit first, measure the rooms, check the electrical panel, and tell you plainly what the house can support. Then you get one written price, with no surprises later. Our work includes:",
        ],
        bullets: [
          "Cold-climate heat pump and mini-split installation",
          "Multi-zone layouts for two-family and three-family homes",
          "Heat pump repair, including systems installed by others",
          "Dual-fuel configurations that keep an existing boiler as backup",
          "Seasonal maintenance so efficiency does not drift year over year",
        ],
      },
    ],
    faqs: [
      { q: "Will a heat pump lower heating costs in my Paterson two-family?", a: "In most cases, yes, especially against oil or electric baseboard heat. Savings depend on your rates and insulation, so we estimate numbers from your actual home instead of promising a fixed percentage." },
      { q: "Can each apartment in my three-family get separate controls?", a: "Yes. Each floor can run as its own zone with its own remote or wall control. Where panel capacity allows, systems can even tie to separate meters so tenants pay their own usage." },
      { q: "My mini-split stopped heating during the last cold snap. Do you repair units you did not install?", a: "Yes, we repair all major mini-split and heat pump brands across Paterson. Common cold-weather culprits are low refrigerant, a failed defrost cycle, or an iced outdoor coil. We schedule repairs within the week." },
    ],
  },
  {
    city: "elizabeth",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Services in Elizabeth, NJ: Dual-Fuel & More",
    metaDescription:
      "Heat pumps for Elizabeth homes: dual-fuel with your gas furnace or ductless mini-splits for radiator houses. MOMO Air Care, call (800) 260-2626.",
    h1: "Heat Pump Services in Elizabeth, NJ",
    intro: [
      "Elizabeth homes split roughly into two camps: houses with furnaces and ductwork, and older houses that still heat with radiators. MOMO Air Care installs heat pumps for both across Elizabeth, from Elmora colonials to Peterstown rowhouses. If your home has ducts, a heat pump can slide into the system you already own, and our $179 whole-home air duct cleaning makes sure the new equipment is not pushing air through decades of dust: every duct brushed under vacuum, with before and after photos. Call (800) 260-2626 to get a visit on the calendar this week.",
      "The case for a heat pump in Elizabeth is the climate itself. Summers turn thick and humid, winters bring snow and hard freezes, and a cold-climate heat pump handles both from one system. For homes with a working gas furnace, a dual-fuel setup is often the smart middle path: the heat pump runs most of the season at lower cost, and the furnace takes over automatically on the coldest mornings. For radiator homes in North Elizabeth or the Burg, ductless mini-splits add cooling and efficient heat without tearing into walls.",
    ],
    sections: [
      {
        h2: "Dual-Fuel: The Practical Choice for Furnace Homes",
        paragraphs: [
          "Plenty of Elmora and Westminster homes have a gas furnace with years of life left. Dual-fuel does not ask you to abandon it. We add a heat pump to the existing ductwork, set a changeover point suited to New Jersey winters, and let the controls pick the cheaper heat source hour by hour. You get air conditioning and dehumidification in summer from the same equipment, which usually retires an aging central AC at the same time.",
        ],
      },
      {
        h2: "What a Visit From Us Looks Like",
        paragraphs: [
          "Before we quote anything in Elizabeth, we walk the house: ductwork condition, radiator layout, panel capacity, insulation, and where an outdoor unit can live on a narrow lot. You get a written recommendation with clear options, not a hard sell, and every job is backed by our satisfaction guarantee. Our heat pump work covers:",
        ],
        bullets: [
          "Dual-fuel heat pump installation with existing gas furnaces",
          "Ducted heat pump systems that replace central AC and furnace together",
          "Ductless mini-splits for radiator homes and additions",
          "Heat pump and mini-split repair across Elizabeth",
        ],
      },
    ],
    faqs: [
      { q: "Is dual-fuel worth it in Elizabeth, or should I go all-electric?", a: "It depends on your furnace's age and your gas and electric rates. A newer furnace usually argues for dual-fuel. A dying one often makes all-electric simpler. We run both numbers for your house before you decide." },
      { q: "Can a heat pump handle the humidity near the port in summer?", a: "Yes. A properly sized heat pump dehumidifies as it cools. Sizing is the key word: an oversized unit cools fast but leaves the air clammy, which is why we measure before we recommend." },
      { q: "My Peterstown rowhouse has no ducts and a tiny yard. What are my options?", a: "Ductless mini-splits with the condenser on wall brackets or in the rear yard. One compact outdoor unit can feed heads on multiple floors, so a narrow lot is not an obstacle." },
    ],
  },
  {
    city: "edison",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Installation in Edison, NJ: Ducted & Ductless",
    metaDescription:
      "Swap an aging central AC for a cold-climate heat pump. Ducted and mini-split installs across Edison, NJ by MOMO Air Care. Call (800) 260-2626.",
    h1: "Heat Pump Installation and Service in Edison, NJ",
    intro: [
      "Edison grew up after the war, which means most of the township's ranches, split-levels, and colonials already have ductwork, and that makes them ideal heat pump candidates. MOMO Air Care installs and services heat pumps across Edison, from Clara Barton to North Edison to Oak Tree. When a central AC gives out, replacing it with a cold-climate heat pump adds efficient winter heating for roughly the same footprint. Many customers pair the install with our $179 whole-home air duct cleaning, so the new system starts life with every duct brushed clean and photographed. Call (800) 260-2626.",
      "The usual Edison setup is a gas furnace and a separate AC condenser, both doing one job each. A heat pump does both jobs with one outdoor unit, and in dual-fuel form it keeps your furnace as the backup for the coldest stretches of a New Jersey winter. Split-levels get a particular benefit: the half-floors that never matched the thermostat can finally be balanced, either through the existing ducts or with a mini-split head added to the stubborn room over the garage.",
    ],
    sections: [
      {
        h2: "Replacing Central AC the Smart Way",
        paragraphs: [
          "If your Edison AC is past fifteen years old, the next failure is a scheduling question, not an if. Swapping condenser for condenser locks you into cooling only. For a similar install effort, a heat pump condenser on the same pad delivers cooling in July and low-cost heating from fall through spring, with your furnace stepping in only on the handful of truly frigid days. We size it to your ducts and your rooms, then show the math.",
        ],
      },
      {
        h2: "Edison Heat Pump Services at a Glance",
        paragraphs: [
          "From Menlo Park to Stelton Road, we handle the full life of a heat pump system: honest sizing, clean installation, repair when something fails, and maintenance that protects efficiency. Every job ends with a walkthrough so you know exactly what was done, and all of it is covered by our satisfaction guarantee.",
        ],
        bullets: [
          "Ducted heat pump installation using your existing ductwork",
          "Dual-fuel setups that keep the gas furnace as backup",
          "Mini-split heads for bonus rooms, sunrooms, and garages",
          "Heat pump repair and refrigerant diagnostics",
          "Seasonal tune-ups before cooling and heating seasons",
        ],
      },
    ],
    faqs: [
      { q: "Can a heat pump use the ductwork already in my Edison split-level?", a: "Usually yes, after we verify the ducts are sized and sealed well enough for the airflow a heat pump needs. If a run is undersized, we fix that section rather than scrapping the system." },
      { q: "Should I wait for my furnace to die before adding a heat pump?", a: "No need. A dual-fuel setup works alongside a healthy furnace from day one, and you start saving on shoulder-season heating immediately. When the furnace eventually retires, the heat pump is already carrying most of the load." },
      { q: "How soon can you install a heat pump in Edison?", a: "After the on-site visit and your approval, most installs are scheduled within the week, depending on equipment availability. We confirm the date in writing and arrive with everything needed to finish the job." },
    ],
  },
  {
    city: "montclair",
    service: "heat-pump-services",
    metaTitle: "Heat Pump & Mini-Split Service in Montclair, NJ",
    metaDescription:
      "Mini-splits and cold-climate heat pumps for Montclair Victorians and radiator homes. Keep the plaster, lose the window units. Call (800) 260-2626.",
    h1: "Heat Pump and Mini-Split Services in Montclair, NJ",
    intro: [
      "Montclair's Victorians and big pre-war colonials were built with craftsmanship worth protecting, and that is exactly why so many of them still rely on radiators and window units. MOMO Air Care brings heat pump services to Montclair: ductless mini-splits that respect original plaster and trim, cold-climate systems that heat through a snowy Essex County winter, and repairs on equipment already in place. While our crew is there, many homeowners add the $98 dryer vent cleaning, a quick job that matters in older homes with long basement vent runs. Call (800) 260-2626.",
      "Steam heat has real virtues, and nobody should rip out a working boiler on principle. The gap it leaves is cooling, and in a three-story Victorian near Watchung Plaza or in the South End, the third floor can be unlivable by July. Mini-splits fill that gap with quiet, zoned cooling and serious dehumidification, and because cold-climate models heat efficiently below zero, they can carry the shoulder seasons too, letting the boiler rest from March to November. The result is a house that is finally comfortable on every floor, in every season.",
    ],
    sections: [
      {
        h2: "Installing Around Plaster, Trim, and History",
        paragraphs: [
          "The fear with any old-house project is what gets destroyed along the way. Our approach in Montclair is surgical: wall-mounted or ceiling-recessed heads placed where they disappear into the room, line sets routed through closets and chases instead of across original walls, and condensers positioned behind plantings or at the side yard where they will not fight the architecture. We photograph and review the routing plan with you before drilling anything.",
        ],
      },
      {
        h2: "Options for Montclair's Radiator Homes",
        paragraphs: [
          "There is no single right answer for a hundred-year-old house. Some owners want cooling only, some want to shrink a punishing oil bill, and some are renovating and want the whole system rethought. We lay out the real choices with honest numbers for each path. Depending on the home and your plans, that conversation usually covers:",
        ],
        bullets: [
          "Whole-home multi-zone mini-split systems",
          "Cooling-first installs that leave the boiler in charge of winter",
          "Dual-fuel control setups that pick the cheaper heat source automatically",
          "Third-floor and attic conversions that need their own zone",
        ],
      },
    ],
    faqs: [
      { q: "Will mini-split heads look out of place in a Montclair Victorian?", a: "Placed well, they read as quiet white rectangles high on a wall, and ceiling-recessed cassettes are nearly invisible. We walk each room with you and choose placements that keep sightlines to original trim and windows clean." },
      { q: "Can a heat pump replace my oil boiler in Montclair?", a: "Often, yes. Cold-climate heat pumps now handle full New Jersey winters, and dropping oil usually cuts both cost and hassle. We size the system room by room first, since old-house heat loss varies wildly." },
      { q: "Do you service mini-splits in Upper Montclair that another company installed?", a: "Yes. We repair and maintain all major brands, including cleanings of indoor heads, which quietly collect dust and mold when skipped for a few seasons. Same-week appointments are the norm, call (800) 260-2626." },
    ],
  },
  {
    city: "clifton",
    service: "heat-pump-services",
    metaTitle: "Heat Pump Services in Clifton, NJ: Repair & Install",
    metaDescription:
      "Cold-climate heat pumps for Clifton Cape Cods, colonials, and two-families. Installs, repairs, dual-fuel. MOMO Air Care: (800) 260-2626.",
    h1: "Heat Pump Services in Clifton, NJ",
    intro: [
      "Clifton's housing runs from brick two-families in Botany Village to Cape Cods in Athenia and Allwood, and almost every one of them has the same sore spot: a second floor that swelters in July and never quite warms in January. MOMO Air Care installs and repairs heat pumps across Clifton. For homes with ductwork, we often pair a new system with our $179 whole-home air duct cleaning, every duct brushed its full length under vacuum and documented with before and after photos. Call (800) 260-2626 and we can usually get out within the week.",
      "A Cape Cod's upstairs bedrooms sit tight under the roof, with knee walls and short ducts if any ducts at all, which is why they bake in summer. A single mini-split head per bedroom, or one ducted unit serving the whole upper floor, fixes the problem without wrestling new ductwork through tight framing. Downstairs, a cold-climate heat pump can take over from an aging furnace or team with it in a dual-fuel pairing, running cheaper electric heat most days and saving gas for the deepest freezes.",
    ],
    sections: [
      {
        h2: "The Right System for Each Clifton Neighborhood",
        paragraphs: [
          "No two Clifton blocks were built in the same decade, so we match the system to the house instead of selling one answer everywhere. A walkthrough and a room-by-room load calculation come first, then a written quote that spells out equipment, scope, and price. These are the typical matches we see across the city:",
        ],
        bullets: [
          "Cape Cods in Athenia and Allwood: mini-split heads for the upstairs bedrooms",
          "Colonials and split-levels in Richfield: ducted heat pumps, often dual-fuel",
          "Two-families in Botany Village and Lakeview: one zone per floor",
          "Additions and sunrooms in Montclair Heights: single-zone ductless units",
        ],
      },
      {
        h2: "Repairs and Maintenance That Keep Winters Boring",
        paragraphs: [
          "A heat pump that quits during a cold snap is an emergency in a way an AC failure never is. We repair all major heat pump and mini-split brands in Clifton, diagnose honestly, and tell you when a repair makes more sense than a replacement. Seasonal maintenance, a coil cleaning, refrigerant check, and defrost test before winter, is the cheapest insurance a system can get, and it protects the efficiency you paid for.",
        ],
      },
    ],
    faqs: [
      { q: "Can you cool the second floor of my Clifton Cape Cod without new ductwork?", a: "Yes. One mini-split head per bedroom, or a compact ducted unit tucked into the knee-wall space, handles upstairs heat without opening walls downstairs. Both options also heat efficiently in winter." },
      { q: "Does a heat pump still make sense if I keep my gas furnace?", a: "Yes, that is a dual-fuel setup. The heat pump covers most of the winter at lower cost, and the furnace fires on the coldest days. The controls switch automatically, so you never think about it." },
      { q: "How quickly can you repair a heat pump in Clifton in winter?", a: "We hold same-week slots for heating repairs across Clifton, from Delawanna to Lakeview. Call (800) 260-2626, describe the symptoms, and we will bring the common parts for your brand on the truck." },
    ],
  },
];

export function getCityService(city: string, service: string): CityServiceContent | undefined {
  return CITY_SERVICES_CONTENT.find((p) => p.city === city && p.service === service);
}

export function getCombosForCity(city: string): CityServiceContent[] {
  return CITY_SERVICES_CONTENT.filter((p) => p.city === city);
}

export function getCombosForService(service: string): CityServiceContent[] {
  return CITY_SERVICES_CONTENT.filter((p) => p.service === service);
}
