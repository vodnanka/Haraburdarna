import { GlossaryTerm, LessonSection } from './types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'subdukce',
    term: 'Subdukce',
    shortDef: 'Podsouvání těžší oceánské litosférické desky pod lehčí desku pevninskou.',
    example: 'Na západě Ameriky způsobuje vznik And, hlubokých oceánských příkopů a sopečnou činnost.',
  },
  {
    id: 'litosfericka-deska',
    term: 'Litosférická deska',
    shortDef: 'Obrovská pevná „kra“ zemské kůry a svrchní části pláště, která se pomalu pohybuje.',
    example: 'Pacifická deska se vůči Severoamerické posouvá rychlostí přibližně 3 až 5 cm za rok.',
  },
  {
    id: 'zlom',
    term: 'Tektonický zlom',
    shortDef: 'Prasklina v zemské kůře, podél které se sousední desky nebo kry pohybují proti sobě.',
    example: 'Zlom San Andreas v Kalifornii je typickým transformním zlomem, kde se desky posouvají vodorovně.',
  },
  {
    id: 'stit',
    term: 'Pevninský štít',
    shortDef: 'Nejstarší, velmi odolné a stabilní jádro kontinentu tvořené prahorními a starohorními horninami.',
    example: 'Guyanský a Kanadský štít patří mezi geologicky nejstarší části zemského povrchu Ameriky.',
  },
  {
    id: 'tepui',
    term: 'Tepui',
    shortDef: 'Stolová hora se strmými svislými stěnami a téměř rovným vrcholem vyčnívající nad prales.',
    example: 'Nejznámější je Roraima nebo Auyán-tepui, ze které stéká vodopád Salto Ángel.',
  },
  {
    id: 'eroze',
    term: 'Eroze',
    shortDef: 'Postupné obrušování a rozrušování hornin působením vody, větru, ledu a změn teplot.',
    example: 'Eroze snížila a zakulatila staré Appalačské pohoří na rozdíl od mladých špičatých Kordiller.',
  },
  {
    id: 'kordillera',
    term: 'Kordillera',
    shortDef: 'V překladu ze španělštiny „provaz“ nebo „pásmo“ — mohutný systém rovnoběžných horských hřbetů.',
    example: 'Severoamerické Kordillery i jihoamerické Andy tvoří jeden z nejdelších horských pásů světa.',
  },
  {
    id: 'pruplav',
    term: 'Průplav',
    shortDef: 'Umělá vodní cesta vykopaná člověkem, která spojuje dvě moře, oceány nebo jezera.',
    example: 'Panamský průplav umožňuje lodím proplout mezi Atlantikem a Pacifikem bez obeplouvání Jižní Ameriky.',
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((g) => [g.id, g])
);

