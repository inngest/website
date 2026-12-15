"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { analytics, loadSegment } from "@/utils/segment";
import { whenConsented } from "@/utils/consent";
import {
  getPageRef,
  installRefClickListener,
  isNewPageView,
  pushRefPageView,
} from "@/utils/v1/refHandoff";

export default function Analytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Record `data-ref` link clicks so the next page knows its ref without a
  // `?ref=` in the URL. See utils/v1/refHandoff.ts.
  useEffect(() => installRefClickListener(), []);

  // Segment only loads once the visitor allows Performance (DataGrail,
  // or the location fallback in utils/consent.ts). Page views recorded
  // before then are queued and sent on load.
  useEffect(() => whenConsented("performance", loadSegment), []);

  useEffect(() => {
    // Once per page view: on docs (Pages Router) pages this effect also
    // re-runs for the same URL. See isNewPageView().
    if (!isNewPageView()) return;
    // URL `?ref=` first, then a ref handed off by a tracked link click.
    const pageRef = getPageRef();
    analytics.page(null, {
      ref: pageRef?.ref ?? null,
      ...(pageRef ? { ref_source: pageRef.source } : {}),
    });
    if (pageRef) pushRefPageView(pageRef);
  }, [pathname, searchParams]);

  return null;
}
