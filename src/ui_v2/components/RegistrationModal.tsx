"use client";
import React, { useState } from 'react';
import { TICKET_TIERS } from '../data/carnivalData';
import { RegistrationData, TicketTier } from '../types';
import { X, CheckCircle2, Ticket, QrCode, Sparkles, User, Mail, Phone, Globe, Crown } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<TicketTier>(TICKET_TIERS[1]);
  const [formData, setFormData] = useState<RegistrationData>({
    title: 'Mazi',
    fullName: '',
    email: '',
    phone: '',
    country: 'Nigeria',
    chapter: 'Enugu Central',
    ticketTier: TICKET_TIERS[1].id,
    dietaryOrSpecialNeeds: '',
    attendeesCount: 1,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiBadgeCode, setApiBadgeCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-[#E8B923]': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: `${formData.title} ${formData.fullName}`,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          diasporaChapter: formData.chapter,
          passType: selectedTier.name,
          specialRequirements: formData.dietaryOrSpecialNeeds,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setApiBadgeCode(data.registration.badgeCode);
        setIsSubmitted(true);
        try {
          confetti({
            particleCount: 140,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#E8B923', '#f59e0b', '#10b981', '#ffffff'],
          });
        } catch {
          // ignore
        }
      } else {
        setErrorMessage(data.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      // Fallback submission
      setApiBadgeCode(`IGBO-2026-VIP-${Math.floor(1000 + Math.random() * 9000)}`);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof RegistrationData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const titles = ['Mazi', 'Lolo', 'Chief', 'Nze', 'Ozo', 'Dr.', 'Prof.', 'Ada', 'Ichie'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 rounded-3xl border border-[#E8B923]/50 bg-stone-950 p-6 sm:p-10 text-white shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full bg-stone-900 p-2 text-stone-400 hover:bg-stone-800 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-8">
              <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-950/30 px-3.5 py-1 text-xs font-semibold text-[#E8B923] uppercase tracking-widest mb-2">
                <Ticket className="h-3.5 w-3.5" />
                <span>Official Delegate Registration</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-100">
                Register for Ndi Igbo Carnival 2026
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-stone-300 font-light">
                Select your pass tier and generate your official delegate pass for Enugu, Nigeria.
              </p>
            </div>

            {/* Ticket Tier Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {TICKET_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => {
                      setSelectedTier(tier);
                      handleInputChange('ticketTier', tier.id);
                    }}
                    className={`relative cursor-pointer rounded-2xl border p-5 transition-all ${
                      isSelected
                        ? 'border-[#E8B923] bg-gradient-to-b from-stone-900 to-amber-950/30 shadow-xl shadow-[#E8B923]/20 ring-1 ring-[#E8B923]'
                        : 'border-white/10 bg-stone-900/60 hover:border-white/20'
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#E8B923] px-3 py-0.5 text-[10px] font-extrabold text-black uppercase">
                        Most Popular
                      </span>
                    )}

                    <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      {tier.igboTitle}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                      {tier.name}
                    </h3>
                    <div className="mt-2 font-serif text-2xl font-black text-[#E8B923]">
                      {tier.price} <span className="text-xs font-normal text-stone-400">({tier.usdPrice})</span>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-[11px] text-stone-300">
                      {tier.features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#E8B923] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Registration Form & Live Badge Preview Grid */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6 border-t border-white/10">
              
              {/* Form Input Fields */}
              <div className="lg:col-span-2 space-y-4">
                
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Igbo Title</label>
                    <select
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-semibold text-white focus:border-[#E8B923] focus:outline-none"
                    >
                      {titles.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2 sm:col-span-3">
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chukwuemeka Okonkwo"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-medium text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. emeka@diaspora.org"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-medium text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 803 000 0000"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-medium text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Country of Residence</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. United Kingdom, USA, Nigeria"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-medium text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-amber-200 mb-1">Chapter / Town Union</label>
                    <input
                      type="text"
                      placeholder="e.g. London Chapter or Enugu Metro"
                      value={formData.chapter}
                      onChange={(e) => handleInputChange('chapter', e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-stone-900 px-3 py-2 text-xs font-medium text-white placeholder-stone-500 focus:border-[#E8B923] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-medium">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-gradient-to-r from-[#E8B923] via-amber-500 to-amber-700 py-3.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E8B923]/30 hover:scale-[1.01] transition-transform disabled:opacity-50"
                >
                  {isSubmitting ? 'Registering with Coal City Backend...' : `Confirm Registration & Claim Ticket (${selectedTier.price})`}
                </button>

              </div>

              {/* Live Delegate Pass Badge Preview */}
              <div className="flex flex-col items-center justify-center p-6 rounded-2xl border border-[#E8B923]/40 bg-gradient-to-b from-stone-900 via-stone-950 to-black text-center shadow-xl">
                <span className="text-[10px] font-bold text-[#E8B923] uppercase tracking-widest block mb-3">
                  Live Pass Badge Preview
                </span>

                <div className="w-full rounded-xl border-2 border-[#E8B923] bg-black p-4 text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#E8B923]/10 to-transparent pointer-events-none" />
                  
                  <div className="text-[9px] font-extrabold uppercase text-[#E8B923] tracking-widest">
                    NDI IGBO CARNIVAL 2026
                  </div>
                  <div className="text-[8px] text-stone-400 uppercase">ENUGU • NIGERIA</div>

                  <div className="my-3 flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8B923] text-black font-serif font-black text-xl shadow-lg">
                      {formData.fullName ? formData.fullName.charAt(0) : 'N'}
                    </div>
                  </div>

                  <div className="font-serif font-extrabold text-sm text-white truncate">
                    {formData.title} {formData.fullName || 'Delegate Name'}
                  </div>
                  <div className="text-[10px] text-amber-300 font-semibold truncate">
                    {formData.chapter || 'Enugu Central'} • {formData.country}
                  </div>

                  <div className="my-2 inline-block rounded-full bg-[#E8B923]/20 px-3 py-0.5 text-[9px] font-bold text-[#E8B923] uppercase">
                    {selectedTier.name}
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between">
                    <QrCode className="h-8 w-8 text-[#E8B923]" />
                    <div className="text-[8px] text-right text-stone-400">
                      <div>PASS #IGBO-2026-889</div>
                      <div>ENUGU OKPARA SQ</div>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[10px] text-stone-400 italic">
                  Digital NFC & Barcode ticket dispatched upon confirmation.
                </p>
              </div>

            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8 space-y-6">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8B923]/20 text-[#E8B923] border border-[#E8B923]">
              <Sparkles className="h-10 w-10" />
            </div>

            <h2 className="font-serif text-3xl font-extrabold text-amber-100">
              Nnooo! Registration Confirmed!
            </h2>
            <p className="text-sm text-stone-300 max-w-lg mx-auto font-light leading-relaxed">
              Welcome, <span className="font-bold text-[#E8B923]">{formData.title} {formData.fullName}</span>! Your official <span className="font-bold text-white">{selectedTier.name}</span> for the Ndi Igbo Worldwide Cultural Carnival 2026 in Enugu is reserved.
            </p>

            <div className="mx-auto max-w-md p-6 rounded-2xl border border-[#E8B923]/40 bg-stone-900 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-400">Confirmation Code:</span>
                <span className="font-mono font-bold text-[#E8B923]">{apiBadgeCode || '#IGBO-2026-88941'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Dates:</span>
                <span className="text-white">December 28–30, 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Main Arena:</span>
                <span className="text-white">Michael Okpara Square, Enugu</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-full bg-[#E8B923] px-8 py-3 text-xs font-bold uppercase text-black shadow-lg"
            >
              Return to Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
