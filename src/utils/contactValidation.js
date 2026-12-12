const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_SUBMIT_DELAY_MS = 2500;
const COOLDOWN_MS = 30000;

/**
 * Strips control characters and normalizes whitespace without HTML injection.
 */
export function sanitizeInput(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

export function validateContactForm(fields) {
  const errors = {};
  const name = sanitizeInput(fields.name);
  const email = sanitizeInput(fields.email);
  const subject = sanitizeInput(fields.subject);
  const message = sanitizeInput(fields.message);

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (email.length > 120) {
    errors.email = 'Email address is too long.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function getContactProviderConfig() {
  const web3FormsKey = import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const formspreeEndpoint = import.meta.env?.VITE_FORMSPREE_ENDPOINT?.trim();

  if (web3FormsKey) {
    return { configured: true, provider: 'web3forms', key: web3FormsKey };
  }
  if (formspreeEndpoint) {
    return { configured: true, provider: 'formspree', endpoint: formspreeEndpoint };
  }
  return { configured: false, provider: null };
}

/**
 * Submits the sanitized contact payload to the configured email service.
 * Never fakes a successful response when credentials are absent or the API fails.
 */
export async function submitContactForm({
  sanitized,
  honeypot,
  mountedAt,
  lastSubmittedAt,
}) {
  if (honeypot && honeypot.trim().length > 0) {
    throw new Error('Submission blocked by spam protection.');
  }

  if (Date.now() - mountedAt < MIN_SUBMIT_DELAY_MS) {
    throw new Error('Please take a moment to review your message before sending.');
  }

  if (lastSubmittedAt && Date.now() - lastSubmittedAt < COOLDOWN_MS) {
    const remainingSec = Math.ceil((COOLDOWN_MS - (Date.now() - lastSubmittedAt)) / 1000);
    throw new Error(`Please wait ${remainingSec}s before sending another message.`);
  }

  const config = getContactProviderConfig();
  if (!config.configured) {
    const err = new Error(
      'Contact form email service is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY or VITE_FORMSPREE_ENDPOINT in your environment variables, or use the direct email/WhatsApp links.'
    );
    err.code = 'NOT_CONFIGURED';
    throw err;
  }

  if (config.provider === 'web3forms') {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: config.key,
        name: sanitized.name,
        email: sanitized.email,
        subject: `[Portfolio] ${sanitized.subject}`,
        message: sanitized.message,
        from_name: 'S. Sanjay Portfolio Contact Form',
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || 'Unable to deliver message right now. Please try again.');
    }
    return data;
  }

  const response = await fetch(config.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: sanitized.name,
      email: sanitized.email,
      subject: sanitized.subject,
      message: sanitized.message,
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      data?.errors?.[0]?.message || 'Unable to deliver message right now. Please try again.'
    );
  }
  return data;
}
