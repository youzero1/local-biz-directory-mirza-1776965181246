'use client';

import { useState } from 'react';
import { X, Building2, Phone, Mail, Globe, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { createSupabaseClient } from '@/lib/supabase';
import { SubmitFormData, FormErrors } from '@/types';

interface SubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const initialFormData: SubmitFormData = {
  business_name: '',
  phone: '',
  email: '',
  website: '',
};

function validateForm(data: SubmitFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.business_name.trim()) {
    errors.business_name = 'Business name is required';
  } else if (data.business_name.trim().length < 2) {
    errors.business_name = 'Business name must be at least 2 characters';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[\d\s\+\-\(\)]{7,20}$/.test(data.phone.trim())) {
    errors.phone = 'Enter a valid phone number';
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (data.website.trim()) {
    const websiteVal = data.website.trim();
    const urlPattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$/;
    if (!urlPattern.test(websiteVal)) {
      errors.website = 'Enter a valid website URL';
    }
  }

  return errors;
}

export default function SubmitModal({ isOpen, onClose, onSuccess }: SubmitModalProps) {
  const [formData, setFormData] = useState<SubmitFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const supabase = createSupabaseClient();
    if (!supabase) {
      setErrors({ general: 'Database not configured. Please try again later.' });
      setIsSubmitting(false);
      return;
    }

    try {
      const insertData: Record<string, string> = {
        business_name: formData.business_name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim().toLowerCase(),
      };

      if (formData.website.trim()) {
        insertData.website = formData.website.trim();
      }

      const { error } = await supabase.from('listings').insert([insertData]);

      if (error) {
        if (error.message.includes('duplicate') || error.message.includes('unique')) {
          setErrors({ email: 'A listing with this email already exists.' });
        } else {
          setErrors({ general: error.message || 'Failed to submit. Please try again.' });
        }
        return;
      }

      setIsSuccess(true);
      setFormData(initialFormData);

      setTimeout(() => {
        setIsSuccess(false);
        onSuccess();
      }, 2000);
    } catch {
      setErrors({ general: 'An unexpected error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData(initialFormData);
      setErrors({});
      setIsSuccess(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-auto overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-600 to-indigo-600 px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">List Your Business</h2>
              <p className="text-blue-100 text-sm mt-1">Get discovered by local customers</p>
            </div>
            <button
              onClick={handleClose}
              disabled={isSubmitting}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">You&apos;re Listed!</h3>
              <p className="text-gray-500">
                Your business has been added to the directory successfully.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errors.general && (
                <div className="flex items-start gap-3 bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{errors.general}</span>
                </div>
              )}

              {/* Business name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Business Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="business_name"
                    value={formData.business_name}
                    onChange={handleChange}
                    placeholder="e.g. Joe's Coffee Shop"
                    className={`input-field pl-10 ${
                      errors.business_name ? 'border-red-400 focus:ring-red-400' : ''
                    }`}
                  />
                </div>
                {errors.business_name && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.business_name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 (555) 123-4567"
                    className={`input-field pl-10 ${
                      errors.phone ? 'border-red-400 focus:ring-red-400' : ''
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="contact@yourbusiness.com"
                    className={`input-field pl-10 ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : ''
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Website */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Website
                  <span className="text-gray-400 font-normal ml-1">(optional)</span>
                </label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="www.yourbusiness.com"
                    className={`input-field pl-10 ${
                      errors.website ? 'border-red-400 focus:ring-red-400' : ''
                    }`}
                  />
                </div>
                {errors.website && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.website}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Listing'
                )}
              </button>

              <p className="text-center text-xs text-gray-400">
                Free listing · No account required · Visible immediately
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
