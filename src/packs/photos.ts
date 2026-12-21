import { packQ, t } from './helpers'
import type { L } from '../types'

/*
 * Photo rounds: real photos and logos from Wikimedia Commons / Wikipedia (credits in
 * src/assets/photos/CREDITS.md and src/assets/logos/CREDITS.md; refresh with
 * scripts/fetch-photos.py and scripts/fetch-logos.py). Logos are trademarks of their owners.
 */
import einstein from '../assets/photos/einstein.jpg'
import golfball from '../assets/photos/golfball.jpg'
import jackiechan from '../assets/photos/jackiechan.jpg'
import jobs from '../assets/photos/jobs.jpg'
import malala from '../assets/photos/malala.jpg'
import mercury from '../assets/photos/mercury.jpg'
import messi from '../assets/photos/messi.jpg'
import mrbean from '../assets/photos/mrbean.jpg'
import neymar from '../assets/photos/neymar.jpg'
import oprah from '../assets/photos/oprah.jpg'
import peacock from '../assets/photos/peacock.jpg'
import pineapple from '../assets/photos/pineapple.jpg'
import pomegranate from '../assets/photos/pomegranate.jpg'
import ronaldo from '../assets/photos/ronaldo.jpg'
import salah from '../assets/photos/salah.jpg'
import shakira from '../assets/photos/shakira.jpg'
import strawberry from '../assets/photos/strawberry.jpg'
import tesla from '../assets/photos/tesla.jpg'
import ummkulthum from '../assets/photos/ummkulthum.jpg'
import zaha from '../assets/photos/zaha.jpg'
import zebra from '../assets/photos/zebra.jpg'
import zidane from '../assets/photos/zidane.jpg'

import airbnb from '../assets/logos/airbnb.svg'
import apple from '../assets/logos/apple.svg'
import chanel from '../assets/logos/chanel.svg'
import chrome from '../assets/logos/chrome.svg'
import dropbox from '../assets/logos/dropbox.svg'
import instagram from '../assets/logos/instagram.svg'
import mastercard from '../assets/logos/mastercard.svg'
import mcdonalds from '../assets/logos/mcdonalds.svg'
import netflix from '../assets/logos/netflix.svg'
import nike from '../assets/logos/nike.svg'
import pepsi from '../assets/logos/pepsi.svg'
import playstation from '../assets/logos/playstation.svg'
import shell from '../assets/logos/shell.svg'
import snapchat from '../assets/logos/snapchat.svg'
import spotify from '../assets/logos/spotify.svg'
import starbucks from '../assets/logos/starbucks.svg'
import whatsapp from '../assets/logos/whatsapp.svg'
import youtube from '../assets/logos/youtube.svg'

const WHO = t('من هذا؟', 'Who is this?')
const WHAT = t('صورة مقرّبة جدًا. ما هذا؟', 'A very close close-up. What is it?')
const LOGO = t('شعار أي ماركة هذا؟', 'Whose logo is this?')

type Crop = [number, number, number]
const face = (points: 200 | 400 | 600, src: string, ratio: number, crop: Crop, a: L) => ({ points, q: WHO, art: { src, ratio }, mask: { crop }, a })
const zoom = (points: 200 | 400 | 600, src: string, ratio: number, crop: Crop, a: L) => ({ points, q: WHAT, art: { src, ratio }, mask: { crop }, a })
const logo = (points: 200 | 400 | 600, src: string, a: L, mono = false) => ({
  points,
  q: LOGO,
  art: { src, ratio: 1, contain: true },
  ...(mono ? { mask: { mono: true as const } } : {}),
  a,
})

