// Product descriptions and specifications for the new site, keyed by Shopify handle.
// These replace the description parsed from Shopify on the product page. Shopify itself is not changed.
// Rule for this file: every fact comes from TSS's own product data or, for named third-party models,
// from the manufacturer's published literature. Anything not confirmed is left out, not guessed.
//
// Shape: l = lead sentence(s), f = [label, text] points, s = [spec, value] rows,
//        b = badge keys shown under the buy box (only where the claim is sourced), inc = what's included.

const EG = 'Engineer Grade';
const HIP = 'High Intensity Prismatic';

// ---------- rigid aluminum signs ----------
const sign = ({ legend, code, size, shape, sheet, colors, thick = '.080"', use }) => ({
  l: `${size} ${legend} sign${code ? ` (MUTCD ${code})` : ''} on ${thick ? thick + ' ' : ''}aluminum with ${sheet} reflective sheeting. ${use}`,
  f: [
    ['Sheeting', sheet === HIP ? 'High Intensity Prismatic, the brighter of our two grades, for roads where the sign has to read clearly at night.' : 'Engineer Grade, the standard reflective grade for lower-speed streets, lots and private property.'],
    ['Blank', `${thick ? thick + ' ' : ''}aluminum that will not rust.`],
    ['Mounting', 'Mounts to U-channel posts or to a rigid sign stand. Posts and hardware are sold separately.'],
    ['Custom signs', 'Our sign shop makes other sizes, legends and sheeting grades to order.']
  ],
  s: [['Legend', legend], code && ['MUTCD code', code], ['Size', size], shape && ['Shape', shape], ['Material', `${thick ? thick + ' ' : ''}aluminum`], ['Sheeting', sheet], ['Colors', colors]].filter(Boolean)
});

// ---------- barrier reflectors ----------
const reflector = ({ mount, size, color, sides }) => ({
  l: `${mount}-mount barrier reflector, ${size}, with ${color.toLowerCase()} ${HIP} sheeting on ${sides === 2 ? 'both faces' : 'one face'}. It marks the line of a concrete or water-filled barrier so drivers can follow it at night.`,
  f: [
    ['Placement', mount === 'Top' ? 'Sits on top of the barrier wall, above the traffic face.' : 'Fastens to the side of the barrier, facing traffic.'],
    ['Faces', sides === 2 ? 'Reflective on both faces, for barrier with traffic on each side.' : 'Reflective on one face, for barrier with traffic on one side.'],
    ['Color', 'White marks the right edge of travel and yellow marks the left edge, matching pavement edge lines.']
  ],
  s: [['Mount', `${mount} mount`], ['Size', size], ['Sheeting', HIP], ['Color', color], ['Reflective faces', sides === 2 ? 'Double-sided' : 'Single-sided']]
});
const SIDE = '3.5" W x 3.5" H', TOP = '6" W x 12" H';

// ---------- Type III barricades ----------
const type3 = (sheet, dir) => ({
  l: `Type III breakaway barricade with ${sheet} orange and white stripes sloping down to the ${dir.toLowerCase()}. Three reflective rails make it the barricade for road closures, detours and closed lanes.`,
  f: [
    ['Three rails', 'A Type III barricade carries three striped rails, the largest reflective area of the barricade types.'],
    ['Stripe direction', `Stripes slope down to the ${dir.toLowerCase()}, the side traffic should pass on. Order left and right to suit each side of the closure.`],
    ['Sheeting', sheet === HIP ? 'High Intensity Prismatic, the brighter grade.' : 'Engineer Grade, the standard grade.'],
    ['Built here', 'Assembled in our South Plainfield shop.']
  ],
  s: [['Type', 'Type III, three rails'], ['Design', 'Breakaway'], ['Sheeting', sheet], ['Stripes', `Orange and white, sloping down to the ${dir.toLowerCase()}`]]
});

// ---------- A-frame rails ----------
const rail = (sheet) => ({
  l: `6-foot plastic rail for A-frame barricades, striped orange and white on both faces in ${sheet} sheeting. Set it across two A-frame end legs to close a sidewalk, lane edge or work area.`,
  f: [
    ['Both faces striped', 'Reads the same from either direction.'],
    ['Stripe direction', 'Choose stripes sloping left or right.'],
    ['Complete barricade', 'One rail and two A-frame end legs make one barricade. Legs are sold separately.']
  ],
  s: [['Length', '6 ft'], ['Rail size', '2" W x 10.5" H'], ['Material', 'Plastic'], ['Sheeting', `${sheet}, double-faced`], ['Stripes', 'Orange and white, left or right']]
});

// ---------- traffic drums ----------
const drum = ({ stripe, sheet, ring }) => ({
  l: `Orange traffic drum with ${stripe} ${sheet} reflective stripes${ring ? ', supplied with one tire ring for ballast' : ', sold without a tire ring'}. Drums give drivers a larger, more visible target than cones for tapers, lane shifts and long-term work zones.`,
  f: [
    ['Stripes', `${stripe} orange and white bands in ${sheet} sheeting.`],
    ['Ballast', ring ? 'One tire ring is included with each drum and holds it in place.' : 'No tire ring is included. Add our 25 lb tire ring to hold the drum in place.']
  ],
  s: [['Stripe width', stripe], ['Sheeting', sheet], ['Tire ring', ring ? 'One included per drum' : 'Not included'], ['Color', 'Orange']],
  inc: ring ? ['One tire ring per drum'] : []
});

