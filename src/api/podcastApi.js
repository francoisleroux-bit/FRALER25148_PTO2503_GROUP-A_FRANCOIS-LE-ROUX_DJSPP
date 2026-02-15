const BASE_URL = "https://podcast-api.netlify.app";

async function getJSON(url) {
  const res = await fetch(url);
  const contentType = res.headers.get("content-type") || "";
  const text = await res.text();

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}\n${text.slice(0, 200)}`);
  }

  if (!contentType.includes("application/json")) {
    throw new Error(
      `Expected JSON but got "${contentType}" for ${url}\n${text.slice(0, 200)}`
    );
  }

  return JSON.parse(text);
}

/** Home: show previews */
export async function getPreviews() {
  return getJSON(`${BASE_URL}/shows`);
}

/** Show details: includes seasons + episodes embedded */
export async function fetchShowDetails(showId) {
  return getJSON(`${BASE_URL}/id/${showId}`);
}
