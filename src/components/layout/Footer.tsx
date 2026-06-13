"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Landmark, Mail, Phone, MapPin, Send, ExternalLink, Award } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thank you for subscribing to our newsletter!");
    setEmail("");
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Info & Accreditations */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Landmark className="h-8 w-8 text-secondary" />
              <div>
                <span className="block font-serif font-bold text-xl text-white tracking-wide leading-tight">
                  BHU
                </span>
                <span className="block text-[10px] tracking-widest uppercase font-semibold text-slate-400">
                  Banaras Hindu University
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Established in 1916 by Pandit Madan Mohan Malaviya, Banaras Hindu University is one of the largest residential universities in Asia.
            </p>
            {/* Accreditation Badges */}
            <div className="flex gap-4 items-center">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex items-center gap-2.5">
                <Award className="h-8 w-8 text-secondary" />
                <div>
                  <div className="text-white font-bold text-sm">NAAC A++</div>
                  <div className="text-[10px] text-slate-400">Accredited Grade</div>
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex items-center gap-2.5">
                <Award className="h-8 w-8 text-secondary" />
                <div>
                  <div className="text-white font-bold text-sm">NIRF Rank 5</div>
                  <div className="text-[10px] text-slate-400">University Category</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6 border-b border-slate-800 pb-2">Quick Navigation</h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-secondary hover:underline transition-all">About University</Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-secondary hover:underline transition-all">Academic Departments</Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-secondary hover:underline transition-all">Admission Bulletins</Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-secondary hover:underline transition-all">Research Projects</Link>
              </li>
              <li>
                <Link href="/placement" className="hover:text-secondary hover:underline transition-all">Placements & Statistics</Link>
              </li>
              <li>
                <Link href="/alumni" className="hover:text-secondary hover:underline transition-all">Alumni Association</Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-secondary hover:underline transition-all">Sayaji Rao Library</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6 border-b border-slate-800 pb-2">Contact Directory</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Ajagara, Banaras Hindu University Campus, Varanasi, UP - 221005, India.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-slate-400">+91-542-2368558</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-slate-400">registrar@bhu.ac.in</span>
              </li>
              <li className="pt-2">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline"
                >
                  Full Contact Directory <ExternalLink className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div>
            <h3 className="text-white font-serif font-bold text-lg mb-6 border-b border-slate-800 pb-2">Newsletter</h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Subscribe to our monthly newsletter to receive updates on admissions, research progress, and campus events.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-secondary transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-primary hover:bg-primary-dark text-white rounded-md p-1.5 transition-colors"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4 text-secondary" />
              </button>
            </form>
          </div>
        </div>

        {/* Lower Footer */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Banaras Hindu University. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Use</Link>
            <Link href="/sitemap" className="hover:underline">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
