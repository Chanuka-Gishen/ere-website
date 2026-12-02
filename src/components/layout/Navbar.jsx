"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Menu, X, ChevronRight, PhoneCall, MessageCircle } from "lucide-react";

import { business, getWhatsAppUrl, navigation } from "@/constants/business";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuButton = useRef(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setIsOpen(false);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  };

  return (
    <div
      className="relative border-b border-slate-200/70
      bg-white/95 shadow-sm backdrop-blur-xl"
      onKeyDown={handleKeyDown}
    >
      <div
        className="site-container flex h-20
        items-center justify-between gap-6"
      >
        {/* Company Logo */}

        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
          aria-label="EREngineers homepage"
        >
          <Image
            src={business.logo}
            alt=""
            width={46}
            height={46}
            className="size-11 rounded-lg object-contain"
          />

          <div>
            <span
              className="block text-xl leading-tight
              font-bold tracking-tight text-secondary"
            >
              ER
              <span className="text-primary">Engineers</span>
            </span>

            <span
              className="block text-[9px] font-medium
              tracking-widest text-muted"
            >
              AIR CONDITIONING SOLUTIONS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`group relative py-7
                text-sm font-medium transition-colors
                ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-slate-600 hover:text-primary"
                }
              `}
            >
              {item.label}

              <span
                aria-hidden="true"
                className={`absolute bottom-4 left-0
                h-0.5 rounded-full bg-primary
                transition-all duration-300
                ${isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"}
              `}
              />
            </Link>
          ))}
        </nav>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary hidden shrink-0 lg:inline-flex"
        >
          <MessageCircle size={17} aria-hidden="true" />
          Book a Service
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-11 items-center
          justify-center rounded-xl border
          border-slate-200 text-secondary
          transition-colors hover:bg-surface lg:hidden"
        >
          {isOpen ? (
            <X size={23} aria-hidden="true" />
          ) : (
            <Menu size={23} aria-hidden="true" />
          )}
        </button>
      </div>

      <div id="mobile-navigation" className="lg:hidden">
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: reduceMotion ? "auto" : 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: reduceMotion ? "auto" : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="overflow-hidden border-t
              border-slate-100 bg-white"
            >
              <nav
                aria-label="Mobile navigation"
                className="site-container max-h-[70dvh]
                space-y-1 overflow-y-auto py-5"
              >
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`flex items-center
                    justify-between rounded-xl px-4
                    py-3.5 text-sm font-medium
                    transition-colors
                    ${
                      isActive(item.href)
                        ? "bg-primary-light text-primary"
                        : "text-slate-700 hover:bg-slate-50"
                    }
                  `}
                  >
                    {item.label}

                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                ))}

                <div className="space-y-3 pt-4">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="btn-primary w-full"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Book via WhatsApp
                  </a>

                  <a
                    href={`tel:${business.phone}`}
                    className="btn-outline w-full"
                  >
                    <PhoneCall size={17} aria-hidden="true" />
                    Call Us
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
