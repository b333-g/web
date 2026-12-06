import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import VisitSourceTracker from "@/components/VisitSourceTracker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Badri Prasad Gautam | Android Developer & Software Engineer",
    template: "%s | Badri Prasad Gautam",
  },
  description:
    "Portfolio of Badri Prasad Gautam — Android Developer & Software Engineer with 4+ years of experience building native Android applications and reusable SDKs with Kotlin, Java, Jetpack Compose, MVVM, DeepFilterNet3 audio processing, Camera/Video workflows, and gRPC.",
  keywords: [
    "Badri Prasad Gautam",
    "Badri Gautam",
    "Android Developer Portfolio",
    "Software Engineer Indore",
    "Kotlin Jetpack Compose Developer",
    "Android SDK Developer",
    "NCKit Noise Cancellation SDK",
    "DeepFilterNet3 Android",
    "TruVideo Android SDK",
    "PublisherSDK",
    "MVVM Clean Architecture",
  ],
  authors: [{ name: "Badri Prasad Gautam" }],
  creator: "Badri Prasad Gautam",
  openGraph: {
    title: "Badri Prasad Gautam | Android Developer & Software Engineer",
    description:
      "4+ years building native Android applications, Jetpack Compose interfaces, real-time DeepFilterNet3 audio SDKs, and media capture workflows.",
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: "/images/badri-profile.jpg",
        width: 896,
        height: 1200,
        alt: "Badri Prasad Gautam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Badri Prasad Gautam | Android Developer & Software Engineer",
    description:
      "Android Developer & Software Engineer specializing in Kotlin, Jetpack Compose, reusable Android SDKs, audio noise cancellation, and media pipelines.",
    images: ["/images/badri-profile.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Badri Prasad Gautam",
  jobTitle: "Android Developer | Software Engineer",
  email: "mailto:badrigautam333@gmail.com",
  telephone: "+91-6260966455",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressCountry: "India",
  },
  worksFor: {
    "@type": "Organization",
    name: "Five Exceptions Software Solutions",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Vindhya Institute of Technology and Science, Satna",
  },
  sameAs: ["https://www.linkedin.com/in/badri-gautam"],
  knowsAbout: [
    "Kotlin",
    "Java",
    "Android SDK",
    "Jetpack Compose",
    "MVVM",
    "DeepFilterNet3",
    "C++ NDK",
    "Retrofit",
    "gRPC",
    "Room",
    "SQLite",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('theme');
                  var theme = savedTheme || 'light';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-primary/20 selection:text-primary relative">
        <div className="grain-overlay" aria-hidden="true" />
        <ThemeProvider>
          <VisitSourceTracker />
          <ScrollProgress />
          <div className="flex flex-col min-h-screen relative z-10">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
