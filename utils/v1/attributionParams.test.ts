import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isAttributionParam,
  stripAttributionFromSearch,
  stripAttributionFromUrl,
} from "./attributionParams";

describe("isAttributionParam", () => {
  it("matches UTM tags, ref and click IDs in any case", () => {
    for (const name of [
      "utm_source",
      "UTM_Campaign",
      "utm_id",
      "ref",
      "gclid",
      "fbclid",
      "li_fat_id",
    ]) {
      assert.equal(isAttributionParam(name), true, name);
    }
  });
  it("leaves other parameters alone", () => {
    for (const name of ["q", "page", "referrer", "tab", "utm"]) {
      assert.equal(isAttributionParam(name), false, name);
    }
  });
});

describe("stripAttributionFromSearch", () => {
  it("drops attribution and keeps the rest", () => {
    assert.equal(
      stripAttributionFromSearch(
        "?utm_source=newsletter&plan=pro&ref=campaign&gclid=abc"
      ),
      "?plan=pro"
    );
  });
  it("returns an empty string when only attribution was present", () => {
    assert.equal(
      stripAttributionFromSearch("?utm_source=newsletter&ref=campaign"),
      ""
    );
  });
  it("returns the input unchanged when there is no attribution", () => {
    assert.equal(
      stripAttributionFromSearch("?q=a%20b&plan=pro"),
      "?q=a%20b&plan=pro"
    );
    assert.equal(stripAttributionFromSearch(""), "");
  });
  it("drops repeated parameters", () => {
    assert.equal(stripAttributionFromSearch("?ref=a&ref=b&x=1"), "?x=1");
  });
});

describe("stripAttributionFromUrl", () => {
  it("strips attribution from an absolute URL and keeps the hash", () => {
    assert.equal(
      stripAttributionFromUrl(
        "https://www.inngest.com/contact?utm_source=newsletter&ref=campaign#form"
      ),
      "https://www.inngest.com/contact#form"
    );
  });
  it("keeps other parameters", () => {
    assert.equal(
      stripAttributionFromUrl(
        "https://www.inngest.com/pricing?plan=pro&utm_medium=email"
      ),
      "https://www.inngest.com/pricing?plan=pro"
    );
  });
  it("returns URLs without attribution unchanged", () => {
    const url = "https://www.google.com/";
    assert.equal(stripAttributionFromUrl(url), url);
    assert.equal(stripAttributionFromUrl(""), "");
  });
  it("drops the whole query of a value that does not parse", () => {
    assert.equal(
      stripAttributionFromUrl("/contact?utm_source=x#top"),
      "/contact#top"
    );
  });
});
