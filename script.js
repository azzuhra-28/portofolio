/* =============================================
   PORTFOLIO JAVASCRIPT
   - Bilingual Support: Indonesia (id) & English (en)
   - 2 Themes Only: Light (cerah) & Dark (gelap)
   - Interactive Project Preview Modal + Repo Links
   ============================================= */

const CONFIG = {
  name: "Azzuhra",
  fullName: "Intan Azzuhra Permadani",
  initials: "Azzuhra",
  location: "Surabaya, Indonesia",
  projectCount: "8+",
  expYear: "2024",
  github: "https://github.com/azzuhra-28",
  linkedin: "https://www.linkedin.com/in/intan-azzuhra-300a78334/",
  email: "intanazzuhra753@gmail.com",
  githubDisplay: "@azzuhra-28",
  linkedinDisplay: "linkedin.com/in/intan-azzuhra-300a78334",
  cvUrl: "", // isi "assets/cv.pdf" setelah file CV ditaruh di folder assets
};

// ---- PROJECTS CONFIG: Isi link Dashboard/Web (demoUrl) & GitHub Repo (repoUrl) ----
const PROJECTS_DATA = {
  airsense: {
    demoUrl: "https://air-sense-md1s.vercel.app/",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-satellite-dish",
    gradient: "linear-gradient(135deg, #5b9bd5, #38bdf8)",
    tags: ["Web Dashboard", "IoT", "Real-Time", "Vercel"],
    id: {
      title: "AirSense — Real-Time Air Quality Monitor",
      category: "IoT · Web Dashboard",
      description: "Dashboard pemantauan kualitas udara secara real-time dengan visualisasi indikator sensor yang bersih dan interaktif, telah di-deploy dan dapat diakses publik."
    },
    en: {
      title: "AirSense — Real-Time Air Quality Monitor",
      category: "IoT · Web Dashboard",
      description: "Real-time air quality monitoring web dashboard featuring clean and interactive sensor visualizations, deployed and publicly accessible."
    }
  },
  textscope: {
    demoUrl: "http://103.176.78.251/textscope",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-microscope",
    gradient: "linear-gradient(135deg, #3b82f6, #6366f1)",
    tags: ["Python", "NLP", "Text Analysis", "Web App"],
    id: {
      title: "TextScope — Text Analysis Platform",
      category: "NLP · Text Analysis Web App",
      description: "Aplikasi web analisis teks untuk mengekstrak pola, informasi, dan insight dari data teks tidak terstruktur menggunakan metode Natural Language Processing."
    },
    en: {
      title: "TextScope — Text Analysis Platform",
      category: "NLP · Text Analysis Web App",
      description: "Web-based text analysis application for extracting patterns, structured insights, and meaning from unstructured text using Natural Language Processing."
    }
  },
  airguard: {
    demoUrl: "https://airguard-ews.streamlit.app/",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-shield-alt",
    gradient: "linear-gradient(135deg, #0284c7, #38bdf8)",
    tags: ["Python", "Streamlit", "Early Warning", "Dashboard"],
    id: {
      title: "AirGuard — Air Quality Early Warning",
      category: "Early Warning System · Streamlit",
      description: "Aplikasi dashboard peringatan dini kualitas udara berbasis Streamlit untuk memantau kondisi udara, menganalisis risiko, dan memberi visualisasi interaktif secara publik."
    },
    en: {
      title: "AirGuard — Air Quality Early Warning",
      category: "Early Warning System · Streamlit",
      description: "Streamlit-based air quality early warning dashboard for monitoring air conditions, analyzing risks, and delivering interactive public visualizations."
    }
  },
  aeris: {
    demoUrl: "",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-wind",
    gradient: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    tags: ["React", "Isolation Forest", "ISPU", "Data Visualization"],
    id: {
      title: "AERIS — Deteksi Anomali Kualitas Udara Surabaya",
      category: "Frontend & Data Viz · Proyek Tim",
      description: "Merancang UI/UX dan antarmuka dashboard React terhubung ke backend API untuk menyajikan kualitas udara standar ISPU, grafik tren polutan, prediksi 3 jam ke depan, dan anomali Isolation Forest."
    },
    en: {
      title: "AERIS — Surabaya Air Quality & Anomaly Dashboard",
      category: "Frontend & Data Viz · Team Project",
      description: "Designed UI/UX and built a React dashboard connected to a backend API presenting ISPU air quality status, pollutant trends, 3-hour forecasts, and Isolation Forest anomaly detection."
    }
  },
  "interview-textmining": {
    demoUrl: "",
    previewImage: "",
    repoUrl: "https://github.com/lindanggara/interview-textmining-platform",
    icon: "fas fa-file-alt",
    gradient: "linear-gradient(135deg, #10b981, #0ea5e9)",
    tags: ["Streamlit", "TF-IDF", "Cosine Similarity", "n-gram"],
    id: {
      title: "AI Mock Interview Simulator",
      category: "Streamlit · Text Mining",
      description: "Aplikasi simulasi wawancara Data Science berbasis Streamlit dengan analisis teks TF-IDF, cosine similarity, dan ekstraksi pola n-gram untuk memberi umpan balik evaluasi jawaban."
    },
    en: {
      title: "AI Mock Interview Simulator",
      category: "Streamlit · Text Mining",
      description: "Streamlit-based Data Science interview simulator powered by TF-IDF, cosine similarity, and n-gram extraction to evaluate responses and highlight areas for improvement."
    }
  },
  electrorec: {
    demoUrl: "https://electrorec-mqnd9hsgkznu95s8wumfn3.streamlit.app/",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-bolt",
    gradient: "linear-gradient(135deg, #8b5cf6, #60a5fa)",
    tags: ["Python", "Scikit-Learn", "Content-Based", "Streamlit"],
    id: {
      title: "ElectroRec — Rekomendasi Produk Elektronik",
      category: "Recommender System · Streamlit",
      description: "Sistem rekomendasi produk elektronik menggunakan Content-Based Filtering dan Hybrid Scoring pada dataset Amazon Sales, lengkap dengan web interaktif Streamlit."
    },
    en: {
      title: "ElectroRec — Electronics Recommender System",
      category: "Recommender System · Streamlit",
      description: "Electronics product recommender system built with Content-Based Filtering and Hybrid Scoring on Amazon Sales data, deployed interactively with Streamlit."
    }
  },
  batikmatch: {
    demoUrl: "",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-search",
    gradient: "linear-gradient(135deg, #64748b, #38bdf8)",
    tags: ["Python", "TensorFlow", "CNN", "Keras"],
    id: {
      title: "BatikMatch — Pengenalan Motif Batik",
      category: "Computer Vision · Deep Learning",
      description: "Sistem pengenalan motif batik Indonesia berbasis Convolutional Neural Network (CNN) dengan transfer learning untuk mendukung pelestarian budaya melalui AI."
    },
    en: {
      title: "BatikMatch — Batik Pattern Recognition",
      category: "Computer Vision · Deep Learning",
      description: "Indonesian batik motif recognition system built using Convolutional Neural Networks (CNN) and transfer learning to support cultural preservation through AI."
    }
  },
  "imbalanced-ml": {
    demoUrl: "",
    previewImage: "",
    repoUrl: "https://github.com/azzuhra-28",
    icon: "fas fa-balance-scale",
    gradient: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    tags: ["Python", "SMOTE", "ROC-AUC", "SVM / RF"],
    id: {
      title: "Komparasi Algoritma ML pada Dataset Imbalance",
      category: "Machine Learning · Model Evaluation",
      description: "Penanganan ketidakseimbangan kelas dengan Random Oversampling, Undersampling, dan SMOTE, serta evaluasi Logistic Regression, Random Forest, Decision Tree, dan SVM menggunakan ROC-AUC & PR Curve."
    },
    en: {
      title: "ML Algorithm Comparison on Imbalanced Data",
      category: "Machine Learning · Model Evaluation",
      description: "Handled class imbalance with Random Oversampling, Undersampling, and SMOTE, comparing Logistic Regression, Random Forest, Decision Tree, and SVM via ROC-AUC & PR Curves."
    }
  }
};

