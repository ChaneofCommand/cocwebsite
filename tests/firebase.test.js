// Integration tests for the Firebase configuration used by the site.
// Run with: npm run test:firebase
//
// Reads REACT_APP_* values from the environment (or a local .env file) and
// checks them against the live Firebase services. Requires Node 18+ for fetch.

const { test } = require("node:test");
const assert = require("node:assert/strict");
require("dotenv").config();

const config = {
  apiKey: process.env.REACT_APP_API_KEY,
  authDomain: process.env.REACT_APP_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_PROJECT_ID,
  storageBucket: process.env.REACT_APP_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_APP_ID,
};

// The site's production origin, sent as Referer in case the key is
// restricted to HTTP referrers in Google Cloud Console.
const SITE_ORIGIN = "https://chaneofcommand.com/";

// An image the site loads from Firebase Storage (see Case_Studies/Hunter.js).
const KNOWN_STORAGE_FILE = "Hunter/HUNTER13.jpg";

test("all Firebase config values are set", () => {
  const missing = Object.entries(config)
    .filter(([, value]) => !value || !value.trim())
    .map(([key]) => key);
  assert.deepEqual(missing, [], `Missing Firebase config: ${missing.join(", ")}`);
});

test("Firebase API key is accepted by Google", async () => {
  // Same call the Firebase JS SDK makes on startup. An invalid, deleted or
  // restricted key returns 400/403 here.
  const res = await fetch(
    `https://firebaseinstallations.googleapis.com/v1/projects/${config.projectId}/installations`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": config.apiKey,
        Referer: SITE_ORIGIN,
      },
      body: JSON.stringify({
        fid: "cXg0ZjN2aHB4cjE2", // syntactically valid placeholder install ID
        appId: config.appId,
        authVersion: "FIS_v2",
        sdkVersion: "w:0.6.0",
      }),
    }
  );

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    assert.fail(
      `API key rejected (HTTP ${res.status}): ${body.error?.message ?? "no message"}`
    );
  }
});

test("Firebase Storage bucket serves site images", async () => {
  const res = await fetch(
    `https://firebasestorage.googleapis.com/v0/b/${config.storageBucket}/o/${encodeURIComponent(
      KNOWN_STORAGE_FILE
    )}`
  );
  assert.equal(
    res.status,
    200,
    `Could not read ${KNOWN_STORAGE_FILE} from bucket ${config.storageBucket} (HTTP ${res.status})`
  );
});
