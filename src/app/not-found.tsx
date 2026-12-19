import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="hero-mesh py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-3">
          404 &bull; Page Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-navy">
          We Couldn&rsquo;t Find That Page
        </h1>
        <p className="mt-4 text-base text-slate-body leading-relaxed">
          The page you’re looking for may have moved. Explore our Revenue Cycle Management solutions or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal hover:bg-teal-deep text-white font-semibold text-sm transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-mist text-navy font-semibold text-sm hover:border-cobalt transition-colors"
          >
            <span>Explore Solutions</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

