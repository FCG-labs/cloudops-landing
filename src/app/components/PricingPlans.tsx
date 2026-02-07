import { useEffect, useRef } from "react";
import { Check, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Basic",
    target: "스타트업",
    price: "150만",
    period: "/월",
    features: ["서버 5대", "기본 모니터링", "이메일 지원", "일 1회 백업"],
    highlighted: false,
  },
  {
    name: "Pro",
    target: "성장기 기업",
    price: "350만",
    period: "/월",
    features: [
      "서버 20대",
      "APM + 모니터링",
      "24/7 전화 지원",
      "일 3회 백업",
      "보안 관제",
      "전담 엔지니어",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    target: "대규모 조직",
    price: "별도 협의",
    period: "",
    features: [
      "무제한 서버",
      "풀스택 모니터링",
      "전담팀 운영",
      "실시간 백업 + DR",
      "프리미엄 보안",
      "SLA 99.99%",
    ],
    highlighted: false,
  },
];

export function PricingPlans() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".price-label", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        });

        gsap.from(".price-header > *", {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        });

        const cards =
          sectionRef.current?.querySelectorAll<HTMLElement>(".price-card");
        if (cards) {
          cards.forEach((card, i) => {
            gsap.fromTo(
              card,
              {
                opacity: 0,
                y: 100,
                rotateX: 12,
                scale: 0.88,
                transformPerspective: 1000,
                transformOrigin: "bottom center",
              },
              {
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  end: "top 55%",
                  scrub: 1,
                },
              }
            );
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add("(max-width: 767px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".price-label", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        });

        const cards =
          sectionRef.current?.querySelectorAll<HTMLElement>(".price-card");
        cards?.forEach((card, i) => {
          gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
            delay: i * 0.1,
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0A0A0F] py-28 px-6" id="pricing">
      <div className="max-w-5xl mx-auto">
        <div className="price-label flex items-center gap-4 mb-16">
          <div className="w-8 h-px bg-[#4F8FFF]" />
          <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
            Pricing
          </span>
        </div>

        <div className="price-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="font-['Noto_Sans_KR',sans-serif] text-3xl md:text-4xl text-white tracking-tight">
            심플한 요금,
            <br />
            <span className="text-white/30">투명한 청구</span>
          </h2>
          <p className="text-sm text-white/30 max-w-xs">
            숨겨진 비용 없이, 사용하는 만큼만 투명하게 청구합니다.
          </p>
        </div>

        <div
          className="grid md:grid-cols-3 gap-4"
          style={{ perspective: "1200px" }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`price-card relative rounded-2xl p-8 flex flex-col transition-all duration-300 will-change-transform ${
                plan.highlighted
                  ? "bg-gradient-to-b from-[#4F8FFF]/10 to-transparent border border-[#4F8FFF]/20"
                  : "bg-white/[0.02] border border-white/[0.06] hover:border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-[#4F8FFF] to-transparent" />
              )}

              <div className="mb-8">
                <p className="font-['Space_Grotesk',sans-serif] text-sm text-white/60 mb-1">
                  {plan.name}
                </p>
                <p className="text-[11px] text-white/20">{plan.target}</p>
              </div>

              <div className="mb-8">
                <span className="font-['Space_Grotesk',sans-serif] text-3xl text-white tracking-tight">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-white/20">{plan.period}</span>
                )}
              </div>

              <div className="h-px bg-white/5 mb-8" />

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check className="w-3.5 h-3.5 text-[#4F8FFF]/60 shrink-0" />
                    <span className="text-sm text-white/40">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-all ${
                  plan.highlighted
                    ? "bg-[#4F8FFF] text-white hover:bg-[#3D7AE8]"
                    : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                시작하기
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
