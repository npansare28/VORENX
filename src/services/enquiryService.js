/**
 * Submits a project enquiry.
 * Uses VITE_API_BASE_URL when configured for backend integration;
 * otherwise resolves cleanly for frontend prototype flow.
 */
export async function submitProjectEnquiry(payload) {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (apiBaseUrl) {
    const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const message = await response.text().catch(() => '');
      throw new Error(message || `Request failed with status ${response.status}`);
    }

    return response.json().catch(() => ({ ok: true }));
  }

  // Prototype mode: no backend configured yet. Brief async yield so loading state is observable.
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    ok: true,
    submittedAt: new Date().toISOString(),
    enquiry: payload,
  };
}