// ---- BILINGUAL TRANSLATIONS (ID & EN) ----
const TRANSLATIONS = {
  id: {
    roles: [
      "Mahasiswi D4 Sains Data Terapan",
      "Machine Learning Enthusiast",
      "Data Analyst & Visualizer",
      "Pengembang Dashboard Interaktif"
    ],
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.projects": "Proyek",
    "nav.experience": "Pengalaman",
    "nav.contact": "Kontak",

    "hero.kicker": "PORTOFOLIO SAINS DATA",
    "hero.greeting": "Halo, Saya",
    "hero.rolePrefix": "Saya seorang ",
    "hero.desc": "Mahasiswi D4 Sains Data Terapan di PENS yang antusias mengubah data mentah menjadi insight bernilai melalui machine learning, analisis data, dan visualisasi dashboard interaktif.",
    "hero.ctaProjects": "Lihat Proyek Saya",
    "hero.ctaContact": "Hubungi Saya",
    "hero.scroll": "Gulir ke bawah",

    "about.tag": "Profil Singkat",
    "about.titlePre": "Tentang",
    "about.titlePost": "Saya",
    "about.subtitle": "Mengenal latar belakang akademik dan fokus keahlian saya",
    "about.desc1": "Saya <strong>Intan Azzuhra Permadani</strong>, mahasiswi D4 Sains Data Terapan di Politeknik Elektronika Negeri Surabaya (PENS) dengan minat kuat pada machine learning, analisis data, dan visualisasi data.",
    "about.desc2": "Berpengalaman mengerjakan proyek akademik mulai dari eksplorasi data, klasifikasi dan penanganan data tidak seimbang, sistem rekomendasi, text mining, hingga membangun dashboard interaktif dan memahami dasar pipeline ETL serta pemrosesan data terdistribusi.",
    "about.statGpa": "IPK / 4.00",
    "about.statProjects": "Proyek",
    "about.statSince": "Angkatan PENS",
    "about.downloadCv": "Unduh CV",
    "about.quickInfo": "Info Singkat",

    "info.nameLabel": "Nama:",
    "info.eduLabel": "Pendidikan:",
    "info.eduValue": "D4 Sains Data Terapan — PENS (2024 – Sekarang)",
    "info.locLabel": "Lokasi:",
    "info.emailLabel": "Email:",

    "skills.tag": "Kemampuan Teknis",
    "skills.titlePre": "Keahlian",
    "skills.titlePost": "Saya",
    "skills.subtitle": "Teknologi, library, dan tools yang saya gunakan dalam pengembangan solusi berbasis data",
    "skills.tabAll": "Semua",
    "skills.tabProg": "Pemrograman & Web",
    "skills.tabMl": "Machine Learning",
    "skills.tabViz": "Analisis & Visualisasi",
    "skills.tabEng": "Data Engineering",
    "level.core": "Utama",
    "level.app": "Web & Dashboard",
    "level.ml": "Pemodelan ML",
    "level.mlEval": "Evaluasi ROC-AUC",
    "level.nlp": "TF-IDF, Cosine, n-gram",
    "level.rec": "CBF & Isolation Forest",
    "level.dl": "TensorFlow / Keras",
    "level.bi": "BI Dashboard",
    "level.viz": "Visualisasi",
    "level.eda": "Data Cleaning & Map",
    "level.db": "Basis Data",
    "level.etl": "ETL Pipeline",
    "level.bigdata": "Big Data",
    "level.tools": "Dev & Tools",

    "projects.tag": "Karya & Eksperimen",
    "projects.titlePre": "Proyek",
    "projects.titlePost": "Pilihan",
    "projects.subtitle": "Klik kartu proyek untuk melihat pratinjau dashboard/web, atau buka repository GitHub-nya",
    "projects.filterAll": "Semua",
    "projects.filterMl": "Machine Learning",
    "projects.filterNlp": "NLP / Text Mining",
    "projects.filterVision": "Computer Vision",
    "projects.filterIot": "IoT & Dashboard",
    "projects.scrollHint": "Geser ke samping atau klik panah untuk melihat semua proyek",
    "projects.ctaGithub": "Lihat Lainnya di GitHub",
    "badge.live": "● Live Web",
    "badge.featured": "★ Unggulan",
    "btn.viewDashboard": "Dashboard / Web",
    "btn.repo": "Repo GitHub",

    "proj.airsense.cat": "IoT · Web Dashboard",
    "proj.airsense.title": "AirSense — Real-Time Air Quality Monitor",
    "proj.airsense.desc": "Dashboard pemantauan kualitas udara secara real-time dengan visualisasi indikator sensor yang bersih dan interaktif, telah di-deploy dan dapat diakses publik.",
    "proj.textscope.cat": "NLP · Text Analysis Web App",
    "proj.textscope.title": "TextScope — Text Analysis Platform",
    "proj.textscope.desc": "Aplikasi web analisis teks untuk mengekstrak pola, informasi, dan insight dari data teks tidak terstruktur menggunakan metode Natural Language Processing.",
    "proj.airguard.cat": "Early Warning System · Streamlit",
    "proj.airguard.title": "AirGuard — Air Quality Early Warning",
    "proj.airguard.desc": "Aplikasi dashboard peringatan dini kualitas udara berbasis Streamlit untuk memantau kondisi udara, menganalisis risiko, dan memberi visualisasi interaktif secara publik.",
    "proj.aeris.cat": "Frontend & Data Viz · Proyek Tim",
    "proj.aeris.title": "AERIS — Deteksi Anomali Kualitas Udara Surabaya",
    "proj.aeris.desc": "Merancang UI/UX dan antarmuka dashboard React terhubung ke backend API untuk menyajikan kualitas udara standar ISPU, grafik tren polutan, prediksi 3 jam ke depan, dan anomali Isolation Forest.",
    "proj.interview.cat": "Streamlit · Text Mining",
    "proj.interview.title": "AI Mock Interview Simulator",
    "proj.interview.desc": "Aplikasi simulasi wawancara Data Science berbasis Streamlit dengan analisis teks TF-IDF, cosine similarity, dan ekstraksi pola n-gram untuk memberi umpan balik evaluasi jawaban.",
    "proj.electrorec.cat": "Recommender System · Streamlit",
    "proj.electrorec.title": "ElectroRec — Rekomendasi Produk Elektronik",
    "proj.electrorec.desc": "Sistem rekomendasi produk elektronik menggunakan Content-Based Filtering dan Hybrid Scoring pada dataset Amazon Sales, lengkap dengan web interaktif Streamlit.",
    "proj.batikmatch.cat": "Computer Vision · Deep Learning",
    "proj.batikmatch.title": "BatikMatch — Pengenalan Motif Batik",
    "proj.batikmatch.desc": "Sistem pengenalan motif batik Indonesia berbasis Convolutional Neural Network (CNN) dengan transfer learning untuk mendukung pelestarian budaya melalui AI.",
    "proj.imbalanced.cat": "Machine Learning · Model Evaluation",
    "proj.imbalanced.title": "Komparasi Algoritma ML pada Dataset Imbalance",
    "proj.imbalanced.desc": "Penanganan ketidakseimbangan kelas dengan Random Oversampling, Undersampling, dan SMOTE, serta evaluasi Logistic Regression, Random Forest, Decision Tree, dan SVM menggunakan ROC-AUC & PR Curve.",

    "exp.tag": "Kepemimpinan & Aktivitas",
    "exp.titlePre": "Organisasi &",
    "exp.titlePost": "Kepanitiaan",
    "exp.subtitle": "Pengalaman berkontribusi di lingkungan mahasiswa dan kepanitiaan kampus PENS",
    "exp.orgHeading": "Pengalaman Organisasi",
    "exp.orgTitle": "Staf Muda Departemen Dalam Negeri — HIMIT PENS",
    "exp.orgB1": "Mengelola program SAHABAT HIMIT yang berfokus pada pengingat administrasi mahasiswa (absensi, UKT, dan daftar ulang).",
    "exp.orgB2": "Mengelola program Sambatin sebagai wadah aspirasi, pengaduan mahasiswa, serta penyampaian solusi kendala perkuliahan.",
    "exp.commHeading": "Pengalaman Kepanitiaan",
    "exp.c1": "Perencanaan program pengenalan jurusan",
    "exp.c2Title": "Koordinator Divisi Kesekretariatan — HIMITOPIA 2026",
    "exp.c2": "Koordinasi administrasi, surat menyurat, dan dokumentasi kegiatan",
    "exp.c3Title": "Sekretaris — Sambut Wisuda HIMIT PENS 2026",
    "exp.c3": "Publikasi dan penyampaian informasi kegiatan",
    "exp.c4Title": "Divisi Logistik — PKKMB x TECHNOGEAR PENS 2025",
    "exp.c4": "Persiapan dan distribusi kebutuhan logistik acara",
    "exp.c5Title": "Public Relations & Humas — PKT PKO & Suksesi HIMIT PENS",
    "exp.c5": "Mendukung publikasi dan penyampaian informasi kegiatan",

    "contact.tag": "Mari Terhubung",
    "contact.titlePre": "Hubungi",
    "contact.titlePost": "Saya",
    "contact.subtitle": "Terbuka untuk peluang Kerja Praktik, kolaborasi proyek data, maupun diskusi",
    "contact.connectTitle": "Mari Terhubung",
    "contact.connectDesc": "Tertarik berdiskusi mengenai proyek sains data, pengembangan dashboard, atau peluang magang / Kerja Praktik? Jangan ragu untuk menghubungi saya!",
    "contact.formTitle": "Kirim Pesan",
    "contact.nameLabel": "Nama",
    "contact.namePh": "Nama Anda",
    "contact.emailLabel": "Email",
    "contact.emailPh": "email@anda.com",
    "contact.subjectLabel": "Subjek",
    "contact.subjectPh": "Diskusi Proyek / Kerja Praktik",
    "contact.messageLabel": "Pesan",
    "contact.messagePh": "Tulis pesan Anda di sini...",
    "contact.sendBtn": "Kirim Pesan",
    "contact.formNote": "* Form ini akan membuka aplikasi email Anda secara otomatis",

    "footer.builtBy": "Dirancang & Dibangun oleh",
    "footer.rights": "Hak cipta dilindungi.",

    "modal.openNewTab": "Buka Tab Baru",
    "modal.openDemo": "Buka Dashboard / Web",
    "modal.openRepo": "Lihat GitHub Repo",
    "modal.iframeNote": "Jika pratinjau terblokir oleh server, klik \"Buka Tab Baru\" atau \"Buka Dashboard / Web\".",
    "modal.httpTitle": "Dashboard Berjalan di Protokol HTTP",
    "modal.httpDesc": "Browser memblokir tampilan HTTP di dalam halaman HTTPS. Klik tombol di bawah untuk membuka dashboard langsung di tab baru.",
    "modal.noDemoUrl": "Belum ada URL Dashboard / Web",
    "modal.noDemoTitle": "Pratinjau Dashboard / Web Belum Ditautkan",
    "modal.noDemoDesc": "Tambahkan link dashboard/web proyek ini ke field demoUrl pada PROJECTS_DATA di script.js agar tampil langsung di sini.",
    "modal.noDemoTip": "Sementara itu, Anda tetap bisa membuka repository GitHub proyek ini lewat tombol di bawah."
  },
  en: {
    roles: [
      "Applied Data Science Student",
      "Machine Learning Enthusiast",
      "Data Analyst & Visualizer",
      "Interactive Dashboard Builder"
    ],
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",

    "hero.kicker": "DATA SCIENCE PORTFOLIO",
    "hero.greeting": "Hi, I'm",
    "hero.rolePrefix": "I'm an ",
    "hero.desc": "Applied Data Science (D4) student at PENS passionate about turning raw data into actionable insights through machine learning, data analysis, and interactive dashboards.",
    "hero.ctaProjects": "View My Work",
    "hero.ctaContact": "Get In Touch",
    "hero.scroll": "Scroll down",

    "about.tag": "Who I Am",
    "about.titlePre": "About",
    "about.titlePost": "Me",
    "about.subtitle": "My academic background and data science focus areas",
    "about.desc1": "I'm <strong>Intan Azzuhra Permadani</strong>, an Applied Data Science (D4) student at Electronic Engineering Polytechnic Institute of Surabaya (PENS) with a strong interest in machine learning, data analysis, and data visualization.",
    "about.desc2": "Experienced in academic projects spanning data exploration, imbalanced classification, recommender systems, text mining, interactive web dashboards, and foundational ETL pipelines and distributed data processing.",
    "about.statGpa": "GPA / 4.00",
    "about.statProjects": "Projects",
    "about.statSince": "PENS Cohort",
    "about.downloadCv": "Download CV",
    "about.quickInfo": "Quick Info",

    "info.nameLabel": "Name:",
    "info.eduLabel": "Education:",
    "info.eduValue": "D4 Applied Data Science — PENS (2024 – Present)",
    "info.locLabel": "Location:",
    "info.emailLabel": "Email:",

    "skills.tag": "Technical Stack",
    "skills.titlePre": "My",
    "skills.titlePost": "Skills",
    "skills.subtitle": "Languages, frameworks, and tools I use to build data-driven solutions",
    "skills.tabAll": "All",
    "skills.tabProg": "Programming & Web",
    "skills.tabMl": "Machine Learning",
    "skills.tabViz": "Analysis & Viz",
    "skills.tabEng": "Data Engineering",
    "level.core": "Core",
    "level.app": "Web & Dashboard",
    "level.ml": "ML Modeling",
    "level.mlEval": "ROC-AUC Evaluation",
    "level.nlp": "TF-IDF, Cosine, n-gram",
    "level.rec": "CBF & Isolation Forest",
    "level.dl": "TensorFlow / Keras",
    "level.bi": "BI Dashboard",
    "level.viz": "Visualization",
    "level.eda": "Data Cleaning & Map",
    "level.db": "Database",
    "level.etl": "ETL Pipeline",
    "level.bigdata": "Big Data",
    "level.tools": "Dev & Tools",

    "projects.tag": "Selected Works",
    "projects.titlePre": "Featured",
    "projects.titlePost": "Projects",
    "projects.subtitle": "Click any project card to preview the live dashboard/web app, or jump directly to its GitHub repository",
    "projects.filterAll": "All",
    "projects.filterMl": "Machine Learning",
    "projects.filterNlp": "NLP / Text Mining",
    "projects.filterVision": "Computer Vision",
    "projects.filterIot": "IoT & Dashboard",
    "projects.scrollHint": "Swipe sideways or click arrows to browse all projects",
    "projects.ctaGithub": "See More on GitHub",
    "badge.live": "● Live Web",
    "badge.featured": "★ Featured",
    "btn.viewDashboard": "Dashboard / Web",
    "btn.repo": "GitHub Repo",

    "proj.airsense.cat": "IoT · Web Dashboard",
    "proj.airsense.title": "AirSense — Real-Time Air Quality Monitor",
    "proj.airsense.desc": "Real-time air quality monitoring web dashboard featuring clean and interactive sensor visualizations, deployed and publicly accessible.",
    "proj.textscope.cat": "NLP · Text Analysis Web App",
    "proj.textscope.title": "TextScope — Text Analysis Platform",
    "proj.textscope.desc": "Web-based text analysis application for extracting patterns, structured insights, and meaning from unstructured text using Natural Language Processing.",
    "proj.airguard.cat": "Early Warning System · Streamlit",
    "proj.airguard.title": "AirGuard — Air Quality Early Warning",
    "proj.airguard.desc": "Streamlit-based air quality early warning dashboard for monitoring air conditions, analyzing risks, and delivering interactive public visualizations.",
    "proj.aeris.cat": "Frontend & Data Viz · Team Project",
    "proj.aeris.title": "AERIS — Surabaya Air Quality & Anomaly Dashboard",
    "proj.aeris.desc": "Designed UI/UX and built a React dashboard connected to a backend API presenting ISPU air quality status, pollutant trends, 3-hour forecasts, and Isolation Forest anomaly detection.",
    "proj.interview.cat": "Streamlit · Text Mining",
    "proj.interview.title": "AI Mock Interview Simulator",
    "proj.interview.desc": "Streamlit-based Data Science interview simulator powered by TF-IDF, cosine similarity, and n-gram extraction to evaluate responses and highlight areas for improvement.",
    "proj.electrorec.cat": "Recommender System · Streamlit",
    "proj.electrorec.title": "ElectroRec — Electronics Recommender System",
    "proj.electrorec.desc": "Electronics product recommender system built with Content-Based Filtering and Hybrid Scoring on Amazon Sales data, deployed interactively with Streamlit.",
    "proj.batikmatch.cat": "Computer Vision · Deep Learning",
    "proj.batikmatch.title": "BatikMatch — Batik Pattern Recognition",
    "proj.batikmatch.desc": "Indonesian batik motif recognition system built using Convolutional Neural Networks (CNN) and transfer learning to support cultural preservation through AI.",
    "proj.imbalanced.cat": "Machine Learning · Model Evaluation",
    "proj.imbalanced.title": "ML Algorithm Comparison on Imbalanced Data",
    "proj.imbalanced.desc": "Handled class imbalance with Random Oversampling, Undersampling, and SMOTE, comparing Logistic Regression, Random Forest, Decision Tree, and SVM via ROC-AUC & PR Curves.",

    "exp.tag": "Leadership & Activities",
    "exp.titlePre": "Organizations &",
    "exp.titlePost": "Committees",
    "exp.subtitle": "Student organization and campus event leadership experience at PENS",
    "exp.orgHeading": "Organizational Experience",
    "exp.orgTitle": "Junior Staff, Internal Affairs Dept. — HIMIT PENS",
    "exp.orgB1": "Managed SAHABAT HIMIT program focused on student administrative reminders (attendance, tuition/UKT, and re-registration).",
    "exp.orgB2": "Managed Sambatin as a student aspiration and complaint channel to communicate academic solutions.",
    "exp.commHeading": "Committee Experience",
    "exp.c1": "Planned department orientation program",
    "exp.c2Title": "Secretariat Division Coordinator — HIMITOPIA 2026",
    "exp.c2": "Coordinated administration, correspondence, and event documentation",
    "exp.c3Title": "Secretary — HIMIT PENS Graduation Welcome 2026",
    "exp.c3": "Managed event publications and communications",
    "exp.c4Title": "Logistics Division — PKKMB x TECHNOGEAR PENS 2025",
    "exp.c4": "Prepared and distributed event logistics",
    "exp.c5Title": "Public Relations — PKT PKO & HIMIT PENS Succession",
    "exp.c5": "Supported event outreach and information sharing",

    "contact.tag": "Let's Connect",
    "contact.titlePre": "Get In",
    "contact.titlePost": "Touch",
    "contact.subtitle": "Open to internships (Kerja Praktik), data project collaborations, or technical discussions",
    "contact.connectTitle": "Let's Connect",
    "contact.connectDesc": "Interested in discussing data science projects, interactive dashboards, or internship opportunities? Feel free to reach out!",
    "contact.formTitle": "Send a Message",
    "contact.nameLabel": "Name",
    "contact.namePh": "Your Name",
    "contact.emailLabel": "Email",
    "contact.emailPh": "your@email.com",
    "contact.subjectLabel": "Subject",
    "contact.subjectPh": "Project / Internship Inquiry",
    "contact.messageLabel": "Message",
    "contact.messagePh": "Write your message here...",
    "contact.sendBtn": "Send Message",
    "contact.formNote": "* This form will automatically open your default email client",

    "footer.builtBy": "Designed & Built by",
    "footer.rights": "All rights reserved.",

    "modal.openNewTab": "Open New Tab",
    "modal.openDemo": "Open Dashboard / Web",
    "modal.openRepo": "View GitHub Repo",
    "modal.iframeNote": "If the embed is blocked by the host, click \"Open New Tab\" or \"Open Dashboard / Web\".",
    "modal.httpTitle": "Dashboard Hosted on HTTP",
    "modal.httpDesc": "Browsers block embedding HTTP pages inside HTTPS sites. Use the button below to open this dashboard directly in a new tab.",
    "modal.noDemoUrl": "No Dashboard / Web URL Linked Yet",
    "modal.noDemoTitle": "Dashboard / Web Preview Ready",
    "modal.noDemoDesc": "Add this project's live web or dashboard link to demoUrl inside PROJECTS_DATA in script.js to display it right here.",
    "modal.noDemoTip": "Meanwhile, you can still open the GitHub repository using the button below."
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'id';
let currentTheme = localStorage.getItem('portfolio_theme') || 'light';
let activeProjectId = null;
let typewriterTimer = null;

// =============================================
// INIT: Apply config to DOM
// =============================================
function applyConfig() {
  document.querySelectorAll('#heroName').forEach(el => { el.textContent = CONFIG.name; });
  document.querySelectorAll('#footerName').forEach(el => { el.textContent = CONFIG.fullName; });
  document.querySelectorAll('.nav-logo').forEach(el => {
    el.innerHTML = `<span class="logo-bracket">&lt;</span>${CONFIG.initials}<span class="logo-bracket">/&gt;</span>`;
  });

  document.getElementById('location').textContent = CONFIG.location;
  document.getElementById('projectCount').textContent = CONFIG.projectCount;
  document.getElementById('expYear').textContent = CONFIG.expYear;

  if (document.getElementById('githubLink')) document.getElementById('githubLink').textContent = CONFIG.githubDisplay;
  if (document.getElementById('githubDisplay')) document.getElementById('githubDisplay').textContent = CONFIG.githubDisplay;
  if (document.getElementById('linkedinDisplay')) document.getElementById('linkedinDisplay').textContent = CONFIG.linkedinDisplay;
  if (document.getElementById('emailLink')) document.getElementById('emailLink').textContent = CONFIG.email;
  if (document.getElementById('emailDisplay')) document.getElementById('emailDisplay').textContent = CONFIG.email;

  const cvBtn = document.getElementById('cvBtn');
  if (cvBtn) {
    if (CONFIG.cvUrl) cvBtn.href = CONFIG.cvUrl;
    else cvBtn.style.display = 'none';
  }

  document.title = `Portfolio | ${CONFIG.fullName}`;
}

// =============================================
// THEME TOGGLE (2 Modes Only: Light & Dark)
// =============================================
function applyTheme(theme) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('portfolio_theme', currentTheme);

  const icon = document.getElementById('themeIcon');
  const metaTheme = document.getElementById('metaThemeColor');
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  if (metaTheme) {
    metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0b1220' : '#f4f8ff');
  }
}

function initThemeToggle() {
  applyTheme(currentTheme);
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });
}

