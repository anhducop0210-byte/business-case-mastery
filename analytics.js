/**
 * Lightweight Privacy-Friendly Analytics Engine (Phase E7)
 * Hỗ trợ:
 *   1. First-party events -> Supabase `analytics_events` (khi đã cấu hình Supabase)
 *   2. Cloudflare Web Analytics (nếu điền `cloudflareBeaconToken`)
 *   3. Google Analytics 4 (nếu điền `ga4MeasurementId`)
 */
(function (global) {
  "use strict";

  const SID_KEY = "bcm_analytics_sid";
  let lastPageRoute = "";
  let lastPageAt = 0;
  let initialized = false;

  function getSessionId() {
    try {
      let sid = global.localStorage.getItem(SID_KEY);
      if (sid && sid.length >= 8) return sid;
      sid = (global.crypto && global.crypto.randomUUID)
        ? global.crypto.randomUUID()
        : ("s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10));
      global.localStorage.setItem(SID_KEY, sid);
      return sid;
    } catch (e) {
      return "anon_" + Date.now().toString(36);
    }
  }

  function injectCloudflare(token) {
    if (!token || document.querySelector('script[data-bcm-cf]')) return;
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
    s.setAttribute("data-bcm-cf", "1");
    document.head.appendChild(s);
  }

  function injectGA4(measurementId) {
    if (!measurementId || document.querySelector('script[data-bcm-ga4]')) return;
    global.dataLayer = global.dataLayer || [];
    global.gtag = function () { global.dataLayer.push(arguments); };
    global.gtag("js", new Date());
    global.gtag("config", measurementId, { send_page_view: false });

    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    s.setAttribute("data-bcm-ga4", "1");
    document.head.appendChild(s);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    const cfg = global.BCM_ANALYTICS_CONFIG || {};
    if (cfg.cloudflareBeaconToken) injectCloudflare(String(cfg.cloudflareBeaconToken).trim());
    if (cfg.ga4MeasurementId) injectGA4(String(cfg.ga4MeasurementId).trim());
  }

  function track(eventType, route, targetId) {
    if (!initialized) init();
    const evType = String(eventType || "").trim();
    if (!evType) return;

    const cleanRoute = String(route || (global.location && global.location.hash) || "#overview").slice(0, 120);
    if (evType === "pageview") {
      const now = Date.now();
      if (cleanRoute === lastPageRoute && now - lastPageAt < 1500) return;
      lastPageRoute = cleanRoute;
      lastPageAt = now;
    }

    if (typeof global.gtag === "function") {
      try {
        if (evType === "pageview") {
          global.gtag("event", "page_view", { page_path: "/" + cleanRoute.replace(/^#/, "") });
        } else {
          global.gtag("event", evType, { event_category: "bcm", event_label: String(targetId || cleanRoute) });
        }
      } catch (e) {}
    }

    const cfg = global.BCM_ANALYTICS_CONFIG || {};
    if (cfg.enableSupabaseEvents !== false && global.BCMBackend && global.BCMBackend.trackEvent) {
      global.BCMBackend.trackEvent({
        session_id: getSessionId(),
        event_type: evType,
        route: cleanRoute,
        target_id: targetId ? String(targetId).slice(0, 120) : null,
        viewport_w: Number(global.innerWidth) || 0
      });
    }
  }

  global.BCMAnalytics = {
    init: init,
    getSessionId: getSessionId,
    track: track
  };
})(window);
