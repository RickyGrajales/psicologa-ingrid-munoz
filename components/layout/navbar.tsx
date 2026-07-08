"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Container from "../ui/container";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Servicios", href: "#servicios" },
  { name: "Beneficios", href: "#beneficios" },
  { name: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-primary/10 bg-white/70 shadow-lg shadow-primary/5 backdrop-blur-2xl"
          : "bg-white/20 backdrop-blur-md"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}

          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-lg font-bold text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
              I
            </div>

            <div className="leading-tight">
              <h1 className="text-lg font-bold tracking-tight text-foreground">
                Ingrid Muñoz
              </h1>

              <p className="text-xs text-muted-foreground">
                Psicóloga Organizacional
              </p>
            </div>
          </Link>

          {/* Desktop */}

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-primary after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA */}

          <a
            href="#contacto"
            className="hidden rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30 md:block"
          >
            Agendar Consulta
          </a>

          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
            className="rounded-xl p-2 text-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menú móvil */}

        {open && (
          <div className="pb-5 md:hidden">
            <div className="mt-3 rounded-3xl border border-primary/10 bg-white/80 p-6 shadow-2xl backdrop-blur-2xl">

              <nav className="flex flex-col gap-5">

                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-base font-medium text-muted-foreground transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                  >
                    {item.name}
                  </a>
                ))}

                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl"
                >
                  Agendar Consulta
                </a>

              </nav>

            </div>
          </div>
        )}
      </Container>
    </header>
  );
}