import { Inter, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export default function MyApp({ Component, pageProps }) {
  return (
    <div className={`${inter.variable} ${mono.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
