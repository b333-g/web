export interface PortfolioProject {
  id: string;
  name: string;
  category: "app" | "sdk";
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  detailPath: string;
  confidentialityNote: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "truvideo",
    name: "TruVideo – Android SDK Demo Application",
    category: "app",
    role: "Android / Kotlin Developer",
    period: "Oct 2025 – Present",
    summary:
      "Native demo application integrating Core, Camera, Image, Video, and Media SDK modules for Classic & OTP authentication, configurable capture, and cloud media management.",
    highlights: [
      "Integrated Core, Camera, Image, Video, and Media SDK modules for authentication (Classic & OTP), configurable capture, and cloud media management.",
      "Implemented image/video editing (merging, encoding, thumbnails), document/media uploads, Recent Activity, localization, and Presentation/Developer modes for client demos and QA builds.",
    ],
    tech: ["Kotlin", "Android SDK", "Jetpack Compose", "MVVM", "Retrofit", "REST APIs", "Coroutines", "Gradle"],
    detailPath: "/products/truvideo-demo",
    confidentialityNote:
      "High-level summary of responsibilities from my professional work. Proprietary source code, internal SDK APIs, and binaries are omitted.",
  },
  {
    id: "nckit-demo",
    name: "NCKit – Noise Cancellation Android SDK",
    category: "sdk",
    role: "Kotlin / Android SDK Developer",
    period: "Reusable Audio SDK",
    summary:
      "Reusable real-time noise cancellation and voice enhancement SDK integrating DeepFilterNet3 with AudioRecord, clean Kotlin APIs, and multi-ABI buffer optimization.",
    highlights: [
      "Developed a reusable real-time noise cancellation and voice enhancement SDK integrating DeepFilterNet3 with AudioRecord, clean Kotlin APIs, and multi-ABI buffer optimization.",
      "Handled AAR packaging, dependency management, and cross-device audio quality validation via a dedicated sample demonstration application.",
    ],
    tech: ["Kotlin", "Java", "Android SDK", "DeepFilterNet3", "AudioRecord", "AAR", "Gradle", "C++"],
    detailPath: "/products/nckit-demo",
    confidentialityNote:
      "High-level overview of architecture and engineering scope. Proprietary C++ integration, internal APIs, and AAR artifacts are omitted.",
  },
  {
    id: "greatgoga",
    name: "GreatGoga – Game Studio Platform",
    category: "app",
    role: "www.greatgoga.com",
    period: "Android Application",
    summary:
      "Game studio Android app built using Java and MVVM with mini-games, user accounts, Google Sign-In, Firebase, rewarded/MRAID ads, social sharing, and a two-level referral system (10% / 5%).",
    highlights: [
      "Built a game studio app using Java and MVVM with mini-games, user accounts, Google Sign-In, Firebase, rewarded/MRAID ads, social sharing, and a two-level referral system (10% / 5%).",
    ],
    tech: ["Android", "Java", "XML", "Room Database", "Firebase", "Google Sign-In", "Material Design", "Data Binding", "JSON", "gRPC"],
    detailPath: "/products/greatgoga",
    confidentialityNote:
      "High-level summary of public product capabilities engineered during employment. Proprietary source code and internal endpoints are omitted.",
  },
  {
    id: "publishersdk",
    name: "PublisherSDK – Ad-Tech Engagement Tracking SDK",
    category: "sdk",
    role: "Android / SDK Developer",
    period: "Ad-Tech SDK",
    summary:
      "Ad-Tech Android SDK tracking impressions, clicks, installs, openings, and retention with Offerwall native rewarded ad support and a BroadcastReceiver for newly added packages.",
    highlights: [
      "Created an Ad-Tech Android SDK tracking impressions, clicks, installs, openings, and retention with Offerwall native rewarded ad support and a BroadcastReceiver for newly added packages.",
    ],
    tech: ["Android", "Kotlin", "Java", "XML", "SharedPreferences", "Material Design", "JSON", "gRPC"],
    detailPath: "/sdks",
    confidentialityNote:
      "High-level overview of engagement tracking capabilities. Proprietary SDK signatures, credentials, and AAR binaries are omitted.",
  },
  {
    id: "bhagavad-gita",
    name: "Bhagavad Gita – Offline Bilingual App",
    category: "app",
    role: "Android Developer",
    period: "Offline Bilingual App",
    summary:
      "Offline Sanskrit & English app covering 700 verses and 18 chapters with Day/Night/Sepia reading modes, full-text word search, and multi-platform verse sharing.",
    highlights: [
      "Built an offline Sanskrit & English app (700 verses, 18 chapters) with Day/Night/Sepia reading modes, full-text word search, and multi-platform verse sharing.",
    ],
    tech: ["Android", "Java", "XML", "SQLite", "Retrofit"],
    detailPath: "/products/bhagavad-gita",
    confidentialityNote:
      "Personal Android project showcasing offline SQLite full-text search and bilingual reading modes.",
  },
];
