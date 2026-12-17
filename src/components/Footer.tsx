"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { QTCCI_CONTACT } from "@/data/siteContent";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="no-print bg-[#0B1F3A] text-slate-300 border-t border-[#C89B3C]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-28 w-28 rounded-full bg-white p-0 overflow-hidden ring-2 ring-[#C89B3C] shadow-lg shrink-0">
              <img
                src="/images/brand/qtcci-logo.png"
                alt="QTCCI Logo"
                className="h-full w-full rounded-full object-contain scale-[1.12]"
              />
            </div>
            <div>
              <p className="font-serif-display text-xl font-bold text-white">
                QTCCI
              </p>
              <p className="text-xs text-slate-400">
                Queensland · Türkiye
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {t.brandFull}
          </p>
        </div>

        {/* Contact Column */}
        <div className="space-y-3">
          <h3 className="font-serif-display text-lg font-semibold text-white">
            {t.footer.contactTitle}
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#C89B3C] mt-0.5 shrink-0" />
              <span>
                <span className="text-slate-400 mr-1">{t.footer.callUs}</span>
                <a
                  href={QTCCI_CONTACT.phoneHref}
                  className="text-white hover:text-[#C89B3C] font-medium"
                >
                  {QTCCI_CONTACT.phone}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#C89B3C] mt-0.5 shrink-0" />
              <span>
                <span className="text-slate-400 mr-1">{t.footer.writeUs}</span>
                <a
                  href={`mailto:${QTCCI_CONTACT.email}`}
                  className="text-white hover:text-[#C89B3C] font-medium"
                >
                  {QTCCI_CONTACT.email}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C89B3C] mt-0.5 shrink-0" />
              <span className="text-slate-300">
                {QTCCI_CONTACT.postalAddress}
              </span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="font-serif-display text-lg font-semibold text-white">
            {t.footer.quickLinks}
          </h3>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
            <Link href="/about" className="hover:text-white transition">
              {t.nav.about}
            </Link>
            <Link href="/services" className="hover:text-white transition">
              {t.nav.services}
            </Link>
            <Link href="/seminars" className="hover:text-white transition">
              {t.nav.seminars}
            </Link>
            <Link href="/membership" className="hover:text-white transition">
              {t.nav.membership}
            </Link>
            <Link href="/directory" className="hover:text-white transition">
              {t.nav.directory}
            </Link>
            <Link href="/trade-hub" className="hover:text-white transition">
              {t.nav.tradeHub}
            </Link>
            <Link href="/trade-board" className="hover:text-white transition">
              {t.nav.tradeBoard}
            </Link>
            <Link href="/news" className="hover:text-white transition">
              {t.nav.news}
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              {t.nav.contact}
            </Link>
          </div>
        </div>

        {/* QR & Follow Us */}
        <div className="space-y-3">
          <h3 className="font-serif-display text-lg font-semibold text-white">
            {t.footer.followUs}
          </h3>
          <div className="flex items-center gap-4">
            <img
              src="/images/brand/footer-qr.png"
              alt="QTCCI QR Code"
              className="h-20 w-20 rounded-lg bg-white p-1.5 object-contain"
            />
            <div className="space-y-2 text-sm">
              <a
                href={QTCCI_CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white hover:text-[#C89B3C] font-medium"
              >
                LinkedIn ↗
              </a>
              <a
                href={QTCCI_CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white hover:text-[#C89B3C] font-medium"
              >
                Facebook ↗
              </a>
              <p className="text-[11px] text-slate-400">{t.footer.scanQr}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-slate-400">
        {t.footer.rights}
      </div>
    </footer>
  );
}
