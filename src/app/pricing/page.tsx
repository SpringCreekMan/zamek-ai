import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for Zamek.ai — the AI operating system for service businesses.",
};

const tiers = [
  {
    name: "Starter",
    price: "$199",
    period: "/mo",
    description: "For small teams getting started with automation.",
    features: [
      "Up to 500 AI actions/month",
      "Intake automation",
      "Basic scheduling",
      "Email support",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Professional",
    price: "$499",
    period: "/mo",
    description: "For growing businesses that need the full platform.",
    features: [
      "Unlimited AI actions",
      "Voice + SMS agents",
      "CRM sync",
      "Workflow builder",
      "Priority support",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with advanced needs.",
    features: [
      "Everything in Professional",
      "Custom integrations",
      "Dedicated account manager",
      "SLA guarantees",
      "On-prem deployment option",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Start small and scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-8 ${
                tier.featured
                  ? "border-brand-600 ring-2 ring-brand-600"
                  : "border-gray-200"
              }`}
            >
              {tier.featured && (
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Most Popular
                </p>
              )}
              <h2 className="text-xl font-bold text-gray-900">{tier.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{tier.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-gray-900">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-gray-500">{tier.period}</span>
                )}
              </div>
              <ul className="mt-8 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="block">
                  <Button
                    variant={tier.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
