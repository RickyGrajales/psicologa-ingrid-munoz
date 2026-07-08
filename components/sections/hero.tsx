"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "../ui/container";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#F9FCFB] via-primary/18 to-accent/20 pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Efectos decorativos */}
      <div className="absolute -top-10 -left-10 h-80 w-80 rounded-full bg-primary/30 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-secondary/30 blur-[120px]" />

      <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[140px]" />

      <Container>
        <div className="relative grid items-center gap-16 lg:grid-cols-2">
          {/* Columna izquierda */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary shadow-lg shadow-primary/10 backdrop-blur-md"
            >
              Psicología Organizacional y Clínica
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Bienestar psicológico para personas y organizaciones
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 lg:text-xl"
            >
              Acompaño a empresas y personas en procesos de salud mental,
              bienestar organizacional, riesgo psicosocial y desarrollo humano,
              promoviendo entornos saludables y sostenibles.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <a
                href="#contacto"
               className="rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-2xl hover:shadow-primary/40 active:scale-[0.98]"
              >
                Solicitar asesoría
              </a>

              <a
                href="#servicios"
                className="rounded-full border border-primary/20 bg-white/70 px-8 py-4 text-sm font-semibold text-primary shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-primary/10 hover:shadow-lg"
              >
                Ver servicios
              </a>
            </motion.div>

            {/* Estadísticas */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 1,
              }}
              className="mt-12 grid gap-4 rounded-3xl border border-primary/10 bg-white/65 p-6 shadow-xl backdrop-blur-xl sm:grid-cols-3"
            >
              <div>
                <h3 className="text-3xl font-bold text-primary">+10</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Años de experiencia
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-accent">
                  Empresas
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Bienestar y SG-SST
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-secondary">
                  Pacientes
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Atención humana y profesional
                </p>
              </div>
            </motion.div>
          </div>

          {/* Columna derecha */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.5,
            }}
            className="relative flex justify-center"
          >
            {/* Halo detrás de la imagen */}
            <div className="absolute h-[420px] w-[420px] rounded-full bg-primary/35 blur-3xl" />

            <div className="relative overflow-hidden rounded-[40px] border border-white/40 bg-white/30 p-3 shadow-2xl backdrop-blur-sm">
              <Image
                src="/hero-ingrid.webp"
                alt="Psicóloga Ingrid Muñoz Suárez"
                width={520}
                height={680}
                priority
                className="rounded-[32px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}