import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-primary">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-foreground">
          Página no encontrada
        </h2>

        <p className="mt-4 text-muted-foreground">
          La página que intentas visitar no existe o fue movida.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition hover:scale-105"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}