import Navigation from "../components/Navigation";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg leading-8 text-foreground/80">
              Have a project in mind? We&apos;d love to hear from you.
            </p>
          </div>
          <div className="mt-8 max-w-2xl">
            <div className="flex flex-col gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="mt-2 w-full rounded-lg border border-black/[.08] bg-background px-4 py-2 text-foreground transition-colors focus:border-foreground focus:outline-none dark:border-white/[.145]"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="mt-2 w-full rounded-lg border border-black/[.08] bg-background px-4 py-2 text-foreground transition-colors focus:border-foreground focus:outline-none dark:border-white/[.145]"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:opacity-90 md:w-auto"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}