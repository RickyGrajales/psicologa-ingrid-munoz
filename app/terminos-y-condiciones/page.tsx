import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Términos y Condiciones",
};

export default function TermsPage() {
  const sections = [
    {
      title: "1. Objeto",
      content:
        "Este sitio web tiene como finalidad brindar información sobre los servicios profesionales de psicología clínica, psicología organizacional, bienestar laboral, riesgo psicosocial y desarrollo humano ofrecidos por Ingrid Muñoz Suárez.",
    },
    {
      title: "2. Uso del sitio web",
      content:
        "El usuario se compromete a utilizar este sitio de forma responsable y conforme a la legislación colombiana vigente.",
    },
    {
      title: "3. Propiedad intelectual",
      content:
        "Todo el contenido del sitio, incluyendo textos, imágenes, fotografías, diseño e identidad visual, pertenece a Ingrid Muñoz Suárez o cuenta con las autorizaciones correspondientes.",
    },
    {
      title: "4. Servicios profesionales",
      content:
        "La información publicada tiene carácter informativo y no reemplaza una consulta profesional personalizada.",
    },
    {
      title: "5. Responsabilidad",
      content:
        "Aunque se procura mantener la información actualizada y correcta, no se garantiza la ausencia de errores involuntarios.",
    },
    {
      title: "6. Enlaces externos",
      content:
        "Este sitio puede contener enlaces hacia WhatsApp, Google Maps y redes sociales externas.",
    },
    {
      title: "7. Protección de datos",
      content:
        "El tratamiento de la información suministrada por los usuarios se realiza conforme a la Ley 1581 de 2012 y demás normas aplicables.",
    },
    {
      title: "8. Modificaciones",
      content:
        "Estos términos podrán actualizarse en cualquier momento y entrarán en vigor desde su publicación.",
    },
    {
      title: "9. Legislación aplicable",
      content:
        "Estos términos se rigen por las leyes de la República de Colombia.",
    },
  ];

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10 py-24">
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
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10">
              <FileText className="h-8 w-8 text-primary" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-foreground">
                Términos y Condiciones
              </h1>

              <p className="mt-2 text-muted-foreground">
                Última actualización: Julio de 2026
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-3xl border border-primary/10 bg-background/70 p-8"
              >
                <h2 className="text-2xl font-semibold text-foreground">
                  {section.title}
                </h2>

                <p className="mt-4 leading-8 text-muted-foreground">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-primary/5 p-8">
            <h3 className="text-xl font-semibold text-foreground">
              Información de contacto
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