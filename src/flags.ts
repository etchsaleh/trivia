// Flag artwork from country-flag-icons (MIT). Only the flags used by packs are bundled:
// add a code here when a pack uses a new flag.
import { BH, BR, BT, CA, EG, GR, JO, JP, KM, KR, KW, KZ, LB, MA, MR, MX, NP, SA } from 'country-flag-icons/string/3x2'

const FLAGS: Record<string, string> = { BH, BR, BT, CA, EG, GR, JO, JP, KM, KR, KW, KZ, LB, MA, MR, MX, NP, SA }

export const flagSvg = (code: string) => FLAGS[code.toUpperCase()]
