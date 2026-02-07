import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-glow",
        { scale: 0.3, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );

      const contentEls = sectionRef.current?.querySelectorAll(".cta-reveal");
      contentEls?.forEach((el, i) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 50 + i * 10,
            scale: 0.97,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top ${80 - i * 5}%`,
              end: `top ${50 - i * 5}%`,
              scrub: 1,
            },
          }
        );
      });

      gsap.to(".cta-glow", {
        scale: 1.15,
        opacity: 0.7,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 40%",
        },
      });

      const particles = sectionRef.current?.querySelectorAll(".cta-particle");
      particles?.forEach((p, i) => {
        gsap.to(p, {
          y: -30 - i * 10,
          x: (i % 2 === 0 ? 1 : -1) * (15 + i * 5),
          opacity: 0.3,
          duration: 3 + i * 0.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.3,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0F] py-32 md:py-40 px-6 overflow-hidden"
    >
      <div className="cta-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#4F8FFF]/8 rounded-full blur-[150px] pointer-events-none will-change-transform" />

      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="cta-particle absolute w-1 h-1 bg-[#4F8FFF]/20 rounded-full pointer-events-none"
          style={{
            top: `${30 + Math.random() * 40}%`,
            left: `${20 + Math.random() * 60}%`,
          }}
        />
      ))}

      <div className="relative max-w-2xl mx-auto text-center">
        <p className="cta-reveal text-[12px] tracking-[0.2em] text-[#4F8FFF]/60 uppercase font-['Space_Grotesk',sans-serif] mb-6">
          Get Started
        </p>

        <h2 className="cta-reveal font-['Noto_Sans_KR',sans-serif] text-3xl md:text-4xl text-white tracking-tight leading-snug mb-6">
          인프라 고민,
          <br />
          무료 진단부터 시작하세요.
        </h2>

        <p className="cta-reveal text-sm text-white/30 max-w-md mx-auto mb-10">
          현재 환경의 문제점과 개선 방안을 전문 엔지니어가 무료로 분석해
          드립니다.
        </p>

        <div className="cta-reveal flex flex-col sm:flex-row items-center justify-center gap-3">
          <button className="group inline-flex items-center gap-3 bg-[#4F8FFF] text-white px-8 py-3.5 rounded-xl hover:bg-[#3D7AE8] transition-all hover:shadow-[0_0_30px_rgba(79,143,255,0.3)]">
            무료 상담 신청
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="text-sm text-white/30 hover:text-white/60 px-6 py-3.5 transition-colors">
            02-1234-5678
          </button>
        </div>
      </div>
    </section>
  );
}
