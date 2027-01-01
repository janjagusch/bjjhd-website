/**
 * Central site configuration.
 *
 * ▸ Edit the values below to customise the website.
 *   Almost all text, contact details, links, coaches, training times and
 *   prices live here so you rarely have to touch the components.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface TrainingSlot {
  /** Canonical English weekday (e.g. "Friday") – used for schema.org mapping
   *  and to look up the localized label. */
  day: string;
  time: string;
  title: string;
  /** Optional skill-level tag (e.g. "All levels"). Omit to hide the tag. */
  level?: string;
  /** Optional note shown alongside the slot (e.g. "Starts in September"). */
  note?: string;
  room: string;
  /** Optional external link for the room. Leave empty to link to our own
   *  aerial map in the "location" section, which is usually what you want. */
  roomUrl?: string;
}

export interface VenueBuilding {
  /** Must match a TrainingSlot.room so the training days can be derived.
   *  Use a free-form key (e.g. 'Umkleiden') for rooms without training. */
  room: string;
  /** Label shown on the map marker. */
  label: string;
  /** Position of the PIN CENTRE in percent of the map image (0 = left/top).
   *  The label box grows from the pin towards `side`, so its width does not
   *  influence where the pin lands. */
  x: number;
  y: number;
  /** Side the label box sits on. Default: 'right'. */
  side?: 'left' | 'right';
  /** Training room by default. Use 'facility' for supporting locations. */
  tone?: 'room' | 'facility';
}

export interface Coach {
  name: string;
  role: string;
  belt: string;
  bio?: string;
  /** Quippy one-liner shown under the belt. */
  tagline?: string;
  /** Path relative to /public, e.g. "/images/coach-1.svg" */
  photo: string;
  /** Optional action shot (square) shown on hover, e.g. "/images/coaches/bjarne-action.jpg" */
  photoHover?: string;
  /** Alt text describing the photo for screen readers. */
  photoAlt: string;
}

export interface PriceItem {
  name: string;
  price: string;
  note?: string;
}

// === Club / brand =========================================================
export const club = {
  name: 'BJJ Heidelberg',
  shortName: 'BJJ/HD',
  tagline: 'Brazilian Jiu-Jitsu in Heidelberg',
  // Logo lives in /public. Replace with your own file.
  logo: '/images/logo.svg',
  logoAlt: 'Logo BJJ/HD',
  // Default thumbnail shown when a page URL is shared on social media / chat.
  // Path relative to /public. For best results use a 1200×630 PNG or JPG
  // (SVG is NOT supported by most link-preview crawlers).
  ogImage: '/images/bjj-heidelberg-group-preview.jpg',
  ogImageAlt: 'Gruppenfoto von BJJ Heidelberg auf der Trainingsmatte',
};

// === Contact details ======================================================
export const contact = {
  legalEntity: 'BJJ Heidelberg e.V.', // Eingetragener Verein. Eigenständiger Verein, nicht Teil der TSG.
  // Vereinsregister – Impressum.
  registerCourt: 'Amtsgericht Mannheim',
  registerNumber: 'VR 704980',
  // Vertretungsberechtigte:r (Vorstand) – fürs Impressum
  representative: 'Jan-Benedikt Jagusch',
  // Vereinssitz / eingetragene Anschrift – Impressum, Datenschutz, Footer
  street: 'Schröderstraße 21',
  zip: '69120',
  city: 'Heidelberg',
  country: 'Deutschland',
  email: 'info@bjj-heidelberg.org',
  // Trainingsort (kann von der Vereinsanschrift abweichen) – Abschnitt "Ort"
  venue: 'TSG 78 Heidelberg',
  venueStreet: 'Tiergartenstraße 9–11',
  venueZip: '69120',
  venueCity: 'Heidelberg',
  // Optional Google Maps link (opens externally, no embed/tracking).
  mapsUrl:
    'https://maps.google.com/?q=Tiergartenstra%C3%9Fe+9-11+69120+Heidelberg',
};

