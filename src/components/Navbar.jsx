import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ cartCount, onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Shop', href: '#shop' },
    { label: '9-Pan Palette', href: '#palette' },
    { label: 'Lip Swatches', href: '#swatches' },
    { label: 'Our Story', href: '#story' },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement Bar */}
      <div className="bg-[#9D4E5E] text-white text-xs sm:text-sm py-2 px-4 text-center tracking-wide font-medium">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>
            Beauty, now closer to you • 100% Vegan &amp; Cruelty-Free • Complimentary shipping over $45
          </span>
        </span>
      </div>

      {/* Main Nav */}
      <nav className="bg-[#FDF6F7]/90 backdrop-blur-md border-b border-[#EED9DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Left Corner: Official Logo */}
          <a
            href="#"
            className="flex items-center shrink-0 group"
            aria-label="AMA Beauty Home"
          >
            <img
              src="/images/logo.png"
              alt="AMA Beauty"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Center: Navigation Tabs */}
          <div className="hidden md:flex items-center gap-2 bg-white/70 border border-[#EED9DD] rounded-full px-3 py-1.5 shadow-2xs">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-sm font-medium text-[#6E4E55] hover:text-[#9D4E5E] hover:bg-[#F8E3E7]/70 transition-all tracking-wide whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Corner: Bag + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8E3E7] hover:bg-[#9D4E5E] text-[#2F191E] hover:text-white transition-all duration-200 text-sm font-medium cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold rounded-full bg-[#9D4E5E] text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-full text-[#2F191E] hover:bg-[#F8E3E7] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#EED9DD] bg-[#FDF6F7] px-6 py-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded-xl text-base font-medium text-[#2F191E] hover:bg-[#F8E3E7] hover:text-[#9D4E5E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
