export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const site = {
  name: 'Andrea Gastaldi',
  email: 'gastaldimx@gmail.com',
  whatsapp: '525546431024',   // +52 55 4643 1024
  linkedin: '#',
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
    nav: { about: 'Sobre mí', projects: 'Proyectos', cases: 'Casos', contact: 'Contacto' },
    hero: {
      eyebrow: 'Diseño UI/UX · Desarrollo web',
      title: 'Diseño cosas que la gente recuerda.',
      intro: 'Una frase sobre lo que haces y para quién lo haces.',
      cta1: 'Ver proyectos',
      cta2: 'Leer casos de estudio',
    },
    about: {
      bio: 'Más de 6 años dedicándome al diseño, con 3 años de experiencia en diseño UI/UX y web, y dominio de front-end. Mi enfoque es visual: cuido cada detalle para que se pueda construir.',
      title: 'Sobre mí',
      paragraphs: [
        'Dos o tres frases sobre tu trayectoria y lo que mueve tu trabajo.',
        'Una frase sobre tu enfoque, tus herramientas o lo que buscas.',
      ],
      tools: 'Herramientas',
      skills: ['UI/UX', 'Prototipado', 'Design systems', 'Wireframes', 'Accesibilidad', 'Investigación UX', 'Front-end dev'],
      toolStack: { title: 'Mis herramientas', desc: 'Las apps con las que diseño, prototipo y organizo mi trabajo.' },
      mySkills: { title: 'Mis habilidades', desc: 'Lo que hago: del research a la interfaz terminada.' },
    },
    projects: { title: 'Proyectos', more: 'Más a fondo →' },
    cases: { title: 'Casos de estudio', blurb: 'El proceso detrás de proyectos seleccionados: problema, enfoque y resultado.', all: 'Ver todos los casos →', back: '← Volver al inicio', backList: '← Todos los casos', client: 'Cliente', role: 'Rol', duration: 'Duración', scope: 'Alcance', team: 'Equipo', prototype: 'Prototipo interactivo', related: 'Mira estos otros proyectos', live: 'Ver sitio en vivo ↗', soon: 'Link en vivo próximamente' },
    contact: {
      title: 'Hablemos de trabajo',
      blurb: 'Busco un equipo de producto o una marca con cultura de diseño para desarrollarme. Si crees que puede ser un match con tu empresa, hablemos.',
      name: 'Nombre', email: 'Correo', message: 'Mensaje', send: 'Enviar',
      write: 'Escríbeme', waText: 'Hola, vi tu portafolio online :) ',
    },
    cta: { title: 'Hablemos de trabajo', blurb: '', button: 'Descargar mi CV' },
    footer: { nav: 'Navegación', contact: 'Contacto', cv: 'Descargar CV', rights: 'Todos los derechos reservados.', developed: 'Desarrollado por', top: 'Volver arriba ↑', copy: 'Copiar correo al portapapeles 📎', copied: '¡Copiado!' },
    notFound: { text: 'Esa página no existe.', home: 'Ir al inicio' },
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
      bio: 'More than 6 years working as a designer, with 3 years of experience in UI/UX and web design and strong front-end skills. My approach is visual: I care about every detail so it can be built.',
      title: 'About me',
      paragraphs: [
        'Two or three sentences about your background and what drives your work.',
        'One sentence about your approach, tools, or what you are looking for.',
      ],
      tools: 'Tools',
      skills: ['UI/UX', 'Prototyping', 'Design systems', 'Wireframes', 'Accessibility', 'UX research', 'Front-end dev'],
      toolStack: { title: 'My Tool Stack', desc: 'The apps I use to design, prototype and organize my work.' },
      mySkills: { title: 'My Skills', desc: 'What I do: from research to finished interface.' },
    },
    projects: { title: 'Projects', more: 'Deep dives →' },
    cases: { title: 'Case studies', blurb: 'The process behind selected projects: problem, approach, result.', all: 'See all case studies →', back: '← Back home', backList: '← All case studies', client: 'Client', role: 'Role', duration: 'Duration', scope: 'Scope', team: 'Team', prototype: 'Interactive prototype', related: 'See these other projects', live: 'View live site ↗', soon: 'Live link coming soon' },
    contact: {
      title: "Let's talk work",
      blurb: "I'm looking for a product team or a brand with a design culture where I can grow. If you think it could be a match with your company, let's talk.",
      name: 'Name', email: 'Email', message: 'Message', send: 'Send',
      write: 'Message me', waText: 'Hi, I saw your portfolio online :) ',
    },
    cta: { title: "Let's talk work", blurb: '', button: 'Download my résumé' },
    footer: { nav: 'Navigation', contact: 'Contact', cv: 'Download résumé', rights: 'All rights reserved.', developed: 'Developed by', top: 'Back to top ↑', copy: 'Copy email to clipboard 📎', copied: 'Copied!' },
    notFound: { text: "That page doesn't exist.", home: 'Go home' },
  },
} as const;
