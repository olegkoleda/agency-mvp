import Navigation from "./components/Navigation";
import { getHomePage } from "@/src/sanity/queries";

export const dynamic = "force-static";

export default async function Home() {
  const home = await getHomePage();

  if (!home) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="mx-auto max-w-6xl px-6 py-16">
          <p>Home page content not found</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {home.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-foreground/80">
            {home.description}
          </p>
        </div>
      </main>
    </div>
  );
}
