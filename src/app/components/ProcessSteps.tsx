import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "진단",
    en: "Assess",
    description:
      "현재 인프라 환경을 분석하고, 병목과 리스크를 식별합니다. 아키텍처 리뷰, 보안 취약점 스캔, 비용 구조 분석을 통해 전환 로드맵을 수립합니다.",
    accent: "#4F8FFF",
  },
  {
    num: "02",
    title: "설계",
    en: "Design",
    description:
      "비용과 성능을 고려한 최적의 클라우드 아키텍처를 설계합니다. Auto Scaling, Multi-AZ 이중화, IaC 기반 자동화를 포함한 엔터프라이즈급 설계안을 제공합니다.",
    accent: "#34D399",
  },
  {
    num: "03",
    title: "구축",
    en: "Build",
    description:
      "서비스 중단 없이, 검증된 프로세스로 인프라를 이관합니다. 단계별 마이그레이션과 실시간 모니터링으로 안전한 전환을 보장합니다.",
    accent: "#A78BFA",
  },
  {
    num: "04",
    title: "운영",
    en: "Operate",
    description:
      "24/7 모니터링과 지속적 최적화로 안정적으로 운영합니다. 전담 엔지니어가 장애 대응, 성능 튜닝, 비용 최적화를 지속적으로 수행합니다.",
    accent: "#FB7185",
  },
];

