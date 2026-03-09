"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-light to-highlight/5 py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-highlight/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-textPrimary mb-6 leading-tight">
            {t("title")}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-textSecondary mb-10 max-w-4xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-12">
            <Link
              href="/signup"
              className="group bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-bold px-10 py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              {t("cta1")}
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/markets"
              className="group bg-white hover:bg-light text-primary font-bold px-10 py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl border-2 border-primary transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              {t("cta2")}
            </Link>
          </div>
        </div>

        {/* Energy Grid Animation */}
        <div className="mt-20 relative">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6 opacity-40">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="h-20 md:h-28 bg-gradient-to-br from-primary/40 to-highlight/40 rounded-xl animate-pulse hover:opacity-100 transition-opacity backdrop-blur-sm"
                style={{ animationDelay: `${i * 0.15}s`, animationDuration: '2s' }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
