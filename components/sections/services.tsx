"use client";

import { motion } from "framer-motion";
import Container from "../ui/container";
import {
  Building2,
  BriefcaseBusiness,
  Users,
  Brain,
  HeartHandshake,
  Smile,
} from "lucide-react";

const businessServices = [
  {
    icon: Building2,
    title: "Riesgo Psicosocial",
    description:
      "Diagnóstico, intervención y acompañamiento en procesos relacionados con riesgo psicosocial.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Bienestar Organizacional",
    description:
      "Estrategias para fortalecer la salud mental y el bienestar de los colaboradores.",
  },
  {
    icon: Users,
    title: "Capacitaciones Empresariales",
    description:
      "Talleres y programas orientados al desarrollo humano y organizacional.",
  },
];

const personalServices = [
  {
    icon: Brain,
    title: "Consulta Psicológica",
    description:
      "Espacios de acompañamiento profesional centrados en el bienestar emocional.",
  },
  {
    icon: HeartHandshake,
    title: "Orientación Familiar",
    description:
      "Apoyo en dinámicas familiares y fortalecimiento de relaciones saludables.",
  },
  {
    icon: Smile,
    title: "Desarrollo Personal",
    description:
      "Procesos orientados al crecimiento personal y la gestión emocional.",
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-gradient-to-b from-secondary/10 via-background to-background py-24"
    >
      {/* Decoración */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <Container>
        <div className="relative text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Servicios
          </span>

          <h2 className="mt-6 text-4xl font-bold text-foreground lg:text-5xl">
            Soluciones para empresas y personas
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Acompañamiento profesional orientado al bienestar,
            la salud mental y el desarrollo humano.
          </p>
        </div>

        <div className="relative mt-20 grid gap-10 lg:grid-cols-2">
          {/* EMPRESAS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 inline-flex rounded-full bg-accent/15 px-5 py-3">
              <h3 className="text-xl font-bold text-accent">
                Empresas
              </h3>
            </div>

            <div className="space-y-6">
              {businessServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group rounded-3xl border border-accent/20 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>

                    <h4 className="mt-5 text-xl font-semibold text-foreground">
                      {service.title}
                    </h4>

                    <p className="mt-3 leading-7 text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* PARTICULARES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <div className="mb-8 inline-flex rounded-full bg-secondary/20 px-5 py-3">
              <h3 className="text-xl font-bold text-secondary">
                Atención Particular
              </h3>
            </div>

            <div className="space-y-6">
              {personalServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group rounded-3xl border border-secondary/20 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10">
                      <Icon className="h-8 w-8 text-secondary" />
                    </div>

                    <h4 className="mt-5 text-xl font-semibold text-foreground">
                      {service.title}
                    </h4>

                    <p className="mt-3 leading-7 text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}