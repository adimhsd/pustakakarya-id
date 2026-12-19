import { Code, BookOpen, GraduationCap, FileText } from 'lucide-react';
import founderPhoto from './assets/adi-muhamad.jpg';

const CURRENT_YEAR = new Date().getFullYear();

export const COMPANY_INFO = {
  name: "PT Digital Pustaka Karya Indonesia",
  shortName: "Pustaka Karya",
  email: "digitalpustakakarya.id@gmail.com",
  phone: "6285117705470",
  address: "Kuningan, Jawa Barat, Indonesia",
  whatsappUrl: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20pengembangan%20sistem%20dan%20ekosistem%20digital.",
  whatsappUrls: {
    id: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20pengembangan%20sistem%20dan%20ekosistem%20digital.",
    en: "https://wa.me/6285117705470?text=Hello%20PT%20Digital%20Pustaka%20Karya%20Indonesia%20Admin%2C%20I%20would%20like%20to%20consult%20about%20system%20development%20and%20digital%20ecosystem%20services."
  },
  socials: {
    instagram: "https://www.instagram.com/adimhsd",
    facebook: "https://www.facebook.com/adimuhamad28",
    x: "https://github.com/adimhsd"
  }
};

export const LOCALIZED_CONTENT = {
  id: {
    navbar: {
      logoAlt: "Logo PT Digital Pustaka Karya Indonesia",
      consultCta: "Konsultasi",
      menuAriaLabel: "Buka/tutup menu navigasi",
      themeAriaLabel: "Ganti Tema Terang/Gelap",
      navigation: [
        { label: "Tentang Kami", href: "#about" },
        { label: "Layanan & Ekosistem", href: "#ecosystem" },
        { label: "Founder", href: "#founder" },
        { label: "Legalitas", href: "#legal" },
        { label: "Kontak", href: "#contact" },
      ],
    },
    hero: {
      badge: "System Builder • AI Automation • EdTech & Publishing",
      headlinePrefix: "Solusi Pengembangan System & Automation",
      headlineHighlight: "serta Ekosistem Literasi Digital",
      subheadline: "PT Digital Pustaka Karya Indonesia hadir sebagai mitra strategis dengan fokus utama pada layanan System Builder & Automation (pengembangan sistem web, AI Agent, RAG, & otomatisasi alur kerja), didukung layanan penerbitan buku ber-ISBN, pengelolaan jurnal ilmiah OJS, dan edukasi teknologi terapan.",
      ctaPrimary: { label: "Jelajahi Layanan", href: "#ecosystem" },
      ctaSecondary: { label: "Profil Founder", href: "#founder" },
    },
    about: {
      kicker: "// Tentang Perusahaan",
      title: "Sinergi Rekayasa Sistem Otomatisasi, Kecerdasan Buatan, dan Literasi Akademik",
      description: "Berangkat dari kebutuhan nyata di dunia industri, perguruan tinggi, dan UMKM, PT Digital Pustaka Karya Indonesia menempatkan layanan System Builder & Automation sebagai fokus utama. Kami merancang dan membangun sistem informasi kustom, otomatisasi proses kerja (workflow automation), serta integrasi Artificial Intelligence yang praktis, realistis, dan berdampak langsung—sembari terus memperkuat ekosistem penerbitan buku, jurnal ilmiah, dan pelatihan digital.",
      visionTitle: "Visi",
      vision: "Menjadi pusat pengembangan sistem terotomatisasi (System Builder & Automation) dan ekosistem literasi digital terpadu yang berdampak nyata di Indonesia.",
      missionTitle: "Misi",
      mission: "Membangun sistem digital & otomatisasi cerdas, memperluas akses publikasi ilmiah berkualitas, serta menyelenggarakan edukasi teknologi berbasis praktik industri.",
      imageUrl: "/images/office-workspace.jpg",
      imageAlt: "Suasana Kerja & Kolaborasi Tim PT Digital Pustaka Karya Indonesia",
      workspaceLabel: "Digital Pustaka Karya Workspace",
      imageCaption: "Kolaborasi Rekayasa Sistem, Riset AI & Literasi Digital"
    },
    ecosystem: {
      kicker: "// Layanan & Ekosistem Bisnis",
      title: "System Builder & Automation sebagai Inti Ekosistem Digital",
      subtitle: "Kami memprioritaskan pembangunan sistem cerdas dan otomatisasi proses kerja, ditunjang layanan penerbitan buku ber-ISBN, manajemen jurnal OJS, dan pelatihan teknologi.",
      services: [
        {
          id: "dev",
          badge: "FOKUS UTAMA",
          title: "System Builder & Automation",
          description: "Layanan utama perancangan dan pembangunan sistem informasi kustom, otomatisasi alur kerja (workflow automation), serta integrasi AI terapan untuk kampus, instansi, dan UMKM.",
          details: [
            "Workflow Automation (n8n, API & Payment Gateway)",
            "Integrasi AI (LLM, RAG Chatbot, OCR & Analytics)",
            "Cloud, Linux VPS & Self-Hosted Infrastructure"
          ],
          cta: "Konsultasi & Portofolio",
          link: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20System%20Builder%20%26%20Automation%20(pengembangan%20sistem%2C%20workflow%20automation%2C%20atau%20integrasi%20AI).",
          icon: Code,
          color: "blue",
          letter: "S"
        },
        {
          id: "publisher",
          badge: "PENERBITAN & HKI",
          title: "Pustaka Karya Publishing",
          description: "Layanan penerbitan buku fisik dan digital ber-ISBN serta pengurusan Hak Kekayaan Intelektual (HKI) untuk dosen, peneliti, mahasiswa, guru, dan umum.",
          details: [
            "Penerbitan Buku Referensi, Ajar & Monograf (ISBN)",
            "Jasa Editor, Layouter & Desain Sampul Profesional",
            "Pendampingan & Pengurusan HKI / Hak Cipta"
          ],
          cta: "Terbitkan Karya",
          link: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20Penerbitan%20Buku%20ber-ISBN%20dan%20Pengurusan%20HKI%20di%20Pustaka%20Karya%20Publishing.",
          icon: BookOpen,
          color: "purple",
          letter: "P"
        },
        {
          id: "journal",
          badge: "JURNAL ILMIAH & PKM",
          title: "Manajemen OJS & Publikasi",
          description: "Pengelolaan penerbitan jurnal ilmiah berbasis Open Journal Systems (OJS) untuk hilirisasi hasil penelitian akademik dan pengabdian masyarakat.",
          details: [
            "Jurnal Karya (Scientific Research) & Jurnal Abdi (PKM)",
            "Instalasi, Kustomisasi & Manajemen Standar OJS",
            "Pendampingan Tata Kelola & Indeksasi Ilmiah"
          ],
          cta: "Kirim Manuskrip",
          link: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20Manajemen%20OJS%20%26%20Publikasi%20Jurnal%20Ilmiah.",
          icon: FileText,
          color: "green",
          letter: "J"
        },
        {
          id: "academy",
          badge: "EDTECH & TRAINING",
          title: "Pustaka Karya Academy",
          description: "Pelatihan intensif teknologi informasi, Data Science, AI Automation, Machine Learning, pemrograman, dan transformasi digital berbasis praktik industri.",
          details: [
            "Workshop & Bootcamp AI, Data Mining & Python",
            "E-Course & Modul Praktikum Berbasis Studi Kasus",
            "In-House Training Transformasi Digital"
          ],
          cta: "Mulai Belajar",
          link: "https://wa.me/6285117705470?text=Halo%20Admin%20PT%20Digital%20Pustaka%20Karya%20Indonesia%2C%20saya%20ingin%20berkonsultasi%20mengenai%20program%20pelatihan%20dan%20workshop%20di%20Pustaka%20Karya%20Academy.",
          icon: GraduationCap,
          color: "orange",
          letter: "A"
        }
      ],
    },
    founder: {
      name: "Adi Muhamad Muhsidi, S.SI., M.Kom.",
      personaTag: "⚡ Founder & System Builder",
      statusLabel: "Dosen & Praktisi AI Aktif",
      role: "Founder & CEO PT Digital Pustaka Karya Indonesia",
      academicRole: "Dosen S1 Bisnis Digital — Fakultas Ekonomi dan Bisnis, Universitas Kuningan",
      bio: "Akademisi berlatar belakang Ilmu Komputer & Sistem Informasi di Fakultas Ekonomi dan Bisnis Universitas Kuningan. Berfokus pada System Builder & Automation serta pengembangan aplikasi berbasis Artificial Intelligence (LLM, RAG, AI Agent), Data Mining, Machine Learning, dan Big Data yang bersifat praktis, realistis, serta berdampak langsung bagi dunia pendidikan, kampus, dan UMKM.",
      quote: "Dalam berkarya dan membangun sistem, kami berupaya memimpin lewat kebermanfaatan nyata serta menjaga kemandirian teknologi agar setiap institusi dan pelaku usaha memiliki sistem yang handal, terotomatisasi, dan merdeka.",
      websiteLabel: "Website & CV",
      chatLabel: "Chat AI Saya",
      imageUrl: founderPhoto,
      websiteUrl: "https://adi-muhamad.my.id/",
      chatUrl: "https://chat.adi-muhamad.my.id/"
    },
    legal: {
      kicker: "Kredibilitas & Kepatuhan",
      title: "Legalitas & Badan Hukum",
      description: "PT Digital Pustaka Karya Indonesia telah resmi terdaftar sebagai badan hukum Perseroan Perorangan di Kementerian Hukum dan HAM Republik Indonesia, menjamin kredibilitas dan kepatuhan terhadap regulasi yang berlaku.",
      documents: [
        {
          title: "Sertifikat Pendaftaran Pendirian",
          subtitle: "Nomor: AHU-022525.AH.01.30.Tahun 2025",
          imageUrl: "/images/legal/sertifikat.png",
          alt: "Sertifikat Pendaftaran Pendirian PT Digital Pustaka Karya Indonesia"
        },
        {
          title: "Surat Pernyataan Pendirian",
          subtitle: "Dokumen Resmi Kementerian Hukum dan HAM",
          imageUrl: "/images/legal/pernyataan.png",
          alt: "Surat Pernyataan Pendirian Perseroan Perorangan"
        }
      ]
    },
    footer: {
      copyright: `© ${CURRENT_YEAR} PT Digital Pustaka Karya Indonesia. Hak cipta dilindungi.`,
    }
  },
  en: {
    navbar: {
      logoAlt: "PT Digital Pustaka Karya Indonesia Logo",
      consultCta: "Consult",
      menuAriaLabel: "Toggle navigation menu",
      themeAriaLabel: "Toggle Light/Dark Theme",
      navigation: [
        { label: "About Us", href: "#about" },
        { label: "Services & Ecosystem", href: "#ecosystem" },
        { label: "Founder", href: "#founder" },
        { label: "Legality", href: "#legal" },
        { label: "Contact", href: "#contact" },
      ],
    },
    hero: {
      badge: "System Builder • AI Automation • EdTech & Publishing",
      headlinePrefix: "System & Automation Development",
      headlineHighlight: "and Digital Literacy Ecosystem",
      subheadline: "PT Digital Pustaka Karya Indonesia serves as your strategic partner focusing primarily on System Builder & Automation services (web system development, AI Agents, RAG, & workflow automation), supported by ISBN book publishing, OJS scientific journal management, and applied technology education.",
      ctaPrimary: { label: "Explore Services", href: "#ecosystem" },
      ctaSecondary: { label: "Founder Profile", href: "#founder" },
    },
    about: {
      kicker: "// About Company",
      title: "Synergy of System Automation Engineering, Artificial Intelligence, and Academic Literacy",
      description: "Driven by real-world needs across industry, higher education, and SMEs, PT Digital Pustaka Karya Indonesia puts System Builder & Automation at the core. We design and build custom information systems, workflow automation, and practical, high-impact Artificial Intelligence integrations—while continuously strengthening our ecosystem of book publishing, scientific journals, and digital training.",
      visionTitle: "Vision",
      vision: "To become a leading hub for automated system development (System Builder & Automation) and an integrated digital literacy ecosystem with real impact in Indonesia.",
      missionTitle: "Mission",
      mission: "To build intelligent digital systems and automation, expand access to quality scientific publications, and deliver industry-practice-based technology education.",
      imageUrl: "/images/office-workspace.jpg",
      imageAlt: "PT Digital Pustaka Karya Indonesia Team Workspace & Collaboration",
      workspaceLabel: "Digital Pustaka Karya Workspace",
      imageCaption: "Collaboration in System Engineering, AI Research & Digital Literacy"
    },
    ecosystem: {
      kicker: "// Services & Business Ecosystem",
      title: "System Builder & Automation at the Core of Our Digital Ecosystem",
      subtitle: "We prioritize building intelligent systems and workflow automation, complemented by ISBN book publishing, OJS journal management, and technology training.",
      services: [
        {
          id: "dev",
          badge: "CORE FOCUS",
          title: "System Builder & Automation",
          description: "Our flagship service for designing and building custom information systems, workflow automation, and applied AI integration for campuses, institutions, and SMEs.",
          details: [
            "Workflow Automation (n8n, API & Payment Gateway)",
            "AI Integration (LLM, RAG Chatbot, OCR & Analytics)",
            "Cloud, Linux VPS & Self-Hosted Infrastructure"
          ],
          cta: "Consultation & Portfolio",
          link: "https://wa.me/6285117705470?text=Hello%20PT%20Digital%20Pustaka%20Karya%20Indonesia%20Admin%2C%20I%20would%20like%20to%20consult%20about%20System%20Builder%20%26%20Automation%20services%20(system%20development%2C%20workflow%20automation%2C%20or%20AI%20integration).",
          icon: Code,
          color: "blue",
          letter: "S"
        },
        {
          id: "publisher",
          badge: "PUBLISHING & IP",
          title: "Pustaka Karya Publishing",
          description: "Print and digital book publishing with ISBN as well as Intellectual Property Rights (IP/Copyright) registration for lecturers, researchers, students, teachers, and the public.",
          details: [
            "Reference, Textbook & Monograph Publishing (ISBN)",
            "Professional Editing, Layout & Cover Design",
            "IP / Copyright Registration Assistance"
          ],
          cta: "Publish Your Work",
          link: "https://wa.me/6285117705470?text=Hello%20PT%20Digital%20Pustaka%20Karya%20Indonesia%20Admin%2C%20I%20would%20like%20to%20consult%20about%20ISBN%20Book%20Publishing%20and%20IP%20Registration%20at%20Pustaka%20Karya%20Publishing.",
          icon: BookOpen,
          color: "purple",
          letter: "P"
        },
        {
          id: "journal",
          badge: "JOURNALS & PKM",
          title: "OJS Management & Publication",
          description: "Management of scientific journal publishing powered by Open Journal Systems (OJS) to disseminate academic research and community service outputs.",
          details: [
            "Jurnal Karya (Scientific Research) & Jurnal Abdi (PKM)",
            "OJS Standard Installation, Customization & Management",
            "Editorial Governance & Scientific Indexing Guidance"
          ],
          cta: "Submit Manuscript",
          link: "https://wa.me/6285117705470?text=Hello%20PT%20Digital%20Pustaka%20Karya%20Indonesia%20Admin%2C%20I%20would%20like%20to%20consult%20about%20OJS%20Management%20%26%20Scientific%20Journal%20Publication%20services.",
          icon: FileText,
          color: "green",
          letter: "J"
        },
        {
          id: "academy",
          badge: "EDTECH & TRAINING",
          title: "Pustaka Karya Academy",
          description: "Intensive training in information technology, Data Science, AI Automation, Machine Learning, programming, and digital transformation grounded in industry practice.",
          details: [
            "AI, Data Mining & Python Workshops & Bootcamps",
            "Case-Study-Based E-Courses & Practical Modules",
            "In-House Digital Transformation Training"
          ],
          cta: "Start Learning",
          link: "https://wa.me/6285117705470?text=Hello%20PT%20Digital%20Pustaka%20Karya%20Indonesia%20Admin%2C%20I%20would%20like%20to%20consult%20about%20training%20programs%20and%20workshops%20at%20Pustaka%20Karya%20Academy.",
          icon: GraduationCap,
          color: "orange",
          letter: "A"
        }
      ],
    },
    founder: {
      name: "Adi Muhamad Muhsidi, S.SI., M.Kom.",
      personaTag: "⚡ Founder & System Builder",
      statusLabel: "Active Lecturer & AI Practitioner",
      role: "Founder & CEO of PT Digital Pustaka Karya Indonesia",
      academicRole: "Lecturer in Digital Business — Faculty of Economics and Business, Universitas Kuningan",
      bio: "An academic with a background in Computer Science & Information Systems at the Faculty of Economics and Business, Universitas Kuningan. Focused on System Builder & Automation and building Artificial Intelligence applications (LLM, RAG, AI Agents), Data Mining, Machine Learning, and Big Data solutions that are practical, realistic, and deliver direct impact for education, campuses, and SMEs.",
      quote: "In creating and building systems, we strive to lead through tangible usefulness and uphold technological independence so that every institution and business has reliable, automated, and sovereign systems.",
      websiteLabel: "Website & CV",
      chatLabel: "Chat with My AI",
      imageUrl: founderPhoto,
      websiteUrl: "https://adi-muhamad.my.id/",
      chatUrl: "https://chat.adi-muhamad.my.id/"
    },
    legal: {
      kicker: "Credibility & Compliance",
      title: "Legality & Legal Entity",
      description: "PT Digital Pustaka Karya Indonesia is officially registered as an Individual Limited Liability Company (Perseroan Perorangan) under the Ministry of Law and Human Rights of the Republic of Indonesia, ensuring credibility and compliance with applicable regulations.",
      documents: [
        {
          title: "Certificate of Establishment Registration",
          subtitle: "Number: AHU-022525.AH.01.30.Tahun 2025",
          imageUrl: "/images/legal/sertifikat.png",
          alt: "Certificate of Establishment Registration of PT Digital Pustaka Karya Indonesia"
        },
        {
          title: "Statement of Establishment",
          subtitle: "Official Document of the Ministry of Law and Human Rights",
          imageUrl: "/images/legal/pernyataan.png",
          alt: "Statement of Establishment of Perseroan Perorangan"
        }
      ]
    },
    footer: {
      copyright: `© ${CURRENT_YEAR} PT Digital Pustaka Karya Indonesia. All rights reserved.`,
    }
  }
};

// Backwards-compatible default exports (Indonesian)
export const NAVIGATION = LOCALIZED_CONTENT.id.navbar.navigation;
export const HERO_CONTENT = LOCALIZED_CONTENT.id.hero;
export const ABOUT_CONTENT = LOCALIZED_CONTENT.id.about;
export const FOUNDER_CONTENT = LOCALIZED_CONTENT.id.founder;
export const ECOSYSTEM_SERVICES = LOCALIZED_CONTENT.id.ecosystem.services;
export const FOOTER_CONTENT = LOCALIZED_CONTENT.id.footer;
export const LEGAL_CONTENT = LOCALIZED_CONTENT.id.legal;
