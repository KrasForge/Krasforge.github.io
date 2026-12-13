/** Contact and profile links shown under the homepage name and in the header.
 * The CV path is relative to the site base; ProfileLinks adds the base. */
export const profiles = [
  { id: 'email', label: 'Email', href: 'mailto:ilja@krasnjanski.com' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/KrasForge' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ikey' },
  { id: 'orcid', label: 'ORCID', href: 'https://orcid.org/0009-0007-1039-5930' },
  { id: 'cv', label: 'CV', href: '/cv.pdf' }
] as const;
