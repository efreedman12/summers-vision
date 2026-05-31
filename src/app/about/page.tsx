import type { Metadata } from "next";
import { site } from "@/lib/site";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${site.doctor.name}, a fellowship-trained optometrist specializing in scleral and specialty contact lenses in ${site.address.city}, ${site.address.state}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
        About the Practice
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
        {site.doctor.name}
      </h1>
      <p className="mt-2 text-lg text-slate-500">{site.doctor.title}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-slate-600 leading-relaxed">
          <p>
            {site.doctor.shortName} is an optometrist who dedicates her practice
            to specialty and scleral contact lenses — the advanced lenses that
            restore clear, comfortable vision when standard glasses and contacts
            fall short.
          </p>
          <p>
            She earned her Doctor of Optometry and a Master&apos;s degree in
            Vision Science from the SUNY College of Optometry, and has since
            focused her career on complex contact lens fittings. As a Fellow of
            the Scleral Lens Education Society and a Fellow of the American
            Academy of Optometry, she brings a level of training reserved for
            doctors who specialize in hard-to-fit eyes.
          </p>
          <p>
            {site.practiceName} was founded on a simple idea: patients with
            challenging prescriptions deserve unhurried, individualized care.
            As a solo practice, every fitting is performed by{" "}
            {site.doctor.shortName} herself, with the time and precision these
            cases require.
          </p>
          {/* TODO: Add any personal details, community involvement, or a welcome
              message the doctor would like to include. */}
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
            Credentials
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {site.doctor.credentials.map((c) => (
              <li key={c} className="flex gap-2">
                <span aria-hidden className="mt-1 text-teal-600">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="mt-12">
        <BookingCTA size="lg" />
      </div>
    </div>
  );
}
