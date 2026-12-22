export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const site = {
  name: 'Andrea Gastaldi',
  email: 'gastaldimx@gmail.com',
  linkedin: '#',
  instagram: '#',
  cv: { es: '/cv/Andrea_Gastaldi_CV_ES.pdf', en: '/cv/Andrea_Gastaldi_CV_EN.pdf' },
  tools: [
    { name: 'Figma', src: '/images-about-me/figma.png' },
    { name: 'Photoshop', src: '/images-about-me/photoshop.png' },
    { name: 'Procreate', src: '/images-about-me/procreate.png' },
    { name: 'Miro', src: '/images-about-me/miro.png' },
    { name: 'Trello', src: '/images-about-me/trello.png' },
  ],
};

export const ui = {
  es: {
    meta: { role: 'Diseñadora UI/UX y Desarrolladora Web', description: 'Portafolio de Andrea Gastaldi: proyectos, casos de estudio y contacto.' },
    nav: { about: 'Sobre mí', projects: 'Proyectos', cases: 'Casos de estudio', contact: 'Contacto' },
    hero: {
      eyebrow: 'Diseño UI/UX · Desarrollo web',
      title: 'Diseño cosas que la gente recuerda.',
      intro: 'Una frase sobre lo que haces y para quién lo haces.',
      cta1: 'Ver proyectos',
      cta2: 'Leer casos de estudio',
    },
    about: {
      title: 'Sobre mí',
      paragraphs: [
        'Dos o tres frases sobre tu trayectoria y lo que mueve tu trabajo.',
        'Una frase sobre tu enfoque, tus herramientas o lo que buscas.',
      ],
      tools: 'Herramientas',
    },
    projects: { title: 'Proyectos', more: 'Más a fondo →' },
    cases: { title: 'Casos de estudio', blurb: 'El proceso detrás de proyectos seleccionados: problema, enfoque y resultado.', all: 'Ver todos los casos →', back: '← Volver al inicio', backList: '← Todos los casos' },
    contact: {
      title: 'Contacto',
      blurb: '¿Tienes un proyecto en mente? Escríbeme a',
      name: 'Nombre', email: 'Correo', message: 'Mensaje', send: 'Enviar',
    },
    cta: { title: '¿Quieres la versión corta?', blurb: 'Descarga mi CV en PDF.', button: 'Descarga mi CV' },
    footer: { nav: 'Navegación', contact: 'Contacto', cv: 'Descargar CV', rights: 'Todos los derechos reservados.', top: 'Volver arriba ↑', copy: 'Copiar correo', copied: '¡Copiado!' },
    notFound: { text: 'Esa página no existe.', home: 'Ir al inicio' },
    projectList: [
      { title: 'Proyecto Uno', description: 'Breve descripción del proyecto.', tags: ['Web', 'UI'], href: '#' },
      { title: 'Proyecto Dos', description: 'Breve descripción del proyecto.', tags: ['Branding'], href: '#' },
      { title: 'Proyecto Tres', description: 'Breve descripción del proyecto.', tags: ['App', 'UX'], href: '#' },
    ],
  },
  en: {
    meta: { role: 'UI/UX Designer & Web Developer', description: 'Portfolio of Andrea Gastaldi: projects, case studies and contact.' },
    nav: { about: 'About', projects: 'Projects', cases: 'Case studies', contact: 'Contact' },
    hero: {
      eyebrow: 'UI/UX design · Web development',
      title: 'Designing things people remember.',
      intro: 'One sentence about what you do and who you do it for.',
      cta1: 'View projects',
      cta2: 'Read case studies',
    },
    about: {
      title: 'About me',
      paragraphs: [
        'Two or three sentences about your background and what drives your work.',
        'One sentence about your approach, tools, or what you are looking for.',
      ],
      tools: 'Tools',
    },
    projects: { title: 'Projects', more: 'Deep dives →' },
    cases: { title: 'Case studies', blurb: 'The process behind selected projects: problem, approach, result.', all: 'See all case studies →', back: '← Back home', backList: '← All case studies' },
    contact: {
      title: 'Contact',
      blurb: 'Have a project in mind? Write to',
      name: 'Name', email: 'Email', message: 'Message', send: 'Send',
    },
    cta: { title: 'Want the short version?', blurb: 'Download my résumé as a PDF.', button: 'Download my résumé' },
    footer: { nav: 'Navigation', contact: 'Contact', cv: 'Download résumé', rights: 'All rights reserved.', top: 'Back to top ↑', copy: 'Copy email', copied: 'Copied!' },
    notFound: { text: "That page doesn't exist.", home: 'Go home' },
    projectList: [
      { title: 'Project One', description: 'Short description of the project.', tags: ['Web', 'UI'], href: '#' },
      { title: 'Project Two', description: 'Short description of the project.', tags: ['Branding'], href: '#' },
      { title: 'Project Three', description: 'Short description of the project.', tags: ['App', 'UX'], href: '#' },
    ],
  },
} as const;
