import andesImg from '../assets/images/andes_cordillera_photo_1797935947802.jpg';
import sanAndreasImg from '../assets/images/san_andreas_fault_photo_1797935948134.jpg';
import guyanaTepuiImg from '../assets/images/guyana_tepui_waterfall_photo_1797935949368.jpg';
import amazonLowlandImg from '../assets/images/amazon_river_lowland_photo_1797935948991.jpg';
import appalachiansImg from '../assets/images/appalachian_mountains_photo_1797935948793.jpg';
import panamaCanalImg from '../assets/images/panama_canal_locks_photo_1797935948769.jpg';

export interface LandscapePhotoInfo {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export const LESSON_PHOTOS: Record<string, LandscapePhotoInfo[]> = {
  'zapadni-kordillery': [
    {
      src: andesImg,
      title: 'Vysoké Andy v Jižní Americe',
      caption: 'Ostré zaledněné štíty mladého pásmového pohoří nad suchým předhůřím.',
      alt: 'Vysoké zasněžené štíty And s kamenitým údolím v předpolí',
    },
  ],
  'zlom-san-andreas': [
    {
      src: sanAndreasImg,
      title: 'Letecký pohled na zlom San Andreas',
      caption: 'Nápadná rovná rýha v suché kalifornské krajině (Carrizo Plain) vyznačuje hranici dvou litosférických desek.',
      alt: 'Letecký pohled na rovnou zlomovou linii San Andreas procházející kopcovitou krajinou Kalifornie',
    },
  ],
  'stredove-niziny': [
    {
      src: amazonLowlandImg,
      title: 'Amazonská nížina a meandrující řeka',
      caption: 'Rozsáhlá plochá krajina kolem rovníku pokrytá nekonečným tropickým deštným pralesem.',
      alt: 'Letecký pohled na klikatou řeku protékající rozsáhlým deštným pralesem Amazonské nížiny',
    },
  ],
  'guyanska-vysocina': [
    {
      src: guyanaTepuiImg,
      title: 'Stolová hora Auyán-tepui a vodopád Salto Ángel',
      caption: 'Kolmé pískovcové stěny prastarého štítu s nejvyšším vodopádem světa (979 m) padajícím do pralesa.',
      alt: 'Stolová hora tepui v Guyanské vysočině s vysokým vodopádem Salto Ángel padajícím do tropického pralesa',
    },
  ],
  'vychodni-pohori-a-pobrezi': [
    {
      src: appalachiansImg,
      title: 'Appalačské pohoří na východě Severní Ameriky',
      caption: 'Oblé, zalesněné a erozí za stamiliony let snížené hřbety.',
      alt: 'Oblé zalesněné hřebeny starého Appalačského pohoří v ranním oparu',
    },
    {
      src: panamaCanalImg,
      title: 'Zdymadla Panamského průplavu',
      caption: 'Umělá vodní cesta spojující Tichý a Atlantský oceán přes úzkou Panamskou šíji.',
      alt: 'Letecký pohled na nákladní loď proplouvající zdymadly Panamského průplavu',
    },
  ],
};

/** Přímé přiřazení ilustračních pohledů z krajiny ke konkrétním pojmům na slepé mapě */
export const FEATURE_PHOTOS: Record<string, LandscapePhotoInfo> = {
  kordillery: LESSON_PHOTOS['zapadni-kordillery'][0],
  andy: LESSON_PHOTOS['zapadni-kordillery'][0],
  'skalnate-hory': LESSON_PHOTOS['zapadni-kordillery'][0],
  'zlom-san-andreas': LESSON_PHOTOS['zlom-san-andreas'][0],
  'amazonska-nizina': LESSON_PHOTOS['stredove-niziny'][0],
  'guyanska-vysocina': LESSON_PHOTOS['guyanska-vysocina'][0],
  'appalacske-pohori': LESSON_PHOTOS['vychodni-pohori-a-pobrezi'][0],
  'panamsky-pruplav': LESSON_PHOTOS['vychodni-pohori-a-pobrezi'][1],
};
