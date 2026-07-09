import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Política de Privacidad",
};

export default function PrivacyPage() {
  const items = [
    "Nombre completo.",
    "Correo electrónico.",
    "Número telefónico.",
    "Mensaje enviado desde el formulario.",
  ];

  const rights = [
    "Conocer la información almacenada.",
    "Actualizar sus datos.",
    "Rectificar información incorrecta.",
    "Solicitar la eliminación de sus datos.",
    "Revocar autorizaciones otorgadas.",
  ];

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-br from-background via-secondary/5 to-primary/10 py-24">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary transition hover:opacity-80"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <div className="mt-8 rounded-[40px] border border-primary/15 bg-white/80 p-10 shadow-xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-secondary/10">
              <ShieldCheck className="h-8 w-8 text-secondary" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-foreground">
                Política de Privacidad
              </h1>

              <p className="mt-2 text-muted-foreground">
                Última actualización: Julio de 2026
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8">
            <div className="rounded-3xl border border-secondary/10 bg-background/70 p-8">
              <h2 className="text-2xl font-semibold text-foreground">
                Información recopilada
              </h2>

              <ul className="mt-5 space-y-3 text-muted-foreground">
                {items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-primary/10 bg-background/70 p-8">
              <h2 className="text-2xl font-semibold text-foreground">
                Finalidad del tratamiento
              </h2>

              <p className="mt-4 leading-8 text-muted-foreground">
                La información se utiliza únicamente para responder solicitudes,
                brindar información sobre servicios profesionales y gestionar
                procesos de atención.
              </p>
            </div>

            <div className="rounded-3xl border border-accent/10 bg-background/70 p-8">
              <h2 className="text-2xl font-semibold text-foreground">
                Derechos del titular
              </h2>

              <ul className="mt-5 space-y-3 text-muted-foreground">
                {rights.map((right) => (
                  <li key={right}>• {right}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-primary/10 bg-background/70 p-8">
              <h2 className="text-2xl font-semibold text-foreground">
                Marco normativo
              </h2>

              <p className="mt-4 leading-8 text-muted-foreground">
                Esta política se encuentra regulada por la Ley 1581 de 2012 y
                el Decreto 1074 de 2015 de la República de Colombia.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-secondary/5 p-8">
            <h3 className="text-xl font-semibold text-foreground">
              Contacto para ejercer sus derechos
            </h3>

            <p className="mt-4 text-muted-foreground">
              Correo electrónico: migred111@gmail.com
            </p>

            <p className="text-muted-foreground">
              WhatsApp: +57 305 307 6032
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}