import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactDefaultValues, contactSchema } from '../schemas/contactSchema';
import { sendContactMessage } from '../services/web3forms';

export function useContactForm() {
  const [submissionState, setSubmissionState] = useState({ type: 'idle', message: '' });
  const form = useForm({ resolver: zodResolver(contactSchema), defaultValues: contactDefaultValues, mode: 'onBlur' });

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmissionState({ type: 'sending', message: '' });
    try {
      await sendContactMessage(values);
      form.reset();
      setSubmissionState({ type: 'success', message: 'Your message has been sent. Thank you for reaching out.' });
    } catch (error) {
      setSubmissionState({ type: 'error', message: error instanceof Error ? error.message : 'A network error occurred. Please try again.' });
    }
  });

  return { ...form, onSubmit, submissionState };
}
