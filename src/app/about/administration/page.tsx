"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Image from "next/image";
import { Award, Mail, Phone, MapPin, Shield } from "lucide-react";

interface AdminLeader {
  name: string;
  role: string;
  photo: string;
  bio: string;
  email: string;
  phone: string;
}

const LEADERS: AdminLeader[] = [
  {
    name: "Prof. Sudhir K. Jain",
    role: "Vice Chancellor",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    bio: "Prof. Sudhir K. Jain is an eminent earthquake engineer and academic administrator. A recipient of the Padma Shri award, he formerly served as the Director of IIT Gandhinagar before taking charge as the Vice Chancellor of BHU. Under his stewardship, BHU has launched major internationalization efforts and funding channels.",
    email: "vc@bhu.ac.in",
    phone: "+91-542-2368938"
  },
  {
    name: "Prof. Arun Kumar Singh",
    role: "Registrar",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Prof. Arun Kumar Singh oversees the administrative operations, student enrollment registries, and legislative compliance of the university. He coordinates with central ministries and the university court on financial and structural policy implementations.",
    email: "registrar@bhu.ac.in",
    phone: "+91-542-2368558"
  },
  {
    name: "Prof. S. N. Sankhwar",
    role: "Director, IMS-BHU & Dean",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    bio: "A renowned urologist and recipient of multiple national awards, Prof. Sankhwar directs the Institute of Medical Sciences. He coordinates tertiary hospital expansion plans and medical/dental research programs.",
    email: "director.ims@bhu.ac.in",
    phone: "+91-542-2367568"
  }
];

export default function AdministrationPage() {
  const bTitle = [
    { label: "About BHU", href: "/about" },
    { label: "Administration" }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={bTitle} />
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">University Leadership</h1>
            <p className="text-sm text-slate-200">
              Guiding BHU towards academic prominence, global collaborations, and societal contribution.
            </p>
          </div>
        </div>

        {/* Administration leaders profiles */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Executive Officers</h2>
            <div className="h-0.5 w-12 bg-primary dark:bg-secondary mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 gap-12">
            {LEADERS.map((leader, i) => (
              <div 
                key={i} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-8 items-start group"
              >
                {/* Photo */}
                <div className="relative h-48 w-48 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-800 mx-auto md:mx-0 shadow">
                  <Image
                    src={leader.photo}
                    alt={leader.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow space-y-4">
                  <div>
                    <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-1">
                      {leader.role}
                    </span>
                    <h3 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors leading-tight">
                      {leader.name}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {leader.bio}
                  </p>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-850 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4.5 w-4.5 text-primary shrink-0" />
                      <span>{leader.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4.5 w-4.5 text-primary shrink-0" />
                      <span>{leader.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Deans list grid summary */}
          <div className="pt-16 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Academic Deans</h2>
              <p className="text-xs text-slate-500 mt-2">Heads of our independent faculties and research institutes.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Prof. S. K. Prasad", dept: "Faculty of Science" },
                { name: "Prof. Meena Devi", dept: "Faculty of Chemistry" },
                { name: "Prof. C. P. Upadhyaya", dept: "Faculty of Law" },
                { name: "Prof. H. P. Mathur", dept: "Institute of Mgmt Studies" },
                { name: "Prof. Sanjay Kumar", dept: "IIT-BHU CSE Head" },
                { name: "Prof. Anand Chaudhary", dept: "Faculty of Ayurveda" },
                { name: "Prof. A. P. Singh", dept: "Agronomy (IAS)" },
                { name: "Prof. Anita Singh", dept: "Faculty of Arts" }
              ].map((dean, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm text-center">
                  <Shield className="h-8 w-8 text-primary dark:text-secondary mx-auto mb-3" />
                  <h4 className="font-serif font-bold text-sm text-slate-800 dark:text-white leading-tight">{dean.name}</h4>
                  <p className="text-[10px] text-slate-450 uppercase tracking-widest mt-1.5 font-bold">{dean.dept}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
