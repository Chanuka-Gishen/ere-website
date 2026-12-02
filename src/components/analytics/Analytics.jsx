"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CONSENT_KEY = "ere-analytics-consent";
const CONSENT_EVENT = "ere-consent-change";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function getServerConsent() {
  return null;
}

function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);

    window.dispatchEvent(new Event(CONSENT_EVENT));
  } catch {
    // Analytics remains disabled if storage is unavailable.
  }
}

export default function Analytics() {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);

  const [showSettings, setShowSettings] = useState(false);

  const enabled = Boolean(GA_ID) && consent === "granted";

  useEffect(() => {
    if (!enabled) return;

    function handleContactClick(event) {
      const link = event.target.closest?.("a[href]");

      if (!link) return;

      const href = link.getAttribute("href");

      let channel = null;

      if (href.startsWith("tel:")) {
        channel = "phone";
      } else if (href.startsWith("mailto:")) {
        channel = "email";
      } else {
        try {
          const url = new URL(href, window.location.origin);

          if (
            url.hostname === "wa.me" ||
            url.hostname === "api.whatsapp.com" ||
            url.hostname === "web.whatsapp.com"
          ) {
            channel = "whatsapp";
          }
        } catch {
          return;
        }
      }

      if (!channel) return;

      window.gtag?.("event", "contact_click", {
        channel,
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
    }

    document.addEventListener("click", handleContactClick, true);

    return () => {
      document.removeEventListener("click", handleContactClick, true);
    };
  }, [enabled]);

  if (!GA_ID) return null;

  function acceptAnalytics() {
    saveConsent("granted");
    setShowSettings(false);
  }

  function declineAnalytics() {
    if (consent === "granted") {
      window[`ga-disable-${GA_ID}`] = true;

      window.gtag?.("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }

    saveConsent("denied");
    setShowSettings(false);

    if (consent === "granted") {
      window.location.reload();
    }
  }

  return (
    <>
      {enabled && (
        <>
          <Script id="ere-ga-config" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];

              function gtag(){
                dataLayer.push(arguments);
              }

              gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });

              gtag('js', new Date());

              gtag('config', ${JSON.stringify(GA_ID)}, {
                send_page_view: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>

          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {consent === null || showSettings ? (
        <aside
          aria-label="Analytics preferences"
          className="fixed bottom-5 left-4 z-50
          w-[calc(100%-5.5rem)] max-w-md
          rounded-2xl border border-slate-200
          bg-white p-5 shadow-2xl"
        >
          <h2 className="font-bold text-secondary">Website preferences</h2>

          <p className="mt-2 text-xs leading-6 text-slate-600">
            We use optional analytics to understand website usage and improve
            our services. You can choose whether to allow analytics.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptAnalytics}
              className="rounded-lg bg-primary
              px-4 py-2.5 text-xs
              font-semibold text-white
              hover:bg-primary-dark"
            >
              Allow Analytics
            </button>

            <button
              type="button"
              onClick={declineAnalytics}
              className="rounded-lg border
              border-slate-200 px-4 py-2.5
              text-xs font-semibold text-secondary"
            >
              Decline
            </button>
          </div>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setShowSettings(true)}
          className="fixed bottom-3 left-3 z-40
          rounded-lg border border-slate-200
          bg-white px-3 py-2 text-xs
          text-slate-600 shadow-sm"
        >
          Privacy preferences
        </button>
      )}
    </>
  );
}
