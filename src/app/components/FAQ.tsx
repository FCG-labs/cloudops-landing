import { useState, useEffect, useRef } from "react";
import { Plus, Minus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "도입까지 얼마나 걸리나요?",
    a: "인프라 진단 1~2주, 이관 및 안정화 2~4주 정도 소요됩니다. 기업 환경에 따라 유동적이며, 사전 미팅에서 정확한 일정을 안내드립니다.",
  },
  {
    q: "온프레미스에서 클라우드 전환이 가능한가요?",
    a: "네. 현재 인프라를 분석한 후 단계적 마이그레이션 전략을 수립합니다. 서비스 중단 없이 전환하는 것을 원칙으로 합니다.",
  },
  {
    q: "장애 발생 시 대응 프로세스는?",
    a: "이상 감지 즉시 알림 발생, 전담 엔지니어가 5분 이내 초기 대응을 시작합니다. 장애 등급별 에스컬레이션 후 복구 보고서를 제공합니다.",
  },
  {
    q: "최소 계약 기간은?",
    a: "3개월 최소 계약, 이후 월 단위 연장입니다. 해지 시 1개월 전 통보 필요하며, 데이터 이관 지원도 무료입니다.",
  },
  {
    q: "보안 감사 대응이 되나요?",
    a: "ISO 27001 인증을 보유하고 있어 보안 감사에 필요한 자료와 로그를 체계적으로 관리합니다. 금융, 의료 등 규제 산업 컴플라이언스도 지원합니다.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-label", {
        opacity: 0,
        x: -40,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".faq-heading", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

      const items = sectionRef.current?.querySelectorAll(".faq-item");
      items?.forEach((item, i) => {
        gsap.from(item, {
          opacity: 0,
          y: 25,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          },
          delay: i * 0.06,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggle = (i: number) => {
    const isOpen = openIdx === i;

    if (!isOpen) {
      setOpenIdx(i);
      requestAnimationFrame(() => {
        const el = answerRefs.current[i];
        if (el) {
          gsap.fromTo(
            el,
            { height: 0, opacity: 0 },
            { height: "auto", opacity: 1, duration: 0.4, ease: "power2.out" }
          );
        }
      });
    } else {
      const el = answerRefs.current[i];
      if (el) {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => setOpenIdx(null),
        });
      } else {
        setOpenIdx(null);
      }
    }
  };

  return (
    <section ref={sectionRef} className="bg-[#0A0A0F] py-28 px-6" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="faq-label flex items-center gap-4 mb-16">
          <div className="w-8 h-px bg-[#4F8FFF]" />
          <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
            FAQ
          </span>
        </div>

        <h2 className="faq-heading font-['Noto_Sans_KR',sans-serif] text-3xl text-white tracking-tight mb-14">
          자주 묻는 질문
        </h2>

        <div className="space-y-0">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} className="faq-item border-b border-white/5">
                <button
                  onClick={() => handleToggle(i)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span
                    className={`text-sm transition-colors ${
                      isOpen
                        ? "text-white"
                        : "text-white/40 group-hover:text-white/60"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 shrink-0 ml-4 border rounded-full flex items-center justify-center transition-all ${
                      isOpen
                        ? "border-[#4F8FFF]/30 bg-[#4F8FFF]/10"
                        : "border-white/10"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3 h-3 text-[#4F8FFF]" />
                    ) : (
                      <Plus className="w-3 h-3 text-white/20" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div
                    ref={(el) => { answerRefs.current[i] = el; }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pr-12">
                      <p className="text-sm text-white/30 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