export const famousFaces = packQ(
  {
    id: 'famous-faces',
    group: 'general',
    kind: 'picture',
    hue: 25,
    glyph: '👤',
    name: t('وجوه مشهورة', 'Famous faces'),
    blurb: t('جزء من الوجه فقط. من هو؟', 'Just part of the face. Who is it?'),
  },
  [
    face(200, messi, 0.666, [37, 8, 30], t('ليونيل ميسي', 'Lionel Messi')),
    face(200, ronaldo, 0.668, [33, 7, 32], t('كريستيانو رونالدو', 'Cristiano Ronaldo')),
    face(200, salah, 0.691, [30, 8, 40], t('محمد صلاح', 'Mohamed Salah')),
    face(200, mrbean, 0.821, [22, 14, 40], t('روان أتكنسون (مستر بين)', 'Rowan Atkinson (Mr. Bean)')),
    face(200, einstein, 0.809, [25, 12, 42], t('ألبرت أينشتاين', 'Albert Einstein')),
    face(200, jackiechan, 0.75, [38, 4, 32], t('جاكي شان', 'Jackie Chan')),
    face(400, shakira, 0.75, [36, 14, 28], t('شاكيرا', 'Shakira')),
    face(400, neymar, 0.666, [36, 12, 28], t('نيمار', 'Neymar')),
    face(400, zidane, 0.754, [24, 20, 32], t('زين الدين زيدان', 'Zinedine Zidane')),
    face(400, jobs, 0.752, [33, 22, 32], t('ستيف جوبز', 'Steve Jobs')),
    face(400, oprah, 0.691, [30, 14, 32], t('أوبرا وينفري', 'Oprah Winfrey')),
    face(600, mercury, 0.673, [22, 8, 26], t('فريدي ميركوري', 'Freddie Mercury')),
    face(600, tesla, 0.746, [28, 16, 28], t('نيكولا تسلا', 'Nikola Tesla')),
    face(600, ummkulthum, 0.723, [28, 14, 32], t('أم كلثوم', 'Umm Kulthum')),
    face(600, zaha, 0.809, [26, 14, 32], t('زها حديد', 'Zaha Hadid')),
    face(600, malala, 0.686, [34, 14, 26], t('ملالا يوسفزاي', 'Malala Yousafzai')),
  ],
)

export const zoomIn = packQ(
  {
    id: 'zoom-in',
    group: 'science',
    kind: 'picture',
    hue: 75,
    glyph: '🔍',
    name: t('زووم', 'Zoom in'),
    blurb: t('صورة مقرّبة جدًا. ما هي؟', 'Extreme close-ups. What is it?'),
  },
  [
    zoom(200, strawberry, 1.501, [40, 25, 22], t('فراولة', 'A strawberry')),
    zoom(200, zebra, 0.775, [35, 38, 18], t('حمار وحشي', 'A zebra')),
    zoom(400, pineapple, 1.489, [44, 35, 14], t('أناناس', 'A pineapple')),
    zoom(400, pomegranate, 1.509, [38, 45, 14], t('رمان', 'A pomegranate')),
    zoom(600, golfball, 1.333, [60, 28, 12], t('كرة غولف', 'A golf ball')),
    zoom(600, peacock, 0.666, [10, 55, 22], t('ذيل طاووس', "A peacock's tail")),
  ],
)

export const logos = packQ(
  {
    id: 'logos',
    group: 'general',
    kind: 'picture',
    hue: 330,
    glyph: '🏷️',
    name: t('خمّن الشعار', 'Guess the logo'),
    blurb: t('شعار بلا اسم. ما الماركة؟', 'A logo without the name. Which brand?'),
  },
  [
    logo(200, apple, t('أبل', 'Apple')),
    logo(200, mcdonalds, t('ماكدونالدز', "McDonald's")),
    logo(200, nike, t('نايكي', 'Nike')),
    logo(200, whatsapp, t('واتساب', 'WhatsApp')),
    logo(200, youtube, t('يوتيوب', 'YouTube')),
    logo(200, instagram, t('إنستغرام', 'Instagram')),
    logo(400, starbucks, t('ستاربكس', 'Starbucks')),
    logo(400, shell, t('شل', 'Shell')),
    logo(400, snapchat, t('سناب شات', 'Snapchat')),
    logo(400, chrome, t('جوجل كروم', 'Google Chrome')),
    logo(400, spotify, t('سبوتيفاي', 'Spotify')),
    logo(400, mastercard, t('ماستركارد', 'Mastercard')),
    logo(600, airbnb, t('إير بي إن بي', 'Airbnb')),
    logo(600, chanel, t('شانيل', 'Chanel')),
    logo(600, dropbox, t('دروب بوكس', 'Dropbox')),
    logo(600, playstation, t('بلايستيشن', 'PlayStation')),
    logo(600, pepsi, t('بيبسي (بالأبيض والأسود)', 'Pepsi (in black and white)'), true),
    logo(600, netflix, t('نتفليكس (بالأبيض والأسود)', 'Netflix (in black and white)'), true),
  ],
)