// =============================================
// LANGUAGE TOGGLE (ID & EN)
// =============================================
function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  document.documentElement.setAttribute('lang', currentLang);
  localStorage.setItem('portfolio_lang', currentLang);

  const dict = TRANSLATIONS[currentLang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (key === 'about.desc1' || key === 'about.desc2') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  initTypewriter();

  // Refresh modal content if currently open
  const modal = document.getElementById('projectModal');
  if (modal && modal.classList.contains('open') && activeProjectId) {
    renderProjectModal(activeProjectId);
  }
}

function initLanguageToggle() {
  applyLanguage(currentLang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) {
        applyLanguage(btn.dataset.lang);
      }
    });
  });
}

// =============================================
// NAVBAR: scroll effect + active link
// =============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
      navLinksEl.classList.toggle('open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navLinksEl.classList.remove('open'));
    });
  }
}

// =============================================
// TYPEWRITER EFFECT
// =============================================
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  if (typewriterTimer) clearTimeout(typewriterTimer);

  const roles = TRANSLATIONS[currentLang].roles;
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        typewriterTimer = setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    typewriterTimer = setTimeout(type, deleting ? 45 : 75);
  }
  type();
}

// =============================================
// PARTICLES
// =============================================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 32;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 2}px;
      height: ${Math.random() * 3 + 2}px;
      --drift: ${(Math.random() - 0.5) * 90}px;
      animation-duration: ${Math.random() * 15 + 12}s;
      animation-delay: ${Math.random() * -20}s;
      opacity: ${Math.random() * 0.45 + 0.15};
    `;
    container.appendChild(p);
  }
}

// =============================================
// SCROLL ANIMATIONS (Intersection Observer)
// =============================================
function initScrollAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.65s cubic-bezier(0.4,0,0.2,1), transform 0.65s cubic-bezier(0.4,0,0.2,1);
    }
    .reveal.revealed { opacity: 1; transform: translateY(0); }
    .reveal-left { opacity: 0; transform: translateX(-32px); transition: opacity 0.65s ease, transform 0.65s ease; }
    .reveal-left.revealed { opacity: 1; transform: translateX(0); }
    .reveal-right { opacity: 0; transform: translateX(32px); transition: opacity 0.65s ease, transform 0.65s ease; }
    .reveal-right.revealed { opacity: 1; transform: translateX(0); }
  `;
  document.head.appendChild(style);

  document.querySelectorAll('.section-header, .skill-card, .projects-carousel-wrapper, .exp-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.06}s`;
  });
  document.querySelectorAll('.about-text, .contact-info').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.about-info, .contact-form').forEach(el => el.classList.add('reveal-right'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// =============================================
