import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { BookingCTA } from "@/components/BookingCTA";
import drSummers from "../../public/dr-summers.jpg";

const highlights = [
  {
    title: "Specialty & Scleral Lenses",
    body: "Custom-fit lenses for keratoconus, irregular corneas, severe dry eye, and eyes that standard contacts can't comfortably correct.",
  },
  {
    title: "Hard-to-Fit Expertise",
    body: `${site.doctor.shortName} is a Fellow of the Scleral Lens Education Society, with advanced training dedicated to complex lens fittings.`,
  },
  {
    title: "Personalized, Unhurried Care",
    body: "A solo practice means you see the same doctor every visit — with the time and attention a precise fitting requires.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-teal-50/60 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
              {site.address.city}, {site.address.state}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Clear, comfortable vision — even for hard-to-fit eyes.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              {site.practiceName} is a specialty optometry practice led by{" "}
              {site.doctor.name}, focused on scleral and custom contact lenses
              for patients who need more than a standard prescription.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BookingCTA size="lg" />
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <Image
              src={drSummers}
              alt={`Portrait of ${site.doctor.name}`}
              priority
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 448px"
              className="aspect-square w-full rounded-2xl object-cover shadow-sm ring-1 ring-slate-200"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-slate-200 bg-white p-7"
            >
              <h2 className="text-lg font-semibold text-slate-900">{h.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {h.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor intro strip */}
      <section className="border-y border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Meet {site.doctor.name}
            </h2>
            <p className="mt-3 text-slate-600">
              Fellowship-trained in specialty contact lenses and a Fellow of the
              American Academy of Optometry, {site.doctor.shortName} brings
              advanced expertise in fitting the eyes others find challenging.
            </p>
          </div>
          <Link
            href="/about"
            className="shrink-0 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Read full bio →
          </Link>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl bg-teal-700 px-8 py-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Ready to see clearly and comfortably?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-teal-50">
            Schedule a consultation to find out whether specialty lenses are
            right for you.
          </p>
          <div className="mt-8 flex justify-center">
            <BookingCTA size="lg" className="!bg-white !text-teal-700 hover:!bg-teal-50" />
          </div>
        </div>
      </section>
    </>
  );
}
