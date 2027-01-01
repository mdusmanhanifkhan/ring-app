import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { VscAccount } from "react-icons/vsc";
import { FaBagShopping } from "react-icons/fa6";
import { FiMenu, FiX } from "react-icons/fi";
import headerData from "../../data/headerData.json";

// ==================================================
// 1. ACTION ICON MAPPING
// JSON stores icon IDs, while React components are
// mapped to those IDs here.
// ==================================================
const ACTION_ICONS = {
  search: CiSearch,
  account: VscAccount,
  "shopping-bag": FaBagShopping,
};

// ==================================================
// 2. HEADER COMPONENT
// Main responsive navigation component.
// ==================================================
const Header = () => {
  // Track whether the page has been scrolled.
  const [isScrolled, setIsScrolled] = useState(false);

  // Track mobile navigation visibility.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ==================================================
  // 3. SCROLL EFFECT
  // Activate the glass header after 40px of scrolling.
  // Close the mobile menu when the user scrolls.
  // ==================================================
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen]);

  // ==================================================
  // 4. CLOSE MOBILE MENU
  // Close menu after clicking a navigation link.
  // ==================================================
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // ==================================================
  // 5. HEADER JSX
  // ==================================================
  return (
    // Main sticky header wrapper.
    <header className="container sticky top-3 z-50 mx-auto transition-all duration-700 ease-in-out sm:top-4">
      {/* ==================================================
          6. MAIN HEADER CONTAINER
          Apply glass styling when the page is scrolled.
      ================================================== */}
      <div
        className={`relative flex min-h-16 items-center justify-between rounded-[18px] border transition-all duration-700 ease-in-out sm:rounded-[20px] ${isScrolled ? "border-border-subtle bg-surface/75 px-4 shadow-card backdrop-blur-[18px] sm:px-5" : "border-transparent bg-transparent px-1 sm:px-2"}`}
      >
        {/* ==================================================
            7. BRAND LOGO
            ZÉVORA luxury jewellery brand.
            Highlight the middle letters with accent color.
        ================================================== */}
        <a
          href="/"
          onClick={closeMenu}
          className="text-[17px] font-semibold text-primary sm:text-[20px]"
        >
          𝓩𝓔́<span className="text-accent-light">𝓥𝓞</span>𝓡𝓐
        </a>

        {/* ==================================================
            8. DESKTOP NAVIGATION
            Display navigation links on medium screens and above.
            Generate links using JSON navigation data.
        ================================================== */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {headerData.navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="group relative whitespace-nowrap text-[14px] text-muted transition-colors duration-300 hover:text-accent-light lg:text-[15px]"
            >
              {label}

              {/* Animated underline on hover. */}
              <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* ==================================================
            9. HEADER ACTION BUTTONS
            Generate Search, Account and Shopping Bag icons.
            Icon components are selected using their JSON IDs.
        ================================================== */}
        <div className="flex items-center gap-3 text-muted sm:gap-4">
          {headerData.actions.map(({ label, id }) => {
            const Icon = ACTION_ICONS[id];

            return (
              <button
                key={id}
                type="button"
                aria-label={label}
                className="flex items-center justify-center transition-all duration-300 hover:-translate-y-px hover:text-accent-light"
              >
                <Icon className={id === "search" ? "h-6 w-6" : "h-5 w-5"} />
              </button>
            );
          })}

          {/* ==================================================
              10. MOBILE MENU TOGGLE
              Switch between hamburger and close icons.
              Only visible on mobile screens.
          ================================================== */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex items-center justify-center text-muted transition-colors duration-300 hover:text-accent-light md:hidden"
          >
            {isMenuOpen ? (
              <FiX className="h-6 w-6" />
            ) : (
              <FiMenu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* ==================================================
            11. MOBILE NAVIGATION
            Display JSON navigation links in a dropdown.
            Animate opening and closing using Tailwind.
        ================================================== */}
        <div
          className={`absolute top-[calc(100%+10px)] right-0 left-0 overflow-hidden rounded-[18px] border border-border-subtle bg-surface/95 shadow-dropdown backdrop-blur-[18px] transition-all duration-500 ease-linear md:hidden ${isMenuOpen ? "pointer-events-auto max-h-[400px] translate-y-0 opacity-100" : "pointer-events-none max-h-0 -translate-y-3 opacity-0"}`}
        >
          <nav className="flex flex-col p-4">
            {headerData.navigation.map(({ label, href }, index) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className={`group flex items-center justify-between py-4 text-[15px] text-muted transition-colors duration-300 hover:text-accent-light ${index !== headerData.navigation.length - 1 ? "border-b border-border-subtle" : ""}`}
              >
                {/* Navigation link label. */}
                <span>{label}</span>

                {/* Animated navigation arrow. */}
                <span className="text-secondary/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-light">
                  →
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

// ==================================================
// 12. EXPORT HEADER COMPONENT
// Import and use this component inside App.jsx.
// ==================================================
export default Header;
