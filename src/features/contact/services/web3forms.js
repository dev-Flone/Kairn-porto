const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function sendContactMessage(values) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) throw new Error('The contact form is not configured yet. Please use the email link on this page instead.');

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      name: values.name,
      email: values.email,
      subject: `KAIRN Portfolio — ${values.subject}`,
      message: values.message,
      from_name: 'KAIRN Portfolio Contact Form',
      botcheck: '',
    }),
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'We could not send your message. Please try again.');
  }
  return result;
}
