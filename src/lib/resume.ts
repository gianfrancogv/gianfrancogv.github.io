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
        'Developed the user interface of a platform that 1,000+ companies use to manage bookings, schedules and payments: admin dashboard, invoicing, customer portal, multilingual booking forms and lead forms.',
        'Co-developed the iOS and Android app for service teams with React Native, Expo and TypeScript, live on the App Store and Google Play.',
        'Developed the team calendar, with drag-and-drop scheduling, availability and conflict detection.',
        'Designed and co-developed the CRM interface: leads, customer segments, email campaigns and a visual builder for email and SMS automations.',
        'Migrated the admin dashboard from Vue 2 to Vue 3 (200+ components) and redesigned it with light and dark themes.',
        'Created the product website and landing pages and redesigned the blog for performance, accessibility and SEO.',
        'Shipped full-stack features with Laravel, MySQL and Stripe (pricing, payments, refunds) and 300+ PHPUnit tests.',
        'Delivered 20+ SEO-ready WordPress themes and co-developed their page builder (25+ custom blocks, visual editor).',
        'Resolved technical support cases for customers, from diagnosis to fix.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'WordPress developer and technical support',
      dates: 'January 2021 to January 2025',
      place: 'Alongside ConvertLabs',
      points: [
        'Built and maintained client WordPress websites, landing pages and blogs with Elementor and ACF.',
        'Improved loading speed, mobile layouts and on-page SEO.',
        'Managed hosting, domains, DNS and SSL certificates.',
        'Diagnosed and repaired website faults and gave clients direct technical support.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Junior front-end developer',
      dates: 'June to October 2020',
      place: 'Insurtech, Buenos Aires, AR',
      points: [
        'Developed the dashboard and main interface of an insurance claims platform with Vue.js, HTML, CSS and JavaScript.',
        'Implemented the main views of the platform, such as claims reporting and communications, and responsive pages.',
      ],
    },
  ],
  personal: 'Personal projects: Mesaldo (React, TypeScript, Supabase) and Quinimundial (Vue.js, Tailwind CSS, Supabase).',
  skills: [
    ['Front end', 'JavaScript, TypeScript, Vue.js, React, HTML, CSS, Sass, Tailwind CSS'],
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
        'Desarrollé la interfaz de una plataforma con la que más de 1000 empresas gestionan reservas, agenda y pagos: panel de control, facturación, portal de clientes, formularios de reserva multilingües y formularios de leads.',
        'Construí en equipo la app iOS y Android para equipos de servicio con React Native, Expo y TypeScript, publicada en App Store y Google Play.',
        'Implementé el calendario de equipos, con planificación drag and drop, disponibilidad y detección de conflictos.',
        'Diseñé y desarrollé en equipo la interfaz del CRM: leads, segmentos de clientes, campañas de email y un editor visual de automatizaciones por email y SMS.',
        'Migré el panel de control de Vue 2 a Vue 3 (más de 200 componentes) y rediseñé su interfaz, con tema claro y oscuro.',
        'Creé la web del producto y sus landing pages y rediseñé el blog, con foco en rendimiento, accesibilidad y SEO.',
        'Programé funciones full-stack con Laravel, MySQL y Stripe (precios, pagos, reembolsos) y más de 300 tests PHPUnit.',
        'Desarrollé más de 20 temas de WordPress optimizados para SEO y, en equipo, su constructor de páginas (más de 25 bloques a medida, editor visual).',
        'Resolví incidencias técnicas de clientes, desde el diagnóstico hasta la solución.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'Desarrollador WordPress y soporte técnico',
      dates: 'Enero de 2021 a enero de 2025',
      place: 'En paralelo a ConvertLabs',
      points: [
        'Creé y mantuve sitios web, landing pages y blogs de clientes en WordPress con Elementor y ACF.',
        'Mejoré la velocidad de carga, la adaptación a móviles y el SEO on-page.',
        'Administré hosting, dominios, DNS y certificados SSL.',
        'Diagnostiqué y reparé fallos en los sitios web y presté soporte técnico directo a los clientes.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Desarrollador front-end junior',
      dates: 'Junio a octubre de 2020',
      place: 'Insurtech, Buenos Aires, AR',
      points: [
        'Desarrollé el panel y la interfaz principal de una plataforma de gestión de siniestros con Vue.js, HTML, CSS y JavaScript.',
        'Implementé las vistas para operar la plataforma, como reporte de siniestros y comunicaciones, y páginas web responsive.',
      ],
    },
  ],
  personal: 'Proyectos personales: Mesaldo (React, TypeScript, Supabase) y Quinimundial (Vue.js, Tailwind CSS, Supabase).',
  skills: [
    ['Front-end', 'JavaScript, TypeScript, Vue.js, React, HTML, CSS, Sass, Tailwind CSS'],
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
        'Ho sviluppato l’interfaccia di una piattaforma con cui oltre 1.000 aziende gestiscono prenotazioni, pianificazione e pagamenti: dashboard, fatturazione, portale clienti, form di prenotazione multilingue e form per i lead.',
        'Ho realizzato in team l’app iOS e Android per le squadre operative con React Native, Expo e TypeScript, pubblicata su App Store e Google Play.',
        'Ho implementato il calendario delle squadre, con pianificazione drag and drop, disponibilità e rilevamento dei conflitti.',
        'Ho progettato e sviluppato in team l’interfaccia del CRM: lead, segmenti di clienti, campagne email e un editor visuale di automazioni via email e SMS.',
        'Ho migrato la dashboard da Vue 2 a Vue 3 (oltre 200 componenti) e ridisegnato l’interfaccia, con tema chiaro e scuro.',
        'Ho creato il sito del prodotto e le landing page e ridisegnato il blog, curando prestazioni, accessibilità e SEO.',
        'Ho rilasciato funzionalità full-stack con Laravel, MySQL e Stripe (prezzi, pagamenti, rimborsi) e oltre 300 test PHPUnit.',
        'Ho sviluppato oltre 20 temi WordPress ottimizzati per la SEO e, in team, il loro page builder (oltre 25 blocchi, editor visuale).',
        'Ho risolto i problemi tecnici dei clienti, dalla diagnosi alla soluzione.',
      ],
    },
    {
      company: 'NerdPilots',
      url: '',
      role: 'Sviluppatore WordPress e supporto tecnico',
      dates: 'Gennaio 2021 – gennaio 2025',
      place: 'In parallelo a ConvertLabs',
      points: [
        'Ho realizzato e mantenuto siti web, landing page e blog WordPress per i clienti con Elementor e ACF.',
        'Ho migliorato la velocità di caricamento, la resa su mobile e la SEO on-page.',
        'Ho gestito hosting, domini, DNS e certificati SSL.',
        'Ho diagnosticato e risolto i problemi dei siti e fornito supporto tecnico diretto ai clienti.',
      ],
    },
    {
      company: 'Leverbox',
      url: '',
      role: 'Sviluppatore front-end junior',
      dates: 'Giugno – ottobre 2020',
      place: 'Insurtech, Buenos Aires, AR',
      points: [
        'Ho sviluppato la dashboard e l’interfaccia di una piattaforma per la gestione dei sinistri con Vue.js, HTML, CSS e JavaScript.',
        'Ho implementato le schermate della piattaforma, come denuncia dei sinistri e comunicazioni, e pagine web responsive.',
      ],
    },
  ],
  personal: 'Progetti personali: Mesaldo (React, TypeScript, Supabase) e Quinimundial (Vue.js, Tailwind CSS, Supabase).',
  skills: [
    ['Front-end', 'JavaScript, TypeScript, Vue.js, React, HTML, CSS, Sass, Tailwind CSS'],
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
