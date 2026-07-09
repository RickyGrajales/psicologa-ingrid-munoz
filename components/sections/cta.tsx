import Container from "../ui/container";

export default function CTA() {
  return (
    <section className="py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[42px] border border-white/20 bg-gradient-to-br from-primary via-[#C69DDC] to-accent px-8 py-20 text-center shadow-[0_30px_80px_rgba(123,97,255,0.18)] lg:px-16">

          {/* Halos decorativos */}
          <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-secondary/40 blur-3xl" />

          {/* Brillo central */}
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[140px]" />

          {/* Badge flotante */}
          <div className="absolute right-8 top-8 hidden rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-lg lg:block">
            Atención presencial y virtual
          </div>

          <div className="relative z-10">

            <span className="inline-flex rounded-full border border-white/20 bg-white/15 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md">
              Da el primer paso hoy
            </span>

            <h2 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight text-white lg:text-5xl">
              Tu bienestar comienza con una conversación
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90">
              Cada proceso inicia con una conversación cercana y profesional.
              Juntos encontraremos la mejor estrategia para fortalecer tu
              bienestar o el de tu organización.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-full bg-white px-9 py-4 font-semibold text-primary shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-2xl"
              >
                Solicitar asesoría
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/15 px-9 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/25"
              >
                Ver servicios
              </a>

            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}