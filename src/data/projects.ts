export interface Project { title: string; description: string; tags: string[]; href: string; image?: string }

export const projects: Project[] = [
  { title: 'Project One', description: 'Short description of the project.', tags: ['Web', 'UI'], href: '#' },
  { title: 'Project Two', description: 'Short description of the project.', tags: ['Branding'], href: '#' },
  { title: 'Project Three', description: 'Short description of the project.', tags: ['App', 'UX'], href: '#' },
];
