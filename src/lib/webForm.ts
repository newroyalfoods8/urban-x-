const WEB_FORM_ENDPOINT = "https://api.web3forms.com/submit";
const WEB_FORM_ACCESS_KEY = "2150588f-e3ab-4108-a14a-e3fd4fe89713";

export async function submitWebForm(fields: Record<string, string>) {
  const response = await fetch(WEB_FORM_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: WEB_FORM_ACCESS_KEY,
      from_name: "De Marvel Infra Solutions Website",
      ...fields,
    }),
  });

  const result = (await response.json()) as { success?: boolean; message?: string };
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Unable to send your enquiry");
  }
}
