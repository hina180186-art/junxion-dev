export interface BriefSubmissionPayload {
  subject: string;
  name: string;
  email?: string;
  whatsapp?: string;
  services: string;
  budget?: string;
  timeline?: string;
  message: string;
  botcheck?: string;
}

export interface BriefSubmissionResult {
  status: 'success' | 'unconfigured' | 'error' | 'honeypot';
}

export function getWeb3FormsAccessKey(): string | undefined {
  const key = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
  if (!key || key === 'your_web3forms_access_key_here') {
    return undefined;
  }
  return key;
}

export async function submitWeb3FormsBrief(
  payload: BriefSubmissionPayload
): Promise<BriefSubmissionResult> {
  if (payload.botcheck && payload.botcheck.trim().length > 0) {
    return { status: 'honeypot' };
  }

  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey) {
    return { status: 'unconfigured' };
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: payload.subject,
        from_name: 'JUNXION Website',
        name: payload.name.trim(),
        email: payload.email?.trim() || 'Not provided',
        whatsapp: payload.whatsapp?.trim() || 'Not provided',
        services: payload.services,
        budget: payload.budget || 'Not specified',
        timeline: payload.timeline || 'Not specified',
        message: payload.message.trim() || 'Mini brief submission',
        botcheck: payload.botcheck ?? '',
      }),
    });

    const result = (await response.json()) as { success?: boolean };
    if (!response.ok || result.success !== true) {
      return { status: 'error' };
    }

    return { status: 'success' };
  } catch {
    return { status: 'error' };
  }
}
