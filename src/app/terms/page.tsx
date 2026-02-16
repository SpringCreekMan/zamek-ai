import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Zamek.ai terms of service — the agreement governing your use of our platform.",
};

export default function TermsPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-gray-400">Last updated: February 2026</p>

        <div className="mt-10 space-y-8 text-gray-600 leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using Zamek.ai, you agree to be bound by these
              Terms of Service. If you do not agree, you may not use the
              platform.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">2. Use of Service</h2>
            <p className="mt-2">
              You may use Zamek.ai only for lawful purposes and in accordance
              with these terms. You are responsible for maintaining the
              confidentiality of your account credentials.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">3. Intellectual Property</h2>
            <p className="mt-2">
              All content, features, and functionality of Zamek.ai are owned by
              Zamek.ai and are protected by copyright, trademark, and other
              intellectual property laws.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">4. Limitation of Liability</h2>
            <p className="mt-2">
              Zamek.ai shall not be liable for any indirect, incidental, or
              consequential damages arising from your use of the platform.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">5. Modifications</h2>
            <p className="mt-2">
              We reserve the right to modify these terms at any time. Continued
              use of the platform constitutes acceptance of updated terms.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">6. Contact</h2>
            <p className="mt-2">
              Questions about these terms? Contact us at{" "}
              <a
                href="mailto:legal@zamek.ai"
                className="text-brand-600 underline hover:text-brand-700"
              >
                legal@zamek.ai
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
