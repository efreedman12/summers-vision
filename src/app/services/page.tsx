import type { Metadata } from "next";
import { site } from "@/lib/site";
import { BookingCTA } from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "Services",
  description: `Scleral lenses, specialty contact lens fittings, keratoconus management, and comprehensive eye care in ${site.address.city}, ${site.address.state}.`,
};

const services = [
  {
    title: "Scleral Lenses",
    body: "Large-diameter rigid lenses that vault over the cornea and rest on the white of the eye, creating a smooth optical surface and a reservoir of fluid for all-day comfort — ideal for irregular corneas and severe dry eye.",
  },
  {
    title: "Specialty Contact Lens Fittings",
    body: "Custom fittings for eyes that don't respond well to standard contacts, including gas-permeable, hybrid, and custom soft lenses tailored to your eyes.",
  },
  {
    title: "Keratoconus & Irregular Corneas",
    body: "Specialized lens solutions to sharpen vision and improve comfort for keratoconus, post-surgical corneas, corneal transplants, and other irregularities.",
  },
  {
    title: "Dry Eye & Hard-to-Fit Cases",
    body: "Lens-based options for patients with chronic dryness or sensitivity who have struggled to find comfortable, clear correction elsewhere.",
  },
  {
    title: "Contact Lens Evaluations",
    body: "Thorough evaluations and follow-up care to keep your fit healthy, comfortable, and performing the way it should over time.",
  },
  {
    title: "Comprehensive Eye Exams",
    body: "Routine vision and eye-health exams to keep your eyes healthy and your prescription current.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
        Services
      </p>
      <h1 className="mt-2 max-w-2xl text-4xl font-bold tracking-tight text-slate-900">
        Specialty contact lens care, tailored to your eyes
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
        {site.practiceName} focuses on the lenses and conditions that call for
        advanced expertise. Below are the core services offered.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-slate-200 bg-white p-7"
          >
            <h2 className="text-lg font-semibold text-slate-900">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      {/* NOTE: A specific services list should be confirmed with Dr. Summers and
          kept within optometry scope of practice for Texas. Edit the array above. */}

      <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 px-8 py-10 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Not sure which option fits your eyes?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Book a consultation and {site.doctor.shortName} will help you find the
          right solution.
        </p>
        <div className="mt-6 flex justify-center">
          <BookingCTA size="lg" />
        </div>
      </div>
    </div>
  );
}
