import Container from "../ui/container";
import {
  ShieldCheck,
  HeartHandshake,
  Building2,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Experiencia profesional",
    description:
      "Acompañamiento basado en criterios técnicos, experiencia y evidencia profesional.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: HeartHandshake,
    title: "Enfoque humano",
    description:
      "Cada proceso se adapta a las necesidades particulares de personas y organizaciones.",
    color: "text-secondary",
    bg: "bg-secondary/18",
    border: "border-secondary/20",
  },
  {
    icon: Building2,
    title: "Visión empresarial",
    description:
      "Comprensión de los retos actuales en bienestar, clima laboral y salud organizacional.",
    color: "text-accent",
    bg: "bg-linear-to-br from-accent/15 to-accent/5",
    border: "border-accent/20",
  },
  {
    icon: Sparkles,
    title: "Soluciones personalizadas",
    description:
      "Cada intervención se diseña específicamente para generar resultados reales y sostenibles.",
    color: "text-primary",
    bg: "bg-gradient-to-br from-primary/15 to-primary/5",
    border: "border-primary/20",
  },
];

export default function Benefits() {
  return (
    <section
      id="beneficios"
      className="relative overflow-hidden bg-linear-to-b from-background via-primary/5 to-background py-24"
    >
      {/* decoración */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-linear-to-br from-secondary/15 to-secondary/5 blur-3xl" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-linear-to-br from-accent/15 to-accent/5 blur-3xl" />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Beneficios
          </span>

          <h2 className="mt-6 text-4xl font-bold text-foreground lg:text-5xl">
            ¿Por qué trabajar conmigo?
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            Cada proceso está diseñado para fortalecer el bienestar emocional, impulsar el desarrollo humano y generar resultados sostenibles tanto en personas como en organizaciones.
          </p>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className={`group relative rounded-3xl border ${benefit.border} bg-white/70 p-10 shadow-xl shadow-primary/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-3 hover:scale-[1.02] hover:border-primary/30 hover:bg-white hover:shadow-2xl hover:shadow-primary/15`}
              >
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-linear-to-r from-primary via-accent to-secondary" />
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-2xl ${benefit.bg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-10 w-10 ${benefit.color}`} />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-8 text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}