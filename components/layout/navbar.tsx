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
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-foreground transition-colors hover:text-primary"
          >
            Ingrid Muñoz
          </Link>

          <nav className="hidden gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            className="hidden rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg md:block"
          >
            Agendar Consulta
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="text-foreground transition-colors hover:text-primary md:hidden"
            aria-label="Abrir menú"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {open && (
          <div className="pb-6 md:hidden">
            <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-lg">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contacto"
                className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground shadow-md"
                onClick={() => setOpen(false)}
              >
                Agendar Consulta
              </a>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}