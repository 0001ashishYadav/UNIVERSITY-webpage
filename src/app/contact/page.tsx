"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { Mail, Phone, MapPin, Send, HelpCircle, FileText } from "lucide-react";
import { toast } from "react-hot-toast";
import { notificationService } from "@/lib/services/notification.service";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    toast.loading("Sending enquiry to registrar office...", { id: "enq" });

    try {
      const res = await notificationService.sendEmail({
        recipientEmail: "registrar@bhu.ac.in",
        subject: `[BHU Web Portal Enquiry] - ${subject}`,
        message: `Sender Name: ${name}\nSender Email: ${email}\nMessage:\n${message}`
      });

      if (res.success) {
        toast.success("Enquiry message sent successfully! We will contact you soon.", { id: "enq" });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Failed to send message.", { id: "enq" });
      }
    } catch (err) {
      toast.error("Error communicating with dispatch server.", { id: "enq" });
    } finally {
      setSubmitting(false);
    }
  };

  const breadcrumbs = [{ label: "Contact Directory" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Contact Directory</h1>
            <p className="text-sm text-slate-200">
              Get in touch with Banaras Hindu University administrative deans or admissions helpdesks.
            </p>
          </div>
        </div>

        {/* Main section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Form (takes 2 cols) */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
            <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white">Submit an Enquiry</h2>
            <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-550 dark:text-slate-350">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                    placeholder="e.g. Akash Singhal"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-550 dark:text-slate-350">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                    placeholder="e.g. akash@gmail.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-550 dark:text-slate-350">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                  placeholder="e.g. Admission Counseling Query"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-550 dark:text-slate-350">Message Body</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                  placeholder="Describe your query in detail..."
                />
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  disabled={submitting}
                  variant="primary"
                  className="flex items-center gap-1.5 font-bold text-xs"
                >
                  <Send className="h-4 w-4" /> {submitting ? "Sending..." : "Submit Message"}
                </Button>
              </div>
            </form>
          </div>

          {/* Right Column: Directories (takes 1 col) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Quick Contact info */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2">Administrative Offices</h3>
              
              <ul className="space-y-5 text-xs text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary dark:text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">Registrar Registry</h4>
                    <p className="mt-1 leading-relaxed">Central Administrative Building, BHU Main Campus, Varanasi, UP - 221005</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary dark:text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">General Helpline</h4>
                    <p className="mt-1 font-mono">+91-542-2368558</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary dark:text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">Email Admissions</h4>
                    <p className="mt-1">helpdesk.admissions@bhu.ac.in</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Helpdesk details */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-sm text-slate-850 dark:text-white flex items-center gap-1.5">
                <HelpCircle className="h-4.5 w-4.5 text-primary" /> Counseling Helpdesks
              </h3>
              <div className="text-[11px] text-slate-500 space-y-1.5 leading-relaxed">
                <p>For questions related to CUET counseling registries and cutoffs:</p>
                <div className="font-bold text-slate-800 dark:text-white">Phone: +91-542-2368412</div>
                <div className="font-bold text-slate-800 dark:text-white">Hours: Mon-Sat (10:00 AM - 5:00 PM)</div>
              </div>
            </div>

          </div>

        </div>

        {/* Embedded Map Section */}
        <div className="w-full h-96 relative border-t border-slate-200 dark:border-slate-800">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3608.36979201994!2d82.98725517618991!3d25.274944477660237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e323200000001%3A0xe5068d87955514f7!2sBanaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1717882200000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="BHU Google Maps Location"
          ></iframe>
        </div>
      </div>
    </PublicLayout>
  );
}
