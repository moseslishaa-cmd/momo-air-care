// Original educational guides, the topical-authority layer.
// Facts policy: no invented statistics; incentive amounts appear ONLY in the rebates
// guide, verified against official sources (seattle.gov) with a verification date.

export interface GuideSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: 'Heating' | 'Cooling & Heat Pumps' | 'Air Quality & Safety';
  /** Set on content that cites dated programs/amounts. Shown on page. */
  verifiedNote?: string;
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Related service slugs for cross-linking. */
  related: string[];
}

export const GUIDES_CONTENT: GuideContent[] = [
  {
    slug: 'heat-pump-rebates-new-jersey',
    title: 'Heat Pump Rebates in New Jersey: What Actually Applies in 2026',
    metaTitle: 'Heat Pump Rebates in New Jersey (2026 Guide)',
    metaDescription:
      'Which heat pump rebates actually apply to New Jersey homes in 2026: NJ Clean Energy Program, utility rebates, and what ended. MOMO Air Care, (838) 888-2626.',
    category: 'Cooling & Heat Pumps',
    verifiedNote:
      'Program details checked against published sources in November 2026. New Jersey programs change during the year and depend on funding, we re-confirm what applies to your home during the assessment.',
    intro:
      "Rebate articles are where heat pump research goes to get confusing: half the numbers online are outdated, and the biggest federal incentive ended entirely. Here is the honest 2026 picture for New Jersey homeowners: what ended, how the state's Clean Energy Program actually works, and why your utility and your contractor both affect what you can claim.",
    sections: [
      {
        h2: 'First, the big change: the federal tax credit ended',
        paragraphs: [
          "For years, the federal Energy Efficient Home Improvement Credit (Section 25C) let homeowners claim 30% of qualifying heat pump costs, up to $2,000, on their taxes. That credit was terminated by federal legislation passed in July 2025: it applies only to equipment placed in service by December 31, 2025. There is no successor credit for ordinary home heating upgrades.",
          "What this means in practice: if anyone, a contractor, an ad, an article, tells you a 2026 heat pump installation qualifies for the federal tax credit, that information is out of date. (If your system was installed and running by the end of 2025, you may still claim it on your 2025 return using IRS Form 5695.)",
        ],
      },
      {
        h2: "New Jersey's Clean Energy Program: the main event",
        paragraphs: [
          "New Jersey funds home efficiency incentives through the statewide NJ Clean Energy Program, and its flagship for heating upgrades is the whole-home path (often run by your utility under names like Home Performance or Whole Home Energy Solutions). The idea: an approved contractor assesses your home, models the energy savings of the proposed work, and the rebate scales with those projected savings. Published program maximums reach several thousand dollars, with figures up to $7,500 cited for deep projects, but the amount for YOUR home comes out of the assessment, not a price list.",
          "Two practical consequences follow. First, the assessment is not paperwork to skip, it is literally what sets your rebate. Second, the work generally must be performed by a contractor participating in the program, so who you hire affects what you can claim.",
        ],
      },
      {
        h2: 'Your utility adds its own layer',
        paragraphs: [
          "On top of the statewide program, New Jersey's utilities run their own equipment rebates, and what exists depends on who serves your home: PSE&G covers much of North and Central Jersey, JCP&L serves large parts of Morris and the outer suburbs, and your gas utility (PSE&G, New Jersey Natural Gas, or Elizabethtown Gas) matters for furnace and dual-fuel projects. As one current example, JCP&L's published residential form lists rebates up to $1,000 for qualifying air-source heat pumps and up to $750 for ductless mini-splits, with eligibility conditions that changed as recently as fall 2026. Utility sheets like that are updated mid-year, which is why we confirm the current version during the assessment rather than quoting last season's numbers.",
        ],
      },
      {
        h2: 'Income-qualified households can do much better',
        paragraphs: [
          "New Jersey also runs income-qualified tracks, from the long-standing Comfort Partners program to the federally funded Home Energy Rebates that states have been rolling out. These can cover a substantially larger share of a project than standard rebates, sometimes most of it. If your household might qualify by income, say so at the start of the conversation, it changes which path we design the project around.",
        ],
      },
      {
        h2: 'How we handle rebates on real projects',
        paragraphs: [
          "During a heat pump assessment we confirm three things before quoting: which electric and gas utilities serve your home, which current state and utility programs your project could qualify for, and whether the equipment tier you are considering meets the efficiency thresholds those programs require. The rebate landscape changes too often for a webpage to be the final word, including this one. That is why this guide carries a verification date, and why we re-check at assessment time.",
        ],
      },
    ],
    faqs: [
      { q: 'Is the federal heat pump tax credit still available in 2026?', a: 'No. The Section 25C credit ended for equipment placed in service after December 31, 2025, and no replacement credit exists for standard home heating upgrades.' },
      { q: 'Do I apply for New Jersey rebates myself?', a: 'Mostly no. Whole-home program rebates flow through the participating contractor and the assessment paperwork, and utility equipment rebates are typically forms we prepare with you. We tell you exactly who files what before work starts.' },
      { q: 'Does my choice of contractor affect the rebate?', a: 'Yes, more than anything else. Whole-home incentives require a participating contractor, and utility forms ask who installed the equipment. Always ask a bidder which NJ programs they can process.' },
    ],
    related: ['heat-pump-services', 'furnace-installation', 'hvac-repair-inspection'],
  },
  {
    slug: "furnace-repair-or-replace",
    title: "Furnace Repair or Replace? How New Jersey Homeowners Should Decide",
    metaTitle: "Furnace Repair or Replace? A New Jersey Guide",
    metaDescription:
      "Repair or replace your furnace? A plain-English decision guide for New Jersey homeowners from MOMO Air Care. Call (838) 888-2626.",
    category: "Heating",
    intro:
      "A furnace that quits on a cold January night forces a question nobody enjoys: fix it again, or start over with new equipment? There is no single right answer, but there is a sound way to think it through. Age, repair history, the nature of the fault, and how long you plan to stay in your home all pull on the decision. This guide walks New Jersey homeowners through the same framework our technicians use, including the cases where a simple repair is honestly the better call.",
    sections: [
      {
        h2: "Start With Age and Track Record",
        paragraphs: [
          "Age is the first filter. ENERGY STAR, the federal efficiency program, suggests considering replacement once a furnace is more than 15 years old. That is guidance, not a cliff, but New Jersey winters are the real thing: months of below-freezing nights that make a furnace run long, hard hours every season. Equipment here earns its age honestly, so a furnace deep in its second decade has genuinely worked for it. But as a furnace moves deep into its second decade, components wear together. Replace the inducer motor this year, and the control board or blower bearings may be next, because every part has endured the same heat cycles.",
          "Repair frequency tells you the rest. One failure in a decade is normal wear; two or three service calls in as many winters is a pattern. Keep your invoices and look at the trend, not any single breakdown. A furnace that needs a little more attention each year is telling you where it is headed, and it tends to choose the coldest week of the year to make the point.",
        ],
      },
      {
        h2: "The 50 Percent Rule, a Guideline, Not a Law",
        paragraphs: [
          "A common rule of thumb says that when a repair approaches half the cost of a comparable new furnace, replacement deserves serious thought. It is a useful gut check because it ties the decision to the specific fault in front of you rather than to fear. But treat it as a guideline. A big repair on a seven-year-old furnace can still make sense, because the equipment has many good years left. The same repair on an eighteen-year-old unit usually does not, because you would be putting significant money into a machine whose other parts are equally tired.",
          "Some technicians refine it by weighing age into the math: the older the furnace, the lower the repair cost that justifies walking away. However you slice it, the rule only works with an honest repair quote and an honest replacement quote side by side. We put both numbers in writing, explain what each path buys you, and leave the comparison where it belongs, with you.",
        ],
      },
      {
        h2: "Heat Exchanger Damage Is the Line in the Sand",
        paragraphs: [
          "The heat exchanger is the sealed metal chamber where burning gas heats the air your blower pushes through the house. It is the wall between combustion gases and the air you breathe. Years of heating and cooling cycles flex that metal, and eventually it can crack or rust through. Once it does, exhaust, including carbon monoxide, can mix with your supply air, which is why a technician who finds a compromised heat exchanger will shut the furnace down and tag it rather than leave it running.",
          "Practically, a failed heat exchanger ends the repair-or-replace debate for most older furnaces. Replacing the exchanger means dismantling the core of the unit, and on anything past warranty the work rivals the effort of installing a new furnace, without renewing the motors, board, and burners around it. If your furnace is young and the exchanger is covered under the manufacturer's parts warranty, repair can still pencil out. Otherwise, this is the one failure where we almost always recommend replacement, for safety and economics alike.",
        ],
      },
      {
        h2: "What a New Furnace Actually Buys You",
        paragraphs: [
          "Furnace efficiency is measured by AFUE, the share of the fuel's energy that becomes heat in your home instead of going up the flue. Older furnaces routinely send a meaningful fraction of every therm out the vent; modern condensing furnaces wring heat out of the exhaust itself until water vapor condenses, which is why they drain to a condensate line. Beyond fuel savings, newer equipment often adds variable-speed blowers and staged burners, which run longer at lower output. Through a long New Jersey cold stretch, that means steadier room temperatures, quieter operation, and better filtration, because air keeps moving through the filter.",
          "Replacement is also the natural moment to ask whether a furnace is still the right tool at all. Modern cold-climate heat pumps handle New Jersey winters, and because they also replace your air conditioning, one project can renew both systems. A dual-fuel setup, heat pump plus furnace backup, is another strong option here. Incentive programs change often, we check what applies during the assessment. If you are replacing anyway, it costs nothing to compare both paths before you commit.",
        ],
      },
      {
        h2: "When Repair Is Honestly the Better Call",
        paragraphs: [
          "Plenty of furnace problems do not justify new equipment, and a trustworthy contractor will say so. A dirty flame sensor, a failed igniter, a worn capacitor, or a stuck pressure switch are routine fixes on a furnace with years left in it. The same goes for problems that only look like furnace failures, a miswired thermostat, a tripped float switch on the condensate drain, or airflow starved by a neglected filter.",
        ],
        bullets: [
          "The furnace is under roughly ten years old and this is its first significant failure",
          "The failed part is a routine wear item, igniter, flame sensor, capacitor, or pressure switch",
          "The heat exchanger is sound and the repair is modest next to the cost of replacement",
          "You plan to sell or remodel soon and simply need dependable heat in the meantime",
          "The part is still under the manufacturer's warranty, so you pay only for labor",
        ],
      },
      {
        h2: "A Simple Way to Put It All Together",
        paragraphs: [
          "Put the pieces in order. First, safety: a damaged heat exchanger or recurring carbon monoxide concern means replace, full stop. Second, age and pattern: an older furnace with a thickening repair file is a replacement candidate even if today's fix is small. Third, the math: weigh the repair quote against the 50 percent guideline, your home's future, and what new equipment adds in comfort and efficiency. If you want a second set of eyes, MOMO Air Care serves North & Central New Jersey and will lay out both options plainly, call (838) 888-2626.",
        ],
      },
    ],
    faqs: [
      { q: "How long should a gas furnace last in New Jersey?", a: "Service life varies with maintenance and usage, but ENERGY STAR suggests considering replacement once a furnace passes 15 years. New Jersey's long heating seasons work equipment hard, so a furnace in its late teens here has usually earned a close look." },
      { q: "Is it ever worth repairing a furnace with a cracked heat exchanger?", a: "Rarely. The exchanger separates combustion gases from your home's air, and replacing it means rebuilding the furnace's core. Unless the unit is young and under manufacturer warranty, replacement is the safer and more economical path." },
      { q: "Should I replace my furnace with a heat pump instead?", a: "Often worth comparing. Modern cold-climate heat pumps handle New Jersey winters, replace your AC at the same time, and dual-fuel setups keep the furnace as backup. We compare both paths during an assessment with real numbers for your home." },
    ],
    related: ["furnace-repair", "furnace-installation", "heat-pump-services"],
  },
  {
    slug: "furnace-blowing-cold-air",
    title: "Why Is My Furnace Blowing Cold Air? Causes and Fixes",
    metaTitle: "Furnace Blowing Cold Air? Causes and Fixes",
    metaDescription:
      "Furnace blowing cold air? Simple checks to try first and the faults that need a pro. MOMO Air Care serves North & Central New Jersey. (838) 888-2626.",
    category: "Heating",
    intro:
      "Few things are more deflating than standing over a vent in January waiting for warmth that never comes. The good news: when a furnace blows cold air, the cause is often something simple you can check in five minutes. The catch: a few of the possible causes are genuinely serious, and the furnace's own safety systems may be shutting the heat off on purpose. This guide works from the harmless end of the list to the hazardous end, and tells you plainly where to stop and call for help.",
    sections: [
      {
        h2: "Start at the Thermostat",
        paragraphs: [
          "Before assuming the furnace is broken, rule out the settings that mimic a breakdown. If the fan is set to ON instead of AUTO, the blower runs constantly, including between heating cycles, when it is pushing room-temperature air that feels cold coming out of a vent. Switch it to AUTO and the blower will only run when there is heat to deliver. While you are there, confirm the system is set to HEAT, the setpoint is above the current room temperature, and the batteries are fresh if your thermostat uses them. A dying thermostat can drop its connection to the furnace entirely.",
        ],
      },
      {
        h2: "A Clogged Filter Can Shut the Heat Off",
        paragraphs: [
          "This is the most common culprit we find, and the mechanism is worth understanding. Your furnace heats a stream of moving air. When a loaded filter chokes that airflow, heat has nowhere to go, temperatures inside the cabinet climb, and a safety device called the high-limit switch cuts the burners. The blower keeps running to cool things down, so from the vents, you feel the heat die and cold air keep coming. Once the furnace cools, the burners relight, overheat again, and the cycle repeats.",
          "Replacing the filter is squarely in homeowner territory: note the size printed on the frame, slide the new one in with the airflow arrow pointing toward the furnace, and see whether steady heat returns. If the limit switch has tripped repeatedly, though, some furnaces lock themselves out until the fault is cleared, and a limit that keeps tripping with a clean filter points to a deeper airflow problem, like a failing blower motor or ducts choked with debris. That diagnosis is a job for a technician.",
        ],
      },
      {
        h2: "Flame Sensor and Ignition Failures: The Short-Cycle Pattern",
        paragraphs: [
          "If your furnace fires up, runs warm for under a minute, then goes cold, over and over, suspect the flame sensor. This thin metal rod sits in the burner flame and proves to the control board that gas is actually burning; the flame itself conducts a tiny electrical current through the rod. Over years, combustion deposits coat the rod and insulate it. The board stops seeing that current, assumes the flame failed, and closes the gas valve within seconds as a safety measure, even though the burner was lit. The blower, already running, pushes cooling air through your vents.",
          "Ignition failures look similar but start earlier in the sequence. A cracked hot-surface igniter never lights the burners at all, and on older furnaces a pilot light can go out or a thermocouple can fail. In each case the furnace may attempt ignition several times, then lock out and run only the blower. Cleaning a flame sensor or replacing an igniter is quick work for a technician, but it involves the burner compartment and gas controls, which is not a place for guesswork.",
        ],
      },
      {
        h2: "High-Efficiency Furnaces Add Two More Suspects",
        paragraphs: [
          "Condensing furnaces, the kind with white plastic vent pipes, pull so much heat from their exhaust that water vapor condenses inside and drains away. That design adds two cold-air causes of its own. If the condensate drain clogs with algae or debris, a float switch shuts the furnace down to prevent an overflow. And because these furnaces vent through a sidewall, the intake or exhaust pipe can be blocked by leaves, snow, or even a bird's nest; a pressure switch then refuses to allow ignition. After a New Jersey snowfall, checking that outside termination for drifted snow, ice, and debris is a reasonable homeowner step, clearing internal drains is not.",
        ],
      },
      {
        h2: "The Serious End: Ducts, Limit Lockouts, and the Heat Exchanger",
        paragraphs: [
          "Sometimes the furnace is making heat and losing it. In many New Jersey homes, ducts pass through unheated attics, garages, or crawl spaces on their way to the far rooms. A duct joint that has sagged open in one of those spaces can dump warm air where nobody lives while the vents upstairs blow lukewarm. If some rooms are cold while the furnace seems to run normally, the ductwork deserves a look.",
          "The most serious possibility is overheating driven by a failing component, or a heat exchanger that has cracked with age. A furnace that repeatedly trips its limit switch, smells hot or metallic, or triggers a carbon monoxide alarm is past the troubleshooting stage. Turn the system off and get it inspected before running it again. These safety devices exist precisely because a furnace that keeps forcing heat through a compromised exchanger can put combustion gases into your living space.",
        ],
      },
      {
        h2: "What to Check Yourself, and When to Stop",
        paragraphs: [
          "A sensible dividing line: settings, filters, switches, and anything visible without opening the burner compartment are yours; gas, flame, and wiring belong to a licensed technician. Work through the quick checks below, and if heat has not returned, or anything smells like gas, stop there. MOMO Air Care diagnoses and repairs furnaces across North & Central New Jersey; call (838) 888-2626 and describe what you observed, because the pattern of the failure often tells us half the story before we arrive.",
        ],
        bullets: [
          "Safe: set the thermostat to HEAT and AUTO, raise the setpoint, and replace its batteries",
          "Safe: replace a dirty filter and open any closed supply registers",
          "Safe: confirm the furnace power switch (it looks like a light switch) and breaker are on",
          "Safe: glance at the outdoor intake and exhaust pipes for leaves, nests, or debris",
          "Stop and call: gas odor, repeated lockouts, scorching smells, or a carbon monoxide alarm",
          "Never: bypass a safety switch or keep resetting the furnace to force it to run",
        ],
      },
    ],
    faqs: [
      { q: "Why does my furnace blow cold air for the first minute?", a: "That is usually normal. Most furnaces delay the blower until the heat exchanger warms up, but some fan settings or a stuck relay can start it early. If cold air lasts more than a couple of minutes, keep troubleshooting." },
      { q: "Why does my furnace heat for a minute and then go cold again?", a: "That short-cycle pattern usually means a dirty flame sensor: the control board cannot confirm the flame, so it closes the gas valve seconds after ignition. Cleaning or replacing the sensor is a quick, inexpensive repair for a technician." },
      { q: "Is it dangerous to keep running a furnace that blows cold air?", a: "Usually it just wastes electricity, but not always. If the furnace trips safety switches repeatedly, smells hot, or a carbon monoxide alarm sounds, shut it off and have it inspected, those protections are telling you something is wrong." },
    ],
    related: ["furnace-repair", "furnace-cleaning", "hvac-repair-inspection"],
  },
  {
    slug: "heat-pump-vs-gas-furnace-new-jersey",
    title: "Heat Pump vs. Gas Furnace in New Jersey: An Honest Comparison",
    metaTitle: "Heat Pump vs. Gas Furnace in New Jersey",
    metaDescription:
      "Heat pump or gas furnace for your New Jersey home? A plain-English look at comfort, efficiency, winters, and cooling. MOMO Air Care: (838) 888-2626.",
    category: "Cooling & Heat Pumps",
    intro:
      "If your furnace is nearing the end of its life, you've probably heard that heat pumps are finally good enough for New Jersey winters. Mostly, that's true, but not for every house, and not for every homeowner. This guide explains how each system actually makes heat, what cold-climate models really do when January arrives, where a gas furnace still earns its place, and what we check in your home before recommending either one.",
    sections: [
      {
        h2: "How Each System Makes Heat",
        paragraphs: [
          "A gas furnace creates heat by burning fuel. Natural gas ignites inside a sealed heat exchanger, the combustion gases heat the metal, and a blower pushes household air across that hot surface and out through your ducts while the exhaust leaves through a flue. It's a mature, reliable design, and because combustion runs hot, the air coming out of the registers feels distinctly warm, often noticeably warmer than your skin, which is part of why people associate furnaces with coziness.",
          "A heat pump doesn't create heat at all, it moves it. The refrigerant in the outdoor coil is colder than the winter air, so heat flows from the air into the refrigerant. The compressor then squeezes that refrigerant to raise its temperature, and the indoor coil releases the captured heat into your home. Because moving heat takes far less energy than making it, ENERGY STAR notes that an air-source heat pump can deliver up to three times more heat energy to a home than the electrical energy it consumes. In summer, a reversing valve flips the cycle, and the same machine becomes an air conditioner.",
        ],
      },
      {
        h2: "Can a Heat Pump Handle a New Jersey Winter?",
        paragraphs: [
          "A heat pump's efficiency depends on how much heat it can pull from the outdoor air, and colder air gives it less to work with, so the honest question for New Jersey is how a unit performs when nights drop into the twenties, teens, and occasionally lower. The answer changed over the last decade. Modern cold-climate heat pumps use variable-speed compressors that ramp up as temperatures fall, and ENERGY STAR's cold-climate certification requires third-party verified performance down to 5\u00b0F, squarely inside what a hard North Jersey winter delivers.",
          "The older reputation, heat pumps that gave up around freezing, came from single-speed units installed a generation ago, and in a state with real winters that reputation stuck. It no longer describes the current equipment. What remains true is that output and efficiency decline as the thermometer drops, which is why sizing from a load calculation matters more in New Jersey than in mild climates, and why many homeowners here pair the heat pump with backup heat for the coldest stretches.",
        ],
      },
      {
        h2: "Where a Gas Furnace Still Wins",
        paragraphs: [
          "There are honest cases for the furnace, and in New Jersey they are stronger than the brochures admit. Supply air from a furnace is hotter, so rooms recover quickly after a setback, and on a single-digit January morning a furnace shrugs at conditions that push a heat pump toward its backup strips. A heat pump's gentler, steadier output also takes some adjustment. If your home already has gas service, a working flue, and ducts sized around a furnace, a like-for-like replacement is the simplest project. And in houses with older electrical panels already near capacity, adding a heat pump can mean electrical work that a straightforward furnace swap avoids entirely.",
        ],
        bullets: [
          "You already have gas service and venting in good condition",
          "Your electrical panel is small or nearly full, and you want to avoid panel work for now",
          "You strongly prefer hot supply air and fast recovery after turning the heat down",
          "Your existing furnace is young enough that replacing it outright makes little sense",
        ],
      },
      {
        h2: "The Dual-Fuel Option: Keep the Furnace as Backup",
        paragraphs: [
          "You don't always have to choose, and in New Jersey, dual-fuel is often the smartest answer. The system pairs a heat pump with a gas furnace in the same ductwork: the heat pump carries fall, spring, and the ordinary winter days, and when outdoor temperatures drop below a set changeover point, the furnace takes over for the arctic stretches. You get heat-pump efficiency when conditions favor it and furnace muscle on the coldest mornings. It's a practical path for homeowners who want to move toward electric heating without giving up gas entirely, especially when the existing furnace still has years of life left in it.",
        ],
      },
      {
        h2: "Cooling Is Often the Tiebreaker",
        paragraphs: [
          "Here's the consideration that settles many New Jersey decisions: in this climate you need real cooling anyway. A furnace only heats, so it always needs an air conditioner alongside it, while a heat pump does both jobs with one piece of equipment. If your furnace AND your central AC are both aging, one heat pump project renews both at once. And if your older home still gets through July on window units, a ducted heat pump or mini-splits deliver whole-home cooling as part of the same upgrade rather than as a separate project.",
        ],
      },
      {
        h2: "What We Check Before Recommending Either",
        paragraphs: [
          "A good recommendation starts with the house, not a brochure. Before suggesting either system, we run a heating and cooling load calculation to learn what your home actually needs, plenty of existing systems turn out to be oversized, then walk through the practical details that determine whether each option installs cleanly and performs the way it should. Incentive programs change often, we check what applies during the assessment.",
        ],
        bullets: [
          "Electrical panel capacity, a heat pump needs its own dedicated circuit, and many older New Jersey panels need upgrading or smart load management first",
          "Ductwork condition and sizing, heat pumps move more air at gentler temperatures, so leaky or undersized ducts cost you more comfort than they would with a furnace",
          "Gas line and flue condition, if a furnace or dual-fuel setup is on the table",
          "Insulation and air sealing, a tighter home lets smaller equipment do the job well",
          "How long you plan to stay in the home, and how you like your heat to feel",
        ],
      },
    ],
    faqs: [
      { q: "Will a heat pump keep my New Jersey home warm enough?", a: "A properly sized cold-climate model, yes. Certified units are third-party tested to 5\u00b0F and keep working below that, and dual-fuel or backup strips cover the rare nights beyond it. Sizing from a load calculation is what makes or breaks it." },
      { q: "Do I have to remove my gas furnace to add a heat pump?", a: "No. A dual-fuel setup keeps the furnace as backup while the heat pump carries most of the season. It's a common choice when the existing furnace still runs well." },
      { q: "What makes one installation a bigger job than another?", a: "Electrical panel capacity, ductwork condition, and whether the outdoor unit has a workable location. Homes that need panel upgrades or duct repairs take more work than straightforward like-for-like replacements." },
    ],
    related: ["heat-pump-services", "furnace-installation", "air-conditioning"],
  },
  {
    slug: "heat-pump-winter-performance",
    title: "Do Heat Pumps Work in New Jersey Winters? What to Expect",
    metaTitle: "Do Heat Pumps Work in NJ Winters? | MOMO Air Care",
    metaDescription:
      "Yes, modern heat pumps handle New Jersey winters. How cold-weather performance really works, from defrost cycles to backup heat. MOMO Air Care: (838) 888-2626.",
    category: "Cooling & Heat Pumps",
    intro:
      "The most common question we hear about heat pumps is some version of: but what happens in winter? It's a fair question, a machine that pulls heat out of cold air sounds like a trick. It isn't. Modern cold-climate heat pumps heat homes reliably across New Jersey all winter long. This guide explains how that works, where the honest limits are, what that occasional cloud of steam means, and what to expect during the rare cold snap.",
    sections: [
      {
        h2: "Cold Air Still Holds Heat",
        paragraphs: [
          "Air holds extractable heat at any temperature found on Earth, and a heat pump is built to collect it. Its refrigerant is engineered to boil at very low temperatures, so even on a cold morning the refrigerant flowing through the outdoor coil is colder than the outside air. Heat always flows from warmer to colder, so heat moves from the air into the refrigerant. The compressor then squeezes that refrigerant, concentrating the collected heat to a temperature high enough to warm your home, and the indoor coil releases it into your ductwork.",
          "Because the system moves heat instead of generating it, it does more with each unit of electricity. ENERGY STAR notes that an air-source heat pump can deliver up to three times more heat energy to a home than the electrical energy it consumes, something no furnace or baseboard heater can match, since any device that makes heat directly can never give back more energy than you feed it.",
        ],
      },
      {
        h2: "The Honest Part: Output Falls as Temperature Falls",
        paragraphs: [
          "As outdoor air gets colder, two things happen. The refrigerant collects less heat on each pass, because the temperature gap between the air and the coil shrinks. And the compressor must work harder to lift that heat all the way up to indoor temperature. So a heat pump's heating capacity and its efficiency both decline as the thermometer drops. Older single-speed units felt this sharply, around freezing, some genuinely struggled to keep up. That history is where the 'heat pumps don't work in winter' reputation comes from, and it deserves a straight answer rather than a wave of the hand.",
          "The question that matters isn't whether output declines, it does, but whether the unit still makes enough heat at the temperatures your climate actually delivers. New Jersey winters are genuinely cold: weeks below freezing, nights in the teens, occasional single digits. That is exactly the range cold-climate models are engineered and tested for, which is why choosing a certified unit and sizing it from a load calculation, not guesswork, is the real safeguard against cold rooms here.",
        ],
      },
      {
        h2: "Cold-Climate Models Changed the Math",
        paragraphs: [
          "Modern cold-climate heat pumps use variable-speed inverter compressors that ramp up as temperatures fall, plus refined refrigerant circuits that preserve heating capacity in deep cold. The performance claims are independently checked: ENERGY STAR's cold-climate certification requires third-party verified testing down to 5°F, and certified units keep operating below even that point. That testing is directly relevant here: a North Jersey cold snap routinely visits the teens and occasionally dips toward that 5\u00b0F test point, in other words, New Jersey winters live inside the certified range, not beyond it.",
        ],
      },
      {
        h2: "That Cloud of Steam Is a Defrost Cycle",
        paragraphs: [
          "On cold, humid days, and New Jersey winters supply plenty of them, moisture in the air freezes onto the outdoor coil, because the coil runs colder than the air around it. Frost acts like a blanket, blocking airflow and choking heat transfer, so the unit periodically clears itself. During a defrost cycle, the reversing valve briefly flips the system into cooling mode, sending hot refrigerant through the outdoor coil to melt the frost. The melting frost turns into a dramatic-looking plume of water vapor, the 'smoke' homeowners sometimes worry about. It's normal operation, not a malfunction.",
          "You might notice slightly cooler air from the vents for a few minutes during a defrost, and many systems temper this with a touch of backup heat. What isn't normal is an outdoor unit that stays caked in thick ice for hours, defrosts constantly, or never seems to clear itself. Those point to a sensor, airflow, or refrigerant problem, worth a service call before the next cold stretch arrives.",
        ],
      },
      {
        h2: "Backup Heat Strips: Insurance, Not the Engine",
        paragraphs: [
          "Most ducted heat pumps include electric resistance strips in the air handler, essentially a large toaster element. They switch on when the heat pump alone can't keep pace: during deep cold, during defrost cycles, or when you raise the thermostat several degrees at once. Resistance heat works, but it only ever gives back exactly the energy it draws, while the heat pump multiplies it, so the strips cost noticeably more to run. In a well-sized New Jersey system they should engage during the deepest cold and defrost recovery, and stay quiet through ordinary winter weather. If your strips run often in ordinary winter weather, the system is likely undersized, low on refrigerant, or configured incorrectly.",
        ],
        bullets: [
          "Hold the thermostat steady, big setbacks force the strips on during recovery",
          "Keep filters fresh and the outdoor unit clear of leaves and shrubs so airflow stays strong",
          "Ask your installer where the strip lockout temperature is set, it decides how often strips can run",
        ],
      },
      {
        h2: "What an Arctic Snap Actually Feels Like",
        paragraphs: [
          "Every New Jersey winter brings a few polar nights when temperatures fall into the single digits. Here's what to expect from a properly sized cold-climate heat pump: it runs long hours, possibly continuously, which is normal and efficient, not a sign of distress. Supply air feels warm rather than hot, because a heat pump heats steadily instead of in short blasts. Backup strips (or the furnace, in a dual-fuel home) carry the coldest hours, and energy use for those days will be higher. Then the pattern breaks, the backup goes quiet, and the heat pump goes back to doing nearly everything on its own.",
        ],
        bullets: [
          "Don't switch to 'emergency heat' unless the heat pump has actually failed, it forces the costly strips to carry the whole load",
          "Gently clear snow and ice from around the outdoor unit so it can breathe",
          "Expect long, steady run times, short cycling, not long cycles, is the warning sign",
        ],
      },
    ],
    faqs: [
      { q: "Why does my heat pump blow air that feels cooler than my old furnace did?", a: "Heat pump supply air is warm rather than hot, well above room temperature, but cooler than furnace air, so it can feel mild by comparison. It runs longer and more steadily, keeping rooms even instead of swinging between blasts." },
      { q: "Is the steam coming off my outdoor unit a problem?", a: "Almost never. That's a defrost cycle: the unit briefly reverses to melt frost off the outdoor coil, and the melting frost turns to vapor. Call for service only if the unit stays iced over or defrosts constantly." },
      { q: "Should I use the 'emergency heat' setting when it gets cold?", a: "Only if the heat pump has actually stopped working. Emergency heat bypasses the heat pump and runs the electric strips alone, which draw far more power. A healthy system manages cold weather on its own, strips included." },
    ],
    related: ["heat-pump-services", "hvac-repair-inspection", "furnace-installation"],
  },
  {
    slug: "dryer-vent-fire-safety",
    title: "Dryer Vent Fires: The Risk Hiding in Your Laundry Room",
    metaTitle: "Dryer Vent Fire Safety Guide | MOMO Air Care",
    metaDescription:
      "Why lint-clogged dryer vents start fires, warning signs to watch for, and how professional cleaning helps. MOMO Air Care, New Jersey: (838) 888-2626.",
    category: "Air Quality & Safety",
    intro:
      "Every load of laundry sheds lint, and your dryer's job is to push that lint, along with hot, moist air, through a duct and out of the house. When that duct narrows with buildup, heat that should leave your home stays inside the machine. That is how many dryer fires begin: not with a defect, but with a vent that slowly stopped doing its job. Here is how the risk develops, what to watch for, and what actually fixes it.",
    sections: [
      {
        h2: "Why Lint Ignites: Restriction, Then Heat",
        paragraphs: [
          "A dryer heats air, passes it through tumbling clothes, and exhausts the moist, lint-laden result outdoors. The lint screen catches most fibers, but some always slip past and settle in the duct, especially at elbows and along long horizontal runs. As the layer thickens, airflow drops. With less air moving through, the heating element or gas burner has less air to carry its heat away, so temperatures around it climb. Cycles run longer, the machine works harder, and the safety switch that limits temperature starts tripping repeatedly. Those switches are designed as a backstop, not a routine control; repeated cycling wears them out, and when one fails, the interior can reach lint's ignition point.",
          "Lint itself is nearly ideal fuel: fine, dry fiber with enormous surface area, packed loosely enough for flames to spread through it. Once something ignites near the heat source, fire can travel along the lint deposits inside the duct itself. In the U.S. Fire Administration's special report on residential clothes dryer fires, failure to clean was the leading contributing factor, cited in about a third of these fires.",
        ],
      },
      {
        h2: "Warning Signs Your Vent Is Restricted",
        paragraphs: [
          "A clogging vent announces itself well before anything ignites, and the signals all trace back to the same cause: hot, moist air that cannot leave. If you notice more than one of the signs below, stop using the dryer until the vent has been inspected. None of them means a fire is imminent, but together they mean the machine is running hotter than it was designed to, and the margin built into its safety switches is being spent.",
        ],
        bullets: [
          "Towels or jeans need a second cycle to dry",
          "The top of the dryer or the whole laundry room feels unusually hot during a load",
          "A faint scorched smell while the dryer runs",
          "The exterior vent flap barely opens, or you feel little air there mid-cycle",
          "Lint collecting around the dryer door seal or behind the machine",
          "Condensation on laundry room windows or walls while drying",
        ],
      },
      {
        h2: "Routing Problems in Rowhouses, Walk-Ups, and Split-Levels",
        paragraphs: [
          "Across North Jersey, a great deal of lint trouble comes down to where the laundry sits. In rowhouses and walk-ups, from Hoboken to Jersey City, dryers were added to buildings never designed for them, so ducts climb through joist bays, turn several corners, and sometimes terminate on a roof multiple stories up. Every elbow adds resistance and gives lint a place to settle, and a roof termination is hard to see and easy to forget. Suburban split-levels and capes frequently route the duct through a garage, basement, or crawl space, where sagging flexible duct collects lint at every low spot.",
          "New Jersey's climate adds a complication at both ends of the year. In winter, warm, humid dryer exhaust traveling through a duct in a cold attic, garage, or exterior wall condenses on the metal; in summer, the state's famous humidity means the lint arrives damp to begin with. Damp lint stops blowing through and starts caking instead, so buildup happens faster than the same duct would see in a dry climate. Long or concealed runs here deserve more frequent attention, not less.",
        ],
      },
      {
        h2: "Habits That Keep the Risk Low",
        paragraphs: [
          "Most prevention costs nothing but attention. The lint screen is your first line of defense, but it only catches part of the lint, and it only works when it is clean. A screen coated with fabric softener residue restricts airflow even when it looks clear, if water beads on the mesh instead of passing through, wash it with a little dish soap and let it dry. Beyond the screen, a few habits make the biggest difference:",
        ],
        bullets: [
          "Clean the lint screen before or after every single load",
          "Run the dryer only while someone is home and awake",
          "Replace plastic or thin foil transition hose with semi-rigid or rigid metal duct",
          "Keep the area behind and around the dryer clear of lint and stored items",
          "Check the exterior hood a few times a year, the flap should open freely while the dryer runs",
          "Treat longer dry times as a warning, not an inconvenience",
        ],
      },
      {
        h2: "What Professional Cleaning Actually Involves",
        paragraphs: [
          "A proper dryer vent cleaning treats the whole path, not just the few feet you can reach from behind the machine. The technician disconnects the dryer, cleans the transition hose, and runs a rotary brush through the entire duct while a vacuum captures what the brush loosens, from the dryer connection all the way to the exterior wall or roof termination. The hood or cap gets cleaned too, since a stuck flap or a lint-matted screen can undo everything upstream. Just as important is what gets noticed along the way: crushed sections, separated joints, plastic flex hidden inside walls, or a run so long it was never going to vent well.",
          "The job should end with a check that air is actually moving, strong, steady flow at the termination with the dryer running. If your dryer has felt slow and runs noticeably faster after a cleaning, that difference is the restriction you were living with. And if problems persist after a thorough cleaning, the issue is usually the duct's design rather than its condition, which is worth a conversation about rerouting.",
        ],
      },
    ],
    faqs: [
      { q: "How often should my dryer vent be cleaned?", a: "Once a year is a sensible baseline for most households. Clean more often with heavy laundry use, pets that shed, or a long vent run with multiple elbows or a roof termination, all common in New Jersey rowhouses and walk-ups." },
      { q: "Can I clean the dryer vent myself?", a: "You can and should clean the lint screen and the area behind the dryer, and a brush kit handles the first few feet. Long runs, multiple elbows, and roof terminations need professional rotary equipment to clear fully." },
      { q: "Is it safe to run the dryer while I'm away?", a: "We recommend against it. Dryer fires typically start while the machine is running, and an unattended fire spreads before anyone can respond. Run loads while someone is home and awake." },
    ],
    related: ["dryer-vent-cleaning", "air-duct-cleaning", "hvac-repair-inspection"],
  },
  {
    slug: "how-often-clean-air-ducts",
    title: "How Often Should Air Ducts Be Cleaned? An Honest Answer",
    metaTitle: "How Often to Clean Air Ducts | MOMO Air Care",
    metaDescription:
      "An honest look at how often air ducts really need cleaning, what the EPA says, and the signs that matter. MOMO Air Care: (838) 888-2626.",
    category: "Air Quality & Safety",
    intro:
      "Search this question and you will find plenty of companies insisting every home needs its ducts cleaned every year. The honest answer is less convenient for anyone selling cleanings: there is no fixed schedule that fits every home, and the EPA explicitly does not recommend routine duct cleaning. What matters is the condition of your ducts and a handful of specific triggers. This guide covers what genuinely warrants a cleaning, what an inspection-first approach looks like, and why some New Jersey homes are the exception.",
    sections: [
      {
        h2: "The Short Answer: Condition, Not Calendar",
        paragraphs: [
          "The EPA's position, published on epa.gov, is that no blanket recommendation can be made about duct cleaning. The agency advises cleaning as needed rather than on a routine schedule, and it is candid that duct cleaning has never been demonstrated to prevent health problems. It does identify three situations where cleaning is clearly warranted: substantial visible mold growth inside hard-surface ducts, an infestation of rodents or insects, and ducts clogged with excessive dust and debris. The EPA also notes that each of those conditions usually points to an underlying cause, a moisture problem, an entry point, a filtration gap, that needs correcting, or the problem comes back.",
          "That position cuts both ways. It means a company pushing annual cleanings on every customer is selling past the evidence. It also means duct cleaning is not snake oil, when one of those triggers is present, cleaning is the correct response. A light film of dust inside a duct is normal and is not one of them. The useful question is never how long it has been; it is what is actually in there.",
        ],
      },
      {
        h2: "Triggers That Genuinely Matter",
        paragraphs: [
          "A handful of situations reliably justify cleaning, and most of them are things you can observe yourself by pulling a register cover and looking in with a flashlight. If any of the items below describe your home, an inspection is worth scheduling. If none of them do, the honest advice is usually to skip the cleaning and put your attention toward a better filter and regular filter changes instead.",
        ],
        bullets: [
          "A recent remodel, drywall sanding and construction dust end up in ducts unless the system was sealed off during the work",
          "Evidence of rodents or insects: droppings, nesting material, or sounds in the ductwork",
          "Substantial visible mold inside the ducts, confirmed up close rather than guessed at",
          "Visible puffs of dust from supply registers when the system starts up",
          "Shedding pets combined with allergy symptoms that track with the heat running",
          "An older home where, as far as anyone knows, the ducts have never been cleaned",
        ],
      },
      {
        h2: "What Inspection-First Looks Like",
        paragraphs: [
          "The industry's own trade association, NADCA, builds its standard around assessment before cleaning, and that is a fair test of any company you call. An inspection-first visit starts with looking: registers come off, a camera or mirror goes into the trunk lines, and the return side, which collects far more debris than the supply side, gets particular attention, along with the blower compartment and the coil. Sometimes the finding is heavy buildup. Sometimes it is normal household dust and no cleaning needed yet. A company that never reaches the second conclusion is not inspecting; it is selling.",
          "When cleaning is warranted, the method matters. Proper duct cleaning is source removal: the system is put under negative pressure with a large vacuum, and brushes or compressed-air tools agitate debris loose so the vacuum captures it, working through the entire system, trunk lines, branch runs, the blower, and the coil. A shop vacuum held at each register for a few minutes moves the visible dust and leaves the system essentially untouched.",
        ],
      },
      {
        h2: "Why Some New Jersey Homes Are the Exception",
        paragraphs: [
          "New Jersey's housing stock changes the math a little. Plenty of older homes here heat with steam or hot-water radiators and have no ducts at all, if that is your house, this whole question applies only to any separate AC ductwork in the attic. Homes that do have ducts often run them through humid basements, vented crawl spaces, or hot attics, and loosened joints pull in that unconditioned air, with its moisture and dust, every time the blower runs. Basements and crawl spaces are also where mice shelter in the cold months, and ductwork gives them a warm, attractive route. A duct system that has spent fifty years over a damp basement is a different proposition from a tight modern one.",
          "New Jersey's seasons add their own load: heavy spring pollen, humid summers that put condensation on AC coils and the ducts near them, and long heating months that keep air moving through the system. Even so, the EPA's as-needed advice still applies. The practical takeaway for a New Jersey homeowner is to pair any duct question with a look at the basement, attic, or crawl space the ducts pass through, sealing and insulating there often solve the problem the dust was hinting at.",
        ],
      },
      {
        h2: "What Duct Cleaning Won't Fix",
        paragraphs: [
          "A dusty house is the most common reason people call about duct cleaning, and it is the complaint cleaning is least likely to solve. Most household dust comes from fabrics, skin, pets, and air leaking in from outside, the ducts are a carrier at most, and the EPA notes that dirty ducts are only one of many possible sources of particles in a home. If dust is the complaint, a better filter, sealed duct joints, and a tighter crawl space usually accomplish more than cleaning alone.",
          "The same logic applies to the serious triggers. Mold cleaned out of a duct grows back unless the moisture source is corrected first. Rodent debris returns unless the entry points are closed. This is why a good assessment looks at causes, not just symptoms, cleaning is sometimes the right response, but it is rarely the whole response, and a trustworthy company will be clear about the difference.",
        ],
      },
    ],
    faqs: [
      { q: "Does the EPA recommend annual duct cleaning?", a: "No. The EPA advises cleaning as needed rather than on a routine schedule, and identifies three clear triggers: substantial visible mold, a rodent or insect infestation, or ducts clogged with excessive dust and debris." },
      { q: "How can I check my own ducts?", a: "Remove a supply register and a return grille and look inside with a flashlight. A thin gray film is normal. Thick mats of debris, droppings, nesting material, or visible growth are worth a professional inspection." },
      { q: "Will duct cleaning fix a dusty house?", a: "Usually not by itself. Most household dust comes from fabrics, skin, and outside air. Better filtration and sealing leaky basement or attic ducts often help more, though cleaning makes sense when the ducts themselves hold heavy debris." },
    ],
    related: ["air-duct-cleaning", "furnace-cleaning", "crawl-space-services"],
  },
];

export function getGuide(slug: string): GuideContent | undefined {
  return GUIDES_CONTENT.find((g) => g.slug === slug);
}
