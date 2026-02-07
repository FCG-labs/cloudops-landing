import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current!.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 95%" },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-[#0A0A0F] border-t border-white/5 py-10 px-6"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-['Space_Grotesk',sans-serif] text-sm text-white/20">
          cloud<span className="text-[#4F8FFF]/40">ops</span>
          <span className="text-white/10 ml-3">&copy; 2026</span>
        </p>
        <div className="flex gap-6">
          {["이용약관", "개인정보처리방침", "SLA"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[12px] text-white/15 hover:text-white/40 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
