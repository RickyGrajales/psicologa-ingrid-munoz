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
      className="relative overflow-hidden bg-linear-to-b from-secondary/10 via-background to-background py-24"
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
            Servicios diseñados para fortalecer el bienestar de personas y organizaciones
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Acompañamiento profesional orientado al bienestar,
            la salud mental y el desarrollo humano.
          </p>
        </div>

        <div className="relative mt-16 grid gap-10 lg:grid-cols-2">
          {/* EMPRESAS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
           <div className="mb-8 inline-flex rounded-full bg-accent/15 px-6 py-4 shadow-md">
              <h3 className="text-2xl font-bold text-accent">
                Empresas
              </h3>
            </div>

            <div className="space-y-6">
              {businessServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group relative rounded-3xl border border-accent/20 bg-white/70 p-8 shadow-lg shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:bg-white hover:shadow-2xl hover:shadow-primary/10"
                  >
                    <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-linear-to-r from-primary via-accent to-secondary" />
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-linear-to-br from-accent/15 to-accent/5">
                      <Icon className="h-9 w-9 text-accent" />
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
            <div className="mb-8 inline-flex rounded-full bg-secondary/20 px-6 py-4 shadow-md">
              <h3 className="text-2xl font-bold text-secondary">
                Atención Particular
              </h3>
            </div>

            <div className="space-y-6">
              {personalServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="group relative rounded-3xl border border-secondary/20 bg-white/70 p-8 shadow-lg shadow-primary/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:bg-white hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/15"
                    >
                    <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-linear-to-r from-primary via-accent to-secondary" />
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-linear-to-br from-secondary/15 to-secondary/5">
                      <Icon className="h-9 w-9 text-secondary" />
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