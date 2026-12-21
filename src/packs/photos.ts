import { packQ, t } from './helpers'
import type { L } from '../types'

/*
 * Photo rounds: real photos from Wikimedia Commons (credits in src/assets/photos/CREDITS.md;
 * refresh with scripts/fetch-photos.py). Faces are people who are known but not instantly:
 * only a small window of the face shows until the answer.
 */
import abdelhalim from '../assets/photos/abdelhalim.jpg'
import adele from '../assets/photos/adele.jpg'
import adelemam from '../assets/photos/adelemam.jpg'
import ajram from '../assets/photos/ajram.jpg'
import aldawsari from '../assets/photos/aldawsari.jpg'
import amrdiab from '../assets/photos/amrdiab.jpg'
import attenborough from '../assets/photos/attenborough.jpg'
import bezos from '../assets/photos/bezos.jpg'
import biles from '../assets/photos/biles.jpg'
import bounou from '../assets/photos/bounou.jpg'
import chalamet from '../assets/photos/chalamet.jpg'
import cillian from '../assets/photos/cillian.jpg'
import djokovic from '../assets/photos/djokovic.jpg'
import dualipa from '../assets/photos/dualipa.jpg'
import eilish from '../assets/photos/eilish.jpg'
import elissa from '../assets/photos/elissa.jpg'
import fairuz from '../assets/photos/fairuz.jpg'
import farid from '../assets/photos/farid.jpg'
import fatenhamama from '../assets/photos/fatenhamama.jpg'
import gaga from '../assets/photos/gaga.jpg'
import golfball from '../assets/photos/golfball.jpg'
import haaland from '../assets/photos/haaland.jpg'
import hakimi from '../assets/photos/hakimi.jpg'
import hamilton from '../assets/photos/hamilton.jpg'
import helmy from '../assets/photos/helmy.jpg'
import jabeur from '../assets/photos/jabeur.jpg'
import kadim from '../assets/photos/kadim.jpg'
import keanu from '../assets/photos/keanu.jpg'
import khabib from '../assets/photos/khabib.jpg'
import mahfouz from '../assets/photos/mahfouz.jpg'
import mahrez from '../assets/photos/mahrez.jpg'
import malek from '../assets/photos/malek.jpg'
import menamassoud from '../assets/photos/menamassoud.jpg'
import modric from '../assets/photos/modric.jpg'
import mofarah from '../assets/photos/mofarah.jpg'
import mounir from '../assets/photos/mounir.jpg'
import nadal from '../assets/photos/nadal.jpg'
import omarabdulrahman from '../assets/photos/omarabdulrahman.jpg'
import pascal from '../assets/photos/pascal.jpg'
import peacock from '../assets/photos/peacock.jpg'
import pineapple from '../assets/photos/pineapple.jpg'
import pomegranate from '../assets/photos/pomegranate.jpg'
import pugh from '../assets/photos/pugh.jpg'
import rachidtaha from '../assets/photos/rachidtaha.jpg'
import ramsay from '../assets/photos/ramsay.jpg'
import ramyyoussef from '../assets/photos/ramyyoussef.jpg'
import rowling from '../assets/photos/rowling.jpg'
import sheeran from '../assets/photos/sheeran.jpg'
import soad from '../assets/photos/soad.jpg'
import strawberry from '../assets/photos/strawberry.jpg'
import tesla from '../assets/photos/tesla.jpg'
import tomholland from '../assets/photos/tomholland.jpg'
import ummkulthum from '../assets/photos/ummkulthum.jpg'
import verstappen from '../assets/photos/verstappen.jpg'
import weeknd from '../assets/photos/weeknd.jpg'
import zaha from '../assets/photos/zaha.jpg'
import zebra from '../assets/photos/zebra.jpg'
import zendaya from '../assets/photos/zendaya.jpg'
import zewail from '../assets/photos/zewail.jpg'
import ziyech from '../assets/photos/ziyech.jpg'
import zuckerberg from '../assets/photos/zuckerberg.jpg'
import romanesco from '../assets/photos/romanesco.jpg'
import chameleon from '../assets/photos/chameleon.jpg'
import giraffe from '../assets/photos/giraffe.jpg'
import pitaya from '../assets/photos/pitaya.jpg'
import sunflower from '../assets/photos/sunflower.jpg'
import rubik from '../assets/photos/rubik.jpg'
import owl from '../assets/photos/owl.jpg'
import tennisball from '../assets/photos/tennisball.jpg'

const WHO = t('من هذا؟', 'Who is this?')
const WHAT = t('صورة مقرّبة جدًا. ما هذا؟', 'A very close close-up. What is it?')

