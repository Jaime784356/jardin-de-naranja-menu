import { createFileRoute } from "@tanstack/react-router";
import { ChefHat, Coffee } from "lucide-react";

import { OrangeSlice } from "@/components/OrangeSlice";
import heroImage from "@/assets/portada.jpg.asset.json";
import { menu, type MenuSection } from "@/lib/menu";

const BACKGROUND_SLICES = [
  "top-[2%] -left-20 size-56 sm:size-72",
  "top-[6%] -right-16 size-44 rotate-12 sm:size-60",
  "top-[20%] left-[42%] size-28 -rotate-12 opacity-60",
  "top-[30%] -left-12 size-40 rotate-45 opacity-70",
  "top-[38%] -right-24 size-64 -rotate-6 opacity-70",
  "top-[50%] left-[46%] size-36 rotate-12 opacity-60",
  "top-[60%] -left-24 size-60 rotate-90 opacity-70",
  "top-[70%] -right-14 size-44 rotate-45 opacity-70",
  "top-[80%] left-[40%] size-32 -rotate-12 opacity-60",
  "top-[88%] -left-10 size-36 rotate-12 opacity-70",
  "top-[92%] -right-20 size-56 -rotate-12 opacity-70",
];

const TITLE = "El Jardín de la Naranja — Carta";
const DESCRIPTION =
  "Carta de El Jardín de la Naranja: entrantes, platos principales, carnes, pescados, postres y bebidas con sabor mediterráneo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionCard({ section }: { section: MenuSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="relative scroll-mt-24 rounded-3xl border border-border bg-card text-card-foreground shadow-(--shadow-card)"
    >
      <h2
        id={`${section.id}-title`}
        className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-(image:--gradient-primary) px-8 py-2 font-script text-3xl whitespace-nowrap text-primary-foreground shadow-lg"
      >
        {section.title}
      </h2>
      <img
        src={section.image.url}
        alt={section.image.alt}
        width={1200}
        height={675}
        loading="lazy"
        className="aspect-[16/7] w-full rounded-t-[calc(var(--radius-3xl)-1px)] object-cover"
      />
      <div className="px-6 pt-7 pb-7 sm:px-9">
        <ul className="space-y-5">
          {section.items.map((item) => (
            <li key={item.name}>
              <div className="flex items-baseline gap-3">
                <h3 className="min-w-0 text-lg leading-snug font-semibold">
                  {item.name}
                  {item.detail ? (
                    <span className="font-normal text-muted-foreground">: {item.detail}</span>
                  ) : null}
                </h3>
                <span
                  aria-hidden="true"
                  className="min-w-4 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-primary/40"
                />
                <span className="shrink-0 text-lg font-bold text-primary tabular-nums">
                  {item.price}
                </span>
              </div>
              {item.description ? (
                <p className="mt-1 text-[0.95rem] text-muted-foreground italic">
                  {item.description}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        {section.notes ? (
          <div className="mt-7 flex gap-4 rounded-2xl bg-secondary p-4 text-sm text-secondary-foreground">
            <Coffee className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0 space-y-1.5">
              {section.notes.map((note) => (
                <p key={note.label}>
                  <strong>{note.label}:</strong> <span className="italic">{note.text}</span>
                </p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <header className="relative isolate overflow-hidden px-6 py-20 text-center text-primary-foreground sm:py-28">
        <img
          src={heroImage.url}
          alt=""
          fetchPriority="high"
          width={1904}
          height={816}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-(image:--gradient-hero)" />
        <ChefHat className="mx-auto size-14" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="mt-4 font-script text-5xl leading-tight drop-shadow-lg sm:text-7xl">
          El Jardín de la Naranja
        </h1>
        <div className="mx-auto mt-5 flex max-w-xl items-center gap-4">
          <span className="h-px flex-1 bg-primary-foreground/60" />
          <p className="text-lg font-medium italic sm:text-xl">Sabor mediterráneo en cada plato</p>
          <span className="h-px flex-1 bg-primary-foreground/60" />
        </div>
      </header>

      <nav
        aria-label="Secciones de la carta"
        className="sticky top-0 z-10 border-y border-foreground/15 bg-background/85 backdrop-blur-md"
      >
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2.5 sm:justify-center">
          {menu.map((section) => (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                className="block rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide text-foreground uppercase transition-colors hover:bg-card hover:text-primary focus-visible:bg-card focus-visible:outline-hidden"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative">
        {BACKGROUND_SLICES.map((position) => (
          <OrangeSlice key={position} className={`pointer-events-none absolute ${position}`} />
        ))}

        <main className="relative mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6">
          <div className="gap-x-10 lg:columns-2">
            {menu.map((section) => (
              <div key={section.id} className="break-inside-avoid pt-8 pb-8">
                <SectionCard section={section} />
              </div>
            ))}
          </div>
        </main>

        <footer className="relative px-6 pt-2 pb-20 text-center">
          <OrangeSlice className="mx-auto size-14" />
          <p className="mt-4 font-script text-5xl text-foreground sm:text-6xl">¡Buen provecho!</p>
          <p className="mt-4 text-sm font-medium text-foreground/80">
            El Jardín de la Naranja · Sabor mediterráneo
          </p>
        </footer>
      </div>
    </div>
  );
}
