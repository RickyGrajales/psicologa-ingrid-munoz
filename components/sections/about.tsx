"use client";

import { motion } from "framer-motion";
import Container from "../ui/container";
import { Brain, Building2, HeartHandshake } from "lucide-react";

const specialties = [
  {
    icon: Building2,
    title: "Psicología Organizacional",
    description:
      "Acompañamiento a empresas en bienestar laboral, clima organizacional y gestión del riesgo psicosocial.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Brain,
    title: "Salud Mental",
    description:
      "Intervenciones orientadas al fortalecimiento emocional y psicológico para personas y equipos de trabajo.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: HeartHandshake,
    title: "Desarrollo Humano",
    description:
      "Procesos orientados al crecimiento personal y profesional desde una mirada integral y humana.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden bg-white py-24"
    >
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Sobre mí
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
              Psicóloga comprometida con el bienestar de las personas y las organizaciones
            </h2>

            <div className="mt-8 space-y-6">
              <p className="text-lg leading-8 text-muted-foreground">
                Mi propósito es acompañar procesos de transformación y bienestar,
                promoviendo entornos saludables y sostenibles tanto para las personas
                como para las organizaciones.
              </p>

              <p className="text-lg leading-8 text-muted-foreground">
                Trabajo desde una visión integral, combinando experiencia clínica,
                organizacional y humana para ofrecer soluciones efectivas,
                cercanas y orientadas a resultados.
              </p>

              <p className="text-lg leading-8 text-muted-foreground">
                Creo firmemente que el bienestar psicológico es un pilar esencial
                para el crecimiento personal, profesional y empresarial.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="rounded-full bg-primary/10 px-5 py-3 text-sm font-medium text-primary">
                Psicología Clínica
              </div>

              <div className="rounded-full bg-accent/10 px-5 py-3 text-sm font-medium text-accent">
                Riesgo Psicosocial
              </div>

              <div className="rounded-full bg-secondary/10 px-5 py-3 text-sm font-medium text-secondary">
                Bienestar Organizacional
              </div>
            </div>
          </motion.div>

          {/* Especialidades */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {specialties.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-primary/15 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.bg}`}
                  >
                    <Icon className={`h-8 w-8 ${item.color}`} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}