type Crop = [number, number, number]
const face = (points: 200 | 400 | 600, src: string, ratio: number, crop: Crop, a: L) => ({ points, q: WHO, art: { src, ratio }, mask: { crop }, a })
const zoom = (points: 200 | 400 | 600, src: string, ratio: number, crop: Crop, a: L) => ({ points, q: WHAT, art: { src, ratio }, mask: { crop }, a })

export const arabFaces = packQ(
  {
    id: 'arab-faces',
    group: 'general',
    kind: 'picture',
    hue: 25,
    glyph: '🧕',
    name: t('وجوه عربية', 'Arab faces'),
    blurb: t('جزء صغير من الوجه. من هو؟', 'A sliver of a face. Who is it?'),
  },
  [
    face(200, amrdiab, 0.666, [34, 4, 20], t('عمرو دياب', 'Amr Diab')),
    face(200, ajram, 0.666, [38, 18, 22], t('نانسي عجرم', 'Nancy Ajram')),
    face(200, mahrez, 0.55, [31, 10, 22], t('رياض محرز', 'Riyad Mahrez')),
    face(200, hakimi, 0.666, [33, 14, 22], t('أشرف حكيمي', 'Achraf Hakimi')),
    face(200, abdelhalim, 0.759, [24, 18, 26], t('عبد الحليم حافظ', 'Abdel Halim Hafez')),
    face(200, ummkulthum, 0.723, [24, 20, 24], t('أم كلثوم', 'Umm Kulthum')),
    face(200, adelemam, 0.75, [38, 2, 22], t('عادل إمام', 'Adel Emam')),
    face(200, kadim, 0.8, [53, 24, 16], t('كاظم الساهر', 'Kadim Al Sahir')),
    face(400, ramyyoussef, 0.666, [35, 38, 22], t('رامي يوسف', 'Ramy Youssef')),
    face(400, jabeur, 0.704, [28, 22, 20], t('أنس جابر', 'Ons Jabeur')),
    face(400, bounou, 0.666, [36, 10, 18], t('ياسين بونو', 'Yassine Bounou')),
    face(400, helmy, 0.752, [38, 8, 14], t('أحمد حلمي', 'Ahmed Helmy')),
    face(400, mounir, 0.863, [44, 10, 14], t('محمد منير', 'Mohamed Mounir')),
    face(400, elissa, 0.877, [37, 8, 16], t('إليسا', 'Elissa')),
    face(400, omarabdulrahman, 0.602, [33, 4, 16], t('عمر عبدالرحمن (عموري)', 'Omar Abdulrahman (Amoory)')),
    face(400, aldawsari, 0.896, [40, 8, 18], t('سالم الدوسري', 'Salem Al-Dawsari')),
    face(400, ziyech, 0.666, [35, 15, 20], t('حكيم زياش', 'Hakim Ziyech')),
    face(600, zewail, 0.734, [34, 8, 16], t('أحمد زويل', 'Ahmed Zewail')),
    face(600, mahfouz, 0.716, [45, 12, 24], t('نجيب محفوظ', 'Naguib Mahfouz')),
    face(600, farid, 0.845, [30, 30, 20], t('فريد الأطرش', 'Farid al-Atrash')),
    face(600, zaha, 0.809, [33, 18, 20], t('زها حديد', 'Zaha Hadid')),
    face(600, soad, 0.73, [55, 18, 20], t('سعاد حسني', 'Soad Hosny')),
    face(600, fatenhamama, 0.757, [30, 22, 20], t('فاتن حمامة', 'Faten Hamama')),
    face(600, menamassoud, 0.618, [32, 8, 18], t('مينا مسعود', 'Mena Massoud')),
    face(600, fairuz, 0.889, [28, 15, 22], t('فيروز', 'Fairuz')),
    face(600, rachidtaha, 1.333, [20, 25, 22], t('رشيد طه', 'Rachid Taha')),
  ],
)

