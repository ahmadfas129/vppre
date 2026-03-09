"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import LanguageSelector from "@/components/LanguageSelector";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("nav");

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-lg group-hover:scale-105 transition-transform">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-primary">VPPRE</span>
                <span className="block text-xs text-secondary">Virtual Power Plant</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <Link href="/" className="text-textPrimary hover:text-primary hover:bg-light px-3 py-2 rounded-lg text-sm font-medium transition-all">
              {t("home")}
            </Link>
            <Link href="/vpp" className="text-textPrimary hover:text-primary hover:bg-light px-3 py-2 rounded-lg text-sm font-medium transition-all">
              {t("vpp")}
            </Link>
            <Link href="/producers" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("producers")}
            </Link>
            <Link href="/markets" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("markets")}
            </Link>
            <Link href="/technology" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("technology")}
            </Link>
            <Link href="/insights" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("insights")}
            </Link>
            <Link href="/pricing" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("pricing")}
            </Link>
            <Link href="/contact" className="text-textPrimary hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
              {t("contact")}
            </Link>
            <LanguageSelector />
            <Link href="/login" className="text-primary hover:text-secondary hover:bg-primary/5 px-4 py-2 rounded-lg text-sm font-semibold transition-all">
              {t("login")}
            </Link>
            <Link href="/signup" className="bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg px-6 py-2 rounded-lg text-sm font-semibold transition-all">
              {t("signup")}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-textPrimary hover:text-primary focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("home")}
            </Link>
            <Link href="/vpp" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("vpp")}
            </Link>
            <Link href="/producers" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("producers")}
            </Link>
            <Link href="/markets" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("markets")}
            </Link>
            <Link href="/technology" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("technology")}
            </Link>
            <Link href="/insights" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("insights")}
            </Link>
            <Link href="/pricing" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("pricing")}
            </Link>
            <Link href="/contact" className="block text-textPrimary hover:text-primary px-3 py-2 rounded-md text-base font-medium">
              {t("contact")}
            </Link>
            <Link href="/login" className="block text-primary hover:text-secondary px-3 py-2 rounded-md text-base font-medium">
              {t("login")}
            </Link>
            <Link href="/signup" className="block bg-primary text-white hover:bg-secondary px-3 py-2 rounded-md text-base font-medium">
              {t("signup")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
