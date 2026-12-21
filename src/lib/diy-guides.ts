export type GuideId = 'tires' | 'wipers' | 'filter';
export type DiyGuide = {
  id: GuideId;
  number: string;
  title: string;
  summary: string;
  time: string;
  difficulty: string;
  scope: string;
  tools: string[];
  before: string;
  steps: { title: string; detail: string }[];
  verify: string;
  stop: string;
  sources: { title: string; url: string }[];
};

// Authored checklists, not generated repair advice. Fitment always comes from the
// vehicle manual and the matching part instructions, never from the saved car name.
export const DIY_GUIDES: readonly DiyGuide[] = [
  {
    id: 'tires', number: '01', title: 'Check tire pressure',
    summary: 'A small check for the miles ahead.', time: '10–15 min', difficulty: 'Beginner',
    scope: 'General cold-pressure check for passenger vehicles. Use the pressures on your vehicle placard; front, rear and spare may differ.',
    tools: ['Tire-pressure gauge', 'Air pump, if adjustment is needed', 'Your vehicle’s tire-pressure placard'],
    before: 'Park safely, apply the parking brake and wait at least three hours after driving for a cold reading.',
    steps: [
      { title: 'Find your target pressure', detail: 'Read the label in the driver’s door opening or the owner’s manual. Do not use the maximum pressure printed on the tire sidewall.' },
      { title: 'Measure each tire', detail: 'Remove the valve cap. Press the gauge straight onto the valve for a reading; reseat it if air hisses. Note each reading, including the spare if fitted and accessible.' },
      { title: 'Adjust and recheck', detail: 'Add air in small amounts if low, or release a little through the valve if high. Measure again against that tire’s specified cold pressure. Refit the valve caps.' },
    ],
    verify: 'Recheck all readings against the placard. A warning light that persists needs investigation; follow your manual for TPMS procedures.',
    stop: 'A bulge, cut, exposed cord, rapid pressure loss or visibly flat tire needs professional help. Do not drive on a damaged or flat tire.',
    sources: [{ title: 'NHTSA · TireWise pressure guidance', url: 'https://www.nhtsa.gov/vehicle-safety/tires' }],
  },
  {
    id: 'wipers', number: '02', title: 'Replace wiper blades',
    summary: 'Bring the clear view back.', time: '15–20 min', difficulty: 'Beginner · fitment dependent',
    scope: 'General checklist for replaceable front blade assemblies. Adapter, length and service position vary. Not a motor, linkage or rubber-refill repair.',
    tools: ['Blades confirmed for your vehicle and arm connector', 'A folded towel', 'Matching blade installation instructions'],
    before: 'Park and switch the wipers off. Use your manual’s service position if required, then turn the ignition off before handling the arms.',
    steps: [
      { title: 'Match before removing', detail: 'Compare the new blade’s specified size and adapter with your vehicle’s fitment guide. Driver and passenger blades may differ. Follow the instructions supplied with that exact blade.' },
      { title: 'Protect the glass', detail: 'Work on one arm at a time. Place a folded towel over the glass beneath it and support the arm throughout. Never let a bare spring-loaded arm snap back onto the windshield.' },
      { title: 'Swap and secure', detail: 'Release the old blade and attach the new one using the matching connector instructions. Do not force a clip. Confirm the latch is secure with a gentle check, then lower the arm carefully. Repeat on the other side.' },
    ],
    verify: 'Remove the towel and any protective blade cover. With hands clear, wet the glass with washer fluid and test while parked. The blades must stay attached and clear your view.',
    stop: 'Stop if the adapter will not lock, an arm is bent, or a clip breaks. Get fitting help. Do not drive in rain if the blades cannot clear the windshield.',
    sources: [
      { title: 'Bosch · Connector-specific installation diagrams', url: 'https://www.boschautoparts.com/documents/647135/656897/ICON%20Wiper%20Blade%20Install%20Instructions.pdf/937c79d8-8871-93e8-74d7-ea8e9c4c9012' },
      { title: 'AAA · Car care guide, wiper replacement', url: 'https://assets.goaaa.com/image/upload/v1698431472/AAA_Guide_CarCare_final.pdf' },
    ],
  },
  {
    id: 'filter', number: '03', title: 'Check the cabin filter',
    summary: 'Get to know what’s behind the vents.', time: '15–25 min', difficulty: 'Beginner · access dependent',
    scope: 'Inspection only, for an easily accessible cabin filter. Location and removal differ by vehicle. This is not the engine air filter or an air-conditioning repair.',
    tools: ['Vehicle-specific cabin-filter access instructions', 'Flashlight', 'Gloves and a bag for loose debris'],
    before: 'Park, apply the parking brake and turn the ignition and cabin fan off. Find the correct access procedure in your manual or a matching filter installation sheet.',
    steps: [
      { title: 'Find the right access point', detail: 'Use the vehicle-specific instructions to open the filter cover. Do not assume it is behind the glovebox. Do not remove wiring, airbags or unfamiliar trim for this beginner check.' },
      { title: 'Note orientation and inspect', detail: 'Note the housing markings before sliding the filter out gently. Look for heavy debris, damage or moisture. Keep debris out of the blower. Do not wash or blow out a disposable filter.' },
      { title: 'Refit or arrange replacement', detail: 'Refit an undamaged, dry filter in the orientation specified for your vehicle. An UP arrow and an AIR FLOW arrow mean different things; do not guess the direction. Close all covers. If replacement is needed, confirm the exact part and its fitting instructions first.' },
    ],
    verify: 'With covers secure and hands clear, run the fan while parked. If airflow remains poor or an odor persists, arrange inspection; this check does not diagnose the HVAC system.',
    stop: 'Stop for stuck trim, wiring, mold, animal nesting, a wet filter or uncertain orientation. Avoid disturbing contamination and ask a technician for help.',
    sources: [
      { title: 'FRAM · Cabin-filter access and replacement overview', url: 'https://www.fram.com/vehicle-maintenance-center/post/how-to-change-cabin-air-filter' },
      { title: 'FRAM · Airflow arrows versus UP markings', url: 'https://www.fram.com/vehicle-maintenance-center/post/cabin-air-filter-air-flow-direction' },
    ],
  },
];