// === Social media ========================================================
// Plain links only – no embeds, no widgets, no tracking pixels. Leave a value
// empty (or remove the key) to hide the link.
export const social = {
  instagram: 'https://www.instagram.com/bjj.heidelberg/',
  /** Handle shown as the link label. */
  instagramHandle: '@bjj.heidelberg',
};

// === Venue map ============================================================
// Self-hosted aerial photo of the TSG campus with markers for the buildings we
// train in. No third-party map embed → no cookies, no consent banner.
//
// Image source: LGL Baden-Württemberg, digital orthophoto (DOP20), open data.
// Reproduce / re-fetch the exact same frame with:
//   https://owsproxy.lgl-bw.de/owsproxy/ows/WMS_LGL-BW_ATKIS_DOP_20_C
//     ?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IMAGES_DOP_20_RGB
//     &CRS=EPSG:4326&BBOX=49.416625,8.6564,49.418875,8.6615
//     &WIDTH=3694&HEIGHT=2488&FORMAT=image/png
// The BBOX covers ~369 x 249 m; WIDTH/HEIGHT match that ratio so the image is
// not distorted. Marker coordinates below are percentages of this BBOX, so they
// stay correct if you re-request the image at another resolution.
export const venueMap = {
  /** Alt text for the aerial photo. */
  alt: 'Luftbild des TSG-Areals an der Tiergartenstraße mit markierten Trainingsgebäuden Athleticon und Gymnastikraum, den Umkleiden sowie Haupteingang und Eingang zum Athleticon',
  /** Attribution shown below the image.
   *  Wording is prescribed by the WMS AccessConstraints of the data source:
   *  "Als Rechteinhaber und Bereitsteller ist die Datenhaltende Stelle, sowie
   *  das Jahr des Datenbezugs in Klammern anzugeben. Beispiel für
   *  Quellenvermerk: LGL-BW (2024) Datenlizenz Deutschland - Namensnennung -
   *  Version 2.0, www.lgl-bw.de"
   *  → Keep the format and update the year if you re-fetch the image. */
  attribution: 'Luftbild: LGL-BW (2026) Datenlizenz Deutschland - Namensnennung - Version 2.0, www.lgl-bw.de',
  /** Link target for the licence name in the attribution line. */
  licenceUrl: 'https://www.govdata.de/dl-de/by-2-0',
  buildings: [
    {
      room: 'Athleticon',
      label: 'Athleticon',
      x: 17.5,
      y: 43.0,
      side: 'right',
    },
    {
      room: 'Gymnastikraum',
      label: 'Gymnastikraum',
      x: 41.2,
      y: 60.5,
      side: 'right',
    },
    {
      // No matching trainingSchedule entry → shown without weekdays.
      room: 'Umkleiden',
      label: 'Umkleiden',
      x: 30.0,
      y: 39.0,
      side: 'right',
      tone: 'facility',
    },
    {
      room: 'Eingang Athleticon',
      label: 'Eingang Athleticon',
      x: 19.3,
      y: 51.5,
      side: 'right',
      tone: 'facility',
    },
    {
      room: 'Haupteingang',
      label: 'Haupteingang',
      x: 81.8,
      y: 43.0,
      side: 'left',
      tone: 'facility',
    },
  ] satisfies VenueBuilding[],
};

// === About / Club =========================================================
export const about = {
  founded: '2026',
  paragraphs: [
    'BJJ Heidelberg wurde 2026 gegründet. Unser Ziel ist es, dir solides Brazilian Jiu-Jitsu in einer Atmosphäre beizubringen, in der sich absolute Anfänger und erfahrene Kampfsportler gleichermaßen willkommen fühlen.',
    'Wir sind ein gemeinschaftlich geführter Verein. Sauberes Jiu-Jitsu, gegenseitiger Respekt und Spaß auf der Matte stehen an erster Stelle – nicht das Ego.',
  ],
};

