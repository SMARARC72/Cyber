import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: 'NEW_DROPS', href: '/shop' },
    { name: 'BEST_SELLERS', href: '/shop' },
    { name: 'STREET_WEAR', href: '/shop' },
    { name: 'FORMAL_MODE', href: '/shop' },
  ],
  support: [
    { name: 'CONTACT', href: '/stores' },
    { name: 'FAQ', href: '#' },
    { name: 'SHIPPING', href: '#' },
    { name: 'RETURNS', href: '#' },
  ],
  company: [
    { name: 'STORY', href: '/our-story' },
    { name: 'STORES', href: '/stores' },
    { name: 'CAREERS', href: '#' },
    { name: 'PRESS', href: '#' },
  ],
};

const socialLinks = [
  { name: 'IG', icon: Instagram, href: 'https://instagram.com/parkerjoe' },
  { name: 'TW', icon: Twitter, href: 'https://twitter.com/parkerjoe' },
  { name: 'YT', icon: Youtube, href: 'https://youtube.com/parkerjoe' },
];

export default function Footer() {
  return (
    <footer className="relative bg-edge-surface border-t border-edge-cyan/20">
      {/* CRT turn-off effect overlay */}
      <div className="absolute inset-0 bg-edge-void opacity-0 animate-flicker pointer-events-none" />

      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display text-4xl text-edge-white">
                PJ
              </span>
            </Link>
            <p className="font-mono text-xs text-edge-ghost leading-relaxed mb-6 max-w-xs">
              DRESS LOUD. PREMIUM GEAR FOR THE NEXT GENERATION OF STYLE ICONS.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-edge-cyan/20 flex items-center justify-center text-edge-ghost hover:border-edge-cyan hover:text-edge-cyan transition-all"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-mono text-xs text-edge-cyan tracking-widest mb-4">
              {'>'} SHOP
            </h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-mono text-sm text-edge-ghost hover:text-edge-cyan transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-mono text-xs text-edge-cyan tracking-widest mb-4">
              {'>'} SUPPORT
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-mono text-sm text-edge-ghost hover:text-edge-cyan transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-mono text-xs text-edge-cyan tracking-widest mb-4">
              {'>'} COMPANY
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-mono text-sm text-edge-ghost hover:text-edge-cyan transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-edge-cyan/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 font-mono text-xs text-edge-ghost">
              <span>SYS.VER.3.0.1</span>
              <span className="text-edge-cyan">|</span>
              <span>© {new Date().getFullYear()} PARKERJOE</span>
            </div>
            <div className="flex gap-6">
              <Link to="#" className="font-mono text-xs text-edge-ghost hover:text-edge-cyan transition-colors">
                PRIVACY
              </Link>
              <Link to="#" className="font-mono text-xs text-edge-ghost hover:text-edge-cyan transition-colors">
                TERMS
              </Link>
              <Link to="#" className="font-mono text-xs text-edge-ghost hover:text-edge-cyan transition-colors">
                ACCESSIBILITY
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scanline at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-edge-cyan/50 to-transparent animate-scan" />
    </footer>
  );
}
