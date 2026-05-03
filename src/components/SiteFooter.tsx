import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative bg-forest text-bone grain overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-28 pb-10">
        <div className="grid md:grid-cols-3 gap-14 md:gap-20">
          {/* Left — wordmark + contact */}
          <div>
            <Link
              href="/"
              className="font-display text-3xl tracking-[-0.02em] leading-none block"
            >
              Little Compass
            </Link>
            <p className="font-mono text-xs uppercase tracking-widest text-persimmon mt-3">
              Early Learning · Est. 2014
            </p>
            <address className="not-italic text-bone-soft text-sm mt-8 leading-relaxed">
              412 Birch Lane
              <br />
              Portland, OR 97214
              <br />
              <a href="tel:+15555550101" className="underline-draw">
                (555) 555-0101
              </a>
              <br />
              <a href="mailto:hello@littlecompass.example" className="underline-draw">
                hello@littlecompass.example
              </a>
            </address>
          </div>

          {/* Center — sitemap */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-bone-soft mb-4">
                Visit
              </p>
              <ul className="space-y-3 text-sm">
                <li><Link href="/tour" className="underline-draw">Schedule a tour</Link></li>
                <li><Link href="/contact" className="underline-draw">Contact</Link></li>
                <li><Link href="/faq" className="underline-draw">FAQ</Link></li>
                <li><Link href="/tuition" className="underline-draw">Tuition</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-bone-soft mb-4">
                Learn
              </p>
              <ul className="space-y-3 text-sm">
                <li><Link href="/about" className="underline-draw">About us</Link></li>
                <li><Link href="/programs" className="underline-draw">Programs</Link></li>
                <li><Link href="/curriculum" className="underline-draw">Curriculum</Link></li>
                <li><Link href="/staff" className="underline-draw">Our team</Link></li>
                <li><Link href="/a-day" className="underline-draw">A day here</Link></li>
                <li><Link href="/blog" className="underline-draw">The Journal</Link></li>
              </ul>
            </div>
          </div>

          {/* Right — hours + newsletter */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-bone-soft mb-4">
              Hours
            </p>
            <p className="text-sm text-bone-soft leading-relaxed">
              Monday – Friday<br />
              7:00 a.m. – 5:30 p.m.
              <br />
              <span className="text-bone">Tours: Tue &amp; Thu, 10 a.m.</span>
            </p>

            <p className="font-mono text-xs uppercase tracking-widest text-bone-soft mt-10 mb-4">
              Journal
            </p>
            <p className="text-sm text-bone-soft leading-relaxed mb-4">
              A short journal entry from our director, monthly. No noise.
            </p>
            <form
              className="flex border-b border-bone/30 focus-within:border-persimmon"
              action="#"
              method="post"
            >
              <input
                type="email"
                placeholder="you@email.com"
                aria-label="Email address"
                className="bg-transparent flex-1 py-2 text-sm placeholder:text-bone-soft/60 focus:outline-none"
              />
              <button
                type="submit"
                className="font-mono text-xs uppercase tracking-widest text-persimmon hover:text-bone px-2"
              >
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        <hr className="hairline mt-16 mb-6" />

        <div className="flex flex-col md:flex-row justify-between gap-3 text-xs">
          <p className="font-mono uppercase tracking-widest text-bone-soft">
            © 2026 Little Compass Early Learning
          </p>
          <p className="font-mono uppercase tracking-widest text-persimmon">
            Built carefully in Portland
          </p>
        </div>
      </div>
    </footer>
  );
}
