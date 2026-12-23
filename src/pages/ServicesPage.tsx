import React from 'react';
import { 
  Wrench, 
  ShieldCheck, 
  CheckCircle2, 
  Phone, 
  Clock, 
  ChevronRight
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/mockData';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onNavigateContact: () => void;
  onOpenRfq: () => void;
  onNavigateProducts: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onNavigateContact,
  onOpenRfq,
}) => {

  const workflowSteps = [
    {
      step: '01',
      title: 'Technical Consultation & Needs Assessment',
      desc: 'Our senior biomedical engineers conduct a comprehensive site survey and clinical requirement audit tailored to your facility volume and regulatory targets.'
    },
    {
      step: '02',
      title: 'Certified Engineering & Equipment Specification',
      desc: 'Detailed architectural drawings, gas schematic mappings, and ISO 13485 compliant device specifications submitted for formal approval.'
    },
    {
      step: '03',
      title: 'Precision Installation & Calibration',
      desc: 'On-site installation by licensed specialists followed by vacuum testing, optical alignment, and documented biological validation.'
    },
    {
      step: '04',
      title: 'Staff Clinical Training & 24/7 AMC Coverage',
      desc: 'Hands-on operational training for surgeons, embryologists, and nursing staff, backed by round-the-clock emergency maintenance support.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-20 pb-20">
      
      {/* 1. Header / Breadcrumb Hero Section */}
      <section className="relative bg-gradient-to-b from-white via-cyan-50/20 to-slate-50 py-16 sm:py-20 border-b border-slate-200 overflow-hidden">
        
        {/* Soft Background Radial Lighting */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-teal-200/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-slate-600 mb-6">
            <button onClick={onNavigateHome} className="hover:text-cyan-700 transition cursor-pointer">
              HOME
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-cyan-700 font-bold">SPECIALIZED SERVICES</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100/90 border border-cyan-200 text-cyan-800 text-xs font-mono font-bold tracking-wider uppercase mb-4">
              <Wrench className="w-3.5 h-3.5 text-cyan-700" />
              <span>SPECIALIZED HEALTHCARE SERVICES &amp; INSTITUTIONAL CONTRACTING</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f2a44] tracking-tight uppercase leading-[1.15]">
              Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-teal-600 to-[#0f2a44]">Medical &amp; Biomedical</span> Engineering
            </h1>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Hisense International delivers turnkey institutional contracting, precision IVF lab establishment, hospital CSSD sterilization maintenance, and certified biomedical equipment calibration across Pakistan since 2010.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-7 text-xs font-bold text-slate-700 font-mono">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>ISO 13485 CERTIFIED</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                <span>DRAP REGISTERED SUPPLIER</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>24/7 BIOMEDICAL ONSITE SUPPORT</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Engineering Workflow (Step-by-Step Methodology) */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-700 mb-1">
              QUALITY MANAGEMENT SYSTEM
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f2a44] uppercase tracking-tight">
              Our 4-Stage Project Execution Workflow
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Every healthcare installation follows audited ISO 13485 protocols to guarantee clinical sterility, electrical safety, and regulatory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div 
                key={step.step}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md transition relative flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#0f2a44] text-white flex items-center justify-center font-mono font-bold text-sm mb-5 shadow-xs">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-[#0f2a44] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Key Institutional Stats Banner */}
      <section className="py-14 bg-gradient-to-r from-[#0f2a44] to-[#153a5c] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-700/60">
            
            <div className="pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono tracking-tight">
                14+ Years
              </div>
              <div className="text-xs text-slate-300 font-medium uppercase mt-1">
                Institutional Contracting Experience
              </div>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono tracking-tight">
                80+ Hospitals
              </div>
              <div className="text-xs text-slate-300 font-medium uppercase mt-1">
                Equipped &amp; Maintained Across Pakistan
              </div>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono tracking-tight">
                &lt; 4 Hours
              </div>
              <div className="text-xs text-slate-300 font-medium uppercase mt-1">
                Emergency Breakdown Response
              </div>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono tracking-tight">
                100%
              </div>
              <div className="text-xs text-slate-300 font-medium uppercase mt-1">
                DRAP &amp; ISO 13485 Verification
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Direct Contact & RFQ Callout */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="max-w-xl">
            <span className="text-xs font-mono font-bold text-cyan-700 uppercase tracking-widest block mb-2">
              DISCUSS YOUR HOSPITAL OR CLINICAL PROJECT
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0f2a44] uppercase tracking-tight">
              Schedule a Technical Consultation with Our Senior Engineers
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
              Whether you are planning a new IVF lab, seeking Annual Maintenance for CSSD autoclaves, or preparing a government tender quotation, our team is ready to support you.
            </p>
            <div className="flex items-center gap-3 mt-4 text-xs font-mono text-slate-600">
              <Phone className="w-4 h-4 text-cyan-600" />
              <span>Direct CEO Line: <strong>{COMPANY_DETAILS.contacts.phoneMobile}</strong></span>
              <span className="text-slate-300">|</span>
              <span>Lahore Head Office</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full md:w-auto shrink-0">
            <button
              onClick={onNavigateContact}
              className="px-6 py-3 rounded-full bg-[#0f2a44] hover:bg-[#153a5c] text-white font-bold text-xs uppercase tracking-wider text-center shadow-md transition cursor-pointer"
            >
              Contact Engineering Desk
            </button>

            <button
              onClick={onOpenRfq}
              className="px-6 py-3 rounded-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs uppercase tracking-wider text-center shadow-md transition cursor-pointer"
            >
              Submit Service RFQ
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
