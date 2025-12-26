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

    return (
        <nav className="relative z-30" aria-label="Navigation principale">
            <Container className="pt-6 fixed w-full top-0 left-0 right-0">
                <div className="flex items-center justify-between gap-4 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-white shadow-lg shadow-black/40 backdrop-blur-xl relative">
                    {/* Overlay pour améliorer le contraste sans perdre le glass effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-black/30 via-black/20 to-black/30" aria-hidden />
                    <div className="flex items-center gap-3 relative z-10">
                        <div className="flex h-16 w-36 items-center justify-center rounded-full bg-white shadow-inner shadow-black/10">
                            <Image
                                src="/logo-coviva.svg"
                                alt="Logo Coviva Jarny"
                                width={68}
                                height={68}
                                className="h-16 w-30 object-contain"
                                priority
                            />
                        </div>
                        <div className="leading-tight">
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

                    <div className="flex gap-2 sm:flex-row sm:items-center sm:gap-3 relative z-10">
                        
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-orange)] px-4 py-2 text-sm font-semibold text-[#0b2f26] shadow-md shadow-black/20 transition hover:bg-[color:var(--brand-yellow)]"
                        >
                            Nous contacter
                        </a>
                          <a
                        href={phoneHref}
                        className="hidden ml-auto sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-white/30 hover:bg-white/10"
                    >
                        <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)]" />
                        {phoneNumber}
                    </a>
                    </div>
                </div>
            </Container>

        </nav>
    );
};

export default Navigation;
