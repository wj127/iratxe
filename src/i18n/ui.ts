import type { LocaleCode } from './config';

export type UIStringKey =
  | 'welcomeSubtitle'
  | 'welcomeDescription'
  | 'ctaSeeMenu'
  | 'heroTagline'
  | 'searchButtonAria'
  | 'backAria'
  | 'searchPlaceholder'
  | 'searchInputAria'
  | 'sectionDrinks'
  | 'sectionFood'
  | 'sectionOther'
  | 'typeDrink'
  | 'typeFood'
  | 'typeOther'
  | 'itemsLabel'
  | 'emptyCategory'
  | 'extrasTitle'
  | 'extrasSubtitle'
  | 'extraTag'
  | 'searchHint'
  | 'searchNoResults'
  | 'resultsCategories'
  | 'resultsItems'
  | 'resultsExtras'
  | 'dailyTitle'
  | 'dailyText'
  | 'bocadillosDailyTitle'
  | 'bocadillosDailyText'
  | 'variablePrice'
  | 'languageSelectorAria';

type UIStrings = Record<UIStringKey, string>;

const UI_STRINGS: Record<LocaleCode, UIStrings> = {
  es: {
    welcomeSubtitle: 'Taberna Euskalduna en el Atlántico',
    welcomeDescription:
      'Disfruta con nosotros de una experiencia Canaria-Vasca única en el maravilloso pueblo de Hermigua.',
    ctaSeeMenu: 'Ver la carta',
    heroTagline: 'Alma vasca, espíritu isleño',
    searchButtonAria: 'Buscar',
    backAria: 'Volver a la carta',
    searchPlaceholder: 'Buscar en la carta...',
    searchInputAria: 'Buscar en la carta',
    sectionDrinks: 'Bebidas',
    sectionFood: 'Comida',
    sectionOther: 'Otros',
    typeDrink: 'Bebidas',
    typeFood: 'Comida',
    typeOther: 'Otros',
    itemsLabel: 'artículos',
    emptyCategory: 'No hay artículos en esta categoría.',
    extrasTitle: 'Extras',
    extrasSubtitle: 'Añade lo que quieras por un pequeño precio adicional.',
    extraTag: 'Extra',
    searchHint: 'Escribe para buscar en categorías, artículos y extras.',
    searchNoResults: 'No hay resultados para “{query}”.',
    resultsCategories: 'Categorías',
    resultsItems: 'Artículos',
    resultsExtras: 'Extras',
    dailyTitle: 'Recomendación del Día',
    dailyText: 'Prueba nuestras IPAs artesanas locales con croquetas de bacalao.',
    bocadillosDailyTitle: 'Bocadillo del día',
    bocadillosDailyText:
      '¡Pregunta por nuestro bocadillo del día! Solemos tener lomo adobado, pollo, tortilla y más.',
    variablePrice: 'Precio variable',
    languageSelectorAria: 'Cambiar idioma',
  },
  eu: {
    welcomeSubtitle: 'Taberna Euskalduna Atlantikoan',
    welcomeDescription:
      'Gozatu gurekin Kanariar-Euskal esperientzia paregabe batez Hermiguako herri zoragarrian.',
    ctaSeeMenu: 'Ikusi karta',
    heroTagline: 'Euskal arima, uharteko izpiritua',
    searchButtonAria: 'Bilatu',
    backAria: 'Itzuli kartara',
    searchPlaceholder: 'Bilatu kartan...',
    searchInputAria: 'Bilatu kartan',
    sectionDrinks: 'Edariak',
    sectionFood: 'Janaria',
    sectionOther: 'Bestelakoak',
    typeDrink: 'Edariak',
    typeFood: 'Janaria',
    typeOther: 'Bestelakoak',
    itemsLabel: 'produktu',
    emptyCategory: 'Ez dago artikulurik kategoria honetan.',
    extrasTitle: 'Gehigarriak',
    extrasSubtitle: 'Gehitu nahi duzuna prezio txiki baten truke.',
    extraTag: 'Gehigarria',
    searchHint: 'Idatzi kategorietan, artikuluetan eta gehigarrietan bilatzeko.',
    searchNoResults: 'Ez dago emaitzarik “{query}” bilaketarako.',
    resultsCategories: 'Kategoriak',
    resultsItems: 'Artikuluak',
    resultsExtras: 'Gehigarriak',
    dailyTitle: 'Eguneko Gomendioa',
    dailyText: 'Probatu gure tokiko IPA artisauak bakailao-kroketekin.',
    bocadillosDailyTitle: 'Eguneko ogitartekoa',
    bocadillosDailyText:
      'Galdetu eguneko ogitartekoaz! Normalean solomo marinatua, oilaskoa, tortilla eta gehiago izaten ditugu.',
    variablePrice: 'Prezio aldakorra',
    languageSelectorAria: 'Aldatu hizkuntza',
  },
  en: {
    welcomeSubtitle: 'Basque Tavern on the Atlantic',
    welcomeDescription:
      'Enjoy with us a unique Canarian-Basque experience in the wonderful village of Hermigua.',
    ctaSeeMenu: 'See menu',
    heroTagline: 'Basque soul, island spirit',
    searchButtonAria: 'Search',
    backAria: 'Back to the menu',
    searchPlaceholder: 'Search the menu...',
    searchInputAria: 'Search the menu',
    sectionDrinks: 'Drinks',
    sectionFood: 'Food',
    sectionOther: 'Other',
    typeDrink: 'Drinks',
    typeFood: 'Food',
    typeOther: 'Other',
    itemsLabel: 'items',
    emptyCategory: 'There are no items in this category.',
    extrasTitle: 'Extras',
    extrasSubtitle: 'Add whatever you like for a small extra charge.',
    extraTag: 'Extra',
    searchHint: 'Type to search categories, items and extras.',
    searchNoResults: 'No results for “{query}”.',
    resultsCategories: 'Categories',
    resultsItems: 'Items',
    resultsExtras: 'Extras',
    dailyTitle: 'Daily Recommendation',
    dailyText: 'Try our local craft IPAs paired with cod croquettes.',
    bocadillosDailyTitle: 'Sandwich of the day',
    bocadillosDailyText:
      'Ask about our sandwich of the day! We usually have marinated pork loin, chicken, Spanish omelette, and more.',
    variablePrice: 'Variable price',
    languageSelectorAria: 'Change language',
  },
  ga: {
    welcomeSubtitle: 'Tábhairne Bhascach ar an Atlantach',
    welcomeDescription:
      'Bain sult linn as eispéireas uathúil Canárach-Bascach i sráidbhaile iontach Hermigua.',
    ctaSeeMenu: 'Féach ar an mbiachlár',
    heroTagline: 'Anam Bascach, spiorad oileáin',
    searchButtonAria: 'Cuardaigh',
    backAria: 'Ar ais chuig an mbiachlár',
    searchPlaceholder: 'Cuardaigh sa mbiachlár...',
    searchInputAria: 'Cuardaigh sa mbiachlár',
    sectionDrinks: 'Deochanna',
    sectionFood: 'Bia',
    sectionOther: 'Eile',
    typeDrink: 'Deochanna',
    typeFood: 'Bia',
    typeOther: 'Eile',
    itemsLabel: 'míreanna',
    emptyCategory: 'Níl aon mhír sa gcatagóir seo.',
    extrasTitle: 'Breiseáin',
    extrasSubtitle: 'Cuir leis cibé rud is mian leat ar tháille bheag bhreise.',
    extraTag: 'Breise',
    searchHint: 'Clóscríobh chun catagóirí, míreanna agus breiseáin a chuardach.',
    searchNoResults: 'Níl aon toradh ar “{query}”.',
    resultsCategories: 'Catagóirí',
    resultsItems: 'Míreanna',
    resultsExtras: 'Breiseáin',
    dailyTitle: 'Moladh an Lae',
    dailyText: 'Bain triail as ár mbeoracha IPA ceardaíochta áitiúla in éineacht le crocóga troisc.',
    bocadillosDailyTitle: 'Ceapaire an lae',
    bocadillosDailyText:
      'Fiafraigh faoinár gceapaire an lae! De ghnáth bíonn lóin mhairínithe, sicín, tortilla agus tuilleadh againn.',
    variablePrice: 'Praghas athraitheach',
    languageSelectorAria: 'Athraigh an teanga',
  },
  fr: {
    welcomeSubtitle: "Taverne Basque sur l'Atlantique",
    welcomeDescription:
      "Profitez avec nous d'une expérience canarienne-basque unique dans le merveilleux village d'Hermigua.",
    ctaSeeMenu: 'Voir la carte',
    heroTagline: 'Âme basque, esprit insulaire',
    searchButtonAria: 'Rechercher',
    backAria: 'Retour à la carte',
    searchPlaceholder: 'Rechercher dans la carte...',
    searchInputAria: 'Rechercher dans la carte',
    sectionDrinks: 'Boissons',
    sectionFood: 'Plats',
    sectionOther: 'Autres',
    typeDrink: 'Boissons',
    typeFood: 'Plats',
    typeOther: 'Autres',
    itemsLabel: 'articles',
    emptyCategory: "Il n'y a aucun article dans cette catégorie.",
    extrasTitle: 'Suppléments',
    extrasSubtitle: 'Ajoutez ce que vous voulez pour un petit supplément.',
    extraTag: 'Supplément',
    searchHint: 'Tapez pour rechercher des catégories, des articles et des suppléments.',
    searchNoResults: 'Aucun résultat pour « {query} ».',
    resultsCategories: 'Catégories',
    resultsItems: 'Articles',
    resultsExtras: 'Suppléments',
    dailyTitle: 'Recommandation du Jour',
    dailyText: 'Essayez nos IPA artisanales locales accompagnées de croquettes de morue.',
    bocadillosDailyTitle: 'Sandwich du jour',
    bocadillosDailyText:
      'Demandez notre sandwich du jour ! Nous avons souvent de la longe de porc marinée, du poulet, de la tortilla, et bien d’autres.',
    variablePrice: 'Prix variable',
    languageSelectorAria: 'Changer de langue',
  },
  it: {
    welcomeSubtitle: "Taverna Basca sull'Atlantico",
    welcomeDescription:
      "Goditi con noi un'esperienza canario-basca unica nel meraviglioso paese di Hermigua.",
    ctaSeeMenu: 'Vedi il menu',
    heroTagline: 'Anima basca, spirito isolano',
    searchButtonAria: 'Cerca',
    backAria: 'Torna al menu',
    searchPlaceholder: 'Cerca nel menu...',
    searchInputAria: 'Cerca nel menu',
    sectionDrinks: 'Bevande',
    sectionFood: 'Cibo',
    sectionOther: 'Altro',
    typeDrink: 'Bevande',
    typeFood: 'Cibo',
    typeOther: 'Altro',
    itemsLabel: 'articoli',
    emptyCategory: 'Non ci sono articoli in questa categoria.',
    extrasTitle: 'Extra',
    extrasSubtitle: 'Aggiungi quello che vuoi con un piccolo supplemento.',
    extraTag: 'Extra',
    searchHint: 'Digita per cercare categorie, articoli ed extra.',
    searchNoResults: 'Nessun risultato per “{query}”.',
    resultsCategories: 'Categorie',
    resultsItems: 'Articoli',
    resultsExtras: 'Extra',
    dailyTitle: 'Consiglio del Giorno',
    dailyText: 'Prova le nostre IPA artigianali locali con crocchette di baccalà.',
    bocadillosDailyTitle: 'Panino del giorno',
    bocadillosDailyText:
      'Chiedi del nostro panino del giorno! Di solito abbiamo lonza marinata, pollo, frittata e altro.',
    variablePrice: 'Prezzo variabile',
    languageSelectorAria: 'Cambia lingua',
  },
  de: {
    welcomeSubtitle: 'Baskische Taverne am Atlantik',
    welcomeDescription:
      'Genieße mit uns ein einzigartiges kanarisch-baskisches Erlebnis im wunderbaren Dorf Hermigua.',
    ctaSeeMenu: 'Zur Speisekarte',
    heroTagline: 'Baskische Seele, Inselgeist',
    searchButtonAria: 'Suchen',
    backAria: 'Zurück zur Speisekarte',
    searchPlaceholder: 'In der Speisekarte suchen...',
    searchInputAria: 'In der Speisekarte suchen',
    sectionDrinks: 'Getränke',
    sectionFood: 'Speisen',
    sectionOther: 'Sonstiges',
    typeDrink: 'Getränke',
    typeFood: 'Speisen',
    typeOther: 'Sonstiges',
    itemsLabel: 'Artikel',
    emptyCategory: 'In dieser Kategorie gibt es keine Artikel.',
    extrasTitle: 'Extras',
    extrasSubtitle: 'Füge nach Belieben etwas gegen einen kleinen Aufpreis hinzu.',
    extraTag: 'Extra',
    searchHint: 'Tippe, um Kategorien, Artikel und Extras zu durchsuchen.',
    searchNoResults: 'Keine Ergebnisse für „{query}“.',
    resultsCategories: 'Kategorien',
    resultsItems: 'Artikel',
    resultsExtras: 'Extras',
    dailyTitle: 'Tagesempfehlung',
    dailyText: 'Probiere unsere lokalen Craft-IPAs mit Kabeljau-Kroketten.',
    bocadillosDailyTitle: 'Sandwich des Tages',
    bocadillosDailyText:
      'Frag nach unserem Sandwich des Tages! Meist gibt es mariniertes Schweinefilet, Hähnchen, Tortilla und mehr.',
    variablePrice: 'Variabler Preis',
    languageSelectorAria: 'Sprache ändern',
  },
};

export function translate(
  locale: LocaleCode,
  key: UIStringKey,
  params?: Record<string, string | number>,
): string {
  const template = UI_STRINGS[locale][key];

  if (!params) {
    return template;
  }

  return Object.entries(params).reduce(
    (result, [token, value]) => result.replaceAll(`{${token}}`, String(value)),
    template,
  );
}
