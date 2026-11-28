import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ServiceWorker from "./worksPWA/ServiceWorker";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "KPPOR Travel",
    template: "%s | KPPOR Travel",
  },

  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },

  description: "Explore destinations and plan your perfect journey.",
  applicationName: "Travel Booking",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Travel Booking",
  },
};

export const viewport = {
  themeColor: "#203e52",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">

        <ServiceWorker />

        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.toggle("dark", window.localStorage.getItem("kapoor-theme") === "dark");`,
          }}
        />

        {children}
      </body>
    </html>
  );
}