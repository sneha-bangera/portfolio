import { Geist, Geist_Mono, Ms_Madi, Rajdhani } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SplashCursor from "@/components/SplashCursor";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ['latin'],
  weight: "300"
})

const msMadi = Ms_Madi({
  variable: "--font-ms-madi",
  subsets: ['latin'],
  weight: "400"
})
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "sneha | portfolio",
  description: "my personal portfolio website",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body
        className={`${rajdhani.variable} ${geistSans.variable} ${msMadi.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        <SplashCursor />
        {children}
      </body>
    </html>
  );
}
