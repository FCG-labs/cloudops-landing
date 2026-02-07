import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { label: "서비스", href: "#services" },
  { label: "프로세스", href: "#process" },
  { label: "요금", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.from(headerRef.current, {
      y: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay: 1.2,
    });

    const showAnim = gsap
      .from(headerRef.current, {
        yPercent: -120,
        paused: true,
        duration: 0.3,
        ease: "power2.out",
      })
      .progress(1);

    const st = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.direction === -1) {
          showAnim.play();
        } else {
          showAnim.reverse();
        }
      },
    });

    return () => {
      st.kill();
      showAnim.kill();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl will-change-transform"
    >
      <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl px-6 h-14 flex items-center justify-between">
        <a
          href="#"
          className="font-['Space_Grotesk',sans-serif] tracking-tight text-white"
        >
          cloud<span className="text-[#4F8FFF]">ops</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] text-white/50 hover:text-white px-3.5 py-1.5 rounded-lg hover:bg-white/5 transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button className="text-[13px] bg-[#4F8FFF] text-white px-5 py-1.5 rounded-lg hover:bg-[#3D7AE8] transition-colors">
            상담 신청
          </button>
        </div>

        <button
          className="md:hidden text-white/70"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-white/60 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
          <button className="w-full mt-2 text-sm bg-[#4F8FFF] text-white py-2.5 rounded-lg">
            상담 신청
          </button>
        </div>
      )}
    </header>
  );
}