import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-slate-900">
            {site.practiceName}
          </p>
          <p className="mt-1 text-sm text-teal-700">{site.tagline}</p>
          <p className="mt-4 text-sm text-slate-600">{site.doctor.name}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
            Visit
          </h3>
          <address className="mt-3 not-italic text-sm leading-relaxed text-slate-600">
            {site.address.line1}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </address>
          <div className="mt-3 text-sm text-slate-600">
            <p>
              <Link href={site.phoneHref} className="hover:text-teal-700">
                {site.phone}
              </Link>
            </p>
            <p>
              <Link href={`mailto:${site.email}`} className="hover:text-teal-700">
                {site.email}
              </Link>
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li><Link href="/about" className="hover:text-teal-700">About</Link></li>
            <li><Link href="/services" className="hover:text-teal-700">Services</Link></li>
            <li><Link href="/contact" className="hover:text-teal-700">Contact &amp; Location</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <p className="text-xs text-slate-500">
            © {year} {site.practiceName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