export const LESSON_SECTIONS: LessonSection[] = [
  {
    id: 'zapadni-kordillery',
    order: 1,
    shortTitle: 'Západní Kordillery',
    title: 'Západní Kordillery a Andy',
    subtitle: 'Mladé, vysoké a sopečně aktivní hradby Tichého oceánu',
    directionLabel: 'Dálný západ · Tichomořský pás',
    isCorePillar: true,
    accentColor: 'terracotta',
    summary:
      'Celým západním pobřežím Severní i Jižní Ameriky se táhne nepřerušený pás mladých velehor. Na severu se nazývají Kordillery (včetně Skalnatých hor) a na jihu přecházejí v nejdelší pohoří světa — Andy. Vznikly a dodnes rostou díky srážce a podsouvání litosférických desek (subdukci).',
    keyPoints: [
      'Součást tichomořského Ohnivého kruhu s desítkami činných sopek (např. Popocatépetl, Cotopaxi).',
      'Kordillery se v USA rozšiřují do několika pásem — mezi nimi leží suché pánve a Velký kaňon.',
      'Andy tvoří strmou bariéru, která ovlivňuje klima (poušť Atacama na západě, deštné pralesy na východě).',
    ],
    stats: [
      { label: 'Nejvyšší bod Jižní Ameriky', value: '6 961 m', note: 'Aconcagua (Andy)' },
      { label: 'Nejvyšší bod Severní Ameriky', value: '6 190 m', note: 'Denali (Aljašské hory)' },
      { label: 'Délka And', value: '~7 500 km', note: 'Nejdelší pohoří světa' },
    ],
    didYouKnow: [
      {
        id: 'kord-1',
        title: 'Proč jsou Kordillery a Andy tak špičaté?',
        badge: 'Vysvětlení',
        content:
          'Z geologického hlediska jde o mladá pohoří (desítky milionů let). Vítr, déšť ani ledovce je ještě nestihly obrousit do oblých kopců. Navíc se stále mírně vyzdvihují, protože litosférické desky pod nimi do sebe dál tlačí.',
      },
      {
        id: 'kord-2',
        title: 'Věděl jsi, že nejvyšší hora Ameriky není sopka?',
        badge: 'Věděl jsi, že…?',
        content:
          'Aconcagua v argentinských Andách (6 961 m n. m.) sice vypadá majestátně jako kužel, ale je vyvrásněná z hornin usazených kdysi na dně moře. Nejvýše položenou činnou sopkou světa je ale nedaleký Ojos del Salado (6 893 m).',
      },
      {
        id: 'kord-3',
        title: 'Proč v Andách najdeme jedno z nejsušších míst světa?',
        badge: 'Klima a povrch',
        content:
          'Vysoký horský hřeben And zachycuje vlhký vzduch proudící od Atlantiku. K tomu se u západního pobřeží přidává studený Humboldtův mořský proud — výsledkem je poušť Atacama v Chile, kde na některých místech nepršelo celá desetiletí.',
      },
    ],
    glossaryIds: ['kordillera', 'subdukce', 'litosfericka-deska'],
    interactiveType: 'kordillery-profile',
  },
  {
    id: 'zlom-san-andreas',
    order: 2,
    shortTitle: 'Zlom San Andreas',
    title: 'Zlom San Andreas',
    subtitle: 'Když o sebe drhnou dvě obří litosférické desky',
    directionLabel: 'Západní pobřeží · Kalifornie',
    isCorePillar: true,
    accentColor: 'terracotta',
    summary:
      'Na pobřeží Kalifornie se Pacifická a Severoamerická litosférická deska nestřetávají čelně, ale kloužou vodorovně podél sebe. Tření na hranici desek brání hladkému pohybu, takže se v horninách celé roky hromadí napětí. Jakmile praskne, uvolní se ničivé zemětřesení.',
    keyPoints: [
      'Pacifická deska se posouvá severozápadně vůči Severoamerické rychlostí zhruba 3–5 cm za rok.',
      'Kalifornie tak pomalu „cestuje“ podél pobřeží — za miliony let se Los Angeles přiblíží k San Franciscu.',
      'Na rozdíl od And zde nevzniká řetěz klasických sopek, ale časté a někdy velmi silné otřesy.',
    ],
    stats: [
      { label: 'Délka zlomu', value: '~1 200 km', note: 'Napříč Kalifornií' },
      { label: 'Rychlost posunu', value: '3–5 cm', note: 'za jeden rok' },
      { label: 'Velké zemětřesení', value: '1906', note: 'San Francisco (odhad 7,9 Mw)' },
    ],
    didYouKnow: [
      {
        id: 'sa-1',
        title: 'Dá se zlom San Andreas vidět ze vzduchu?',
        badge: 'Věděl jsi, že…?',
        content:
          'Ano! V suchých úsecích Kalifornie (například v Carrizo Plain) tvoří zlom nápadnou rovnou rýhu v krajině. Dokonce zde ohýbá koryta malých potoků tak, že dělají náhlý schod v pravém úhlu.',
      },
      {
        id: 'sa-2',
        title: 'Proč zemětřesení přichází najednou, když se desky hýbou pomalu?',
        badge: 'Princip',
        content:
          'Představ si dvě drsné cihly tlačené po sobě přes stůl. Chvíli se jen prohýbají a nic se neděje, ale jakmile se překoná tření, najednou prudce poskočí. Přesně tak vznikají seismické vlny v zemské kůře.',
      },
      {
        id: 'sa-3',
        title: 'Jak se lidé v Kalifornii chrání?',
        badge: 'Život v oblasti',
        content:
          'Moderní mrakodrapy v San Franciscu a Los Angeles mají pružné základy a tlumiče, které se při otřesech houpou místo toho, aby se zlomily. Ve školách děti pravidelně nacvičují bezpečný úkryt pod lavici.',
      },
    ],
    glossaryIds: ['zlom', 'litosfericka-deska'],
    interactiveType: 'san-andreas',
  },
  {
    id: 'stredove-niziny',
    order: 3,
    shortTitle: 'Středové nížiny',
    title: 'Středové nížiny a planiny',
    subtitle: 'Úrodná srdce kontinentů utvořená řekami a ledovci',
    directionLabel: 'Vnitrozemí · Velké řeky',
    isCorePillar: false,
    accentColor: 'emerald',
    summary:
      'Směrem od západních pohoří na východ se Amerika otevírá do obrovských rovin a nížin. V Severní Americe se rozprostírají Velké planiny a úrodná Mississippská nížina, v Jižní Americe pak rozlehlá Amazonská nížina pokrytá největším tropickým pralesem světa.',
    keyPoints: [
      'Mississippskou nížinu tvoří úrodné říční nánosy — je základem zemědělství USA.',
      'Severní Amerikou ve středních nížinách snadno proniká studený vzduch ze severu i teplý z Mexického zálivu (vznik tornád).',
      'Amazonská nížina leží kolem rovníku a má velmi malý sklon — Amazonka zde teče širokým a klikatým korytem.',
    ],
    stats: [
      { label: 'Amazonská nížina', value: '~5 mil. km²', note: 'Největší nížina světa' },
      { label: 'Průtok Amazonky', value: '209 000 m³/s', note: 'Nejvodnatější řeka planety' },
      { label: 'Délka Mississippi–Missouri', value: '~6 275 km', note: 'Páteř Severní Ameriky' },
    ],
    didYouKnow: [
      {
        id: 'niz-1',
        title: 'Proč vzniká v USA tolik tornád?',
        badge: 'Věděl jsi, že…?',
        content:
          'V Severní Americe nestojí mezi Arktidou a Mexickým zálivem žádné východo-západní pohoří. Ledový vzduch ze severu se proto ve středových nížinách přímo sráží s teplým vlhkým vzduchem od jihu, což tvoří silné bouře a tornáda.',
      },
      {
        id: 'niz-2',
        title: 'Jakou roli sehrály v minulosti ledovce?',
        badge: 'Geologie',
        content:
          'Na severu Severní Ameriky obrousil pevninský ledovec v době ledové terén a vyhloubil prohlubně, ze kterých vznikla Velká jezera i mělký Hudsonův záliv.',
      },
    ],
    glossaryIds: ['eroze'],
  },
  {
    id: 'guyanska-vysocina',
    order: 4,
    shortTitle: 'Guyanská a Brazilská vysočina',
    title: 'Guyanská a Brazilská vysočina',
    subtitle: 'Prastaré pevninské štíty, stolové hory tepui a obří vodopády',
    directionLabel: 'Východ Jižní Ameriky · Štíty',
    isCorePillar: true,
    accentColor: 'amber',
    summary:
      'Severně i jižně od Amazonské nížiny se zvedají jedny z nejstarších částí zemského povrchu — Guyanská a Brazilská vysočina. Tvoří je odolný prastarý pevninský štít. V Guyanské vysočině z něj vyčnívají tajemné stolové hory zvané tepui, odkud padá nejvyšší vodopád světa Salto Ángel.',
    keyPoints: [
      'Guyanský štít vznikl před více než 1,7 miliardy let — ještě před rozdělením prakontinentů.',
      'Stolové hory tepui mají kolmé pískovcové stěny a rovné vrcholky často zahalené v oblacích.',
      'Brazilská vysočina je rozlehlejší, mírně zvlněná a bohatá na nerostné suroviny i vodní energii.',
    ],
    stats: [
      { label: 'Salto Ángel', value: '979 m', note: 'Nejvyšší vodopád světa' },
      { label: 'Mount Roraima', value: '2 810 m', note: 'Nejslavnější tepui' },
      { label: 'Stáří štítu', value: '>1,7 mld. let', note: 'Prastaré jádro Ameriky' },
    ],
    didYouKnow: [
      {
        id: 'guy-1',
        title: 'Co znamená slovo tepui a proč je tam jedinečná příroda?',
        badge: 'Věděl jsi, že…?',
        content:
          'V jazyce původních obyvatel Pemónů znamená tepui „dům bohů“. Protože jsou vrcholky odříznuté od okolního pralesa stovkami metrů vysokými útesy, vyvinuly se na nich druhy rostlin a žab, které nežijí nikde jinde na světě.',
      },
      {
        id: 'guy-2',
        title: 'Proč se voda ze Salto Ángel někdy nedotkne země?',
        badge: 'Přírodní zajímavost',
        content:
          'Vodopád padá z okraje stolové hory Auyán-tepui z takové výšky (979 m), že se velká část vody ještě během pádu roztříští silným větrem na jemnou mlhu, než dopadne na dno údolí.',
      },
      {
        id: 'guy-3',
        title: 'Jak vznikly stolové hory v Guyanské vysočině?',
        badge: 'Geologie',
        content:
          'Na prastarém žulovém štítu se kdysi usadily silné vrstvy pískovce. Když se země vyzdvihla, měkčí části byly vodou odneseny erozí a zbyly jen nejodolnější skalní bloky s rovným stropem.',
      },
    ],
    glossaryIds: ['stit', 'tepui', 'eroze'],
    interactiveType: 'tepui-compare',
  },
  {
    id: 'vychodni-pohori-a-pobrezi',
    order: 5,
    shortTitle: 'Východní pohoří a pobřeží',
    title: 'Východní pohoří a členité pobřeží',
    subtitle: 'Staré Appalače, poloostrovy, zálivy a Panamský průplav',
    directionLabel: 'Východ · Atlantský oceán',
    isCorePillar: false,
    accentColor: 'sky',
    summary:
      'Východní strana Ameriky je výrazně klidnější než západ. V Severní Americe se zvedá staré, oblé a erozí snížené Appalačské pohoří. Pobřeží Atlantiku a Karibiku je silně členité — najdeme tu velké poloostrovy, hluboké zálivy, ostrovy i klíčový Panamský průplav.',
    keyPoints: [
      'Appalačské pohoří je starší než Kordillery, má zaoblené tvary a bohaté zásoby černého uhlí.',
      'K hlavním poloostrovům patří Aljaška, Kalifornie, Florida a Yucatán; největším ostrovem je Grónsko.',
      'Panamský průplav spojuje Atlantský a Tichý oceán a zásadně zrychluje světovou lodní dopravu.',
    ],
    stats: [
      { label: 'Appalačské pohoří', value: '2 037 m', note: 'Mount Mitchell' },
      { label: 'Grónsko', value: '2,16 mil. km²', note: 'Největší ostrov světa' },
      { label: 'Panamský průplav', value: '~82 km', note: 'Otevřen roku 1914' },
    ],
    didYouKnow: [
      {
        id: 'vych-1',
        title: 'Proč je Appalačské pohoří příbuzné se Skotskem a Skandinávií?',
        badge: 'Věděl jsi, že…?',
        content:
          'Před stovkami milionů let byly Evropa a Severní Amerika spojené v jednom superkontinentu Pangea. Appalače tak vznikly ve stejné době jako stará evropská pohoří a oddělil je až vznik Atlantského oceánu.',
      },
      {
        id: 'vych-2',
        title: 'Jak funguje Panamský průplav jako vodní výtah?',
        badge: 'Technický div',
        content:
          'Střed Panamské šíje je výše než hladina oceánů. Lodě proto vplouvají do soustavy zdymadel (plavebních komor), která je pomocí vody ze sladkovodního jezera Gatún zvednou do výšky 26 m n. m. a na druhé straně zase spustí.',
      },
    ],
    glossaryIds: ['eroze', 'pruplav'],
  },
];
