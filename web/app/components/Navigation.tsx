import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="w-full border-b border-black/[.08] dark:border-white/[.145]">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold text-foreground transition-colors hover:opacity-80"
          >
            Agency
          </Link>
          <div className="flex gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-foreground transition-colors hover:opacity-80"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-foreground transition-colors hover:opacity-80"
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-foreground transition-colors hover:opacity-80"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