// === Head coach ===========================================================
export const headCoach = {
  name: 'Ben',
  role: 'Cheftrainer',
  belt: 'Schwarzgurt',
  photo: '/images/coaches/ben.jpg',
  photoAlt: 'Porträtfoto von Cheftrainer Ben',
  paragraphs: [
    'Bens BJJ-Reise startete 2011 in Hannover unter Douglas Mayer, nachdem er zwei Jahre lang Ju-Jutsu als Einstiegsdroge ausprobiert hatte. In den Jahren darauf führte ihn das Leben nach Heidelberg, wo er im AC Ziegelhausen gemeinsam mit Mitstreitern eine BJJ-Sparte ins Leben rief. Die ersten sieben Jahre fand er sich häufig auf Wettkämpfen im In- und Ausland wieder. 2019 wechselte er nach Handschuhsheim, wo er im Trainer-Duo die sportliche und strukturelle Leitung der BJJ-Sparte übernahm. 2023 verliehen ihm Tomi Kareela und Tuomas Ylinampa den Schwarzgurt. Seit 2026 gehört er zur sportlichen Leitung des BJJ Heidelberg e.V.',
    'Bens Jiu-Jitsu ist von grundlegenden Basiselementen geprägt. Genau wie sein metallischer Musikgeschmack: simpel und intensiv. Er glaubt fest an stabile Fundamente und ein druckorientiertes Spiel. Er glaubt auch an eine offene Betrachtung des Sports und eine ebenso offene Lebenseinstellung. Training sollte immer fordernd sein, im besten Fall körperlich und kognitiv. In seinem Training soll es stets um die Sache Jiu-Jitsu gehen, um die innere und körperliche Auseinandersetzung und um das aktive Machen.',
    'Spread the love.',
  ],
};

// === Training schedule ====================================================
export const trainingSchedule: TrainingSlot[] = [
  {
    day: 'Thursday',
    time: '18:00 – 19:30',
    title: 'BJJ-Training',
    room: 'Athleticon',
  },
  {
    day: 'Friday',
    time: '18:30 – 20:00',
    title: 'BJJ-Training',
    room: 'Gymnastikraum',
  },
  {
    day: 'Saturday',
    time: '11:00 – 12:30',
    title: 'Open Mat',
    room: 'Athleticon',
  },
];

// === Coaches ==============================================================
export const coaches: Coach[] = [
  {
    name: 'Bjarne',
    role: 'Trainer',
    belt: 'Lila Gurt',
    tagline: 'Judo-Braungurt. Du lernst die Hallendecke gleich aus nächster Nähe kennen.',
    photo: '/images/coaches/bjarne.jpg',
    photoHover: '/images/coaches/bjarne-action.jpg',
    photoAlt: 'Porträtfoto von Trainer Bjarne',
  },
  {
    name: 'Jan',
    role: 'Trainer',
    belt: 'Lila Gurt',
    tagline: 'Sieht steif aus, ist es nicht. Holt sich deinen Rücken und entschuldigt sich danach.',
    photo: '/images/coaches/jan.jpg',
    photoHover: '/images/coaches/jan-action.jpg',
    photoAlt: 'Porträtfoto von Trainer Jan',
  },
  {
    name: 'Katja',
    role: 'Trainerin',
    belt: 'Blauer Gurt',
    tagline: 'Ihre Guard zu passieren ist ein Langzeitprojekt. Proviant nicht vergessen.',
    photo: '/images/coaches/katja.jpg',
    photoAlt: 'Porträtfoto von Trainerin Katja',
  },
];

// === Pricing ==============================================================
// `price` carries only the amount; the "/ month" suffix is localized in the UI.
export const pricing: PriceItem[] = [
  { name: 'Erwachsene', price: '€35' },
  {
    name: 'Jugendliche',
    price: '€25',
    note: 'Unter 18 Jahren',
  },
  {
    name: 'Ermäßigt',
    price: '€25',
    note: 'Für Schüler, Studierende und Auszubildende mit gültigem Nachweis.',
  },
];

