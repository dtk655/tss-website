// What each equipment and fleet page asks in its own quote form.
// `pick` is the unit-specific choice; everything here comes from what we actually offer.
import { VMS_MODELS } from './vmsModels.js';

const NOT_SURE = 'Not Sure Yet';
const PICKS = {
  'variable-message-sign-vms-board': { variant: true, label: 'Which Board Do You Want?', opts: [...VMS_MODELS.map((m) => m.name), NOT_SURE], extra: { id: 'message', label: 'What Should It Say?', ph: 'e.g. ROAD WORK AHEAD / EXPECT DELAYS' } },
  'bucket-truck': { variant: true, label: 'What Working Height?', opts: ['45 ft', '60 ft', '85 ft', NOT_SURE] },
  'truck-mounted-attenuator-tma': { label: 'With An Operator?', opts: ['With Our Certified Operator', 'Truck Only', NOT_SURE] }
};

export function quoteFor(handle, { isFleet }) {
  const pick = PICKS[handle] || (isFleet
    ? { label: 'With Our Crew Or On Its Own?', opts: ['With Our Crew', 'Truck Only', NOT_SURE] }
    : { label: 'Should Our Crew Set It Up?', opts: ['Deliver And Set Up', 'Just Deliver', NOT_SURE] });
  return { pick };
}
