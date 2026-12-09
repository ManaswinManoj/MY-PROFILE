import React from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

const footerLinks = [
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Awards & Research', id: 'achievements' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Certifications', id: 'certifications' }
];

export const Footer = () => {
  const year = new Date().getFullYear();
  const socials = [
    { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: Github, href: personalInfo.github, label: 'GitHub' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' }
  ];

  return (
    <footer id="contact" className="bg-netflix-darker border-t border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div className="lg:col-span-2">
            <p className="text-netflix-red font-display text-2xl tracking-[0.15em] mb-3">MANASWIN</p>
            <h2 className="text-foreground text-xl font-semibold mb-2">Let&apos;s talk product.</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 max-w-md">
              Open to AI product manager roles in fintech, payments and enterprise AI. The fastest way to reach me is email.
            </p>
            <div className="space-y-2">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors text-sm">
                <Mail className="w-4 h-4" /> {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors text-sm">
                <Phone className="w-4 h-4" /> {personalInfo.phone}
              </a>
              <p className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" /> {personalInfo.location}
              </p>
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-foreground font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-muted-foreground hover:text-foreground transition-colors text-sm">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Connect</h3>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover:bg-accent/70 transition-colors"
                  aria-label={s.label}
                >
                  <s.icon className="w-5 h-5 text-foreground" />
                </a>
              ))}
            </div>
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-netflix-red text-white rounded text-sm font-semibold hover:bg-netflix-red-hover transition-colors"
            >
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs">© {year} {personalInfo.name}</p>
          <p className="text-muted-foreground text-xs">Bangalore, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