// === Campai application forms =============================================
export const campai = {
  scriptSrc: 'https://app.campai.com/scripts/embeddable.js',
  // Free trial class registration – the primary call to action.
  trialFormSrc:
    'https://app.campai.com/em/a3f04/applications/6a40d273f3a3d5b149e14acc',
  // Full membership application.
  membershipFormSrc:
    'https://app.campai.com/em/a3f04/applications/6a3149bfd9ff99f706bccaa2',
  // Registration form for the beginners course (signup only, no payment).
  beginnersCourseSrc:
    'https://app.campai.com/em/a3f04/applications/6abf8fe5f4fcc9b0e43d9ddd',
  // One checkout for the full January 2027 beginners course.
  beginnersTicketSrc:
    'https://app.campai.com/em/a3f04/events/6b338467c55680da24c9d44e',
  // One-use ticket card for instructed classes (non-members, after the trial).
  ticketCardUrl:
    'https://app.campai.com/app/shop/6b37b1bcca5a8614816475cf/punch-cards/6b37b103385bf6320d742b32',
};

// === Beginners course / Anfängerkurs =====================================
// Standalone 8-week intro course, advertised on /beginners.
export const beginnersCourse = {
  classes: 8,
  weekday: 'Donnerstag',
  time: '18:00',
  startDate: '21. Januar 2027',
  bookingDeadline: '18. Februar 2027 um 18:00 Uhr',
  endDate: '11. März 2027',
  /** Fee for the rest of the course, due only if you continue after the
   *  free first session. */
  price: '60 €',
  room: 'Athleticon',
};

// === Documents / Vereinsdokumente =========================================
export interface ClubDocument {
  title: string;
  /** Short description shown under the title. */
  description: string;
  /** Path relative to /public, e.g. "/documents/satzung.pdf". */
  file: string;
}

export const documents: ClubDocument[] = [
  {
    title: 'Satzung',
    description: 'Die Vereinssatzung von BJJ Heidelberg.',
    file: '/documents/satzung.pdf',
  },
  {
    title: 'Beitragsordnung',
    description: 'Übersicht der Mitgliedsbeiträge und Gebühren.',
    file: '/documents/beitragsordnung.pdf',
  },
];

// === Guidelines / Trainingsregeln =========================================
export interface GuidelineItem {
  title: string;
  text: string;
}

export interface GuidelineGroup {
  /** Stable, language-neutral id used for the section anchor. */
  id: string;
  category: string;
  items: GuidelineItem[];
}