export const intlFaces = packQ(
  {
    id: 'intl-faces',
    group: 'general',
    kind: 'picture',
    hue: 205,
    glyph: '🌍',
    name: t('وجوه عالمية', 'International faces'),
    blurb: t('جزء صغير من الوجه. من هو؟', 'A sliver of a face. Who is it?'),
  },
  [
    face(200, zendaya, 0.666, [33, 18, 24], t('زيندايا', 'Zendaya')),
    face(200, tomholland, 0.666, [28, 28, 26], t('توم هولاند', 'Tom Holland')),
    face(200, sheeran, 0.75, [26, 16, 24], t('إد شيران', 'Ed Sheeran')),
    face(200, djokovic, 0.75, [25, 22, 26], t('نوفاك ديوكوفيتش', 'Novak Djokovic')),
    face(200, nadal, 0.743, [32, 12, 22], t('رافاييل نادال', 'Rafael Nadal')),
    face(200, zuckerberg, 0.75, [25, 20, 26], t('مارك زوكربيرغ', 'Mark Zuckerberg')),
    face(200, keanu, 0.75, [28, 20, 26], t('كيانو ريفز', 'Keanu Reeves')),
    face(200, adele, 0.754, [30, 14, 26], t('أديل', 'Adele')),
    face(200, ramsay, 0.75, [28, 18, 26], t('غوردون رامزي', 'Gordon Ramsay')),
    face(400, cillian, 0.666, [30, 20, 20], t('كيليان مورفي', 'Cillian Murphy')),
    face(400, pascal, 0.666, [32, 20, 20], t('بيدرو باسكال', 'Pedro Pascal')),
    face(400, pugh, 0.666, [35, 20, 20], t('فلورنس بيو', 'Florence Pugh')),
    face(400, chalamet, 0.739, [30, 28, 22], t('تيموثي شالاميه', 'Timothée Chalamet')),
    face(400, haaland, 0.8, [45, 11, 14], t('إرلينغ هالاند', 'Erling Haaland')),
    face(400, hamilton, 0.75, [38, 16, 14], t('لويس هاميلتون', 'Lewis Hamilton')),
    face(400, eilish, 0.75, [35, 20, 20], t('بيلي آيليش', 'Billie Eilish')),
    face(400, dualipa, 0.65, [32, 22, 22], t('دوا ليبا', 'Dua Lipa')),
    face(400, gaga, 0.682, [46, 14, 16], t('ليدي غاغا', 'Lady Gaga')),
    face(400, malek, 0.75, [35, 30, 22], t('رامي مالك', 'Rami Malek')),
    face(600, verstappen, 0.757, [38, 8, 16], t('ماكس فيرستابن', 'Max Verstappen')),
    face(600, weeknd, 0.668, [20, 20, 24], t('ذا ويكند', 'The Weeknd')),
    face(600, biles, 0.693, [32, 30, 20], t('سيمون بايلز', 'Simone Biles')),
    face(600, modric, 0.666, [32, 5, 18], t('لوكا مودريتش', 'Luka Modrić')),
    face(600, bezos, 0.75, [35, 15, 20], t('جيف بيزوس', 'Jeff Bezos')),
    face(600, attenborough, 0.75, [40, 20, 22], t('ديفيد أتنبره', 'David Attenborough')),
    face(600, rowling, 0.811, [48, 18, 16], t('ج. ك. رولينغ', 'J. K. Rowling')),
    face(600, mofarah, 0.752, [30, 18, 20], t('مو فرح', 'Mo Farah')),
    face(600, khabib, 0.636, [15, 15, 24], t('خبيب نورمحمدوف', 'Khabib Nurmagomedov')),
    face(600, tesla, 0.746, [40, 30, 15], t('نيكولا تسلا', 'Nikola Tesla')),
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
    zoom(200, strawberry, 1.501, [55, 35, 14], t('فراولة', "A strawberry")),
    zoom(200, zebra, 0.775, [45, 38, 10], t('حمار وحشي', "A zebra")),
    zoom(200, rubik, 1.0, [55, 50, 14], t('مكعب روبيك', "A Rubik's Cube")),
    zoom(200, tennisball, 1.505, [30, 40, 14], t('كرة تنس', "A tennis ball")),
    zoom(200, sunflower, 0.904, [43, 35, 10], t('زهرة دوار الشمس', "A sunflower")),
    zoom(400, pineapple, 1.489, [46, 45, 10], t('أناناس', "A pineapple")),
    zoom(400, pomegranate, 1.509, [48, 48, 12], t('رمان', "A pomegranate")),
    zoom(400, giraffe, 0.791, [55, 45, 10], t('زرافة', "A giraffe")),
    zoom(400, romanesco, 1.25, [40, 40, 14], t('بروكلي رومانيسكو', "Romanesco broccoli")),
    zoom(400, owl, 0.666, [36, 16, 12], t('بومة', "An owl")),
    zoom(600, golfball, 1.333, [64, 35, 9], t('كرة غولف', "A golf ball")),
    zoom(600, peacock, 0.666, [35, 55, 12], t('ريش طاووس', "A peacock's feathers")),
    zoom(600, chameleon, 1.605, [35, 30, 14], t('حرباء', "A chameleon")),
    zoom(600, pitaya, 1.225, [65, 50, 12], t('فاكهة التنين (بيتايا)', "Dragon fruit (pitaya)")),
  ],
)
