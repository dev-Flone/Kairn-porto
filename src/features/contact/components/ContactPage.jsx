import { ArrowUpRight, Check, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { Eyebrow } from '../../../components/ui/Eyebrow';
import { PageIntro } from '../../../components/ui/PageIntro';
import { FormField } from './FormField';
import { useContactForm } from '../hooks/useContactForm';

export default function ContactPage() {
  const { register, formState: { errors, isSubmitting }, onSubmit, submissionState } = useContactForm();

  return (
    <div className="container page-shell">
      <PageIntro number="05" kicker="GET IN TOUCH" title={<>Have an idea?<br /><span>Let's talk.</span></>} description="Whether you have a project in mind, an opportunity, or just want to connect, my inbox is open." />
      <section className="contact-layout">
        <div className="contact-details">
          <Eyebrow>CONTACT DETAILS</Eyebrow>
          <h2>Let's start<br />a conversation.</h2>
          <p>I'm always open to discussing new projects, creative ideas, and opportunities to be part of something meaningful.</p>
          <a className="contact-detail" href="mailto:hello@kairn.dev"><span><Mail /></span><div><small>EMAIL</small><b>hello@kairn.dev</b></div><ArrowUpRight /></a>
          <div className="contact-detail"><span><MapPin /></span><div><small>LOCATION</small><b>Indonesia · GMT+7</b></div></div>
          <div className="contact-social"><a href="https://github.com/" target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight size={14} /></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight size={14} /></a></div>
        </div>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="form-heading"><span className="mono">SEND A MESSAGE</span><span className="availability"><i /> OPEN TO CONNECT</span></div>
          <FormField id="contact-name" label="Your name" name="name" register={register} error={errors.name} autoComplete="name" placeholder="How should I call you?" />
          <FormField id="contact-email" label="Email address" name="email" register={register} error={errors.email} type="email" autoComplete="email" placeholder="you@example.com" />
          <FormField id="contact-subject" label="Subject" name="subject" register={register} error={errors.subject} placeholder="What would you like to discuss?" />
          <FormField id="contact-message" label="What's on your mind?" name="message" register={register} error={errors.message} as="textarea" rows={5} placeholder="Tell me a little about your idea..." />
          <button className="btn btn-orange" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send message'} <Send size={16} /></button>
          {submissionState.message && <p className={`form-feedback ${submissionState.type}`} role="status" aria-live="polite">{submissionState.type === 'success' && <Check size={16} />}{submissionState.message}</p>}
          <p className="form-note">Your message is sent through Web3Forms. No custom backend is required.</p>
        </form>
      </section>
    </div>
  );
}
