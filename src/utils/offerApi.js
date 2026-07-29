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
  const body = new URLSearchParams({ action, ...fields });
  const response = await fetch(OFFER_API, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: body.toString(),
  });

  return parseResponse(response);
}

export const offerActions = {
  recordView: "record_view",
  acceptOffer: "accept_offer",
};
