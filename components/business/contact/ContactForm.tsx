"use client";

import { useState } from 'react';
import {
    FileText, Package, TrendingUp, Users, CheckCircle, ArrowRight
} from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from '@/app/(website)/contact/page.module.css';

type InquiryType = 'quote' | 'samples' | 'partnership' | 'support';

export default function ContactForm() {
    const [selectedType, setSelectedType] = useState<InquiryType>('quote');
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', email: '', company: '', purchaserType: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const handleFocus = (field: string) => setFocusedField(field);
    const handleBlur = () => setFocusedField(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    inquiryType: selectedType,
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to submit');
            }

            setSubmitSuccess(true);
            setFormData({ name: '', email: '', company: '', purchaserType: '', message: '' });
        } catch (error: any) {
            if (error.name === 'AbortError') {
                setSubmitError('Request timed out. Please try again.');
            } else {
                setSubmitError(error.message || 'Something went wrong');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className={styles.formSide}>
            <div className={styles.formContent}>
                <h2 className={styles.formTitle}>What can we do for you?</h2>

                {/* Interactive Selection Grid */}
                <div className={styles.typeGrid}>
                    <button
                        className={`${styles.typeBtn} ${selectedType === 'quote' ? styles.active : ''}`}
                        onClick={() => setSelectedType('quote')}
                        type="button"
                    >
                        <FileText size={20} />
                        <span>Get Quote</span>
                    </button>
                    <button
                        className={`${styles.typeBtn} ${selectedType === 'samples' ? styles.active : ''}`}
                        onClick={() => setSelectedType('samples')}
                        type="button"
                    >
                        <Package size={20} />
                        <span>Free Samples</span>
                    </button>
                    <button
                        className={`${styles.typeBtn} ${selectedType === 'partnership' ? styles.active : ''}`}
                        onClick={() => setSelectedType('partnership')}
                        type="button"
                    >
                        <TrendingUp size={20} />
                        <span>Partnership</span>
                    </button>
                    <button
                        className={`${styles.typeBtn} ${selectedType === 'support' ? styles.active : ''}`}
                        onClick={() => setSelectedType('support')}
                        type="button"
                    >
                        <Users size={20} />
                        <span>Support</span>
                    </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-name" className={focusedField === 'name' || formData.name ? styles.labelActive : ''}>Full Name</label>
                        <input
                            id="contact-name"
                            type="text"
                            className={styles.input}
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            onFocus={() => handleFocus('name')}
                            onBlur={handleBlur}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-email" className={formData.email ? styles.labelActive : ''}>Work Email</label>
                        <input
                            id="contact-email"
                            type="email"
                            className={styles.input}
                            placeholder="john@company.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    {selectedType === 'quote' && (
                        <>
                            <div className={styles.inputGroup}>
                                <label className={formData.purchaserType ? styles.labelActive : ''}>Organization Type</label>
                                <select
                                    className={styles.input}
                                    value={formData.purchaserType}
                                    onChange={(e) => setFormData({ ...formData, purchaserType: e.target.value })}
                                >
                                    <option value="">Select Level...</option>
                                    <option value="Government / Military">Government / Military (GSA/NATO)</option>
                                    <option value="Distributor">Distributor / Wholesaler</option>
                                    <option value="Hospital">Hospital / Clinic</option>
                                    <option value="Non-Profit">NGO / Non-Profit</option>
                                    <option value="Enterprise">Private Enterprise</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className={styles.inputGroup}>
                                <label className={formData.company ? styles.labelActive : ''}>Company / Organization Name</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="e.g. City Hospital, EMS Dept..."
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    {selectedType === 'samples' && (
                        <div className={styles.infoBox}>
                            <CheckCircle size={16} className={styles.checkIcon} />
                            <span>Qualified institutions get a free sample kit worth $200.</span>
                        </div>
                    )}

                    <div className={styles.inputGroup}>
                        <label htmlFor="contact-message" className={formData.message ? styles.labelActive : ''}>Message</label>
                        <textarea
                            id="contact-message"
                            className={styles.textarea}
                            placeholder={
                                selectedType === 'quote' ? "Tell us about your volume needs..." :
                                    selectedType === 'samples' ? "Which products are you interested in testing?" :
                                        selectedType === 'partnership' ? "Describe your distribution capabilities..." :
                                            "How can we help you?"
                            }
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    {submitSuccess && (
                        <div style={{ padding: '12px', background: 'var(--color-success)', color: 'white', borderRadius: '8px', marginBottom: '16px' }}>
                            ✓ Message sent successfully! We'll respond within 48 hours.
                        </div>
                    )}
                    {submitError && (
                        <div style={{ padding: '12px', background: 'var(--color-error)', color: 'white', borderRadius: '8px', marginBottom: '16px' }}>
                            ✗ {submitError}
                        </div>
                    )}

                    <div className={styles.submitBtnWrapper}>
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            loading={submitting}
                            className={styles.submitBtn}
                            style={{ width: '100%', justifyContent: 'center' }}
                        >
                            {selectedType === 'quote' ? "Request Quote" :
                                selectedType === 'samples' ? "Request Free Samples" :
                                    "Start Conversation"}
                            {!submitting && <ArrowRight size={18} />}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
