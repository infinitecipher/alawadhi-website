import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <p
        className="text-8xl font-light mb-4"
        style={{ fontFamily: "var(--font-cormorant)", color: "#8A9E8E" }}
      >
        404
      </p>
      <h1
        className="text-2xl font-medium mb-3"
        style={{ color: "#2B2B2B" }}
      >
        Page not found
      </h1>
      <p className="text-base mb-8" style={{ color: "#6B6B6B" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 text-sm font-medium rounded-md transition-opacity hover:opacity-80"
        style={{ backgroundColor: "#2B2B2B", color: "#FAF8F4" }}
      >
        Return home
      </Link>
    </section>
  );
}
