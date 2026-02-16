import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Zamek.ai privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-gray-400">Last updated: February 2026</p>

        <div className="mt-10 space-y-8 text-gray-600 leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-gray-900">1. Information We Collect</h2>
            <p className="mt-2">
              We collect information you provide directly, such as your name,
              email address, and company details when you fill out forms on our
              site. We also collect usage data through standard web analytics.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">2. How We Use Your Information</h2>
            <p className="mt-2">
              We use your information to provide and improve our services,
              communicate with you, and ensure the security of our platform.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">3. Data Sharing</h2>
            <p className="mt-2">
              We do not sell your personal data. We may share information with
              service providers who assist in operating our platform, subject to
              confidentiality agreements.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">4. Data Security</h2>
            <p className="mt-2">
              We implement industry-standard security measures to protect your
              data, including encryption in transit and at rest.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">5. Contact Us</h2>
            <p className="mt-2">
              If you have questions about this privacy policy, please contact us
              at{" "}
              <a
                href="mailto:privacy@zamek.ai"
                className="text-brand-600 underline hover:text-brand-700"
              >
                privacy@zamek.ai
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
