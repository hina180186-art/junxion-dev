import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

export function Footer() {
  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );

  const connectItems: Array<{ label: string; href: string; external?: boolean }> = [];
  if (SITE_CONFIG.email.trim()) {
    connectItems.push({ label: 'Email', href: `mailto:${SITE_CONFIG.email.trim()}` });
  }
  if (whatsappUrl) {
    connectItems.push({ label: 'WhatsApp', href: whatsappUrl, external: true });
  }
  if (SITE_CONFIG.instagram.trim()) {
    connectItems.push({ label: 'Instagram', href: SITE_CONFIG.instagram.trim(), external: true });
  }
  if (SITE_CONFIG.linkedin.trim()) {
    connectItems.push({ label: 'LinkedIn', href: SITE_CONFIG.linkedin.trim(), external: true });
  }

  return (
    <footer className="relative bg-[#0B0F0D] text-[#FAF8F3] border-t border-white/10 pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            connectItems.length > 0 ? 'lg:grid-cols-12' : 'lg:grid-cols-9'
          } gap-10 pb-14 border-b border-white/10`}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="JUNXION Home" className="inline-block">
              <Logo variant="light" className="h-6 w-auto" />
            </Link>
            <p className="text-sm text-[#A3ABA7] leading-relaxed max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono uppercase tracking-[0.16em] text-[#D4B996]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C81E1E]" />
              <span>Replies within 24 hours</span>
            </div>
          </div>

          {/* Pages Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Pages
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF8F3]/90">
              <li>
                <Link to="/" className="hover:text-[#D4B996] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#D4B996] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D4B996] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/studio" className="hover:text-[#D4B996] transition-colors">
                  Studio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4B996] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-[#A3ABA7]">
              <li>
                <Link to="/services#build" className="hover:text-[#FAF8F3] transition-colors">
                  Websites
                </Link>
              </li>
              <li>
                <Link to="/services#build" className="hover:text-[#FAF8F3] transition-colors">
                  Apps
                </Link>
              </li>
              <li>
                <Link to="/services#build" className="hover:text-[#FAF8F3] transition-colors">
                  Automation
                </Link>
              </li>
              <li>
                <Link to="/services#brand" className="hover:text-[#FAF8F3] transition-colors">
                  Branding
                </Link>
              </li>
              <li>
                <Link to="/services#brand" className="hover:text-[#FAF8F3] transition-colors">
                  Social Media &amp; Print Creatives
                </Link>
              </li>
              <li>
                <Link to="/services#grow" className="hover:text-[#FAF8F3] transition-colors">
                  Ad Creative &amp; AI Visuals
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column (hidden automatically if all configured values are empty) */}
          {connectItems.length > 0 && (
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
                Connect
              </h3>
              <ul className="space-y-3 text-sm text-[#FAF8F3]/90">
                {connectItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 hover:text-[#D4B996] transition-colors"
                    >
                      <span>{item.label}</span>
                      {item.external && <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.16em] text-[#A3ABA7]">
          <p>© 2026 {SITE_CONFIG.studioName}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#FAF8F3] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#FAF8F3] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