// ---------- CrashGard (PSS) ----------
const CG_SPECS = [['Barrel', '36" diameter x 48" high'], ['Sand ballast', '200, 400, 700 or 1,400 lb with the insert; 2,100 lb without'], ['Fill marks', '200, 400, 700, 1,400 and 2,100 lb, molded on the barrel'], ['Crash testing', 'MASH Test Level 3, as a non-redirective, gating crash cushion (manufacturer)']];

export const COPY = {
  // ===== Signs =====
  'sign-30x30-silver-red-hi-intensity-prismatic-080-alum-do-not-enter-sign': sign({ legend: 'DO NOT ENTER', code: 'R5-1', size: '30" x 30"', shape: 'Square', sheet: HIP, colors: 'Red and white', use: 'Posted where drivers must not enter a one-way road, ramp or exit.' }),
  'sign-36x12-black-silver-hi-intensity-prismatic-080-alum-one-way-left': sign({ legend: 'ONE WAY, left arrow', code: 'R6-1', size: '36" x 12"', shape: 'Horizontal rectangle', sheet: HIP, colors: 'Black and white', use: 'Shows the direction of travel on a one-way street. This one points left.' }),
  'sign-36x12-black-silver-hi-intensity-prismatic-080-alum-one-way-right': sign({ legend: 'ONE WAY, right arrow', code: 'R6-1', size: '36" x 12"', shape: 'Horizontal rectangle', sheet: HIP, colors: 'Black and white', use: 'Shows the direction of travel on a one-way street. This one points right.' }),
  'sign-12x18-green-blue-white-engineer-grade-063-aluminum-r7-8-reserved-parking-w-handicap-symbol': sign({ legend: 'RESERVED PARKING with accessibility symbol', code: 'R7-8', size: '12" x 18"', shape: 'Vertical rectangle', sheet: EG, colors: 'Green, blue and white', thick: '', use: 'Marks an accessible parking space in a lot or along a curb.' }),
  'sign-30x30-silver-red-hi-intensity-prismatic-080-alum-yield-sign': sign({ legend: 'YIELD', code: 'R1-2', size: '30" x 30"', shape: 'Triangle', sheet: HIP, colors: 'Red and white', use: 'Posted where drivers must give way to cross traffic or pedestrians.' }),
  'sign-30x30-white-red-engineer-grade-prismatic-080-alum-stop-sign': sign({ legend: 'STOP', code: 'R1-1', size: '30" x 30"', shape: 'Octagon', sheet: EG, colors: 'Red and white', use: 'A full-size stop sign for parking lots, private roads and lower-speed streets.' }),
  'sign-30x30-silver-red-hi-intensity-prismatic-080-alum-stop-sign': sign({ legend: 'STOP', code: 'R1-1', size: '30" x 30"', shape: 'Octagon', sheet: HIP, colors: 'Red and white', use: 'A full-size stop sign in the brighter sheeting grade, for public streets and intersections.' }),
  'sign-36x36-silver-red-hi-intensity-prismatic-080-alum-stop-sign': sign({ legend: 'STOP', code: 'R1-1', size: '36" x 36"', shape: 'Octagon', sheet: HIP, colors: 'Red and white', use: 'The larger stop sign, for wider or faster approaches where a 30" sign is too small.' }),
  'sign-8x10-white-green-green-white-non-reflective-bike-lane': {
    l: '8" x 10" BIKE LANE sign on aluminum with non-reflective white and green sheeting. A small marker for paths, campuses and private property where a full-size road sign is not needed.',
    f: [['Finish', 'Non-reflective. For night-time road use, ask our sign shop about a reflective version.'], ['Blank', 'Aluminum that will not rust.'], ['Custom signs', 'Other sizes and legends are made to order.']],
    s: [['Legend', 'BIKE LANE'], ['Size', '8" x 10"'], ['Material', 'Aluminum'], ['Sheeting', 'Non-reflective'], ['Colors', 'White and green']]
  },
  'irs-stop-for-pedestrians-complete-unit-double-faced-fluorescent-yellow-green-panels-36lb-base': {
    l: 'In-street STOP FOR PEDESTRIANS crosswalk sign, complete with its 36 lb portable base. It stands on the centerline at a crosswalk and reminds drivers in both directions to stop for people crossing.',
    f: [['Double-faced', 'Fluorescent yellow-green panels on both faces, read by traffic from each direction.'], ['Portable base', 'A 36 lb base holds the sign without anchoring, so it can be set out and taken in daily.'], ['Complete unit', 'Sign panel and base are supplied together.']],
    s: [['Legend', 'Stop for pedestrians'], ['Panels', 'Double-faced, fluorescent yellow-green'], ['Base', '36 lb, portable'], ['Supplied as', 'Complete unit with base']],
    inc: ['Sign unit', '36 lb base']
  },

  // ===== Cones =====
  'cone18inchparent': {
    l: '18" traffic cones with a 3 lb base, in nine colors, plain or with a reflective collar. A compact cone for parking lots, indoor floors, athletic fields and daytime marking on low-speed sites.',
    f: [['Size', '18" tall with a 3 lb base. Light to carry and easy to stack.'], ['Nine colors', 'Orange, lime, dark green, navy blue, pink, red, sky blue, white and yellow, for color-coding areas or matching your brand.'], ['Plain or reflective', 'Order non-reflective for daytime use or reflective for low light.'], ['Your name on it', 'We stencil company names and logos in our shop.']],
    s: [['Height', '18"'], ['Weight', '3 lb'], ['Colors', 'Orange, Lime, Dark Green, Navy Blue, Pink, Red, Sky Blue, White, Yellow'], ['Style', 'Non-reflective or reflective']]
  },
  'cone28inch': {
    l: '28" traffic cones, the standard size for road work, in 7 lb or 10 lb weights, wide or slim body, plain or reflective. Use them for lane closures, tapers and work zones, or in color for events, schools and facilities.',
    f: [['Weights', '7 lb for general use. 10 lb where passing traffic or wind would move a lighter cone.'], ['Body styles', 'Wide body is the standard cone. Slim body takes less room on the truck and in a stack.'], ['Colors', 'Orange is offered in every weight and body style. Lime, dark green, navy blue, pink, red, sky blue, white and yellow are offered in the 7 lb wide body.'], ['Plain or reflective', 'Reflective cones are for night work and low light. Slim body cones are reflective only.'], ['Your name on it', 'We stencil company names and logos in our shop.']],
    s: [['Height', '28"'], ['Weights', '7 lb or 10 lb'], ['Body', 'Wide body or slim body'], ['Colors', 'Orange in all versions; eight more colors in 7 lb wide body'], ['Style', 'Plain or reflective']]
  },
  'cone36inch': {
    l: '36" wide-body traffic cones in 10 lb or 15 lb weights, orange or lime, plain or reflective. The tall cone for highways and high-speed approaches, where drivers need to see the taper from farther back.',
    f: [['Height', '36" tall, for more visibility at speed than a 28" cone.'], ['Weights', '10 lb, or 15 lb for the most resistance to wind and passing trucks.'], ['Plain or reflective', 'Reflective cones are for night work and low light.'], ['Your name on it', 'We stencil company names and logos in our shop.']],
    s: [['Height', '36"'], ['Weights', '10 lb or 15 lb'], ['Body', 'Wide body'], ['Colors', 'Orange, Lime'], ['Style', 'Plain or reflective']]
  },
  'conebars6-10ft': {
    l: 'Adjustable cone bars that telescope from 6 to 10 feet and hook over the tops of two traffic cones. They turn a row of cones into a continuous visual barrier for walkways, queues and work areas.',
    f: [['Adjustable length', 'Slides and locks anywhere from 6 ft to 10 ft.'], ['Fits on cones', 'A loop at each end drops over a standard cone top. No tools.'], ['Four color patterns', 'Orange/white, blue/white, red/white and yellow/black.'], ['Not a crash barrier', 'A cone bar guides people. It does not stop vehicles.']],
    s: [['Length', 'Adjustable, 6 ft to 10 ft'], ['Ends', 'Loops that fit over cone tops'], ['Material', 'Plastic'], ['Colors', 'Orange/White, Blue/White, Red/White, Yellow/Black']]
  },
  'cone-weight-8lb-for-28-36-wide-body-cones': {
    l: '8 lb rubber cone weight that drops over a 28" or 36" wide-body cone and sits on the base. It adds ballast so cones stay put in wind and beside fast traffic.',
    f: [['Fit', 'Made for 28" and 36" wide-body cones.'], ['Use', 'Slides down over the cone. No tools or fasteners.']],
    s: [['Weight', '8 lb'], ['Material', 'Black rubber'], ['Fits', '28" and 36" wide-body cones']]
  },

  // ===== Delineators and drums =====
  'delineator-42-tall-orange-with-2-3-white-reflective-bands-knob-top-no-bases': {
    l: '42" orange delineator post with two 3" white reflective bands and a knob top. A slim channelizer for lane lines, parking lots and pedestrian routes where a cone or drum takes too much room. Base sold separately.',
    f: [['Knob top', 'Gives a hand grip for carrying and a place to tie off caution tape or chain.'], ['Visibility', 'Two 3" white reflective bands on an orange post.'], ['Base', 'Sold without a base. Pair it with our 12 lb octagon base.']],
    s: [['Height', '42"'], ['Color', 'Orange'], ['Reflective bands', 'Two 3" white bands'], ['Top', 'Knob top'], ['Base', 'Not included']]
  },
  'delineator-42-tall-orange-with-2-3-white-reflective-bands-ring-top-no-bases': {
    l: '42" orange delineator post with two 3" white reflective bands and a ring top. A slim channelizer for lane lines, parking lots and pedestrian routes where a cone or drum takes too much room. Base sold separately.',
    f: [['Ring top', 'A built-in ring for carrying and for running rope or tape between posts.'], ['Visibility', 'Two 3" white reflective bands on an orange post.'], ['Base', 'Sold without a base. Pair it with our 12 lb octagon base.']],
    s: [['Height', '42"'], ['Color', 'Orange'], ['Reflective bands', 'Two 3" white bands'], ['Top', 'Ring top'], ['Base', 'Not included']]
  },
  'delineator-base-12lb-black-octagon': {
    l: '12 lb black rubber octagon base for 42" delineator posts. It keeps the post upright in normal job-site conditions and is light enough to carry several at once.',
    f: [['Fit', 'Takes our knob-top and ring-top delineator posts.'], ['Shape', 'Octagon, so bases stack flat and do not roll.']],
    s: [['Weight', '12 lb'], ['Material', 'Black rubber'], ['Shape', 'Octagon'], ['Fits', '42" delineator posts']]
  },
  'traffic-drum-4-4-engineer-grade-reflective-stripes-no-tire-ring': drum({ stripe: '4"', sheet: EG, ring: false }),
  'traffic-drum-4-4-engineer-grade-reflective-stripes-w-tire-ring': drum({ stripe: '4"', sheet: EG, ring: true }),
  'traffic-drum-4-6-hi-intensity-reflective-stripes-w-tire-ring': drum({ stripe: '6"', sheet: HIP, ring: true }),
  'tire-ring-for-drums-25lbs': {
    l: '25 lb tire ring that drops over a traffic drum and rests on its base as ballast. It keeps the drum where you set it in wind and beside passing traffic.',
    f: [['Use', 'One ring per drum.'], ['Replacement', 'Order extras for drums bought without a ring or to replace lost ones.']],
    s: [['Weight', '25 lb'], ['Fits', 'Traffic drums']]
  },

  // ===== Barricades =====
  'type-iii-breakaway-barricade-engineer-grade-left-stripes': type3(EG, 'Left'),
  'type-iii-breakaway-barricade-engineer-grade-right-stripes': type3(EG, 'Right'),
  'type-iii-breakaway-barricade-hi-intensity-left-stripes': type3(HIP, 'Left'),
  'type-iii-breakaway-barricade-hi-intensity-right-stripes': type3(HIP, 'Right'),
  'a-frame-plastic-rail-2w-x-10-5h-x-6ft-double-faced-left-right-engineer-grade-orange-white-stripes': rail(EG),
  'a-frame-plastic-rail-2w-x-10-5h-x-6ft-double-faced-left-right-hi-intensity-orange-white-stripes': rail(HIP),
  'a-frame-leg-end-white-blank': {
    l: 'White end leg for A-frame barricades. Two legs hold one rail, so order two for every barricade you are building or repairing.',
    f: [['Quantity', 'Two legs are needed per barricade.'], ['Rails', 'Takes our 6 ft plastic A-frame rails, sold separately.']],
    s: [['Color', 'White, blank'], ['Needed per barricade', 'Two'], ['Rail', 'Sold separately']]
  },
  'urbanitebarricade': {
    l: 'The Urbanite Wall is a 6-foot plastic pedestrian barricade that weighs 23 lb, so one person can carry and set it. Sections link end to end to fence off sidewalks, work areas, queues and event routes.',
    f: [['One-person setup', '72" long, 38" high and 23 lb.'], ['Wind and sightlines', 'Ten molded-in vertical windows reduce wind load and stiffen the panel.'], ['Lights', 'Two locations for barricade lights.'], ['Storage', 'Four molded-in stacking lugs keep a stack together on the truck.'], ['Material', 'UV-stabilized polyethylene, in orange or white.']],
    s: [['Length', '72"'], ['Height', '38"'], ['Width', '3"'], ['Weight', '23 lb'], ['Material', 'UV-stabilized polyethylene'], ['Colors', 'Orange, White'], ['Crash testing', 'MASH tested, eligible as a TL-3 longitudinal channelizing device (manufacturer)']],
    b: ['MASH']
  },
  'pedgate': {
    l: '8.5-foot steel pedestrian crowd control gate that weighs 38 lb. Gates hook together into a continuous line for event perimeters, queues, sidewalk closures and site entrances.',
    f: [['Size', '8.5 ft long and 38 lb, so one person can move and set it.'], ['Interlocking', 'Each gate connects to the next to form a continuous run.'], ['Two finishes', 'Galvanized steel or orange.']],
    s: [['Length', '8.5 ft'], ['Weight', '38 lb'], ['Frame', 'Steel'], ['Finish', 'Galvanized or Orange'], ['Connection', 'Interlocking']]
  },

  // ===== Water-filled barriers and parts =====
  'waterbarriertss590rparent': {
    l: 'WATERCADE is a 5-foot water-filled barrier that one person can place empty at 50 lb and that weighs up to 650 lb once filled. Sections pin together in straight runs or turns to separate work areas, close roads and line event routes.',
    f: [['Light to place, heavy in use', '50 lb empty. Up to 650 lb filled with water.'], ['Turns where you need it', 'The included pin lets each section turn up to 90 degrees from the next.'], ['Ready to fill', 'One filler cap and one drain plug come with every section.'], ['Two colors', 'Orange or white. Alternate them for contrast.'], ['Your name on it', 'We add company names and logos.']],
    s: [['Length', '5 ft'], ['Height', '36"'], ['Weight empty', '50 lb'], ['Weight filled', 'Up to 650 lb'], ['Connection', 'Pin, turns up to 90 degrees'], ['Colors', 'Orange, White']],
    inc: ['Connecting pin', 'Filler cap', 'Drain plug']
  },
  'tss-890-low-profile-water-barrier-with-pin-cap-plug-orange-d-f-hip-stripes': {
    l: 'Low-profile water-filled barrier, 96" long, for marking closed pavement on airfields and other sites where a tall barrier would be in the way. It weighs 25 lb empty and 232 lb filled, and comes with its pin, cap and plug.',
    f: [['Low profile', 'Sits low to the ground, 96" long and 10" wide.'], ['Light to place', '25 lb empty. 232 lb filled with water.'], ['Turns', 'The pin lets sections turn up to 90 degrees from each other.'], ['Striping', `Orange with ${HIP} stripes on both faces.`]],
    s: [['Length', '96"'], ['Width', '10"'], ['Weight empty', '25 lb'], ['Weight filled', '232 lb'], ['Connection', 'Pin, turns up to 90 degrees'], ['Color', `Orange with double-faced ${HIP} stripes`]],
    inc: ['Pin', 'Filler cap', 'Drain plug']
  },
  'waterbarrierpin': {
    l: 'Connecting pin for WATERCADE 5-foot water-filled barriers. It drops through the ends of two sections to lock them together, in a straight line or at an angle.',
    f: [['Use', 'One pin joins two sections. One pin is included with each new barrier.'], ['Colors', 'White or orange, to match your barriers.']],
    s: [['Fits', 'WATERCADE water-filled barrier'], ['Material', 'Plastic'], ['Colors', 'White, Orange']]
  },
  'tss-water-barrier-drain-plug-with-gasket-for-tss-590-tss-890': {
    l: 'Replacement drain plug with gasket for the WATERCADE barrier and the low-profile airport barrier. Every new barrier ships with one; order these as spares.',
    f: [['Fits', 'WATERCADE (TSS-590) and the low-profile airport barrier (TSS-890).'], ['Gasket', 'Supplied with its gasket.']],
    s: [['Part', 'Drain plug with gasket'], ['Fits', 'TSS-590 and TSS-890 barriers'], ['Sold', 'Individually']]
  },
  'tss-water-barrier-filler-cap-for-tss-590-tss-890': {
    l: 'Replacement filler cap for the WATERCADE barrier and the low-profile airport barrier. Every new barrier ships with one; order these as spares.',
    f: [['Fits', 'WATERCADE (TSS-590) and the low-profile airport barrier (TSS-890).']],
    s: [['Part', 'Filler cap'], ['Fits', 'TSS-590 and TSS-890 barriers'], ['Sold', 'Individually']]
  },

  // ===== Crash cushions =====
  'crashgard-sand-barrel-with-lid-insert-200-400-700-1400lb-empty-no-sand': {
    l: 'CrashGard sand barrel, complete with lid and insert and sold empty. Filled with sand and set in an array, the barrels form a crash cushion in front of a fixed hazard such as a barrier end, bridge pier or gore.',
    f: [['One barrel, five weights', 'With the insert it is filled to 200, 400, 700 or 1,400 lb. Without the insert it holds 2,100 lb.'], ['Fill marks', 'The weights are marked on the barrel, so crews fill to the line.'], ['Sold empty', 'Sand is not included.'], ['How it works', 'A non-redirective, gating crash cushion: the array slows a vehicle that hits it head-on. It does not steer a vehicle along its side.']],
    s: CG_SPECS,
    inc: ['Barrel', 'Lid', 'Insert'], b: ['MASH']
  },
  'crashgard-sand-drum-barrell-only': {
    l: 'CrashGard sand barrel only, without lid or insert. Order it to replace a barrel damaged in an impact, or for 2,100 lb positions that need no insert.',
    f: [['Not included', 'Lid and insert are sold separately.'], ['Capacity', 'Holds up to 2,100 lb of sand without an insert.']],
    s: [['Part', 'Barrel only'], CG_SPECS[0], ['Maximum ballast', '2,100 lb of sand'], ['Lid and insert', 'Not included']]
  },
  'crashgard-sand-drum-insert-only': {
    l: 'CrashGard insert only. It sits on the ledge inside the barrel and sets the sand at the right height for 200, 400, 700 and 1,400 lb positions.',
    f: [['Not included', 'Barrel and lid are sold separately.'], ['When it is needed', 'Required for 200, 400, 700 and 1,400 lb barrels. Not used at 2,100 lb.']],
    s: [['Part', 'Insert only'], ['Used for', '200, 400, 700 and 1,400 lb fills'], ['Barrel and lid', 'Not included']]
  },
  'crashgard-sand-drum-lid-only': {
    l: 'CrashGard lid only. It closes the top of the barrel and keeps the sand dry.',
    f: [['Not included', 'Barrel and insert are sold separately.']],
    s: [['Part', 'Lid only'], ['Fits', 'CrashGard sand barrel'], ['Barrel and insert', 'Not included']]
  },

  // ===== Sign stands, posts and accessories =====
  'windmaster-4818k-2-sign-stand-with-2-rigid-brackets': {
    l: 'WindMaster 4818K sign stand supplied with two rigid sign brackets. A dual-spring stand that holds the sign 18" off the ground and lets it flex in wind and truck wash without tipping.',
    f: [['Dual springs', 'Two springs let the sign lean with a gust and come back upright.'], ['Signs it holds', 'Rigid signs with the brackets supplied. Roll-up signs with a roll-up bracket, sold separately.'], ['Sign height', '18" from the ground to the bottom of the sign.'], ['Folds for the truck', 'Legs fold in for transport and storage.']],
    s: [['Model', 'WindMaster 4818K with two rigid brackets'], ['Springs', 'Two'], ['Ground to sign', '18"'], ['Deployed height', '86" to the top of a 48" sign'], ['Brackets included', 'Two rigid sign brackets']],
    inc: ['Two rigid sign brackets']
  },
  'zephyr-rubber-base-sign-stand-with-standard-latch-bracket': {
    l: 'Zephyr rubber base sign stand with the standard latch bracket, for 36" and 48" roll-up signs. The 38 lb base lies flat, with no legs to trip over or spread into the lane, which suits city streets and utility work.',
    f: [['Weighted base', 'A steel plate molded into a 38 lb recycled rubber base keeps the stand from tipping or walking in wind.'], ['Latch bracket', 'Holds a roll-up sign by its plastic corner pocket.'], ['Sign height', '12" from the ground to the bottom of the sign.'], ['Carries and stacks', 'Two molded-in handles, a mast that folds flat, and stacking lugs in the base.']],
    s: [['Base weight', '38 lb'], ['Base', 'Steel plate molded into recycled rubber'], ['Stored size', '28" x 17.5" x 4"'], ['Sign sizes', '36" and 48" roll-up signs'], ['Bracket', 'Standard latch bracket'], ['Ground to sign', '12"']]
  },
  'heavy-duty-tripod-sign-stand-for-rigid-signs-orange': {
    l: 'Heavy-duty orange tripod stand for rigid signs. It carries a rigid sign at the roadside for work zones, detours and incident scenes.',
    f: [['For rigid signs', 'Made for rigid signs. Use a K-stand, L-stand or Zephyr for roll-up signs.'], ['Color', 'Orange, so the stand itself is easy to see.']],
    s: [['Type', 'Tripod stand'], ['Signs', 'Rigid signs'], ['Color', 'Orange']]
  },
  'k-stand-for-roll-up-signs-univeral-clamp-bracket': {
    l: 'K-stand sign stand for roll-up signs, with a universal clamp bracket that grips the sign\'s cross rib.',
    f: [['Bracket', 'Universal clamp bracket for roll-up signs.'], ['Use', 'For temporary warning signs at work zones, utility jobs and incident scenes.']],
    s: [['Type', 'K-stand'], ['Signs', 'Roll-up signs'], ['Bracket', 'Universal clamp']]
  },
  'l-stand-for-roll-up-signs-no-springs-universal-clamp-bracket': {
    l: 'L-stand sign stand for roll-up signs, with a universal clamp bracket and no springs. A simple, low-cost stand for calm conditions and short-duration work.',
    f: [['Bracket', 'Universal clamp bracket for roll-up signs.'], ['No springs', 'For windy sites or fast traffic, choose a spring stand such as the WindMaster.']],
    s: [['Type', 'L-stand'], ['Signs', 'Roll-up signs'], ['Bracket', 'Universal clamp'], ['Springs', 'None']]
  },
  'rollupcarrycase': {
    l: 'Carry case for 36" or 48" roll-up signs. It keeps rolled signs clean and together on the truck, and holds up to two reflective signs or three mesh signs.',
    f: [['Capacity', 'Up to two reflective signs or three non-reflective mesh signs, depending on thickness.'], ['Build', 'Heavy-duty vinyl with a hook-and-loop closure and webbing handles.'], ['Two sizes', 'One for 36" signs and one for 48" signs.']],
    s: [['Sizes', 'For 36" or 48" roll-up signs'], ['Holds', 'Up to 2 reflective or 3 mesh signs'], ['Material', 'Vinyl'], ['Closure', 'Hook and loop']]
  },
  'green-u-channel-posts': {
    l: 'Steel U-channel sign posts in 8, 10 and 12 foot lengths, green or galvanized. The standard post for traffic, parking and street-name signs, punched along its length so a sign can be bolted at any height.',
    f: [['Lengths', '8 ft, 10 ft or 12 ft.'], ['Finishes', 'Green or galvanized.'], ['Pre-punched', 'Holes run the length of the post for sign bolts.'], ['Breakaway option', 'Pair with our breakaway posts where a yielding installation is called for.']],
    s: [['Profile', 'U-channel'], ['Material', 'Steel'], ['Lengths', '8 ft, 10 ft, 12 ft'], ['Finish', 'Green or Galvanized']]
  },
  'u-channel-breakaway-posts': {
    l: 'Breakaway base posts for U-channel sign posts, green or galvanized. The base post is driven into the ground and the sign post bolts to it, so the sign gives way at the joint if a vehicle hits it.',
    f: [['Finishes', 'Green or galvanized, to match the sign post.'], ['Repairs', 'After a hit, a new sign post bolts to the base still in the ground.']],
    s: [['Type', 'Breakaway base post'], ['Fits', 'U-channel sign posts'], ['Finish', 'Galvanized or Green']]
  },
  'sandbagparent': {
    l: 'Empty sand bags for ballasting sign stands, barricades and temporary fence feet. Fill them on site and lay them over the legs or base.',
    f: [['Sold empty', 'Sand is not included.'], ['Three versions', 'Orange, white, or black heavy duty.']],
    s: [['Supplied', 'Empty'], ['Colors', 'Black Heavy Duty, Orange, White']]
  },

  // ===== Reflectors =====
  'side-mount-barrier-reflector-3-5w-x-3-5h-hi-intensity-white-yellow-double-sided': reflector({ mount: 'Side', size: SIDE, color: 'White on one face and yellow on the other', sides: 2 }),
  'side-mount-barrier-reflector-3-5w-x-3-5h-hi-intensity-yellow-single-sided': reflector({ mount: 'Side', size: SIDE, color: 'Yellow', sides: 1 }),
  'side-mount-barrier-reflector-3-5w-x-3-5h-hi-intensity-white-double-sided': reflector({ mount: 'Side', size: SIDE, color: 'White', sides: 2 }),
  'side-mount-barrier-reflector-3-5w-x-3-5h-hi-intensity-white-single-sided': reflector({ mount: 'Side', size: SIDE, color: 'White', sides: 1 }),
  'side-mount-barrier-reflector-3-5w-x-3-5h-hi-intensity-yellow-double-sided': reflector({ mount: 'Side', size: SIDE, color: 'Yellow', sides: 2 }),
  'top-mount-barrier-reflector-6w-x-12h-hi-intensity-yellow-single-sided': reflector({ mount: 'Top', size: TOP, color: 'Yellow', sides: 1 }),
  'top-mount-barrier-reflector-6w-x-12h-hi-intensity-white-yellow-double-sided': reflector({ mount: 'Top', size: TOP, color: 'White on one face and yellow on the other', sides: 2 }),
  'top-mount-barrier-reflector-6w-x-12h-hi-intensity-white-double-sided': reflector({ mount: 'Top', size: TOP, color: 'White', sides: 2 }),
  'top-mount-barrier-reflector-6w-x-12h-hi-intensity-white-single-sided': reflector({ mount: 'Top', size: TOP, color: 'White', sides: 1 }),
  'top-mount-barrier-reflector-6w-x-12h-hi-intensity-yellow-double-sided': reflector({ mount: 'Top', size: TOP, color: 'Yellow', sides: 2 }),

  // ===== Lights =====
  'typea-c2006': {
    l: 'Model 2006 barricade light with a 3-way switch: off, Type A flashing, or Type C steady burn. It bolts to barricades, drums and barriers to mark a work zone or closure at night, with an amber or red lens.',
    f: [['Two modes', 'Type A flashing warns of a hazard. Type C steady burn marks the edge of the travel path.'], ['Power', 'Runs on D-cell batteries, not included.'], ['Lens', 'Amber for road work. Red where a red light is specified.'], ['Mounting', 'Supplied with mounting hardware.']],
    s: [['Model', '2006'], ['Light type', 'Type A flashing and Type C steady burn'], ['Switch', '3-way: off, flash, steady'], ['Power', 'D-cell batteries, not included'], ['Lens', 'Amber or Red']],
    inc: ['Mounting hardware']
  },
  'typea-c2006solar': {
    l: 'Solar version of the Model 2006 barricade light, with a 3-way switch: off, Type A flashing, or Type C steady burn. A built-in solar panel keeps it running longer between service visits on long-term closures.',
    f: [['Two modes', 'Type A flashing warns of a hazard. Type C steady burn marks the edge of the travel path.'], ['Solar', 'A built-in solar panel charges during the day.'], ['Lens', 'Amber or red.'], ['Mounting', 'Supplied with mounting hardware.']],
    s: [['Model', '2006 Solar'], ['Light type', 'Type A flashing and Type C steady burn'], ['Switch', '3-way: off, flash, steady'], ['Power', 'Solar; batteries not included'], ['Lens', 'Amber or Red']],
    inc: ['Mounting hardware']
  },
  'airport-flashing-light-630-red-360-degree-lens-3-way-switch-no-batteries-6v': {
    l: 'Model 630 red light with a 360-degree lens and a 3-way switch: off, flashing or steady. It marks closed pavement, barricades and obstructions so they are seen from every direction. Runs on a 6V battery, not included.',
    f: [['360-degree lens', 'Visible from all sides, not only head-on.'], ['Three settings', 'Off, flashing or steady-on.'], ['Power', '6V battery, not included.']],
    s: [['Model', '630'], ['Lens', 'Red, 360 degrees'], ['Switch', '3-way: off, flash, steady'], ['Power', '6V battery, not included']]
  },
  'airport-flashing-light-630-red-solar-360-degree-lens-3-way-switch-rechargeable-battery-included': {
    l: 'Solar Model 630 red light with a 360-degree lens and a 3-way switch: off, flashing or steady. The built-in panel recharges the included battery by day, so the light runs at night without battery changes.',
    f: [['360-degree lens', 'Visible from all sides, not only head-on.'], ['Solar', 'Built-in panel with a rechargeable battery, included.'], ['Three settings', 'Off, flashing or steady-on.']],
    s: [['Model', '630 Solar'], ['Lens', 'Red, 360 degrees'], ['Switch', '3-way: off, flash, steady'], ['Power', 'Solar with rechargeable battery, included']],
    inc: ['Rechargeable battery']
  },
  'red-led-baton-3-way-light-with-audible-siren-uses-3-aa-batteries-not-included': {
    l: 'Red LED traffic baton with three settings: flashing, steady-on and an audible siren. A handheld light for flaggers, parking attendants and event staff directing vehicles in low light.',
    f: [['Three settings', 'Flash, steady-on, and siren.'], ['Power', 'Three AA batteries, not included.']],
    s: [['Light', 'Red LED'], ['Settings', 'Flash, steady-on, siren'], ['Power', '3 AA batteries, not included']]
  },
  '30-minute-road-flares-with-wire-stand-case-of-36': {
    l: 'Case of 36 road flares, each burning for 30 minutes, with wire stands. Set them upstream of a crash, breakdown or lane blockage to warn approaching drivers at night and in poor visibility.',
    f: [['Burn time', '30 minutes per flare.'], ['Wire stand', 'Holds the flare up off the pavement.'], ['Case quantity', '36 flares per case.']],
    s: [['Burn time', '30 minutes each'], ['Stand', 'Wire stand'], ['Quantity', 'Case of 36']]
  },

  // ===== Safety gear =====
  'class3safetyvest': {
    l: 'ANSI/ISEA Class 3 reflective safety vest in lime or orange, sizes Medium to 7XL. Class 3 is the highest-visibility class, for flaggers and crews working beside traffic.',
    f: [['Class 3', 'The class called for when workers are close to higher-speed traffic or working in low light.'], ['Reflective striping', '2" silver reflective striping, front and back.'], ['Sizes', 'Medium through 7XL.'], ['Colors', 'Lime or orange.']],
    s: [['Class', 'ANSI/ISEA Class 3'], ['Colors', 'Lime, Orange'], ['Sizes', 'Medium to 7XL'], ['Reflective striping', '2" silver']],
    b: ['ANSI Class 3']
  },
  'bomberjacketparent': {
    l: 'Class 3 high-visibility bomber jacket with a water-resistant shell and quilted lining, sizes Medium to 5XL. It keeps a crew warm and visible through cold shifts beside traffic.',
    f: [['Class 3', 'ANSI Class 3 with reflective striping all the way around.'], ['Weather', 'Water-resistant outer shell with a quilted lining.'], ['Wind', 'Storm flap, zipper front and elastic cuffs.'], ['Sizes', 'Medium through 5XL.']],
    s: [['Class', 'ANSI Class 3'], ['Colors', 'Hi-vis orange and lime'], ['Shell', 'Water-resistant'], ['Lining', 'Quilted'], ['Sizes', 'Medium to 5XL']],
    b: ['ANSI Class 3']
  },
  'parkajacket': {
    l: 'ANSI/ISEA Class 3 high-visibility parka with a waterproof shell and thermal lining, sizes Medium to 5XL. The winter coat for road, utility and construction crews working outside in bad weather.',
    f: [['Class 3', '2" reflective tape on the front, back, arms and shoulders.'], ['Weather', 'Waterproof, windproof shell with sealed seams.'], ['Warmth', 'Thermal-lined interior.'], ['Sizes', 'Medium through 5XL.']],
    s: [['Class', 'ANSI/ISEA Class 3'], ['Colors', 'Hi-vis orange and lime'], ['Shell', 'Waterproof, sealed seams'], ['Lining', 'Thermal'], ['Reflective tape', '2"'], ['Sizes', 'Medium to 5XL']],
    b: ['ANSI Class 3']
  },
  'hardhatparent': {
    l: 'Hard hat with a ratchet suspension and straps, in eight colors. The ratchet adjusts the fit with one hand, and the colors let you tell trades, visitors and supervisors apart on site.',
    f: [['Ratchet fit', 'Turn the ratchet to size the hat. It holds its setting through the shift.'], ['Eight colors', 'Orange, white, red, blue, green, lime, pink and yellow.'], ['Your name on it', 'We add company names and logos.']],
    s: [['Suspension', 'Ratchet, with straps'], ['Colors', 'Orange, White, Red, Blue, Green, Lime, Pink, Yellow']]
  },
  'flags': {
    l: 'Warning flag on a staff, in mesh or nylon, 18" or 24" square. For flagging traffic, marking oversize loads and adding attention to signs and equipment.',
    f: [['Materials', 'Mesh lets wind pass through. Nylon is a solid flag.'], ['Sizes', '18" x 18" or 24" x 24".'], ['Ready to use', 'Each flag comes mounted on its staff.']],
    s: [['Sizes', '18" x 18", 24" x 24"'], ['Material', 'Mesh or Nylon'], ['Staff', 'Included, attached']]
  },
  'tape-3-x-1000ft-roll-3-mil-caution': {
    l: '1,000-foot roll of 3" yellow CAUTION tape, 3 mil thick. Tie it between cones, posts or stakes to mark off a hazard, a closed area or a route for people on foot.',
    f: [['Roll', '3" wide and 1,000 ft long.'], ['Legend', 'Black CAUTION lettering on yellow.'], ['Not a barrier', 'Tape marks an area. It does not stop people or vehicles.']],
    s: [['Width', '3"'], ['Length', '1,000 ft'], ['Thickness', '3 mil'], ['Legend', 'CAUTION, black on yellow']]
  }
};
