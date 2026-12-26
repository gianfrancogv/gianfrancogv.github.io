export const LOCALES = ['en', 'es', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const home = (locale: Locale) => (locale === 'en' ? '/' : `/${locale}/`);

const en = {
  language: 'English',
  region: 'en_US',
  changeLanguage: 'change language',
  name: ['Gianfranco', 'Vincenzi'],
  title: 'Gianfranco Vincenzi, front-end developer',
  description: 'Front-end developer building clear, reliable web and mobile interfaces.',
  role: 'Front-end developer building clear, reliable web and mobile interfaces.',
  place: 'Available for remote, hybrid or on-site roles, and open to relocation.',
  skip: 'Skip to experience',
  nav: { experience: 'Experience', education: 'Education', skills: 'Skills' },
  downloadCv: 'Download CV',
  write: 'Write to me',
  xray: {
    label: 'Button seen in X-ray',
    hover: 'It answers before you press.',
    focus: 'It works from the keyboard.',
    active: 'It responds at once.',
    busy: 'It shows that it is working.',
    done: 'It tells you what happened.',
  },
};

const es: typeof en = {
  language: 'Español',
  region: 'es_ES',
  changeLanguage: 'cambiar idioma',
  name: en.name,
  title: 'Gianfranco Vincenzi, desarrollador front-end',
  description: 'Desarrollador front-end. Creo interfaces web y móviles claras y fiables.',
  role: 'Desarrollador front-end. Creo interfaces web y móviles claras y fiables.',
  place: 'Disponible en remoto, híbrido o presencial, y abierto a mudarme.',
  skip: 'Ir a la experiencia',
  nav: { experience: 'Experiencia', education: 'Formación', skills: 'Competencias' },
  downloadCv: 'Descargar CV',
  write: 'Escríbeme',
  xray: {
    label: 'Botón visto en radiografía',
    hover: 'Responde antes de que lo pulses.',
    focus: 'Funciona desde el teclado.',
    active: 'Reacciona al instante.',
    busy: 'Avisa de que está trabajando.',
    done: 'Te dice qué ha pasado.',
  },
};

const it: typeof en = {
  language: 'Italiano',
  region: 'it_IT',
  changeLanguage: 'cambia lingua',
  name: en.name,
  title: 'Gianfranco Vincenzi, sviluppatore front-end',
  description: 'Sviluppatore front-end. Creo interfacce web e mobile chiare e affidabili.',
  role: 'Sviluppatore front-end. Creo interfacce web e mobile chiare e affidabili.',
  place: 'Disponibile da remoto, in ibrido o in presenza, e disposto a trasferirmi.',
  skip: 'Vai all’esperienza',
  nav: { experience: 'Esperienza', education: 'Formazione', skills: 'Competenze' },
  downloadCv: 'Scarica CV',
  write: 'Scrivimi',
  xray: {
    label: 'Pulsante visto ai raggi X',
    hover: 'Risponde prima che tu lo prema.',
    focus: 'Funziona da tastiera.',
    active: 'Reagisce all’istante.',
    busy: 'Mostra che sta lavorando.',
    done: 'Ti dice che cosa è successo.',
  },
};

export const copy: Record<Locale, typeof en> = { en, es, it };
