import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: `Visit ${site.practiceName} in ${site.address.city}, ${site.address.state}. Find our address, hours, phone, and contact information.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
        Contact &amp; Location
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
        Get in touch
      </h1>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        {/* Details */}
        <div className="space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Visit Us
            </h2>
            <address className="mt-3 not-italic leading-relaxed text-slate-600">
              {site.address.line1}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Call or Email
            </h2>
            <div className="mt-3 space-y-1 text-slate-600">
              <p>
                <Link href={site.phoneHref} className="hover:text-teal-700">
                  {site.phone}
                </Link>
              </p>
              <p>
                <Link
                  href={`mailto:${site.email}`}
                  className="hover:text-teal-700"
                >
                  {site.email}
                </Link>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Hours
            </h2>
            <dl className="mt-3 space-y-1.5 text-slate-600">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6">
                  <dt>{h.day}</dt>
                  <dd className="text-slate-500">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Booking placeholder — becomes a live link once site.bookingUrl is set */}
          <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Booking an appointment
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {site.bookingUrl
                ? "Use the “Book an Appointment” button in the menu to schedule online."
                : "Online scheduling is coming soon. For now, please call to book your appointment."}
            </p>
          </div>

          {/* New-patient intake placeholder (PHI → wired up with the EHR) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              New patient forms
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {/* TODO: link to HIPAA-compliant intake once the EHR is selected. */}
              New-patient intake forms will be available here once our patient
              system is set up.
            </p>
          </div>
        </div>

        {/* Map + contact form */}
        <div className="space-y-8">
          {site.mapEmbedSrc ? (
            <iframe
              title={`Map to ${site.practiceName}`}
              src={site.mapEmbedSrc}
              className="aspect-[4/3] w-full rounded-2xl border border-slate-200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-400">
              {/* TODO: add site.mapEmbedSrc to show a Google Map */}
              [ Map placeholder ]
            </div>
          )}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Send a message
            </h2>

            {site.contactFormEndpoint ? (
              <form
                action={site.contactFormEndpoint}
                method="POST"
                className="mt-4 space-y-4"
              >
                <Field label="Name" name="name" type="text" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <p className="text-xs text-slate-400">
                  Please do not include sensitive medical information in this
                  form.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  Send Message
                </button>
              </form>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
                {/* TODO: set site.contactFormEndpoint (e.g. a Formspree URL) to
                    activate this form. */}
                Our online contact form is coming soon. In the meantime, please
                reach us by{" "}
                <Link href={site.phoneHref} className="font-medium text-teal-700">
                  phone
                </Link>{" "}
                or{" "}
                <Link
                  href={`mailto:${site.email}`}
                  className="font-medium text-teal-700"
                >
                  email
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
      />
    </div>
  );
}
