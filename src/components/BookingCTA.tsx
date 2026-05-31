import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Primary "book an appointment" call to action.
 *
 * PLACEHOLDER BEHAVIOR: until `site.bookingUrl` is set (after the EHR /
 * practice-management system is chosen), this renders a "call to schedule"
 * fallback instead of an online-booking link. Once `bookingUrl` is filled in,
 * it automatically becomes a live booking button — no other code changes needed.
 */
export function BookingCTA({
  size = "md",
  className = "",
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  const padding = size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm";
  const base =
    "inline-flex items-center justify-center rounded-full font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2";

  if (site.bookingUrl) {
    return (
      <Link
        href={site.bookingUrl}
        className={`${base} ${padding} bg-teal-600 text-white hover:bg-teal-700 ${className}`}
      >
        Book an Appointment
      </Link>
    );
  }

  // Fallback while online booking is not yet connected.
  return (
    <Link
      href={site.phoneHref}
      className={`${base} ${padding} bg-teal-600 text-white hover:bg-teal-700 ${className}`}
    >
      Call to Schedule
    </Link>
  );
}