export function ProcessSteps() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const panels =
          pinContainerRef.current?.querySelectorAll<HTMLElement>(
            ".proc-panel"
          );
        const progressFills =
          pinContainerRef.current?.querySelectorAll<HTMLElement>(
            ".proc-progress-fill"
          );
        const bigNums =
          pinContainerRef.current?.querySelectorAll<HTMLElement>(
            ".proc-bignum"
          );

        if (!panels || !progressFills || !bigNums) return;

        panels.forEach((panel, i) => {
          if (i === 0) {
            gsap.set(panel, { opacity: 1, x: 0, scale: 1 });
          } else {
            gsap.set(panel, { opacity: 0, x: 80, scale: 0.95 });
          }
        });

        progressFills.forEach((fill, i) => {
          gsap.set(fill, { scale: i === 0 ? 1 : 0 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        for (let i = 0; i < steps.length - 1; i++) {
          const holdLabel = `hold${i}`;
          const transLabel = `trans${i}`;

          tl.addLabel(holdLabel);
          tl.to({}, { duration: 0.4 });

          tl.addLabel(transLabel);

          tl.to(
            panels[i],
            {
              opacity: 0,
              x: -60,
              scale: 0.95,
              duration: 0.4,
              ease: "power2.in",
            },
            transLabel
          );

          tl.to(
            bigNums[i],
            {
              opacity: 0,
              scale: 0.8,
              y: -30,
              duration: 0.3,
            },
            transLabel
          );

          tl.to(
            panels[i + 1],
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.5,
              ease: "power2.out",
            },
            `${transLabel}+=0.15`
          );

          tl.fromTo(
            bigNums[i + 1],
            { opacity: 0, scale: 0.8, y: 30 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.4,
            },
            `${transLabel}+=0.2`
          );

          tl.to(
            progressFills[i + 1],
            {
              scale: 1,
              duration: 0.3,
              ease: "back.out(2)",
            },
            `${transLabel}+=0.1`
          );
        }

        tl.to({}, { duration: 0.5 });

        gsap.from(".proc-label-desktop", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add("(max-width: 767px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".proc-label-mobile", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        });

        gsap.from(".proc-heading-mobile", {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        });

        const cards =
          sectionRef.current?.querySelectorAll(".proc-mobile-card");
        cards?.forEach((card, i) => {
          gsap.from(card, {
            opacity: 0,
            y: 40,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
            delay: i * 0.1,
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0F] overflow-hidden"
      id="process"
    >
      <div
        ref={pinContainerRef}
        className="hidden md:flex flex-col h-screen"
      >
        <div className="pt-16 px-12 lg:px-20">
          <div className="proc-label-desktop flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-[#4F8FFF]" />
            <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
              Process
            </span>
          </div>
          <h2 className="font-['Noto_Sans_KR',sans-serif] text-3xl lg:text-4xl text-white tracking-tight">
            4단계로 끝나는
            <span className="text-white/30 ml-2">인프라 전환</span>
          </h2>
        </div>

        <div className="flex-1 relative flex items-center px-12 lg:px-20">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="proc-panel absolute inset-x-12 lg:inset-x-20 flex items-center gap-12 lg:gap-20 will-change-transform"
            >
              <div className="shrink-0">
                <span
                  className="proc-bignum font-['Space_Grotesk',sans-serif] text-[140px] lg:text-[200px] leading-none tracking-tighter will-change-transform block"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1px ${step.accent}30`,
                  }}
                >
                  {step.num}
                </span>
              </div>

              <div className="max-w-lg">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-[11px] font-['Space_Grotesk',sans-serif] tracking-[0.2em] uppercase px-3 py-1 rounded-full border"
                    style={{
                      color: step.accent,
                      borderColor: `${step.accent}30`,
                      backgroundColor: `${step.accent}08`,
                    }}
                  >
                    Step {step.num}
                  </span>
                  <span className="text-[12px] text-white/20 font-['Space_Grotesk',sans-serif] tracking-wider">
                    {step.en}
                  </span>
                </div>

                <h3 className="font-['Noto_Sans_KR',sans-serif] text-4xl lg:text-5xl text-white tracking-tight mb-5">
                  {step.title}
                </h3>

                <p className="text-white/35 leading-relaxed text-[15px]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pb-12 px-12 lg:px-20">
          <div className="flex items-center gap-3">
            {steps.map((step, i) => (
              <div key={step.num} className="flex items-center gap-3">
                <div className="relative w-3 h-3">
                  <div className="absolute inset-0 rounded-full border border-white/10" />
                  <div
                    className="proc-progress-fill absolute inset-0 rounded-full will-change-transform"
                    style={{ backgroundColor: step.accent }}
                  />
                </div>
                {i < steps.length - 1 && (
                  <div className="w-16 h-px bg-white/5" />
                )}
              </div>
            ))}
            <span className="ml-4 text-[11px] text-white/15 font-['Space_Grotesk',sans-serif] tracking-wider">
              {steps.length} STEPS
            </span>
          </div>
        </div>
      </div>

      <div className="md:hidden py-20 px-6">
        <div className="proc-label-mobile flex items-center gap-4 mb-12">
          <div className="w-8 h-px bg-[#4F8FFF]" />
          <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
            Process
          </span>
        </div>

        <h2 className="proc-heading-mobile font-['Noto_Sans_KR',sans-serif] text-2xl text-white tracking-tight mb-10">
          4단계로 끝나는
          <br />
          <span className="text-white/30">인프라 전환</span>
        </h2>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="proc-mobile-card border border-white/[0.06] rounded-2xl p-6 relative overflow-hidden"
            >
              <span
                className="absolute top-3 right-4 font-['Space_Grotesk',sans-serif] text-[48px] leading-none tracking-tighter"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `1px ${step.accent}15`,
                }}
              >
                {step.num}
              </span>

              <div className="relative">
                <span
                  className="text-[10px] font-['Space_Grotesk',sans-serif] tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full border mb-3 inline-block"
                  style={{
                    color: step.accent,
                    borderColor: `${step.accent}30`,
                    backgroundColor: `${step.accent}08`,
                  }}
                >
                  Step {step.num}
                </span>
                <h3 className="font-['Noto_Sans_KR',sans-serif] text-lg text-white mb-1">
                  {step.title}
                </h3>
                <p className="text-[12px] text-white/20 font-['Space_Grotesk',sans-serif] tracking-wider mb-3">
                  {step.en}
                </p>
                <p className="text-sm text-white/30 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {i < steps.length - 1 && (
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
