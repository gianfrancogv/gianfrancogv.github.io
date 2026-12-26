import type { Locale } from './copy';

export const EMAIL = 'gianfrancogv@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/gianfrancogv';
export const cvPath = (locale: Locale) => `/cv/gian-franco-garcia-vincenzi-${locale}.pdf`;

const en = {
  jobs: [
    {
      company: 'ConvertLabs',
      url: 'https://convertlabs.io/',
      role: 'Front-end developer',
      dates: 'January 2021 to present',
      place: '',
      points: [
        'Develop and maintain the front end of a booking, scheduling and payments platform used by 1,000+ companies: calendar, booking forms, invoicing, customer portal, admin dashboard and product website.',
        'Co-develop the iOS and Android app for service teams with React Native, Expo and TypeScript: job schedule, availability, job details and time tracking. Available on the App Store and Google Play.',
        'Migrated the admin dashboard from Vue 2 to Vue 3 and Element Plus, with a token-based design system and Playwright visual regression tests.',
        'Implement full-stack features with Laravel, MySQL and REST APIs, including pricing logic and Stripe payments, covered by PHPUnit feature tests.',
        'Built multilingual booking forms in English, Spanish and French, with AI-assisted translation through the Claude API.',
        'Develop and maintain 20+ SEO-ready WordPress themes, first with ACF and now with custom Gutenberg blocks.',
        'Co-develop a block-based page builder for WordPress, with 25+ custom blocks and a visual editor with live preview.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'WordPress developer and technical support',
      dates: 'January 2021 to January 2025',
      place: 'Alongside ConvertLabs',
      points: [
        'Developed, updated and maintained WordPress websites with Elementor and ACF.',
        'Administered hosting, domains, DNS and SSL certificates, and gave technical support to clients.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Junior front-end developer',
      dates: 'June to October 2020',
      place: 'Buenos Aires, Argentina',
      points: ['Developed responsive web pages with HTML, CSS and JavaScript.'],
    },
  ],
  personal: 'Personal projects: Mesaldo (React, TypeScript, Supabase) and Quinimundial (Vue 3, Tailwind CSS, Supabase).',
  skills: [
    ['Front end', 'JavaScript, TypeScript, Vue 2 and 3, React, HTML, CSS, Sass, Tailwind CSS'],
    ['Mobile', 'React Native, Expo, iOS and Android'],
    ['Interfaces', 'Design systems, Element Plus, accessibility (WCAG), Core Web Vitals, SEO, i18n'],
    ['WordPress', 'Custom themes, Gutenberg blocks, ACF, Elementor, structured data'],
    ['Back end', 'PHP, Laravel, MySQL, REST APIs, Supabase, Stripe'],
    ['Testing', 'Playwright, Vitest, PHPUnit, visual regression testing'],
    ['AI development', 'Claude Code, Cursor, Claude API, MCP, AI code review'],
  ],
  educationTitle: 'Education',
  education: [
    ['Civil engineering', 'Universidad Nacional Experimental del Táchira (UNET), Venezuela', 'Completed the basic engineering cycle (6\u00a0of\u00a010\u00a0semesters)'],
    ['Secondary education', 'U.E. Colegio San José', ''],
  ],
  languagesTitle: 'Languages',
  languages: [['Spanish', 'Native'], ['English', 'Advanced'], ['Italian', 'Intermediate']],
  coursesTitle: 'Courses',
  courses: [
    ['React JS', 'Coderhouse, 2023 to 2024'],
    ['UX/UI fundamentals', 'Crehana, 2022'],
    ['Vue.js', 'Udemy, 2021'],
    ['Modern JavaScript', 'Udemy, 2020'],
    ['Full-stack web development', 'Acámica, 2018 to 2019'],
  ],
  close: 'Hiring a front-end developer?',
};

const es: typeof en = {
  jobs: [
    {
      company: 'ConvertLabs',
      url: 'https://convertlabs.io/',
      role: 'Desarrollador front-end',
      dates: 'Enero de 2021 a la actualidad',
      place: '',
      points: [
        'Desarrollo y mantenimiento del front-end de una plataforma de reservas, agenda y pagos que usan más de 1.000 empresas: calendario, formularios de reserva, facturación, portal de clientes, panel de administración y web.',
        'Desarrollo conjunto de la app para iOS y Android de los equipos de servicio, con React Native, Expo y TypeScript: agenda, disponibilidad, detalle de los trabajos y control de tiempo. Disponible en App Store y Google Play.',
        'Migración del panel de administración de Vue 2 a Vue 3 y Element Plus, con un sistema de diseño basado en tokens y pruebas de regresión visual en Playwright.',
        'Funcionalidades full-stack con Laravel, MySQL y API REST, incluidas la lógica de precios y los pagos con Stripe, con pruebas en PHPUnit.',
        'Formularios de reserva en inglés, español y francés, con traducción asistida mediante la API de Claude.',
        'Desarrollo y mantenimiento de más de 20 temas de WordPress preparados para SEO, primero con ACF y ahora con bloques propios de Gutenberg.',
        'Desarrollo conjunto de un constructor de páginas por bloques para WordPress, con más de 25 bloques propios y un editor visual con vista previa.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'Desarrollador WordPress y soporte técnico',
      dates: 'Enero de 2021 a enero de 2025',
      place: 'En paralelo a ConvertLabs',
      points: [
        'Desarrollo, actualización y mantenimiento de webs en WordPress con Elementor y ACF.',
        'Administración de hosting, dominios, DNS y certificados SSL, y soporte técnico a clientes.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Desarrollador front-end junior',
      dates: 'Junio a octubre de 2020',
      place: 'Buenos Aires, Argentina',
      points: ['Desarrollo de páginas web responsive con HTML, CSS y JavaScript.'],
    },
  ],
  personal: 'Proyectos personales: Mesaldo (React, TypeScript, Supabase) y Quinimundial (Vue 3, Tailwind CSS, Supabase).',
  skills: [
    ['Front-end', 'JavaScript, TypeScript, Vue 2 y 3, React, HTML, CSS, Sass, Tailwind CSS'],
    ['Móvil', 'React Native, Expo, iOS y Android'],
    ['Interfaces', 'Sistemas de diseño, Element Plus, accesibilidad (WCAG), Core Web Vitals, SEO, i18n'],
    ['WordPress', 'Temas a medida, bloques de Gutenberg, ACF, Elementor, datos estructurados'],
    ['Back-end', 'PHP, Laravel, MySQL, API REST, Supabase, Stripe'],
    ['Pruebas', 'Playwright, Vitest, PHPUnit, pruebas de regresión visual'],
    ['Desarrollo con IA', 'Claude Code, Cursor, API de Claude, MCP, revisión de código con IA'],
  ],
  educationTitle: 'Formación',
  education: [
    ['Ingeniería civil', 'Universidad Nacional Experimental del Táchira (UNET), Venezuela', 'Ciclo básico de ingeniería aprobado (6\u00a0de\u00a010\u00a0semestres)'],
    ['Educación secundaria', 'U.E. Colegio San José', ''],
  ],
  languagesTitle: 'Idiomas',
  languages: [['Español', 'Nativo'], ['Inglés', 'Avanzado'], ['Italiano', 'Intermedio']],
  coursesTitle: 'Cursos',
  courses: [
    ['React JS', 'Coderhouse, 2023 a 2024'],
    ['Fundamentos de UX/UI', 'Crehana, 2022'],
    ['Vue.js', 'Udemy, 2021'],
    ['JavaScript moderno', 'Udemy, 2020'],
    ['Desarrollo web full-stack', 'Acámica, 2018 a 2019'],
  ],
  close: '¿Buscas un desarrollador front-end?',
};

const it: typeof en = {
  jobs: [
    {
      company: 'ConvertLabs',
      url: 'https://convertlabs.io/',
      role: 'Sviluppatore front-end',
      dates: 'Gennaio 2021 – oggi',
      place: '',
      points: [
        'Sviluppo e manutenzione del front-end di una piattaforma di prenotazioni, pianificazione e pagamenti utilizzata da oltre 1.000 aziende: calendario, moduli di prenotazione, fatturazione, portale clienti, pannello di amministrazione e sito web.',
        'Sviluppo in team dell’app iOS e Android per le squadre operative, con React Native, Expo e TypeScript: agenda, disponibilità, dettagli dei lavori e registrazione delle ore. Disponibile su App Store e Google Play.',
        'Migrazione del pannello di amministrazione da Vue 2 a Vue 3 ed Element Plus, con un design system basato su token e test di regressione visiva in Playwright.',
        'Sviluppo di funzionalità full-stack con Laravel, MySQL e API REST, incluse la logica dei prezzi e i pagamenti con Stripe, con test in PHPUnit.',
        'Sviluppo di moduli di prenotazione in inglese, spagnolo e francese, con traduzione assistita tramite l’API di Claude.',
        'Sviluppo e manutenzione di oltre 20 temi WordPress ottimizzati per la SEO, prima con ACF e ora con blocchi Gutenberg personalizzati.',
        'Sviluppo in team di un page builder a blocchi per WordPress, con oltre 25 blocchi personalizzati e un editor visuale con anteprima in tempo reale.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'Sviluppatore WordPress e supporto tecnico',
      dates: 'Gennaio 2021 – gennaio 2025',
      place: 'In parallelo a ConvertLabs',
      points: [
        'Sviluppo, aggiornamento e manutenzione di siti WordPress con Elementor e ACF.',
        'Gestione di hosting, domini, DNS e certificati SSL, e assistenza tecnica ai clienti.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Sviluppatore front-end junior',
      dates: 'Giugno – ottobre 2020',
      place: 'Buenos Aires, Argentina',
      points: ['Sviluppo di pagine web responsive con HTML, CSS e JavaScript.'],
    },
  ],
  personal: 'Progetti personali: Mesaldo (React, TypeScript, Supabase) e Quinimundial (Vue 3, Tailwind CSS, Supabase).',
  skills: [
    ['Front-end', 'JavaScript, TypeScript, Vue 2 e 3, React, HTML, CSS, Sass, Tailwind CSS'],
    ['Mobile', 'React Native, Expo, iOS e Android'],
    ['Interfacce', 'Design system, Element Plus, accessibilità (WCAG), Core Web Vitals, SEO, i18n'],
    ['WordPress', 'Temi personalizzati, blocchi Gutenberg, ACF, Elementor, dati strutturati'],
    ['Back-end', 'PHP, Laravel, MySQL, API REST, Supabase, Stripe'],
    ['Test', 'Playwright, Vitest, PHPUnit, test di regressione visiva'],
    ['Sviluppo con IA', 'Claude Code, Cursor, API di Claude, MCP, code review con IA'],
  ],
  educationTitle: 'Formazione',
  education: [
    ['Ingegneria civile', 'Universidad Nacional Experimental del Táchira (UNET), Venezuela', 'Ciclo di base di ingegneria completato (6\u00a0semestri\u00a0su\u00a010)'],
    ['Istruzione secondaria', 'U.E. Colegio San José', ''],
  ],
  languagesTitle: 'Lingue',
  languages: [['Spagnolo', 'Madrelingua'], ['Inglese', 'Avanzato'], ['Italiano', 'Intermedio']],
  coursesTitle: 'Corsi',
  courses: [
    ['React JS', 'Coderhouse, 2023 – 2024'],
    ['Fondamenti di UX/UI', 'Crehana, 2022'],
    ['Vue.js', 'Udemy, 2021'],
    ['JavaScript moderno', 'Udemy, 2020'],
    ['Sviluppo web full-stack', 'Acámica, 2018 – 2019'],
  ],
  close: 'Cerchi uno sviluppatore front-end?',
};

export const resume: Record<Locale, typeof en> = { en, es, it };
