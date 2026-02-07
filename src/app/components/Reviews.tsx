import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    text: "서버 장애로 밤잠을 설치던 날들이 사라졌습니다. 24시간 모니터링 덕분에 서비스 안정성이 체감될 정도로 올라갔어요.",
    name: "김태영",
    role: "CTO · 핀테크 스타트업",
    metric: "장애 대응 시간 83% 단축",
  },
  {
    text: "클라우드 마이그레이션 맡겼는데, 비용 30% 절감에 성능은 더 좋아졌습니다. 전문 인력의 차이를 느꼈어요.",
    name: "박소연",
    role: "IT 팀장 · 중견 제조기업",
    metric: "클라우드 비용 30% 절감",
  },
  {
    text: "블프 트래픽 폭증에도 끔떡없었습니다. 오토스케일링 설정이 완벽했어요. 매출 200% 성장의 숨은 공신입니다.",
    name: "이준혁",
    role: "대표 · 이커머스 플랫폼",
    metric: "트래픽 10x 대응 성공",
  },
];

export function Reviews() {
  const [idx, setIdx] = useState(0);
  const review = reviews[idx];
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const panels =
          pinContainerRef.current?.querySelectorAll<HTMLElement>(
            ".rev-panel"
          );
        if (!panels) return;

        panels.forEach((panel, i) => {
          if (i === 0) {
            gsap.set(panel, { opacity: 1, y: 0 });
          } else {
            gsap.set(panel, { opacity: 0, y: 40 });
          }
        });

        gsap.from(".rev-label-d", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=250%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.from(".rev-quote-icon", {
          opacity: 0,
          scale: 0.5,
          duration: 0.3,
        });

        for (let i = 0; i < reviews.length - 1; i++) {
          tl.to({}, { duration: 0.5 });

          tl.to(panels[i], {
            opacity: 0,
            y: -40,
            duration: 0.4,
          });

          tl.to(panels[i + 1], {
            opacity: 1,
            y: 0,
            duration: 0.5,
          });
        }

        tl.to({}, { duration: 0.4 });
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add("(max-width: 767px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".rev-label-m", {
          opacity: 0,
          x: -40,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        });

        gsap.from(".rev-content-m", {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (quoteRef.current) {
      const els = quoteRef.current.querySelectorAll(".rev-animate");
      gsap.fromTo(
        els,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    }
  }, [idx]);

  return (
    <section ref={sectionRef} className="bg-[#0A0A0F] overflow-hidden">
      <div
        ref={pinContainerRef}
        className="hidden md:flex flex-col h-screen"
      >
        <div className="pt-16 px-12 lg:px-20">
          <div className="rev-label-d flex items-center gap-4">
            <div className="w-8 h-px bg-[#4F8FFF]" />
            <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
              Testimonials
            </span>
          </div>
        </div>

        <div className="flex-1 relative flex items-center px-12 lg:px-20">
          <div className="rev-quote-icon absolute top-[15%] right-20 opacity-[0.03]">
            <Quote className="w-48 h-48 text-[#4F8FFF]" />
          </div>

          {reviews.map((rev, i) => (
            <div
              key={i}
              className="rev-panel absolute inset-x-12 lg:inset-x-20 will-change-transform"
            >
              <div className="max-w-3xl">
                <p className="font-['Noto_Sans_KR',sans-serif] text-2xl lg:text-3xl text-white/80 leading-relaxed mb-10">
                  &ldquo;{rev.text}&rdquo;
                </p>

                <div className="inline-flex items-center gap-2 bg-[#4F8FFF]/10 border border-[#4F8FFF]/20 rounded-full px-4 py-1.5 mb-8">
                  <span className="w-1.5 h-1.5 bg-[#4F8FFF] rounded-full" />
                  <span className="text-[12px] text-[#4F8FFF]/80 font-['Space_Grotesk',sans-serif]">
                    {rev.metric}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm text-white/40">
                    {rev.name[0]}
                  </div>
                  <div>
                    <p className="text-sm text-white/70">{rev.name}</p>
                    <p className="text-[12px] text-white/20">{rev.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pb-12 px-12 lg:px-20">
          <div className="flex items-center gap-6">
            {reviews.map((_, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="w-8 h-0.5 bg-white/10 relative overflow-hidden rounded-full">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#4F8FFF] rounded-full"
                    style={{ width: "100%", opacity: 0.5 }}
                  />
                </div>
              </div>
            ))}
            <span className="text-[11px] text-white/15 font-['Space_Grotesk',sans-serif] tracking-wider">
              {reviews.length} REVIEWS
            </span>
          </div>
        </div>
      </div>

      <div className="md:hidden py-20 px-6">
        <div className="rev-label-m flex items-center gap-4 mb-16">
          <div className="w-8 h-px bg-[#4F8FFF]" />
          <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
            Testimonials
          </span>
        </div>

        <div ref={quoteRef} className="rev-content-m min-h-[240px]">
          <p className="rev-animate font-['Noto_Sans_KR',sans-serif] text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
            &ldquo;{review.text}&rdquo;
          </p>

          <div className="rev-animate inline-flex items-center gap-2 bg-[#4F8FFF]/10 border border-[#4F8FFF]/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 bg-[#4F8FFF] rounded-full" />
            <span className="text-[12px] text-[#4F8FFF]/80 font-['Space_Grotesk',sans-serif]">
              {review.metric}
            </span>
          </div>

          <div className="rev-animate flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm text-white/40">
                {review.name[0]}
              </div>
              <div>
                <p className="text-sm text-white/70">{review.name}</p>
                <p className="text-[12px] text-white/20">{review.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[12px] text-white/20 font-['Space_Grotesk',sans-serif] mr-2">
                {String(idx + 1).padStart(2, "0")} /{" "}
                {String(reviews.length).padStart(2, "0")}
              </span>
              <button
                onClick={() =>
                  setIdx((idx - 1 + reviews.length) % reviews.length)
                }
                className="w-9 h-9 border border-white/10 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:border-white/20 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIdx((idx + 1) % reviews.length)}
                className="w-9 h-9 border border-white/10 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:border-white/20 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
