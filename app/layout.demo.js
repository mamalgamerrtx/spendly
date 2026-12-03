// Layout for the GitHub Pages demo (only used when NEXT_PUBLIC_DEMO=true)
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spendly (demo)",
  description: "Track your spending and stay on budget",
};

export default function DemoLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable}`}>
      <body>
        <nav className="nav">
          <Link href="/" className="logo">
            Spendly
          </Link>
          <Link href="/">Expenses</Link>
        </nav>
        <p className="muted demo-note">
          Live demo: your changes are saved in this browser only.{" "}
          <a href="https://github.com/mamalgamerrtx/spendly">View the code</a>
        </p>
        {children}
      </body>
    </html>
  );
}
