import Container from "../ui/container";

const steps = [
  {
    number: "01",
    title: "Contacto inicial",
    description:
      "Conversamos para comprender tus necesidades y definir el objetivo del proceso.",
  },
  {
    number: "02",
    title: "Diagnóstico",
    description:
      "Analizamos la situación y diseñamos una estrategia personalizada basada en evidencia.",
  },
  {
    number: "03",
    title: "Intervención",
    description:
      "Implementamos las acciones acordadas con acompañamiento cercano y profesional.",
  },
  {
    number: "04",
    title: "Seguimiento",
    description:
      "Evaluamos los avances, medimos resultados y fortalecemos el proceso de mejora continua.",
  },
];

export default function Process() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-background via-secondary/5 to-background py-28"
    >
      {/* Halos decorativos */}

      <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-primary/15 blur-[120px]" />

      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-accent/15 blur-[120px]" />

      <Container>
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-primary">
            Nuestro proceso
          </span>

          <h2 className="mt-6 text-4xl font-bold text-foreground lg:text-5xl">
            Un acompañamiento claro, cercano y profesional
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Cada proceso se desarrolla de manera estructurada para ofrecer una
            experiencia humana, organizada y orientada a resultados sostenibles.
          </p>

        </div>

        <div className="relative mt-20">

          {/* Línea */}

          <div className="absolute left-0 right-0 top-10 hidden h-1 rounded-full bg-gradient-to-r from-primary via-accent to-secondary lg:block" />

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-primary/15 bg-white/70 p-8 shadow-lg shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:bg-white hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Número */}

                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-accent text-3xl font-bold text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110">
                  {step.number}
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {step.description}
                </p>

                {/* Barra superior */}

                <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-primary via-accent to-secondary" />

              </div>
            ))}

          </div>

        </div>
      </Container>
    </section>
  );
}