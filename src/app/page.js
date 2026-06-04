"use client";

import { useState, useEffect } from "react";

export default function AegisMuliaProfile() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePortfolio, setActivePortfolio] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- DATA ---
  const services = [
    { icon: "☁️", title: "Digital Transformation & Cloud", desc: "Cloud Computing (AWS, Azure, GCP), Cloud Migration & Optimization, Hybrid & Multi-cloud Strategy, SaaS/PaaS/IaaS solutions." },
    { icon: "🤖", title: "AI & Machine Learning", desc: "AI Voice Generative, Generative AI & NLP, AI-driven Chatbots, Predictive Analytics, Computer Vision & Deep Learning." },
    { icon: "🔒", title: "Cybersecurity & Risk Management", desc: "Threat Detection & Prevention, Zero Trust Security Model, IAM, Data Privacy & Compliance (GDPR, HIPAA, ISO 27001)." },
    { icon: "💻", title: "Software Development", desc: "Custom Web/Mobile/Enterprise Apps, Low-Code/No-Code, API Development & Microservices, DevOps & CI/CD." },
    { icon: "🖥️", title: "ICT Infrastructure & Managed Services", desc: "Enterprise ICT Support & Help Desk, ICT Consulting & Strategy, Network Management, Data Center & Virtualization." },
    { icon: "📊", title: "Data Analytics & Big Data", desc: "Data Warehousing & ETL, BI & Visualization (Power BI, Tableau, Looker), Data Science, AI-driven Decision-Making." },
    { icon: "⚙️", title: "ERP & CRM Solutions", desc: "SAP, Oracle, Microsoft Dynamics ERP, CRM (Salesforce, HubSpot, Zoho), HR & Payroll Software Integration." },
    { icon: "📡", title: "IoT & Smart Solutions", desc: "Industrial IoT (IIoT) for Smart Factories, Predictive Maintenance, Connected Devices, Edge Computing & 5G." },
    { icon: "🏭", title: "Industry-Specific IT Solutions", desc: "Finance & Banking, Healthcare (Telemedicine, EHR), Retail & E-commerce, Manufacturing (RPA, Smart Factories)." }
  ];

  const milestones = [
    { year: "2017", title: "The Beginning", desc: "Founded with a vision to transform digital solutions, starting with building a Data Centre for the Indonesia Central Intelligence Agency (BIN)." },
    { year: "2022", title: "Enterprise Expansion", desc: "Secured ASABRI as a major client, reinforcing expertise in delivering cutting-edge technology solutions for the insurance sector." },
    { year: "2024", title: "Hospitality Infra", desc: "Secured Hotel Yellow as a major client, reinforcing expertise in delivering comprehensive infrastructure technology solutions for the hospitality industry." },
    { year: "2025", title: "Independent Apps", desc: "Embarked on developing independent apps, creating innovative solutions that empower businesses and enhance user experiences." }
  ];

  // FULL PORTFOLIO from PDF
  const portfolios = [
    {
      client: "PT Pertamina (Persero)",
      project: "Non-ERP Application Development & Maintenance",
      category: "Enterprise Apps",
      description: "Development, provision, and maintenance of non-ERP applications at PT Pertamina (Persero), including manpower provision for application development to support business activities.",
      color: "from-green-900 to-green-700"
    },
    {
      client: "PT PLN & PT Indonesia Comnets Plus (Icon+)",
      project: "Virtual Cubicle & PLN Engineering App Development",
      category: "Utility & Engineering",
      description: "Development of the New Virtual Cubicle PLN Engineering Application, Engineering Module, and Integration for PT Indonesia Comnets Plus (Icon+).",
      color: "from-blue-900 to-blue-700"
    },
    {
      client: "PLN",
      project: "PLN Call Center 123",
      category: "CRM & Utility",
      description: "Customer Relationship Management system integrated with faulty management for PLN's 123 Call Center, serving electricity customers across Indonesia.",
      color: "from-yellow-800 to-yellow-600"
    },
    {
      client: "JASAMARGA",
      project: "Knowledge Management System",
      category: "Web Platform",
      description: "Web-based Knowledge Management application designed to maximize knowledge sharing and documentation among employees across the organization.",
      color: "from-slate-700 to-slate-500"
    },
    {
      client: "PT KAI (Kereta Api Indonesia)",
      project: "Document Management System",
      category: "Enterprise Apps",
      description: "Rail Document System (RDS v3.0) — a comprehensive document management platform with email, tasks, chat, archive, regulations, and approval workflow, available on web and mobile.",
      color: "from-orange-800 to-orange-600"
    },
    {
      client: "TNI AD — KOPASSUS Grup-2",
      project: "Sistem Informasi Kopassus Grup-2",
      category: "Defense Tech",
      description: "Information system for Special Forces Command (Kopassus) Grup-2, featuring organizational portal, personnel data management, and operational dashboard.",
      color: "from-red-900 to-red-700"
    },
    {
      client: "TNI AD — PUSSENKAV",
      project: "Sistem Informasi Pussenkav TNI AD",
      category: "Defense Tech",
      description: "Information system for the Army Cavalry Center (Pussenkav), managing personnel, equipment data, and operational reporting with analytics dashboard.",
      color: "from-emerald-900 to-emerald-700"
    },
    {
      client: "TNI AD — SECAPA",
      project: "Sistem Informasi SECAPA AD",
      category: "Defense Tech",
      description: "Educational activity data management application for SECAPA TNI AD, covering cadet management, rank-based statistics, and comprehensive academic reporting.",
      color: "from-blue-800 to-blue-600"
    },
    {
      client: "TNI AD — DISJASAD",
      project: "Sistem Informasi DISJASAD",
      category: "Defense Tech",
      description: "Physical fitness data management system for all TNI AD units across Indonesia, tracking soldier fitness scores, assessments, and periodic reporting.",
      color: "from-green-800 to-green-600"
    },
    {
      client: "TNI AD — PUSKODAL",
      project: "Pusat Komando dan Pengendalian Angkatan Darat",
      category: "Defense Tech",
      description: "Army Command and Control Center (PUSKODAL) — GIS-based operational dashboard for real-time monitoring, disaster alerts (volcano, earthquake), and strategic command management.",
      color: "from-teal-900 to-teal-700"
    },
    {
      client: "TNI AD — PUSSENIF",
      project: "Infantry Weaponry Center Management System",
      category: "Defense Tech",
      description: "Personnel, logistics, and operations management suite for Pussenif TNI AD, covering organizational structure, weapons data, training, and personnel analytics.",
      color: "from-stone-700 to-stone-500"
    },
    {
      client: "Kemenag RI — Madrasah Reform",
      project: "AKGTK & AKMI (Madrasah Reform 2020–2024)",
      category: "EdTech",
      description: "Asesmen Kompetensi Guru & Tenaga Kependidikan (AKGTK) and Asesmen Kompetensi Madrasah Indonesia (AKMI) — national competency assessment platforms for Islamic education quality reform under World Bank's IBRD 8992-ID project.",
      color: "from-lime-800 to-lime-600"
    },
    {
      client: "Kemenag RI — Madrasah Reform",
      project: "Aplikasi Kelompok Kerja Guru Madrasah",
      category: "EdTech",
      description: "Teacher Working Group application (KKG/MGMP/MGBK/KKM/POKJAWAS Madrasah) — collaborative platform for madrasah teachers and education staff across Indonesia.",
      color: "from-green-900 to-lime-700"
    },
    {
      client: "Kementerian Perhubungan",
      project: "Computer Based Exam",
      category: "EdTech",
      description: "Realtime computer-based test system with automatic grading for the Ministry of Transportation's Directorate General of Railways, supporting national competency certification.",
      color: "from-purple-900 to-purple-700"
    },
    {
      client: "IMED",
      project: "AR Medical Learning Management System",
      category: "Augmented Reality",
      description: "Augmented Reality Medical Learning platform (iMED) providing 3D anatomical models for medical education — covering digestive, cardiovascular, urinary, nervous, and reproductive systems.",
      color: "from-cyan-900 to-cyan-700"
    },
    {
      client: "TELKOM Indonesia",
      project: "War Room Competition (WRC)",
      category: "Analytics Dashboard",
      description: "Web-based reporting tool that tracks and reports the performance of TELKOM products against competitors, featuring real-time analytics and strategic mapping dashboards.",
      color: "from-red-800 to-orange-700"
    },
    {
      client: "State-Owned Enterprise",
      project: "Enterprise Performance Dashboard (EPD)",
      category: "Analytics Dashboard",
      description: "Web-based application for measuring state-owned company performance based on KPKU (Kriteria Penilaian Kinerja Unggul), with KPI tracking, strategic alignment, and management reporting.",
      color: "from-indigo-900 to-indigo-700"
    },
    {
      client: "Personalearn / iDIP",
      project: "Islamic Diagnostics Information Profiling",
      category: "EdTech",
      description: "Personalearn — Islamic learning platform connecting Islamic imagination and emotions to education, featuring survey-based diagnostic tools and personalized learning paths.",
      color: "from-amber-800 to-yellow-600"
    },
    {
      client: "Mushaf Project",
      project: "Al Qur'an Kareem — Tahsin & Tahfidz",
      category: "Mobile App",
      description: "Al Qur'an Kareem mobile application on Google Play and App Store, providing a comprehensive Quran learning experience with Tahsin and Tahfidz features.",
      color: "from-yellow-900 to-amber-700"
    },
    {
      client: "Islamic Mind",
      project: "Islamic Mind — Fun Islamic Education for Kids",
      category: "EdTech / Mobile App",
      description: "Fun Islamic education platform for children, available on Google Play and App Store, featuring interactive Islamic learning modules, assessments, and a Quran section.",
      color: "from-green-700 to-teal-600"
    },
    {
      client: "Vyneapple",
      project: "Aplikasi & Website Edukasi Vyneapple",
      category: "EdTech / Mobile App",
      description: "Better & Fun Learning platform — Indonesia's most-loved learning app featuring Learn, Assessment Prep, Challenge, and Leaderboard modules, available on mobile and web.",
      color: "from-sky-700 to-blue-600"
    },
    {
      client: "Warehouse / Supply Chain Client",
      project: "Warehouse Management & Inventory Control",
      category: "Enterprise Apps",
      description: "Multi-warehouse inventory management system with mobile app, supporting real-time stock tracking across multiple warehouse locations (Cibitung, Cileungsi, Kendal, Balaraja), purchase orders, and financial reporting.",
      color: "from-teal-800 to-cyan-600"
    },
    {
      client: "ASABRI",
      project: "Insurance Technology Solutions",
      category: "FinTech / Insurance",
      description: "Comprehensive technology solutions for ASABRI (Army Social Insurance), reinforcing expertise in delivering cutting-edge IT services for the insurance sector.",
      color: "from-blue-900 to-slate-700"
    },
    {
      client: "Hotel Yellow",
      project: "Hospitality Infrastructure Technology",
      category: "Hospitality Tech",
      description: "Comprehensive infrastructure technology solutions for Hotel Yellow, covering network, hardware, and digital systems for the hospitality industry.",
      color: "from-yellow-700 to-amber-500"
    },
    {
      client: "BIN (Badan Intelijen Negara)",
      project: "Data Centre Infrastructure",
      category: "Government IT",
      description: "Design and build of Data Centre infrastructure for the Indonesia Central Intelligence Agency (BIN) — Aegis Mulia's foundational project that launched the company in 2017.",
      color: "from-gray-900 to-gray-700"
    }
  ];

  const team = [
    { name: "Bony Ibrohim", role: "Founder" },
    { name: "H. Sihabudin", role: "Founder" },
    { name: "Rizal Saiful Anwar", role: "Director" },
    { name: "Adi Nurhamadi", role: "Business Development" },
    { name: "Daniel Dotulong", role: "Business Engineer" },
    { name: "Denny Darmawan, MM", role: "Technology Consultant" },
    { name: "Agung Aswamedha", role: "Business Operations" },
    { name: "Arief Wibowo", role: "Head of Marketing" },
    { name: "Rinaldy Pratama", role: "Administration & Procurement Manager" },
    { name: "Rifqy Razikan", role: "Technology Specialist" },
    { name: "Gilang M. Ajiswara", role: "Multimedia Specialist" }
  ];

  const partners = [
    "Microsoft", "VMware", "Tetrate", "Acumatica", "Skillsoft", "Dell", "Lenovo", "Odoo",
    "F5", "McAfee Secure", "Blue Coat", "Microsoft Solutions Partner", "Sophos", "RSA", "Symantec",
    "Cisco", "Incentro", "Rubrik", "Huawei", "LS Cable & System", "Juniper", "APC",
    "Axway", "Ruckus", "Aruba", "IBM", "Fujitsu", "HP", "Hewlett Packard Enterprise",
    "Eaton", "Nutanix", "Vertiv", "Dell Technologies", "Kaspersky",
    "Check Point", "Kodak Alaris", "Fortinet", "SentinelOne", "BMC"
  ];

  const [portfolioFilter, setPortfolioFilter] = useState("All");
  const categories = ["All", "Enterprise Apps", "Defense Tech", "EdTech", "Utility & Engineering", "Analytics Dashboard", "Mobile App", "Government IT", "FinTech / Insurance", "Augmented Reality"];

  const filteredPortfolios = portfolioFilter === "All"
    ? portfolios
    : portfolios.filter(p => p.category.includes(portfolioFilter));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">

      {/* 1. NAVBAR */}
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-blue-900' : 'text-white'}`}>Aegis Mulia</span>
          </div>
          <nav className="hidden md:flex gap-8">
            {['Home', 'About', 'Services', 'Portfolio', 'Team', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium hover:text-red-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>{item}</a>
            ))}
          </nav>
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg className={`w-6 h-6 ${isScrolled ? 'text-blue-900' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg border-t py-4 flex flex-col items-center gap-4">
            {['Home', 'About', 'Services', 'Portfolio', 'Team', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 font-medium w-full text-center py-2 hover:bg-slate-50">{item}</a>
            ))}
          </div>
        )}
      </header>

      {/* 2. HERO */}
      <section id="home" className="relative pt-32 pb-24 lg:pt-48 lg:pb-36 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-blue-100 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Founded 2017 · Jakarta, Indonesia
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Leading Global <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-500">Technology Partner</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-blue-100 mb-10">
            Empowering businesses with innovative, secure, and scalable digital solutions that drive transformation and sustainable growth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#services" className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-all shadow-lg">Lihat Layanan Kami</a>
            <a href="#contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-all">Hubungi Kami</a>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[["8+", "Years Experience"], ["25+", "Portfolio Projects"], ["11", "Team Members"], ["30+", "Tech Partners"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black text-white">{num}</div>
                <div className="text-sm text-blue-300 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">About Company</p>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Driving Efficiency Through Innovation</h3>
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                PT. Aegis Mulia Teknologi is a leading IT solutions company dedicated to delivering cutting-edge technology services to businesses worldwide. Founded in 2017, we have consistently provided innovative solutions that drive efficiency and foster growth for our clients — from government institutions to major state-owned enterprises.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We specialize in digital transformation, AI & machine learning, cybersecurity, custom software development, and enterprise IT infrastructure — serving clients across Defense, Energy, Education, Finance, and Hospitality sectors.
              </p>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
                <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-3">
                  <span className="w-8 h-1 bg-red-600 rounded-full"></span> Vision
                </h4>
                <p className="text-slate-600 leading-relaxed italic">
                  "To be the leading global technology partner, empowering businesses with innovative, secure, and scalable digital solutions that drive transformation, enhance efficiency, and create sustainable growth in the ever-evolving digital world."
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-blue-900 text-white shadow-lg">
                <h4 className="text-xl font-bold mb-3 flex items-center gap-3">
                  <span className="w-8 h-1 bg-red-500 rounded-full"></span> Mission
                </h4>
                <p className="text-blue-100 leading-relaxed italic">
                  "Our mission is to empower businesses with cutting-edge technology solutions by delivering innovative, secure, and scalable IT services. We drive digital transformation through AI, cloud computing, cybersecurity, and data-driven insights, ensuring operational excellence, efficiency, and long-term success for our clients."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MILESTONES */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Journey</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">From a bold vision to a trusted ICT company — our milestones reflect our commitment to cutting-edge technology.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative pl-6 md:pl-0 md:text-center group">
                <div className="hidden md:block absolute top-4 left-1/2 w-full h-0.5 bg-slate-200 -z-10"></div>
                <div className="absolute left-0 md:left-1/2 top-1.5 md:top-0 w-4 h-4 bg-red-500 rounded-full md:-translate-x-1/2 outline outline-4 outline-slate-50 group-hover:scale-125 transition-transform shadow-md"></div>
                <div className="md:mt-8">
                  <h3 className="text-2xl font-black text-blue-900 mb-1">{item.year}</h3>
                  <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">What We Do</p>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Comprehensive IT Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 group hover:-translate-y-1">
                <div className="text-3xl mb-5">{s.icon}</div>
                <h4 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO — Expanded & Detailed */}
      <section id="portfolio" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-bold text-red-500 uppercase tracking-widest mb-2">Our Portfolio</p>
            <h3 className="text-3xl md:text-4xl font-bold mb-2">Trusted by Industry Leaders</h3>
            <p className="text-slate-400 mb-8">25+ projects spanning Government, Defense, Energy, Education, Finance & more.</p>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setPortfolioFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    portfolioFilter === cat
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPortfolios.map((port, idx) => (
              <div
                key={idx}
                className="bg-slate-800 rounded-xl border border-slate-700 hover:border-red-500/50 transition-all duration-300 overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-red-900/20 hover:-translate-y-1"
                onClick={() => setActivePortfolio(activePortfolio === idx ? null : idx)}
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${port.color} p-5`}>
                  <span className="text-xs font-bold text-white/70 uppercase tracking-wider">{port.category}</span>
                  <h4 className="text-lg font-bold text-white mt-1 leading-tight">{port.project}</h4>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-slate-200">{port.client}</span>
                  </div>
                  <p className={`text-slate-400 text-sm leading-relaxed transition-all duration-300 ${activePortfolio === idx ? '' : 'line-clamp-2'}`}>
                    {port.description}
                  </p>
                  <button className="mt-3 text-xs text-red-400 hover:text-red-300 font-medium">
                    {activePortfolio === idx ? '▲ Show less' : '▼ Read more'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-500 text-sm mt-10">
            Showing {filteredPortfolios.length} of {portfolios.length} projects
          </p>
        </div>
      </section>

      {/* 7. TEAM — Complete 11 Members */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">Our People</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet The Innovators</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Our team consists of skilled IT professionals, developers, and innovators dedicated to delivering cutting-edge technology solutions, ensuring efficiency, security, and scalability for your business.</p>
          </div>

          {/* Leadership Row — First 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-8">
            {team.slice(0, 3).map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-900 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity blur-sm scale-110"></div>
                  <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-slate-100 shadow-lg group-hover:border-blue-200 transition-all">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1e3a8a&color=fff&size=128`}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h4 className="font-bold text-slate-900">{member.name}</h4>
                <p className="text-xs text-red-600 font-semibold mt-1 uppercase tracking-wide">{member.role}</p>
              </div>
            ))}
          </div>

          {/* Rest of the team */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.slice(3).map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-900 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity blur-sm scale-110"></div>
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-slate-100 shadow-md group-hover:border-blue-200 transition-all">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1e3a8a&color=fff&size=128`}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{member.name}</h4>
                <p className="text-xs text-red-600 font-semibold mt-1 uppercase tracking-wide leading-tight">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PARTNERS — Complete 39 Partners */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Technology Partners</p>
            <p className="text-slate-400 text-sm mt-1">40+ trusted technology partners worldwide</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-4">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-default"
              >
                <span className="text-sm font-bold text-slate-600 tracking-tight whitespace-nowrap">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section id="contact" className="py-24 bg-blue-950 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Let's Connect With Us!</h2>
              <p className="mb-10 text-blue-200/80">Ready to transform your business with cutting-edge IT solutions? Get in touch with our team today.</p>
              <div className="space-y-6">
                {[
                  { icon: "📍", label: "Office Address", value: "Jl. Pisangan Baru Utara No. 7\nMatraman, Jakarta Timur 13110" },
                  { icon: "📞", label: "Phone", value: "+62 811-9698-3637\n+62 821-1067-3637" },
                  { icon: "✉️", label: "Email & Web", value: "office@aegismulia.co.id\nwww.aegismulia.co.id" }
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center shrink-0 text-lg">{icon}</div>
                    <div>
                      <h5 className="text-white font-semibold mb-1">{label}</h5>
                      <p className="text-sm text-slate-300 whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Send Us a Message</h3>
              <div className="space-y-5">
                {[
                  { label: "Name", type: "text", placeholder: "Your full name" },
                  { label: "Email", type: "email", placeholder: "your@email.com" },
                  { label: "Company", type: "text", placeholder: "Your company name" }
                ].map(({ label, type, placeholder }) => (
                  <div key={label}>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
                    <input type={type} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800" placeholder={placeholder} />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800" placeholder="How can we help your business?"></textarea>
                </div>
                <button className="w-full py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-lg transition-colors shadow-lg">
                  Send Message →
                </button>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-blue-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-200/60">
            <p>&copy; {new Date().getFullYear()} PT. Aegis Mulia Teknologi. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-800 rounded flex items-center justify-center text-white font-bold text-xs">aT<span className="text-red-500">.</span></div>
              <span className="font-semibold text-white">Aegis Mulia Teknologi</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}