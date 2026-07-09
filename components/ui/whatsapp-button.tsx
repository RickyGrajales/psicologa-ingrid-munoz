"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = "573053076032";

  const message =
    "Hola Ingrid, me gustaría recibir información sobre tus servicios profesionales.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      title="Escríbeme por WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: 1,
      }}
      whileHover={{
        scale: 1.1,
        y: -4,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="
        group
        fixed bottom-6 right-6 z-50
        flex h-16 w-16 items-center justify-center
        rounded-full
        border-4 border-white/80
        bg-linear-to-br
        from-[#25D366]
        to-[#128C7E]
        text-white
        shadow-2xl shadow-green-600/30
        backdrop-blur-xl
      "
    >
      {/* Halo */}
      <span className="absolute inset-0 rounded-full bg-green-500/30 blur-xl transition-all duration-300 group-hover:scale-125" />

      {/* Pulso */}
      <span className="absolute inset-0 rounded-full border border-green-400/60 animate-ping opacity-30" />

      <MessageCircle className="relative h-8 w-8 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
    </motion.a>
  );
}