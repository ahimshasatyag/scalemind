// TODO: Sambungkan ke endpoint backend / Formspree / WhatsApp API saat deploy produksi.
export async function submitContactInquiry(payload) {
  await new Promise((resolve) => window.setTimeout(resolve, 900));
  return {
    ok: true,
    receivedAt: new Date().toISOString(),
    payload,
  };
}
