"use client";

import { useState } from 'react';
import { ArrowRight, CheckCircle, Plus, Sparkles, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from '@/app/(website)/contact/page.module.css';
import { submitContactForm } from '@/app/actions/contact';

// Data Options
const USER_ROLES = [
    { id: 'distributor', label: 'Distributor' },
    { id: 'govt', label: 'Govt / Military' },
    { id: 'hospital', label: 'Hospital / EMS' },
    { id: 'other', label: 'Other' }
];

const INTEREST_TAGS = [
    "Hemorrhage Control", "Airway Management", "Chest Seals",
    "Decompression Needles", "Hypothermia Prevention", "IFAK Kits",
    "Splints & Immobilization", "Training Equipment", "OEM Services"
];

type FormErrors = {
    name?: string;
    email?: string;
    country?: string;
    general?: string;
};

export default function ContactForm() {
    const [role, setRole] = useState('distributor');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});

    // Form Model
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        country: '',
        message: ''
    });

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(prev => prev.filter(t => t !== tag));
        } else {
            setSelectedTags(prev => [...prev, tag]);
        }
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.country.trim()) {
            newErrors.country = 'Country/Region is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSubmitting(true);
        setErrors({});

        try {
            // Create FormData to pass to Server Action
            const formDataObj = new FormData();
            formDataObj.append('name', formData.name);
            formDataObj.append('email', formData.email);
            formDataObj.append('company', formData.company || '');
            formDataObj.append('country', formData.country);
            formDataObj.append('message', formData.message);
            formDataObj.append('inquiryType', selectedTags[0] || 'General Inquiry');
            formDataObj.append('purchaserType', role);

            const result = await submitContactForm({}, formDataObj);

            if (!result.success) {
                throw new Error(result.error || 'Failed to submit form');
            }

            setSubmitted(true);
        } catch (err) {
            setErrors({
                general: err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
            });
        } finally {
            setSubmitting(false);
        }
    };

    const clearError = (field: keyof FormErrors) => {
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    if (submitted) {
        return (
            <div className={styles.successCard}>
                <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '50%', background: '#f0fdf4', marginBottom: '24px' }}>
                    <CheckCircle size={48} className="text-green-600" color="#16a34a" />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>Request Confirmed</h3>
                <p style={{ color: '#64748b', maxWidth: '400px', margin: '0 auto 32px' }}>
                    Our team is analyzing your requirements for
                    <strong style={{ color: '#0f172a' }}> {selectedTags.length > 0 ? selectedTags.slice(0, 3).join(', ') : 'Tactical Medical'}</strong>.
                    Expect a response within 24 hours.
                </p>
                <Button variant="outline" onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', company: '', country: '', message: '' });
                    setSelectedTags([]);
                }}>Start New Request</Button>
            </div>
        );
    }

    return (
        <form className={styles.smartForm} onSubmit={handleSubmit} noValidate>
            {/* General Error Banner */}
            {errors.general && (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 16px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: '8px',
                    marginBottom: '24px',
                    color: '#dc2626'
                }}>
                    <AlertCircle size={20} />
                    <span style={{ fontSize: '14px' }}>{errors.general}</span>
                </div>
            )}

            {/* 1. Who are you? (Segmented Control) */}
            <div className={styles.roleSelector}>
                {USER_ROLES.map(r => (
                    <button
                        key={r.id}
                        type="button"
                        className={`${styles.roleBtn} ${role === r.id ? styles.active : ''}`}
                        onClick={() => setRole(r.id)}
                    >
                        {r.label}
                    </button>
                ))}
            </div>

            {/* 2. What are you interested in? (Smart Chips) */}
            <div style={{ marginBottom: '40px' }}>
                <div className={styles.sectionLabel}>
                    <Sparkles size={14} />
                    <span>Select Interests (Tap to add)</span>
                </div>
                <div className={styles.chipGrid}>
                    {INTEREST_TAGS.map(tag => (
                        <div
                            key={tag}
                            className={`${styles.chip} ${selectedTags.includes(tag) ? styles.active : ''}`}
                            onClick={() => toggleTag(tag)}
                            role="checkbox"
                            aria-checked={selectedTags.includes(tag)}
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && toggleTag(tag)}
                        >
                            {selectedTags.includes(tag) && <CheckCircle size={14} />}
                            {tag}
                            {!selectedTags.includes(tag) && <Plus size={14} style={{ opacity: 0.5 }} />}
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Contact Fields with Validation */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className={styles.minimalInputGroup}>
                    <label className={styles.floatingLabel}>Full Name *</label>
                    <input
                        className={styles.minimalInput}
                        placeholder="Enter your full name"
                        required
                        value={formData.name}
                        onChange={e => {
                            setFormData({ ...formData, name: e.target.value });
                            clearError('name');
                        }}
                        style={errors.name ? { borderColor: '#dc2626' } : undefined}
                        aria-invalid={!!errors.name}
                    />
                    {errors.name && <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>{errors.name}</span>}
                </div>
                <div className={styles.minimalInputGroup}>
                    <label className={styles.floatingLabel}>Work Email *</label>
                    <input
                        className={styles.minimalInput}
                        placeholder="your@company.com"
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => {
                            setFormData({ ...formData, email: e.target.value });
                            clearError('email');
                        }}
                        style={errors.email ? { borderColor: '#dc2626' } : undefined}
                        aria-invalid={!!errors.email}
                    />
                    {errors.email && <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>{errors.email}</span>}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className={styles.minimalInputGroup}>
                    <label className={styles.floatingLabel}>Company / Org</label>
                    <input
                        className={styles.minimalInput}
                        placeholder="Your organization name"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                </div>
                <div className={styles.minimalInputGroup}>
                    <label className={styles.floatingLabel}>Country / Region *</label>
                    <input
                        className={styles.minimalInput}
                        placeholder="e.g. United States, China"
                        required
                        value={formData.country}
                        onChange={e => {
                            setFormData({ ...formData, country: e.target.value });
                            clearError('country');
                        }}
                        style={errors.country ? { borderColor: '#dc2626' } : undefined}
                        aria-invalid={!!errors.country}
                    />
                    {errors.country && <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>{errors.country}</span>}
                </div>
            </div>

            <div className={styles.minimalInputGroup}>
                <label className={styles.floatingLabel}>Additional Details (Optional)</label>
                <textarea
                    className={styles.minimalInput}
                    placeholder="Tell us about your requirements, quantities, or any questions..."
                    rows={3}
                    style={{ resize: 'vertical', minHeight: '80px' }}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
            </div>

            <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={submitting}
                style={{
                    width: '100%',
                    marginTop: '16px',
                    justifyContent: 'center',
                    background: '#DC2626',
                    borderColor: '#DC2626'
                }}
            >
                {submitting ? 'Sending...' : 'Send Request'} <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Button>

        </form>
    );
}