export const guidelines: GuidelineGroup[] = [
  {
    id: 'hygiene',
    category: 'Hygiene',
    items: [
      {
        title: 'Bleib zu Hause, wenn du krank bist',
        text: 'Wenn du Anzeichen einer Erkältung oder Krankheit bemerkst, bleib bitte zu Hause, um deine Trainingspartner nicht anzustecken.',
      },
      {
        title: 'Keine Schuhe auf der Matte',
        text: 'Damit kein Schmutz und keine Bakterien auf die Matte gelangen, zieh deine Schuhe aus, bevor du sie betrittst.',
      },
      {
        title: 'Geh nicht barfuß von der Matte',
        text: 'Vor allem nicht zur Toilette! Nutze Schlappen, wann immer du die Matte verlässt.',
      },
      {
        title: 'Wasch deine Ausrüstung',
        text: 'Wasch deinen Gi und deine Kleidung nach jedem Training – inklusive deines Gurts.',
      },
      {
        title: 'Halte deine Nägel kurz',
        text: 'Lange Finger- und Fußnägel sind ein Verletzungsrisiko für deine Partner. Bitte schneide sie vor dem Training.',
      },
      {
        title: 'Schmuck und Piercings ablegen',
        text: 'Sie können sich verfangen und dich oder andere verletzen.',
      },
      {
        title: 'Benutze Deo',
        text: 'Niemand trainiert gern mit einem unangenehm riechenden Partner. Bitte benutze vor dem Training Deo.',
      },
      {
        title: 'Kein Training mit offenen Wunden',
        text: 'Wenn du offene Wunden oder Hautausschläge hast, setz bitte aus, um nichts zu übertragen.',
      },
    ],
  },
  {
    id: 'safety',
    category: 'Sicherheit',
    items: [
      {
        title: 'Verletze deine Partner nicht',
        text: 'Die Sicherheit von dir und deinen Trainingspartnern steht über allem anderen.',
      },
      {
        title: 'Manche Techniken sind nicht erlaubt',
        text: 'Aus Sicherheitsgründen vermeiden wir bestimmte Techniken, z. B. Slams, Jumping Guard, Scherenwürfe, Neck Cranks und Heel Hooks im Gi.',
      },
      {
        title: 'Sprich dich mit deinem Partner ab',
        text: 'Flow Rolling oder eine Wettkampfrunde? Beinhebel erlaubt oder nicht? Klärt das vorher.',
      },
      {
        title: 'Beginnt sitzend, wenn die Matte voll ist',
        text: 'Wenn es voll wird, lasst Takedowns weg, um nicht aufeinander zu treten.',
      },
      {
        title: 'Achte auf deine Umgebung',
        text: 'Auf einer vollen Matte achtet aufeinander, um Zusammenstöße zu vermeiden.',
      },
      {
        title: 'Beachte Größenunterschiede',
        text: 'Wenn du mit kleineren Partnern rollst, nutze Technik statt Kraft und kontrolliere dein Gewicht.',
      },
      {
        title: 'Setze Submissions kontrolliert an',
        text: 'Training ist kein Wettkampf. Setze Submissions langsam an und gib deinem Partner Zeit zum Abklopfen.',
      },
      {
        title: 'Klopf früh und jederzeit ab',
        text: 'Wenn du in einer Submission gefangen bist, klopf ab. Deine Gesundheit ist wichtiger als dein Ego.',
      },
      {
        title: 'Setz eine Runde aus, wenn nötig',
        text: 'Brauchst du eine Pause? Kein Problem – setz ruhig eine Runde aus.',
      },
      {
        title: 'Melde Verletzungen',
        text: 'Wenn sich jemand verletzt, sag uns sofort Bescheid, damit wir helfen können.',
      },
    ],
  },
  {
    id: 'training',
    category: 'Training',
    items: [
      {
        title: 'Passe die Intensität an',
        text: 'Nicht jede Runde ist eine Wettkampfrunde. Passe dich an Können, Größe, Alter und Energie deines Partners an.',
      },
      {
        title: 'Du darfst jeden ablehnen',
        text: 'Du musst mit niemandem rollen, mit dem du nicht willst – aus welchem Grund auch immer.',
      },
      {
        title: 'Stell Fragen',
        text: 'Vor, während und nach dem Training. Wir sind alle hier, um zu lernen – es gibt keine dummen Fragen.',
      },
      {
        title: 'Cross-Training ist willkommen',
        text: 'Wir freuen uns, wenn du andere Gyms besuchst – und wir haben auch gerne Gäste auf unserer Matte.',
      },
      {
        title: 'Hab Spaß!',
        text: 'Für die meisten von uns ist Jiu-Jitsu ein Hobby. Strebe danach, dich zu verbessern, aber hab dabei immer Spaß.',
      },
    ],
  },
  {
    id: 'misc',
    category: 'Sonstiges',
    items: [
      {
        title: 'Sei pünktlich',
        text: 'Komm rechtzeitig vor Trainingsbeginn. Wenn du zu spät bist, steig ruhig und respektvoll ins laufende Training ein.',
      },
      {
        title: 'Gib uns Feedback',
        text: 'Unsere Mitglieder stehen an erster Stelle. Wir freuen uns immer über dein Feedback.',
      },
    ],
  },
];
