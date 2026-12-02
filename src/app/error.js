"use client";

import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }) {
  return (
    <section
      className="flex min-h-[60svh]
      items-center bg-surface py-16"
    >
      <div className="site-container">
        <div className="mx-auto max-w-xl text-center">
          <AlertCircle
            size={56}
            className="mx-auto text-primary"
            aria-hidden="true"
          />

          <h1 className="mt-6 text-3xl font-bold text-secondary">
            Something went wrong.
          </h1>

          <p className="section-description mt-4">
            We encountered an unexpected issue. Please try again or contact our
            team for assistance.
          </p>

          <div
            className="mt-7 flex flex-wrap
            justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => reset()}
              className="btn-primary"
            >
              <RefreshCw size={18} />
              Try Again
            </button>

            <Link href="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
