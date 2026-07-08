import Container from "../ui/container";

const steps = [
  {
    number: "01",
    title: "Contacto inicial",
    description:
      "Conversamos para comprender las necesidades y objetivos.",
  },
  {
    number: "02",
    title: "Diagnóstico",
    description:
      "Analizamos la situación y definimos la mejor estrategia de intervención.",
  },
  {
    number: "03",
    title: "Implementación",
    description:
      "Ejecutamos las acciones acordadas de manera organizada y profesional.",
  },
  {
    number: "04",
    title: "Seguimiento",
    description:
      "Evaluamos resultados y realizamos acompañamiento continuo.",
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Proceso
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Cómo trabajamos
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <span className="text-4xl font-bold text-slate-300">
                {step.number}
              </span>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}