// SKILLS TABS
// =============================================
function initSkillsTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const tab = this.dataset.tab;

      document.querySelectorAll('.skill-card').forEach(card => {
        const show = tab === 'all' || card.dataset.category === tab;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

// =============================================
// PROJECT FILTER & HORIZONTAL CAROUSEL
// =============================================
let refreshProjectCarousel = () => {};

function initProjectFilter() {
  const track = document.getElementById('projectsGrid');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;

      document.querySelectorAll('.project-card').forEach(card => {
        const show = filter === 'all' || card.dataset.type === filter;
        card.classList.toggle('hidden', !show);
      });

      if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
      setTimeout(refreshProjectCarousel, 60);
    });
  });
}

function initProjectCarousel() {
  const track = document.getElementById('projectsGrid');
  const prevBtn = document.getElementById('projPrev');
  const nextBtn = document.getElementById('projNext');
  const dotsWrap = document.getElementById('projDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  function getVisibleCards() {
    return Array.from(track.querySelectorAll('.project-card:not(.hidden)'));
  }

  function getStepWidth() {
    const cards = getVisibleCards();
    if (!cards.length) return 340;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return cards[0].getBoundingClientRect().width + gap;
  }

  function buildDots() {
    const cards = getVisibleCards();
    dotsWrap.innerHTML = '';
    if (cards.length <= 1) return;

    cards.forEach((card, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Proyek ${idx + 1}`);
      dot.addEventListener('click', () => {
        track.scrollTo({ left: idx * getStepWidth(), behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    });
  }

  function updateControls() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    prevBtn.disabled = track.scrollLeft <= 6;
    nextBtn.disabled = track.scrollLeft >= maxScroll - 6;

    const step = getStepWidth();
    const activeIdx = step > 0 ? Math.min(getVisibleCards().length - 1, Math.round(track.scrollLeft / step)) : 0;
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  refreshProjectCarousel = () => {
    buildDots();
    updateControls();
  };

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStepWidth(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStepWidth(), behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);

  // Drag-to-scroll on desktop mouse without breaking card/button clicks
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let didDrag = false;

  track.addEventListener('mousedown', e => {
    if (e.button !== 0 || e.target.closest('button, a')) return;
    isDown = true;
    didDrag = false;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', e => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) didDrag = true;
    track.scrollLeft = startScrollLeft - dx;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('is-dragging');
    if (didDrag) {
      const cancelClick = ev => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      track.addEventListener('click', cancelClick, { capture: true, once: true });
      setTimeout(() => track.removeEventListener('click', cancelClick, { capture: true }), 50);
    }
  });

  refreshProjectCarousel();
}

// =============================================
// PROJECT PREVIEW MODAL (Dashboard / Web + Repo)
// =============================================
function setExternalState(el, url) {
  if (!el) return;
  if (url) {
    el.href = url;
    el.classList.remove('is-disabled');
    el.setAttribute('aria-disabled', 'false');
  } else {
    el.href = '#';
    el.classList.add('is-disabled');
    el.setAttribute('aria-disabled', 'true');
  }
}

function getEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('.streamlit.app') && !url.includes('embed=')) {
    return url + (url.includes('?') ? '&' : '?') + 'embed=true';
  }
  return url;
}

function initProjectThumbnails() {
  const thumbFrames = [];

  function scaleFrames() {
    thumbFrames.forEach(({ thumb, frame }) => {
      const width = thumb.clientWidth;
      if (width > 0) {
        const scale = width / 1280;
        frame.style.transform = `scale(${scale})`;
      }
    });
  }

  document.querySelectorAll('.project-card[data-project-id]').forEach(card => {
    const id = card.dataset.projectId;
    const data = PROJECTS_DATA[id];
    const thumb = card.querySelector('.project-thumbnail');
    if (!data || !thumb) return;

    if (data.previewImage) {
      const img = document.createElement('img');
      img.className = 'project-thumb-img';
      img.src = data.previewImage;
      img.alt = `${(data[currentLang] || data.id).title} preview`;
      img.loading = 'lazy';
      thumb.appendChild(img);
      return;
    }

    const isMixedContent = window.location.protocol === 'https:' && data.demoUrl && data.demoUrl.startsWith('http://');
    if (data.demoUrl && !isMixedContent) {
      const frame = document.createElement('iframe');
      frame.className = 'project-thumb-frame';
      frame.src = getEmbedUrl(data.demoUrl);
      frame.title = `${(data[currentLang] || data.id).title} landing preview`;
      frame.loading = 'lazy';
      frame.tabIndex = -1;
      frame.setAttribute('aria-hidden', 'true');
      thumb.appendChild(frame);
      thumbFrames.push({ thumb, frame });
    }
  });

  if (thumbFrames.length > 0) {
    scaleFrames();
    window.addEventListener('resize', scaleFrames);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(scaleFrames);
      thumbFrames.forEach(({ thumb }) => ro.observe(thumb));
    }
  }
}

function renderProjectModal(projectId) {
  const data = PROJECTS_DATA[projectId];
  if (!data) return;

  const localized = data[currentLang] || data.id;
  const dict = TRANSLATIONS[currentLang];

  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalUrlBar = document.getElementById('modalUrlBar');
  const modalOpenExternal = document.getElementById('modalOpenExternal');
  const previewStage = document.getElementById('previewStage');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalDemoBtn = document.getElementById('modalDemoBtn');
  const modalRepoBtn = document.getElementById('modalRepoBtn');

  modalCategory.textContent = localized.category;
  modalTitle.textContent = localized.title;
  modalDesc.textContent = localized.description;
  modalTags.innerHTML = data.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

  modalRepoBtn.href = data.repoUrl || CONFIG.github;
  setExternalState(modalOpenExternal, data.demoUrl);
  setExternalState(modalDemoBtn, data.demoUrl);

  previewStage.innerHTML = '';

  const isMixedContent = window.location.protocol === 'https:' && data.demoUrl && data.demoUrl.startsWith('http://');

  if (data.demoUrl && !isMixedContent) {
    modalUrlBar.textContent = data.demoUrl;
    const iframe = document.createElement('iframe');
    iframe.className = 'preview-iframe';
    iframe.src = getEmbedUrl(data.demoUrl);
    iframe.title = `${localized.title} Live Preview`;
    iframe.loading = 'lazy';
    iframe.setAttribute('allowfullscreen', '');
    previewStage.appendChild(iframe);

    const note = document.createElement('div');
    note.className = 'preview-iframe-note';
    note.textContent = dict['modal.iframeNote'];
    previewStage.appendChild(note);
  } else if (data.demoUrl && isMixedContent) {
    modalUrlBar.textContent = data.demoUrl;
    previewStage.innerHTML = `
      <div class="preview-placeholder">
        <div class="preview-placeholder-icon" style="background: ${data.gradient}">
          <i class="${data.icon}"></i>
        </div>
        <h4>${dict['modal.httpTitle']}</h4>
        <p>${dict['modal.httpDesc']}</p>
        <a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i class="fas fa-external-link-alt"></i> ${dict['modal.openDemo']}
        </a>
      </div>
    `;
  } else if (data.previewImage) {
    modalUrlBar.textContent = data.previewImage;
    const img = document.createElement('img');
    img.className = 'preview-image';
    img.src = data.previewImage;
    img.alt = `${localized.title} Preview`;
    previewStage.appendChild(img);
  } else {
    modalUrlBar.textContent = dict['modal.noDemoUrl'];
    previewStage.innerHTML = `
      <div class="preview-placeholder">
        <div class="preview-placeholder-icon" style="background: ${data.gradient}">
          <i class="${data.icon}"></i>
        </div>
        <h4>${dict['modal.noDemoTitle']}</h4>
        <p>${dict['modal.noDemoDesc']}</p>
        <span class="preview-tip"><i class="fab fa-github"></i> ${dict['modal.noDemoTip']}</span>
      </div>
    `;
  }
}

function initProjectPreview() {
  const modal = document.getElementById('projectModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const previewStage = document.getElementById('previewStage');

  if (!modal) return;

  document.querySelectorAll('.project-card[data-project-id]').forEach(card => {
    const id = card.dataset.projectId;
    const data = PROJECTS_DATA[id];
    if (!data) return;

    card.querySelectorAll('.js-repo-link').forEach(link => {
      link.href = data.repoUrl || CONFIG.github;
    });

    card.addEventListener('click', e => {
      if (e.target.closest('.js-repo-link')) return;
      activeProjectId = id;
      renderProjectModal(id);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement && document.activeElement.closest('.js-repo-link')) return;
        e.preventDefault();
        activeProjectId = id;
        renderProjectModal(id);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeProjectModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    previewStage.innerHTML = '';
    activeProjectId = null;
  }

  closeBtn.addEventListener('click', closeProjectModal);
  backdrop.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });
}

// =============================================
// BACK TO TOP & SMOOTH SCROLL
// =============================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.offsetTop - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// =============================================
// CONTACT FORM (opens mailto)
// =============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value || 'Portfolio Contact';
    const message = document.getElementById('message').value;
    const mailtoLink = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;
  });
}

// =============================================
// BOOT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initThemeToggle();
  initLanguageToggle();
  initNavbar();
  initParticles();
  initScrollAnimations();
  initSkillsTabs();
  initProjectFilter();
  initProjectCarousel();
  initProjectThumbnails();
  initProjectPreview();
  initBackToTop();
  initContactForm();
  initSmoothScroll();
});
