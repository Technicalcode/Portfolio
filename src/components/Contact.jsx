import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Copy, Check, Send, MessageSquare, ArrowUpRight, CheckCircle2, Phone, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data';

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center opacity-40">
        <div className="w-[700px] h-[700px] rounded-full bg-indigo-50/70 blur-3xl" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-50/60 blur-2xl translate-x-32 translate-y-20" />
      </div>

      <div className="w-full max-w-7xl 2xl:max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "150px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <MessageSquare className="w-4 h-4 text-indigo-600" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-tight">
            Let's Build Something <span className="text-indigo-600">Great Together</span>
          </h2>

          <p className="text-gray-600 mt-4 text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto">
            Have a project in mind, an inquiry, or looking to discuss full-stack & systems engineering?
          </p>

          <div className="w-20 h-1.5 bg-indigo-600 rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Direct Contact & Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "150px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="bg-gray-50/90 p-7 sm:p-9 lg:p-10 rounded-3xl border-2 border-gray-200/80 shadow-sm flex flex-col justify-between h-full">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight mb-2.5">
                  Direct Contact Channels
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-8">
                  Feel free to reach out directly via email, phone, or connect with me on professional platforms.
                </p>

                {/* Email Item */}
                <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 sm:p-3.5 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shrink-0">
                        <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 mb-0.5">
                          Email Address
                        </div>
                        <a
                          href={`mailto:${personalData.email}`}
                          className="text-base sm:text-lg md:text-xl font-bold text-gray-950 hover:text-indigo-600 transition-colors break-all"
                        >
                          {personalData.email}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-2.5 sm:p-3 rounded-xl text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shrink-0 ml-2 cursor-pointer"
                      title="Copy Email"
                      aria-label="Copy Email"
                    >
                      {copiedEmail ? (
                        <span className="flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-600">
                          <Check className="w-5 h-5" /> Copied!
                        </span>
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="group p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-50 transition-all duration-300 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 sm:p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shrink-0">
                        <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 mb-0.5">
                          Phone Number
                        </div>
                        <a
                          href={`tel:${personalData.phone}`}
                          className="text-base sm:text-lg md:text-xl font-bold text-gray-950 hover:text-emerald-600 transition-colors"
                        >
                          {personalData.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyPhone}
                      className="p-2.5 sm:p-3 rounded-xl text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors shrink-0 ml-2 cursor-pointer"
                      title="Copy Phone"
                      aria-label="Copy Phone"
                    >
                      {copiedPhone ? (
                        <span className="flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-600">
                          <Check className="w-5 h-5" /> Copied!
                        </span>
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Location Item */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-amber-50 text-amber-600 shrink-0">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-600 mb-0.5">
                        Location
                      </div>
                      <span className="text-base sm:text-lg md:text-xl font-bold text-gray-950">
                        {personalData.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {/* GitHub */}
                  <a
                    href={personalData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-gray-100 text-gray-800 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                        <GithubIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-bold text-gray-950 group-hover:text-indigo-600 transition-colors">
                          GitHub
                        </div>
                        <div className="text-xs text-gray-500">View code repositories</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-white border border-gray-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                        <LinkedinIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-bold text-gray-950 group-hover:text-indigo-600 transition-colors">
                          LinkedIn
                        </div>
                        <div className="text-xs text-gray-500">Professional network</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                  </a>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-emerald-900 leading-snug">
                  {personalData.availability}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Impact Send Message Form */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "150px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-white p-7 sm:p-10 lg:p-12 rounded-3xl border-2 border-gray-200/90 shadow-xl shadow-gray-100 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 tracking-tight">
                  Send a Message
                </h3>
                <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 hidden sm:inline-flex">
                  <Sparkles className="w-6 h-6" />
                </span>
              </div>

              <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed mb-8 sm:mb-10">
                Drop your note below and Aditya will get back to you promptly.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 sm:p-12 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center space-y-3"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black text-emerald-950">Message Sent Successfully!</h4>
                  <p className="text-sm sm:text-base text-emerald-700 max-w-md mx-auto">
                    Thank you for reaching out. Your message has been received and Aditya will respond shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm sm:text-base font-bold text-gray-900 mb-2">
                        Your Name <span className="text-indigo-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-5 py-4 text-base sm:text-lg rounded-2xl border-2 border-gray-200 focus:outline-hidden focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all bg-gray-50/60 focus:bg-white text-gray-950 placeholder:text-gray-400 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-sm sm:text-base font-bold text-gray-900 mb-2">
                        Your Email <span className="text-indigo-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-5 py-4 text-base sm:text-lg rounded-2xl border-2 border-gray-200 focus:outline-hidden focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all bg-gray-50/60 focus:bg-white text-gray-950 placeholder:text-gray-400 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm sm:text-base font-bold text-gray-900 mb-2">
                      Message <span className="text-indigo-600">*</span>
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell me about your project, inquiry, or question..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-5 py-4 text-base sm:text-lg rounded-2xl border-2 border-gray-200 focus:outline-hidden focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all bg-gray-50/60 focus:bg-white text-gray-950 placeholder:text-gray-400 font-medium resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 sm:py-4.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base sm:text-lg active:scale-95 disabled:opacity-50 transition-all shadow-xl shadow-indigo-200 hover:shadow-indigo-300 cursor-pointer"
                  >
                    {isSubmitting ? (
                      'Sending Message...'
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
