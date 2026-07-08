import Container from "../ui/container";

export default function CTA() {
  return (
    <section className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-primary via-primary/90 to-accent px-8 py-20 text-center shadow-2xl">
          {/* Elementos decorativos */}
          <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-secondary/30 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-sm">
              Bienestar y crecimiento
            </span>

            <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
              Comencemos a construir bienestar y crecimiento
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
              Agenda una conversación y descubre cómo puedo ayudarte a fortalecer
              el bienestar de tu organización o acompañar tu proceso personal.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contacto"
                className="inline-flex rounded-full bg-white px-8 py-4 font-semibold text-primary shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Solicitar asesoría
              </a>

              <a
                href="#servicios"
                className="inline-flex rounded-full border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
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