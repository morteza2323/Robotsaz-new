import Link from "next/link";
import { Mail } from "lucide-react";
import type { getContactEnquiries } from "@/lib/contact-enquiries";

type Inbox = Awaited<ReturnType<typeof getContactEnquiries>>;
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export function AdminContactEnquiries({ inbox }: { inbox: Inbox | null }) {
  return (
    <section id="contact-enquiries" className="container scroll-mt-24 pb-16">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold">Contact enquiries</h2>
        {inbox && <span className="rounded-full bg-[#dfe5dc] px-3 py-1 text-xs font-bold">{inbox.total} total</span>}
      </div>
      {!inbox ? (
        <div role="alert" className="rounded-2xl border border-[#d5dad2] bg-white p-6 text-sm text-[#b23c23]">
          Contact enquiries could not be loaded. Check the database connection and migration, then refresh this page.
        </div>
      ) : inbox.enquiries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#b9c1b9] bg-white p-10 text-center text-sm text-[#61706b]">No contact enquiries yet.</div>
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-2">
            {inbox.enquiries.map((enquiry) => (
              <article key={enquiry.id} className="min-w-0 rounded-2xl border border-[#d5dad2] bg-white p-6">
                <h3 className="break-words text-lg font-extrabold">{enquiry.name}</h3>
                <time dateTime={new Date(enquiry.created_at).toISOString()} className="mt-1 block text-xs text-[#61706b]">{dateFormatter.format(new Date(enquiry.created_at))} UTC</time>
                <a className="mt-4 flex min-w-0 items-center gap-2 text-sm font-bold text-[#53625b] hover:text-[#10201e]" href={`mailto:${encodeURIComponent(enquiry.email).replace(/%40/g, "@")}`}>
                  <Mail size={16} className="shrink-0" /><span className="break-all">{enquiry.email}</span>
                </a>
                <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-6 text-[#53625b]">{enquiry.message}</p>
              </article>
            ))}
          </div>
          {inbox.pageCount > 1 && (
            <nav aria-label="Contact enquiry pages" className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
              {inbox.page > 1 ? <Link className="button button-ghost" href={`/dashboard?enquiryPage=${inbox.page - 1}#contact-enquiries`}>Previous</Link> : <span />}
              <span>Page {inbox.page} of {inbox.pageCount}</span>
              {inbox.page < inbox.pageCount ? <Link className="button button-ghost" href={`/dashboard?enquiryPage=${inbox.page + 1}#contact-enquiries`}>Next</Link> : <span />}
            </nav>
          )}
        </>
      )}
    </section>
  );
}
