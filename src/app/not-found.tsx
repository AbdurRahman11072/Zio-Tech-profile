import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(6, 182, 212, 0.16), transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center max-w-lg mx-auto flex flex-col items-center">
        <span className="text-[#0369A1] dark:text-[#06B6D4] font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
          404 // Route Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-foreground tracking-tight mb-4">
          Page Not Available
        </h1>
        <p className="text-primary-text text-base mb-8 leading-relaxed">
          The page you requested on ZIO TECH LIMITED doesn&apos;t exist or has
          moved. Return home to explore our IT, telecom, and cybersecurity
          services.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium text-sm hover:bg-[#046BA3] transition-all duration-300 shadow-[0_0_25px_rgba(5,135,202,0.45)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to ZIO TECH Home</span>
        </Link>
      </div>
    </div>
  );
}
