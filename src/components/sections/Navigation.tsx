"use client";

import Image from "next/image";
import React, { FC, useEffect, useRef, useState } from "react";
import Container from "../layout/Container";

type NavItem = {
    label: string;
    href?: string;
};

const navItems: NavItem[] = [
    { label: "Accueil", href: "#" },
    { label: "Services", href: "#" },
    { label: "À propos", href: "#" },
];

const dropdownItems: NavItem[] = [
    { label: "Option 1", href: "#" },
    { label: "Option 2", href: "#" },
    { label: "Option 3", href: "#" },
];

const phoneNumber = "03 82 33 44 55";
const phoneHref = "tel:+33382334455";

const Navigation: FC = () => {
    const [open, setOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLLIElement | null>(null);

    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("click", onDocClick);
        return () => document.removeEventListener("click", onDocClick);
    }, []);

    // Bloquer le scroll quand le menu mobile est ouvert
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [mobileMenuOpen]);

    return (
        <nav className="relative z-30" aria-label="Navigation principale">
            <Container className="pt-3 md:pt-6 fixed w-full top-0 left-0 right-0">
                <div className="flex items-center justify-between gap-2 md:gap-4 rounded-full border border-white/15 bg-white/10 px-3 md:px-4 py-2 md:py-3 text-white shadow-lg shadow-black/40 backdrop-blur-xl relative">
                    {/* Overlay pour améliorer le contraste sans perdre le glass effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-black/30 via-black/20 to-black/30" aria-hidden />
                    <div className="flex items-center gap-2 md:gap-3 relative z-10">
                        <div className="flex h-12 w-24 md:h-16 md:w-36 items-center justify-center rounded-full bg-white shadow-inner shadow-black/10">
                            <Image
                                src="/logo-coviva.svg"
                                alt="Logo Coviva Jarny"
                                width={68}
                                height={68}
                                className="h-12 w-20 md:h-16 md:w-30 object-contain"
                                priority
                            />
                        </div>
                        <div className="leading-tight hidden sm:block">
                            <p className="text-[11px] uppercase tracking-[0.22em] text-white/70" style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}>Coviva</p>
                            <p className="text-sm font-semibold" style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}>Agence Jarny</p>
                        </div>
                    </div>

                    <ul className="hidden items-center gap-1 text-sm font-medium text-white/90 md:flex relative z-10">
                        {navItems.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
                                    style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}

                        <li className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                aria-haspopup="menu"
                                aria-expanded={open}
                                onClick={() => setOpen((s) => !s)}
                                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white ${
                                    open ? "bg-white/10 text-white" : ""
                                }`}
                                style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}
                            >
                                Menu
                                {/* <span
                                    aria-hidden
                                    className={`text-xs transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                                >
                                    ▼
                                </span> */}
                            </button>

                            {open && (
                                <div
                                    role="menu"
                                    className="absolute right-0 mt-3 min-w-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[#0f2822]/95 text-white shadow-2xl backdrop-blur-xl"
                                >
                                    {dropdownItems.map((d) => (
                                        <a
                                            key={d.label}
                                            role="menuitem"
                                            href={d.href}
                                            className="block px-4 py-3 text-sm transition hover:bg-white/10"
                                            onClick={() => setOpen(false)}
                                        >
                                            {d.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </li>
                    </ul>

                    <div className="flex gap-2 sm:gap-3 relative z-10 items-center">
                        {/* Bouton hamburger mobile */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden inline-flex items-center justify-center rounded-full bg-white/10 p-2 transition hover:bg-white/20"
                            aria-label="Menu"
                            aria-expanded={mobileMenuOpen}
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                        
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-orange)] px-3 py-2 md:px-4 text-xs md:text-sm font-semibold text-[#0b2f26] shadow-md shadow-black/20 transition hover:bg-[color:var(--brand-yellow)] whitespace-nowrap"
                        >
                            <span className="hidden sm:inline">Nous contacter</span>
                            <span className="sm:hidden">Contact</span>
                        </a>
                        <a
                            href={phoneHref}
                            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-white/30 hover:bg-white/10"
                        >
                            <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)]" />
                            {phoneNumber}
                        </a>
                    </div>
                </div>
            </Container>

            {/* Menu mobile fullscreen */}
            <div 
                className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
            >
                {/* Backdrop */}
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-hidden
                />
                
                {/* Menu panel */}
                <div 
                    className={`absolute top-24 left-4 right-4 bg-gradient-to-br from-[#0f2822] via-[#115f49] to-[#0b2f26] rounded-3xl border border-white/15 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
                        mobileMenuOpen ? 'translate-y-0' : '-translate-y-8'
                    }`}
                >
                    <div className="p-6 space-y-1">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block px-4 py-3 rounded-xl text-base font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
                                style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}
                            >
                                {item.label}
                            </a>
                        ))}
                        
                        <div className="pt-4 border-t border-white/10">
                            <p className="px-4 pb-2 text-xs uppercase tracking-wider text-white/50">Plus</p>
                            {dropdownItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-4 py-3 rounded-xl text-base font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
                                    style={{textShadow: '0 1px 3px rgba(0,0,0,0.8)'}}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>

                        <div className="pt-4">
                            <a
                                href={phoneHref}
                                className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-base font-semibold text-white transition hover:bg-white/20"
                            >
                                <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)]" />
                                {phoneNumber}
                            </a>
                        </div>
                    </div>
                </div>
            </div>

        </nav>
    );
};

export default Navigation;
