import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const entryTl = gsap.timeline({ delay: 0.3 });

        entryTl.from(tagRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
        });

        const titleLines =
          titleRef.current?.querySelectorAll(".hero-line");
        if (titleLines) {
          entryTl.from(
            titleLines,
            {
              opacity: 0,
              y: 60,
              rotateX: -15,
              duration: 1,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.5"
          );
        }

        entryTl.from(
          descRef.current,
          { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );

        entryTl.from(
          btnsRef.current,
          { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        );

        const statEls =
          statsRef.current?.querySelectorAll(".stat-item");
        if (statEls) {
          entryTl.from(
            statEls,
            {
              opacity: 0,
              y: 30,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.4"
          );
        }

        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=80%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        exitTl.to(
          bgRef.current,
          {
            yPercent: 25,
            scale: 1.15,
            duration: 1,
          },
          0
        );

        exitTl.to(
          glowRef.current,
          {
            x: 80,
            y: -60,
            opacity: 0.3,
            duration: 1,
          },
          0
        );

        exitTl.to(
          tagRef.current,
          {
            y: -40,
            opacity: 0,
            duration: 0.4,
          },
          0.1
        );

        exitTl.to(
          titleRef.current,
          {
            y: -60,
            opacity: 0,
            scale: 1.03,
            duration: 0.5,
          },
          0.15
        );

        exitTl.to(
          descRef.current,
          {
            y: -50,
            opacity: 0,
            duration: 0.4,
          },
          0.25
        );

        exitTl.to(
          btnsRef.current,
          {
            y: -40,
            opacity: 0,
            duration: 0.35,
          },
          0.3
        );

        exitTl.to(
          statsRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.4,
          },
          0.35
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add("(max-width: 767px)", () => {
      const ctx = gsap.context(() => {
        gsap.to(bgRef.current, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(glowRef.current, {
          x: 40,
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        const tl = gsap.timeline({ delay: 0.3 });

        tl.from(tagRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
        });

        const titleLines =
          titleRef.current?.querySelectorAll(".hero-line");
        if (titleLines) {
          tl.from(
            titleLines,
            {
              opacity: 0,
              y: 60,
              rotateX: -15,
              duration: 1,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.5"
          );
        }

        tl.from(
          descRef.current,
          { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" },
          "-=0.6"
        );

        tl.from(
          btnsRef.current,
          { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        );

        const statEls =
          statsRef.current?.querySelectorAll(".stat-item");
        if (statEls) {
          tl.from(
            statEls,
            {
              opacity: 0,
              y: 30,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.4"
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[#0A0A0F] overflow-hidden flex items-end pb-20 pt-32 md:pt-0 md:items-center"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1680691257251-5fead813b73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByYWNrJTIwYmx1ZSUyMG5lb24lMjBsaWdodHxlbnwxfHx8fDE3NzA0NDQ1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0F] via-transparent to-transparent" />
      </div>

      <div
        ref={glowRef}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#4F8FFF]/15 rounded-full blur-[120px] will-change-transform"
      />

      <div ref={contentRef} className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl" style={{ perspective: "800px" }}>
          <div
            ref={tagRef}
            className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-1.5 h-1.5 bg-[#4F8FFF] rounded-full" />
            <span className="text-[12px] tracking-wider text-white/40 uppercase font-['Space_Grotesk',sans-serif]">
              Managed Cloud Service
            </span>
          </div>

          <h1
            ref={titleRef}
            className="font-['Noto_Sans_KR',sans-serif] text-[clamp(2.5rem,6vw,4.5rem)] text-white tracking-tight leading-[1.1] mb-6"
            style={{ transformOrigin: "left bottom" }}
          >
            <span className="hero-line block">서버 걱정은</span>
            <span className="hero-line block text-transparent bg-clip-text bg-gradient-to-r from-[#4F8FFF] to-[#8BB8FF]">
              우리가 할게요.
            </span>
          </h1>

          <p
            ref={descRef}
            className="text-white/40 max-w-md mb-10 leading-relaxed"
          >
            인프라 구축부터 보안, 모니터링, 장애 대응까지.
            <br />
            당신은 비즈니스에만 집중하세요.
          </p>

          <div ref={btnsRef} className="flex flex-wrap items-center gap-4">
            <button className="group inline-flex items-center gap-3 bg-[#4F8FFF] text-white px-7 py-3.5 rounded-xl hover:bg-[#3D7AE8] transition-all">
              무료 인프라 진단 받기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="text-sm text-white/40 hover:text-white/70 transition-colors px-4 py-3.5">
              서비스 둘러보기 &darr;
            </button>
          </div>
        </div>

        <div
          ref={statsRef}
          className="mt-20 pt-8 border-t border-white/5 grid grid-cols-3 md:grid-cols-3 gap-8 max-w-md"
        >
          {[
            { value: "500+", label: "관리 서버" },
            { value: "99.9%", label: "가동률 SLA" },
            { value: "<5min", label: "장애 대응" },
          ].map((stat) => (
            <div key={stat.label} className="stat-item">
              <p className="font-['Space_Grotesk',sans-serif] text-2xl md:text-3xl text-white tracking-tight">
                {stat.value}
              </p>
              <p className="text-[12px] text-white/30 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
