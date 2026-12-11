import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'mare' | 'entroterra' | 'road';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['mare', 'entroterra', 'road'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  mare: { label: { it: 'Lungomare', fr: 'Bord de mer', en: 'Seafront' }, claim: { it: 'La riviera in piano, con il mare accanto', fr: 'La Riviera à plat, avec la mer à côté', en: 'The riviera on the flat, with the sea alongside' }, intro: { it: 'La pista ciclabile sulla vecchia ferrovia e la strada verso Bordighera: percorsi quasi pianeggianti, da fare in ogni stagione.', fr: 'La piste cyclable sur l’ancienne voie ferrée et la route vers Bordighera : des parcours presque plats, à faire en toute saison.', en: 'The cycle path on the old railway and the road to Bordighera: almost flat routes, to ride in every season.' }, map: '' },
  entroterra: { label: { it: 'Valli e borghi', fr: 'Vallées et villages', en: 'Valleys and villages' }, claim: { it: 'Dal mare ai borghi dell’entroterra', fr: 'De la mer aux villages de l’arrière-pays', en: 'From the sea to the hill villages' }, intro: { it: 'Le valli alle spalle della costa, con i borghi medievali a pochi chilometri dal mare.', fr: 'Les vallées derrière la côte, avec leurs villages médiévaux à quelques kilomètres de la mer.', en: 'The valleys behind the coast, with medieval villages a few kilometres from the sea.' }, map: '' },
  road: { label: { it: 'Bici da strada', fr: 'Vélo de route', en: 'Road cycling' }, claim: { it: 'Le salite della Milano-Sanremo e dintorni', fr: 'Les montées de Milan-San Remo et alentours', en: 'The climbs of Milan–San Remo and around' }, intro: { it: 'Il Poggio, ultima salita della Classicissima, e la lunga ascesa verso San Romolo.', fr: 'Le Poggio, dernière montée de la Classicissima, et la longue ascension vers San Romolo.', en: 'The Poggio, last climb of the Classicissima, and the long ascent to San Romolo.' }, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', fr: 'Facile', en: 'Easy' },
  mid: { it: 'Intermedio', fr: 'Intermédiaire', en: 'Intermediate' },
  hard: { it: 'Difficile', fr: 'Difficile', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  pista: { it: 'Adatto a qualsiasi bicicletta, percorribile tutto l’anno. Il percorso è di sola andata: si torna sulla stessa pista.', fr: 'Adapté à tous les vélos, praticable toute l’année. L’itinéraire est en aller simple : on revient par la même piste.', en: 'Suitable for any bike, rideable all year round. The route is one way: ride back along the same path.' },
  aurelia: { it: 'Tra Ospedaletti e Bordighera si pedala sull’Aurelia, aperta al traffico: luci accese e attenzione. Sola andata; si torna sulla stessa strada o in treno da Bordighera.', fr: 'Entre Ospedaletti et Bordighera, on roule sur l’Aurelia, ouverte à la circulation : éclairage allumé et prudence. Aller simple ; retour par la même route ou en train depuis Bordighera.', en: 'Between Ospedaletti and Bordighera you ride on the Aurelia, open to traffic: lights on and take care. One way; return the same way or by train from Bordighera.' },
  nervia: { it: 'Strada di fondovalle aperta al traffico, con pendenze lievi: adatta a e-bike, trekking e bici da città.', fr: 'Route de fond de vallée ouverte à la circulation, aux pentes douces : adaptée aux vélos électriques, de randonnée et de ville.', en: 'A valley road open to traffic, with gentle gradients: suitable for e-bikes, trekking and city bikes.' },
  poggio: { it: 'Strade aperte al traffico; in discesa attenzione ai tornanti.', fr: 'Routes ouvertes à la circulation ; prudence dans les virages en descente.', en: 'Roads open to traffic; take care on the hairpins going down.' },
  romolo: { it: 'Salita lunga e costante, per ciclisti allenati. D’inverno porta una giacca per la discesa.', fr: 'Montée longue et régulière, pour cyclistes entraînés. En hiver, prévoyez une veste pour la descente.', en: 'A long, steady climb for fit riders. In winter, bring a jacket for the descent.' },
  cipressa: {"it": "Circa 200 metri di dislivello, pendenze regolari. Sola andata.", "fr": "Environ 200 mètres de dénivelé, pente régulière. Aller simple.", "en": "About 200 metres of climbing at a steady gradient. One way."},
  bignone: {"it": "Salita dura, oltre 550 metri in poco più di 4 km. Da fare dopo la salita a San Romolo, o in e-bike. Sola andata.", "fr": "Montée difficile, plus de 550 mètres en un peu plus de 4 km. À faire après la montée vers San Romolo, ou en VAE. Aller simple.", "en": "A hard climb, over 550 metres in just over 4 km. Ride it after the climb to San Romolo, or on an e-bike. One way."},
  bussana: {"it": "In piano sulla ciclabile, poi una salita di circa 200 metri. Sola andata.", "fr": "Plat sur la piste cyclable, puis une montée d’environ 200 mètres. Aller simple.", "en": "Flat on the cycle path, then a climb of about 200 metres. One way."},
  badalucco: {"it": "Salita leggera e costante sulla strada di fondovalle. Sola andata.", "fr": "Montée douce et régulière par la route de fond de vallée. Aller simple.", "en": "A gentle, steady climb along the valley road. One way."},
  ceriana: {"it": "Salita di oltre 400 metri, impegnativa nel tratto finale. Sola andata.", "fr": "Montée de plus de 400 mètres, exigeante sur la fin. Aller simple.", "en": "A climb of over 400 metres, demanding in the final stretch. One way."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
