import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Zamek.ai — our mission to help service businesses run smarter with AI-powered automation.",
};

export default function AboutPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          About Zamek.ai
        </h1>
        <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
          <p>
            Zamek.ai was founded with a simple belief: service businesses
            deserve the same caliber of software that Fortune 500 companies
            use — without the complexity or cost.
          </p>
          <p>
            We build AI-powered workflow automation that handles intake,
            scheduling, dispatch, CRM updates, and customer communication so
            your team can focus on delivering exceptional service.
          </p>
          <p>
            Our platform is designed for HVAC companies, plumbers,
            electricians, cleaning services, landscapers, and every other
            service business that runs on appointments and field teams.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-gray-900">Our Mission</h2>
          <p>
            To give every service business an AI-powered operating system that
            eliminates busywork, reduces missed opportunities, and lets teams
            do what they do best — serve their customers.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-gray-900">Our Values</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Simplicity first</strong> — Powerful tools should be easy
              to use.
            </li>
            <li>
              <strong>Reliability</strong> — Service businesses can&apos;t
              afford downtime. Neither can we.
            </li>
            <li>
              <strong>Customer obsession</strong> — We build what our customers
              actually need, not what looks good in a pitch deck.
            </li>
            <li>
              <strong>Transparency</strong> — Clear pricing, honest
              communication, no surprises.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
