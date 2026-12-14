// Photos and videos for the full equipment and fleet pages, keyed by Shopify handle.
// hero: what fills the top of the page (a looping video, or a real photo). Without one, the product cut-out is shown on a stage.
// gallery: extra real photos and videos shown in the Gallery section, after the hero.
// To add new media: drop the file in /public/photos or /public/video and list it here.
const P = (src, alt) => ({ src, alt });
const V = (src, poster, alt, pos, ar) => ({ src: poster, video: src, alt, pos, ar });

export const UNIT_MEDIA = {
  'concrete-barrier-lifter': {
    hero: { ...P('/photos/concrete-barrier-lifter.webp', 'Barrier lifter gripping a section of concrete barrier, hung from a crane'), pos: '68% 50%' }
  },
  'basket-truck': {
    hero: P('/photos/basket-truck-619.webp', 'TSS aerial basket truck 619 with its platform raised'), shift: '0%'
  },
  'flatbed-truck': {
    hero: P('/photos/flatbed-510.webp', 'TSS flatbed truck 510 loaded with water-filled barriers'),
    gallery: [P('/photos/crew-loading.webp', 'TSS crew loading a flatbed in the yard')]
  },
  'scorpion-trailer-with-arrow-board': {
    hero: P('/photos/scorpion-trailer.webp', 'Scorpion trailer attenuator in the TSS yard')
  },
  'portable-traffic-light': {
    hero: V('/video/portable-traffic-light-hero.mp4', '/video/portable-traffic-light-hero.webp', 'Portable traffic signal cycling from green to red as cars stop at a one-lane work zone', '82% 50%', '1728 / 1152'),
    heroSm: '/video/portable-traffic-light-hero-sm.mp4'
  },
  'speed-limit-trailer': {
    hero: V('/video/speed-limit-trailer-hero.mp4', '/video/speed-limit-trailer-hero.webp', 'Speed limit trailer showing passing drivers their speed under a 25 mph limit sign', '62% 50%', '1280 / 960'),
    heroSm: '/video/speed-limit-trailer-hero-sm.mp4'
  },
  'ground-mount-attenuator-gma': {
    hero: V('/video/gma-hero.mp4', '/video/gma-hero.webp', 'Ground mount attenuator protecting the end of a barrier run as highway traffic passes', '0% 50%', '1280 / 928'),
    heroSm: '/video/gma-hero-sm.mp4',
    gallery: [P('/photos/gma-end-plate.webp', 'Galvanized crash attenuator with its yellow and black end plate')]
  },
  'arrow-board': {
    hero: V('/video/arrow-board-hero.mp4', '/video/arrow-board-hero.webp', 'Arrow board flashing a left arrow beside a lane closure at dusk as traffic passes', '76% 50%', '1920 / 1072'),
    heroSm: '/video/arrow-board-hero-sm.mp4'
  },
  'truck-mounted-attenuator-tma': {
    hero: V('/video/tma-hero.mp4', '/video/tma-hero.webp', 'TSS crash truck unfolding its scorpion attenuator'),
    heroSm: '/video/tma-hero-sm.mp4',
    gallery: [
      V('/video/tma-unfold.mp4', '/video/tma-unfold.webp', 'Scorpion attenuator unfolding'),
      P('/photos/tma-661-side.webp', 'TSS crash truck 661 with the Scorpion attenuator folded up'),
      P('/photos/tma-rear-arrow.webp', 'Rear of a TSS crash truck with the arrow board and chevron attenuator'),
      P('/photos/tma-917-side.webp', 'TSS crash truck 917 with its attenuator folded up'),
      P('/photos/tma-917-front.webp', 'TSS crash truck 917 parked in the yard'),
      P('/photos/tma-crash-row.webp', 'A row of TSS crash trucks with arrow boards'),
      P('/fleet/tma-191-rear.webp', 'Rear of TMA truck 191 with the chevron attenuator'),
      P('/photos/tma-fleet-lineup.webp', 'Line of TSS crash trucks in the yard'),
      P('/fleet/sv-tma.webp', 'TSS crash truck with arrow board'),
      P('/fleet/tma-dusk.jpg', 'TMA on a job at dusk'),
      P('/fleet/fleet-sunset.webp', 'TSS crash trucks lined up at sunset')
    ]
  },
  'bucket-van': {
    hero: V('/video/bucket-van-hero.mp4', '/video/bucket-van-hero.webp', 'TSS bucket van with its boom raised to a streetlight at dusk, cones set around it', '56% 50%', '1920 / 1080'),
    heroSm: '/video/bucket-van-hero-sm.mp4',
    gallery: [
      P('/photos/bucket-van-side.webp', 'TSS bucket van 334 in the yard'),
      P('/photos/bucket-van-row.webp', 'A row of TSS bucket vans'),
      P('/photos/bucket-van-rear.webp', 'Rear of a TSS bucket van with the bucket'),
      P('/photos/bucket-van-row2.webp', 'TSS bucket vans lined up'),
      P('/photos/bucket-van-yard.webp', 'TSS bucket van in the yard'),
      P('/fleet/lineup-trucks.webp', 'TSS bucket truck, crash truck and bucket van')
    ]
  },
  'bucket-truck': {
    hero: P('/fleet/fleet-buckets.webp', 'TSS bucket trucks lined up in the yard'),
    gallery: [
      P('/photos/bucket-truck-row.webp', 'A row of TSS bucket trucks'),
      P('/photos/bucket-truck-close.webp', 'TSS bucket trucks 618 and 619'),
      P('/photos/bucket-truck-pair.webp', 'TSS bucket trucks with the baskets up front'),
      P('/fleet/fleet-hero.webp', 'The TSS yard with bucket trucks and crash trucks'),
      P('/fleet/lineup-trucks.webp', 'TSS bucket truck, crash truck and bucket van')
    ]
  },
  'variable-message-sign-vms-board': {
    hero: V('/video/vms-hero.mp4', '/video/vms-hero.webp', 'Message board warning drivers of construction ahead and men working', '78% 50%', '1344 / 896'),
    heroSm: '/video/vms-hero-sm.mp4',
    gallery: [
      P('/photos/vms-new.webp', 'Full-matrix message board on a trailer'),
      P('/photos/yard-drone.webp', 'Rows of TSS message boards and trucks in the yard from above'),
      P('/photos/vms-396.webp', 'TSS message board 396'),
      P('/photos/vms-side.webp', 'Message board trailer in the yard'),
      P('/fleet/vms-yard.webp', 'Message boards ready in the TSS yard')
    ]
  },
  'light-tower': {
    hero: V('/video/light-tower-hero.mp4', '/video/light-tower-hero.webp', 'Light tower switching on at dusk and lighting up a work site', '32% 50%', '1632 / 1080'),
    heroSm: '/video/light-tower-hero-sm.mp4',
    gallery: [
      P('/photos/light-towers-row.webp', 'A row of light towers in the TSS yard'),
      P('/photos/light-tower-319.webp', 'Light tower 319 with four LED heads'),
      P('/photos/light-towers-wanco.webp', 'Light towers lined up'),
      P('/photos/light-tower-319-rear.webp', 'Rear of light tower 319'),
      P('/fleet/sv-night.webp', 'A night lane closure lit by light towers')
    ]
  }
};

export const mediaFor = (handle) => UNIT_MEDIA[handle] || {};
