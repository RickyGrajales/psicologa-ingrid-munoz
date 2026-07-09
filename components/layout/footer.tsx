import Container from "../ui/container";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-primary/10 bg-linear-to-b from-background via-primary/5 to-background">

      {/* Decoración */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />

      <Container>
        <div className="relative py-16">

          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">

            {/* Marca */}

            <div>

              <div className="inline-flex items-center gap-3">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-accent text-xl font-bold text-white shadow-lg shadow-primary/20">
                  I
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Ingrid Muñoz Suárez
                  </h3>

                  <p className="text-sm text-primary">
                    Psicóloga Organizacional y Clínica
                  </p>
                </div>

              </div>

              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                Acompaño a personas y organizaciones en procesos de bienestar,
                salud mental y desarrollo humano, promoviendo entornos
                saludables, sostenibles y emocionalmente seguros.
              </p>

            </div>

            {/* Contacto */}

            <div>

              <h4 className="text-lg font-semibold text-foreground">
                Contacto
              </h4>

              <div className="mt-6 space-y-5">

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-primary/10 p-3">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>

                  <span className="text-muted-foreground">
                    migred111@gmail.com
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-accent/10 p-3">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>

                  <span className="text-muted-foreground">
                    +57 305 307 6032
                  </span>

                </div>

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-secondary/10 p-3">
                    <MapPin className="h-5 w-5 text-secondary" />
                  </div>

                  <span className="text-muted-foreground">
                    Atención presencial y virtual
                  </span>

                </div>

              </div>

            </div>

            {/* Navegación */}

            <div>

              <h4 className="text-lg font-semibold text-foreground">
                Navegación
              </h4>

              <nav className="mt-6 space-y-4">

                {[
                  ["Inicio", "#inicio"],
                  ["Sobre mí", "#sobre-mi"],
                  ["Servicios", "#servicios"],
                  ["Beneficios", "#beneficios"],
                  ["Contacto", "#contacto"],
                ].map(([title, href]) => (
                  <a
                    key={title}
                    href={href}
                    className="group flex items-center justify-between text-muted-foreground transition-all duration-300 hover:text-primary"
                  >
                    {title}

                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />

                  </a>
                ))}

              </nav>

            </div>

          </div>

           <div className="flex gap-6 text-sm">
              <Link
                href="/politica-de-privacidad"
                className="text-muted-foreground hover:text-primary"
              >
                Política de Privacidad
              </Link>

              <Link
                href="/terminos-y-condiciones"
                className="text-muted-foreground hover:text-primary"
              >
                Términos y Condiciones
              </Link>
            </div>

          {/* Línea inferior */}

          <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-primary/10 pt-8 text-center md:flex-row">

            <div>

              <p className="text-sm text-muted-foreground">
                © 2026 Ingrid Muñoz Suárez. Todos los derechos reservados.
              </p>

            </div>


            <div className="flex items-center gap-2 text-sm text-muted-foreground">

              <span>Desarrollado con</span>

              <Heart className="h-4 w-4 fill-primary text-primary" />

              <span>
                por{" "}
                <span className="font-semibold text-primary">
                  NovaTech Digital
                </span>
              </span>

            </div>

          </div>

        </div>
      </Container>
    </footer>
  );
}