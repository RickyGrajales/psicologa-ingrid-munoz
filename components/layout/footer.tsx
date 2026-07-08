import Container from "../ui/container";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-gradient-to-b from-white to-primary/5 py-12">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          {/* Información principal */}
          <div>
            <h3 className="text-xl font-bold text-primary">
              Psicóloga Ingrid Muñoz Suárez
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Bienestar psicológico para personas y organizaciones,
              promoviendo entornos saludables, sostenibles y humanos.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>migred111@gmail.com</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <span>+57 305 307 6032</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-secondary" />
                <span>Atención presencial y virtual</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              © 2026 Ingrid Muñoz Suárez.
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Todos los derechos reservados.
            </p>

            <p className="mt-4 text-xs text-muted-foreground">
              Sitio desarrollado por{" "}
              <span className="font-semibold text-primary">
                Novatech Digital
              </span>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}