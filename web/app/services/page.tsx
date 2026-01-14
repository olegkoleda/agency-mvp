import Navigation from "../components/Navigation";

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Our Services
            </h1>
            <p className="mt-4 text-lg leading-8 text-foreground/80">
              We offer a range of services to help your business succeed.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-black/[.08] p-6 dark:border-white/[.145]">
              <h2 className="text-xl font-semibold text-foreground">
                Strategy
              </h2>
              <p className="mt-2 text-foreground/80">
                Comprehensive business strategy and planning to guide your
                growth.
              </p>
            </div>
            <div className="rounded-lg border border-black/[.08] p-6 dark:border-white/[.145]">
              <h2 className="text-xl font-semibold text-foreground">Design</h2>
              <p className="mt-2 text-foreground/80">
                Beautiful, user-centered design that engages and converts.
              </p>
            </div>
            <div className="rounded-lg border border-black/[.08] p-6 dark:border-white/[.145]">
              <h2 className="text-xl font-semibold text-foreground">
                Development
              </h2>
              <p className="mt-2 text-foreground/80">
                Custom development solutions built with modern technologies.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}