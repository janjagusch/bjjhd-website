/**
 * Shared German site copy. The site is German only. This file holds:
 *   - the route map (route key → path)
 *   - all repeated UI strings (nav, buttons, headings, weekday labels …)
 *
 * Page-specific prose with inline links lives in the matching content
 * component, since it is easier to read with the markup next to it.
 */

// === Route map ============================================================
// Paths are WITHOUT the deploy base path; wrap them in withBase() at use time.
export const routes = {
  home: '/',
  about: '/ueber-uns',
  beginners: '/einsteiger',
  // Landing page for the 8-week beginners course (not in the main nav).
  course: '/beginners',
  // Ticket purchase for beginners course participants (sent by mail, not in nav).
  courseTicket: '/beginners-ticket',
  // Ticket purchase for non-members (linked from the prices section on home).
  tickets: '/tickets',
  rules: '/regeln',
  signup: '/mitglied-werden',
  confirmation: '/danke',
} as const;

export type RouteKey = keyof typeof routes;

/** Build an anchor link on the home page. */
export function homeAnchor(id: string): string {
  return `${routes.home}#${id}`;
}

// === UI strings ===========================================================
interface ScheduleStrings {
  caption: string;
  day: string;
  time: string;
  class: string;
  room: string;
  roomOnMap: string;
}

interface UI {
  ctaTrial: string;
  ctaMember: string;
  skip: string;
  homeAria: string;
  // Home page
  trainingHeading: string;
  locationHeading: string;
  locationIntro: string;
  mapsLink: string;
  mapsAria: string;
  trialHeading: string;
  pricesHeading: string;
  priceSuffix: string;
  joinHeading: string;
  joinIntro: string;
  // Home "What is BJJ?" teaser
  whatHeading: string;
  whatLink: string;
  // About / Rules
  aboutHeading: string;
  teamHeading: string;
  rulesHeading: string;
  rulesIntro: string;
  signupHeading: string;
  // Confirmation page
  confirmationHeading: string;
  confirmationBody: string;
  confirmationBack: string;
  // Beginner's guide
  beginnersHeading: string;
  beginnersIntro: string;
  // Schedule
  schedule: ScheduleStrings;
  weekdays: Record<string, string>;
  // Footer
  footerContact: string;
  footerLegal: string;
  footerImpressum: string;
  footerDatenschutz: string;
  footerDocuments: string;
}

export const ui: UI = {
  ctaTrial: 'Probetraining buchen',
  ctaMember: 'Mitglied werden',
  skip: 'Zum Inhalt springen',
  homeAria: 'Startseite',
  trainingHeading: 'Training',
  locationHeading: 'Wo wir trainieren',
  locationIntro: 'Wir trainieren in den Räumen der TSG 78 Heidelberg.',
  mapsLink: 'Route auf Google Maps öffnen\u00a0↗',
  mapsAria: 'Route auf Google Maps öffnen (öffnet in einem neuen Tab)',
  trialHeading: 'Probetraining buchen',
  pricesHeading: 'Preise',
  priceSuffix: '/ Monat',
  joinHeading: 'Bereit beizutreten?',
  joinIntro:
    'Hat dir dein Probetraining gefallen und du möchtest regelmäßig mit uns trainieren? Werde Mitglied und tritt dem Verein bei.',
  whatHeading: 'Was ist Brazilian Jiu-Jitsu?',
  whatLink: 'Zum Einsteiger-Guide →',
  aboutHeading: 'Über uns',
  teamHeading: 'Team',
  rulesHeading: 'Regeln & Richtlinien',
  rulesIntro:
    'Diese Regeln halten unsere Matte sicher, fair und respektvoll für alle. Bitte lies sie – sie gelten für alle, egal ob Anfänger oder Fortgeschrittener.',
  signupHeading: 'Mitglied werden',
  confirmationHeading: 'Vielen Dank!',
  confirmationBody:
    'Wir haben deine Anmeldung erhalten und melden uns so bald wie möglich bei dir. Bitte prüfe auch deinen Spam-Ordner, falls du nichts von uns hörst.',
  confirmationBack: 'Zurück zur Startseite',
  beginnersHeading: 'Einsteiger-Guide',
  beginnersIntro:
    'Neu im Brazilian Jiu-Jitsu? Dieser Guide erklärt, was BJJ ist, wie es funktioniert und was du für dein erstes Training brauchst.',
  schedule: {
    caption: 'Wöchentliche Trainingszeiten',
    day: 'Tag',
    time: 'Zeit',
    class: 'Kurs',
    room: 'Raum',
    roomOnMap: 'Auf der Karte anzeigen',
  },
  weekdays: {
    monday: 'Montag',
    tuesday: 'Dienstag',
    wednesday: 'Mittwoch',
    thursday: 'Donnerstag',
    friday: 'Freitag',
    saturday: 'Samstag',
    sunday: 'Sonntag',
  },
  footerContact: 'Kontakt',
  footerLegal: 'Rechtliches',
  footerImpressum: 'Impressum',
  footerDatenschutz: 'Datenschutz',
  footerDocuments: 'Dokumente',
};
