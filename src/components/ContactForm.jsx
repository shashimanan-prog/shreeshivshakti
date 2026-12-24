import React, { useState } from 'react';
import { Send, Upload, CheckCircle2, AlertCircle, MessageCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiRequest, fileToDataUrl } from '../utils/api';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  interest: '',
  message: '',
};

export default function ContactForm({ defaultInterest = '' }) {
  const { settings, categories } = useStore();
  const [form, setForm] = useState({ ...INITIAL_FORM, interest: defaultInterest });
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: '', text: '' });

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter your city or locality.';
    }
    if (!form.interest) {
      next.interest = 'Please select a product or service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (minimum 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) {
      setErrors((prev) => ({ ...prev, image: 'Please upload a PNG, JPG, WEBP or GIF image.' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Reference image must be 5 MB or smaller.' }));
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      setImagePreview(dataUrl);
      setErrors((prev) => ({ ...prev, image: '' }));
    } catch {
      setErrors((prev) => ({ ...prev, image: 'Unable to read image file.' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState({ type: '', text: '' });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await apiRequest('/api/enquiries', {
        method: 'POST',
        body: {
          ...form,
          referenceImageDataUrl: imagePreview || undefined,
        },
      });
      setSubmitState({
        type: 'success',
        text: res.message || 'Your enquiry has been received by Shree Shiv Shakti. We will contact you shortly.',
      });
      setForm({ ...INITIAL_FORM, interest: '' });
      setImagePreview('');
    } catch (err) {
      // NEVER fake a successful submission when backend is unavailable or rejects
      setSubmitState({
        type: 'error',
        text:
          err.message === 'Failed to fetch'
            ? 'Our enquiry server is currently unreachable. Your enquiry has NOT been saved yet — please send it directly via WhatsApp or call +91 97115 55675.'
            : err.message || 'Could not submit your enquiry. Please try WhatsApp instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFallbackMsg = `Hello Shree Shiv Shakti,\nName: ${form.fullName || '-'}\nPhone: ${form.phone || '-'}\nLocation: ${form.location || '-'}\nInterest: ${form.interest || '-'}\nMessage: ${form.message || 'Please share more details.'}`;

  const inputClass = (field) =>
    `w-full rounded-sm border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-ink/45 transition-colors focus:border-gold focus:outline-none ${
      errors[field] ? 'border-red-500' : 'border-sand'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-sand bg-white p-6 sm:p-8 shadow-card space-y-5"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Send An Enquiry
        </p>
        <h3 className="mt-1 font-display text-3xl font-medium text-charcoal">
          Request Designs &amp; Quotation
        </h3>
      </div>

      {submitState.text && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-sm border px-4 py-3.5 text-sm ${
            submitState.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {submitState.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
          )}
          <div className="space-y-2">
            <p>{submitState.text}</p>
            {submitState.type === 'error' && (
              <a
                href={buildWhatsAppUrl(whatsappFallbackMsg, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold underline hover:text-charcoal"
              >
                <MessageCircle className="h-4 w-4" />
                Send these details on WhatsApp instead
              </a>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className={inputClass('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Optional"
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            City / Location *
          </label>
          <input
            id="location"
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Dwarka Sector 7, Gurugram, Noida"
            className={inputClass('location')}
          />
          {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
          Select Product or Service *
        </label>
        <select
          id="interest"
          value={form.interest}
          onChange={(e) => setForm({ ...form, interest: e.target.value })}
          className={inputClass('interest')}
        >
          <option value="">Choose a category or service</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
          <option value="Complete Home Interior Consultation">Complete Home Interior Consultation</option>
          <option value="Office Interior Consultation">Office Interior Consultation</option>
        </select>
        {errors.interest && <p className="mt-1 text-xs text-red-600">{errors.interest}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your room, approximate wall/floor size, or preferred design style..."
          className={inputClass('message')}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      {/* Optional Reference Image Upload */}
      <div>
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
          Optional Reference Image
        </span>
        {imagePreview ? (
          <div className="relative inline-block overflow-hidden rounded-sm border border-sand">
            <img src={imagePreview} alt="Reference preview" className="h-24 w-32 object-cover" />
            <button
              type="button"
              onClick={() => setImagePreview('')}
              aria-label="Remove reference image"
              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal text-white hover:bg-red-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-gold/60 bg-ivory/60 px-4 py-3 text-xs font-medium text-charcoal hover:bg-ivory transition-colors">
            <Upload className="h-4 w-4 text-gold-dark" />
            <span>Attach a room or design reference photo (Max 5 MB)</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        )}
        {errors.image && <p className="mt-1 text-xs text-red-600">{errors.image}</p>}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-gold flex-1 text-xs uppercase tracking-wider disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
        </button>
        <a
          href={buildWhatsAppUrl(whatsappFallbackMsg, settings.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-gold text-xs uppercase tracking-wider"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Direct</span>
        </a>
      </div>
    </form>
  );
}
