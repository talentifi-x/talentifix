"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowRight,
  ChevronDown,
  X as CloseIcon,
  Menu,
} from "lucide-react";

const InstagramIcon = ({ size }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={size ?? 24} height={size ?? 24}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" width={size ?? 24} height={size ?? 24}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);
import Image from "next/image";

const XLogoIcon = ({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
    </svg>
  );
};

type MenuLink = { href: string; label: string };

/** Every published service and talent page, listed under Solutions (built in the root layout). */
export type SolutionsMenu = { services: MenuLink[]; talent: MenuLink[] };

const ALL_SOLUTIONS: MenuLink = { href: "/solutions", label: "All staffing solutions" };

export function Header({ menu }: { menu: SolutionsMenu }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  // `columns` applies only to the desktop panel. Talent links run down two
  // columns so the panel stays inside a 1024x576 window: the header is sticky,
  // so links below the window edge could not be scrolled to.
  const menuGroups = [
    { title: "Staffing services", links: [...menu.services, ALL_SOLUTIONS], columns: 1 },
    { title: "Technology expertise", links: menu.talent, columns: 2 },
  ];
  const headerRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mouse users open the Solutions panel by hovering; touch and keyboard keep the
  // chevron button. Pointer type is checked so a tap does not open and then toggle shut.
  const openOnHover = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    setIsSolutionsOpen(true);
  };
  const closeOnLeave = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => setIsSolutionsOpen(false), 150);
  };
  useEffect(() => () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
  }, []);

  useEffect(() => {
    if (!isSolutionsOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !solutionsRef.current?.contains(event.target)) setIsSolutionsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSolutionsOpen(false);
        solutionsButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isSolutionsOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => document.documentElement.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const isActive = (path: string) => {
    return pathname === path;
  };

  const getLinkClasses = (path: string) => {
    // Every link has the same 2px bottom border (transparent unless active), so
    // the active underline does not lift its label out of line with the others.
    return isActive(path)
      ? "border-y-2 border-t-transparent border-b-secondary py-1 text-primary font-bold"
      : "border-y-2 border-transparent py-1 text-dark hover:text-primary transition-colors font-medium";
  };

  const getMobileLinkClasses = (path: string) => {
    return isActive(path)
      ? "text-primary font-bold text-xl"
      : "text-dark hover:text-primary transition-colors font-medium text-xl";
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div ref={headerRef} data-site-header className="w-full flex flex-col font-sans sticky top-0 z-100">
      {/* Top Bar */}
      <div className="w-full bg-linear-to-br from-primary to-blue">
        <div className="w-full max-w-7xl mx-auto py-4 px-site flex items-center justify-between h-10">
          <a
            href="mailto:contact@TalentiFi-X.com"
            className="inline-flex h-10 items-center text-white text-sm font-medium underline-offset-4 hover:underline focus-visible:underline"
          >
            contact@TalentiFi-X.com
          </a>
          <div className="flex items-center gap-1 -mr-3">
            <Link
              href="https://www.instagram.com/talentifi_x?igsh=Y2pncWRvazgzM2kz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TalentiFi-X on Instagram"
              className="text-white hover:opacity-80 inline-flex items-center justify-center w-11 h-11"
            >
              <InstagramIcon size={18} />
            </Link>
            <Link
              href="https://www.linkedin.com/company/talentifi-x/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TalentiFi-X on LinkedIn"
              className="text-white hover:opacity-80 inline-flex items-center justify-center w-11 h-11"
            >
              <LinkedinIcon size={18} />
            </Link>
            <Link
              href="https://x.com/talentifi_x"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TalentiFi-X on X"
              className="text-white hover:opacity-80 inline-flex items-center justify-center w-11 h-11"
            >
              <XLogoIcon size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="w-full bg-white h-20 shadow-sm relative z-50">
        <div className="w-full max-w-7xl mx-auto h-full px-site flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {/* No fixed height: a 200px-tall box overflowed the 80px nav and its
                invisible lower half swallowed taps on the sticky blog filter bar. */}
            <Link
              href="/"
              className="w-44 lg:w-40 shrink-0 flex items-center justify-center"
            >
              <Image
                src="/logos/logo.svg"
                alt="TalentiFi-X home"
                width={200}
                height={200}
                style={{ width: "100%", height: "auto" }}
              />
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-2.5 text-[14px] whitespace-nowrap">
            <Link href="/" className={getLinkClasses("/")}>
              Home
            </Link>
            <div ref={solutionsRef} className="relative flex items-center" onPointerEnter={openOnHover} onPointerLeave={closeOnLeave} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsSolutionsOpen(false);
            }}>
              <Link href="/solutions" className={getLinkClasses("/solutions")} onClick={() => setIsSolutionsOpen(false)}>
                Solutions
              </Link>
              <button ref={solutionsButtonRef} type="button" aria-label="Show solutions and expertise" aria-expanded={isSolutionsOpen} aria-controls="specialist-navigation" onClick={() => setIsSolutionsOpen(!isSolutionsOpen)} className="ml-1 flex h-11 w-7 items-center justify-center rounded text-dark hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                <ChevronDown className={`size-4 transition-transform ${isSolutionsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {isSolutionsOpen && (
                // Three columns (services, then talent in two). Shifted right of centre (-38%, not -50%) so it stays inside a 1024px window.
                <div id="specialist-navigation" className="absolute left-1/2 top-full grid w-[800px] -translate-x-[38%] grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xl whitespace-normal">
                  {menuGroups.map((group) => (
                    <div key={group.title} className="flex flex-col">
                      <p className="px-3 pb-2 text-sm font-bold text-primary">{group.title}</p>
                      <div
                        className={group.columns === 2 ? "grid grid-flow-col gap-x-4" : "flex flex-col"}
                        style={group.columns === 2 ? { gridTemplateRows: `repeat(${Math.ceil(group.links.length / 2)}, auto)` } : undefined}
                      >
                        {group.links.map((item) => (
                          <Link key={item.href} href={item.href} onClick={() => setIsSolutionsOpen(false)} className="flex min-h-10 items-center rounded px-3 text-[15px] text-dark hover:bg-grey-accent hover:text-primary focus-visible:bg-grey-accent" aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Link href="/case-studies" className={getLinkClasses("/case-studies")}>
              Case Studies
            </Link>
            <Link href="/about" className={getLinkClasses("/about")}>
              About
            </Link>
            <Link href="/blog" className={getLinkClasses("/blog")}>
              Blog
            </Link>
            <Link href="/jobs" className={getLinkClasses("/jobs")}>
              Careers
            </Link>
            <Link href="/media" className={getLinkClasses("/media")}>
              Media
            </Link>
            <Link
              href="/services/software-testing-qa"
              className={getLinkClasses("/services/software-testing-qa")}
              aria-current={isActive("/services/software-testing-qa") ? "page" : undefined}
            >
              Beyond Staffing
            </Link>
          </div>

          {/* CTA Button (Desktop) */}
          <Link
            href="/start-hiring"
            className="hidden lg:flex shrink-0 items-center gap-2 whitespace-nowrap bg-[#0000FF] text-white px-4 py-3 rounded-[5px] text-[14px] font-bold uppercase hover:bg-primary/90 transition-colors"
          >
            HIRE TALENT
            <ArrowRight size={20} />
          </Link>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2.5 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <CloseIcon size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile/Tablet Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-var(--site-header-height,7.5rem))] overflow-y-auto overscroll-contain bg-white shadow-lg z-50">
            <div className="flex flex-col p-6 space-y-6">
              <Link
                href="/"
                className={getMobileLinkClasses("/")}
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={getMobileLinkClasses("/about")}
                onClick={closeMobileMenu}
              >
                About Us
              </Link>
              <div>
                <div className="flex items-center justify-between gap-4">
                  <Link
                    href="/solutions"
                    className={getMobileLinkClasses("/solutions")}
                    onClick={closeMobileMenu}
                  >
                    Solutions
                  </Link>
                  {/* The full list is long on a phone, so it opens on request. */}
                  <button
                    type="button"
                    aria-label="Show staffing services and technology expertise"
                    aria-expanded={isMobileSolutionsOpen}
                    aria-controls="mobile-specialist-navigation"
                    onClick={() => setIsMobileSolutionsOpen(!isMobileSolutionsOpen)}
                    className="flex size-11 items-center justify-center rounded-lg text-dark hover:bg-gray-100 hover:text-primary"
                  >
                    <ChevronDown className={`size-5 transition-transform ${isMobileSolutionsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </div>
                {isMobileSolutionsOpen && (
                  <div id="mobile-specialist-navigation" className="mt-3 flex flex-col gap-4 border-l-2 border-secondary pl-4">
                    {menuGroups.map((group) => (
                      <div key={group.title} className="flex flex-col">
                        <p className="pb-1 text-sm font-bold text-primary">{group.title}</p>
                        {group.links.map((item) => (
                          <Link key={item.href} href={item.href} onClick={closeMobileMenu} className="flex min-h-11 items-center text-[16px] font-medium text-dark hover:text-primary" aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Link
                href="/case-studies"
                className={getMobileLinkClasses("/case-studies")}
                onClick={closeMobileMenu}
              >
                Case Studies
              </Link>
              <Link
                href="/blog"
                className={getMobileLinkClasses("/blog")}
                onClick={closeMobileMenu}
              >
                Blog
              </Link>
              <Link
                href="/jobs"
                className={getMobileLinkClasses("/jobs")}
                onClick={closeMobileMenu}
              >
                Careers
              </Link>
              <Link
                href="/media"
                className={getMobileLinkClasses("/media")}
                onClick={closeMobileMenu}
              >
                Media
              </Link>
              <Link
                href="/services/software-testing-qa"
                className={getMobileLinkClasses("/services/software-testing-qa")}
                aria-current={isActive("/services/software-testing-qa") ? "page" : undefined}
                onClick={closeMobileMenu}
              >
                Beyond Staffing
              </Link>
              <Link
                href="/start-hiring"
                className="flex items-center justify-center gap-2 bg-[#0000FF] text-white px-6 py-3 rounded-[5px] font-bold uppercase hover:bg-primary/90 transition-colors"
                onClick={closeMobileMenu}
              >
                HIRE TALENT
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
