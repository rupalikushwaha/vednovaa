const OFFER_API = "https://script.google.com/macros/s/AKfycbyFONsXeObNry7jE19TD870HTUO36IU0HYLB1vQ1P6MhyC7aWF-6I-L0oMHg1nq6ZrLqA/exec";

const parseResponse = async (response) => {
  const text = await response.text();
  let result;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("The offer service returned an invalid response.");
  }

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "The offer service could not complete this request.");
  }

  return result;
};

export async function fetchOffer(offerId, signal) {
  const response = await fetch(`${OFFER_API}?id=${encodeURIComponent(offerId)}`, { signal });
  return parseResponse(response);
}

export async function updateOffer(action, fields) {
  // The deployed Apps Script exposes doGet only; using POST returns its HTML
  // "Script function not found: doPost" response before the update can run.
  const parameters = new URLSearchParams({ action, ...fields });
  const response = await fetch(`${OFFER_API}?${parameters.toString()}`);

  return parseResponse(response);
}

export const offerActions = {
  recordView: "record_view",
  acceptOffer: "accept_offer",
};
