"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import Container from "../ui/container";

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setSuccess(true);
      form.current.reset();
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-secondary/10 py-24"
    >
      {/* Decoración */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <Container>
        <div className="relative mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Contacto
            </span>

            <h2 className="mt-6 text-4xl font-bold text-foreground lg:text-5xl">
              Hablemos sobre cómo puedo ayudarte
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Estoy disponible para acompañar procesos organizacionales
              y personales orientados al bienestar y crecimiento.
            </p>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {/* Información */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-primary/15 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Mail className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mt-5 font-semibold text-foreground">
                  Correo electrónico
                </h3>

                <p className="mt-2 text-muted-foreground">
                  migred111@gmail.com
                </p>
              </div>

              <div className="rounded-3xl border border-accent/15 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                  <Phone className="h-7 w-7 text-accent" />
                </div>

                <h3 className="mt-5 font-semibold text-foreground">
                  Teléfono
                </h3>

                <p className="mt-2 text-muted-foreground">
                  +57 305 307 6032
                </p>
              </div>

              <div className="rounded-3xl border border-secondary/15 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10">
                  <MapPin className="h-7 w-7 text-secondary" />
                </div>

                <h3 className="mt-5 font-semibold text-foreground">
                  Atención
                </h3>

                <p className="mt-2 text-muted-foreground">
                  Modalidad presencial y virtual.
                </p>
              </div>
            </div>

            {/* Formulario */}
            <div className="rounded-3xl border border-primary/15 bg-white/80 p-8 shadow-xl backdrop-blur-sm">
              <form
                ref={form}
                onSubmit={sendEmail}
                className="space-y-6"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Nombre completo
                  </label>

                  <input
                    type="text"
                    name="from_name"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Correo electrónico
                  </label>

                  <input
                    type="email"
                    name="from_email"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="correo@ejemplo.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Mensaje
                  </label>

                  <textarea
                    rows={5}
                    name="message"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Cuéntame cómo puedo ayudarte..."
                  />
                </div>

                <input
                  type="hidden"
                  name="time"
                  value={new Date().toLocaleString("es-CO")}
                />

                <div className="space-y-4 text-sm text-muted-foreground">
  <label className="flex items-start gap-3">
    <input
      type="checkbox"
      required
      className="mt-1 h-4 w-4 rounded border-border"
    />

    <span>
      Autorizo el tratamiento de mis datos personales de acuerdo con la{" "}
      <a
        href="/politica-de-privacidad"
        target="_blank"
        className="font-medium text-primary underline"
      >
        Política de Privacidad
      </a>.
    </span>
  </label>

  <label className="flex items-start gap-3">
    <input
      type="checkbox"
      required
      className="mt-1 h-4 w-4 rounded border-border"
    />

    <span>
      He leído y acepto los{" "}
      <a
        href="/terminos-y-condiciones"
        target="_blank"
        className="font-medium text-primary underline"
      >
        Términos y Condiciones
      </a>.
    </span>
  </label>
</div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-primary py-4 font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading
                    ? "Enviando mensaje..."
                    : "Enviar mensaje"}
                </button>

                {success && (
                  <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-medium text-green-700">
                    ✅ Tu mensaje fue enviado correctamente.
                    Pronto recibirás una respuesta.
                  </div>
                )}

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700">
                    ❌ Ocurrió un error al enviar el mensaje.
                    Inténtalo nuevamente.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}