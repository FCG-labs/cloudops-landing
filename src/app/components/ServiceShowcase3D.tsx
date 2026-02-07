import { useEffect, useRef } from "react";
import {
  Server,
  ShieldCheck,
  Activity,
  Headphones,
  Zap,
  Database,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const showcaseCards = [
  {
    icon: Database,
    title: "백업 & DR",
    subtitle: "Disaster Recovery",
    accent: "#38BDF8",
    stats: [
      { label: "RPO", value: "< 1h" },
      { label: "RTO", value: "< 4h" },
    ],
    bars: [95, 88, 72, 90, 85, 92, 78],
  },
  {
    icon: Zap,
    title: "비용 최적화",
    subtitle: "Cost Optimization",
    accent: "#A78BFA",
    stats: [
      { label: "절감율", value: "32%" },
      { label: "ROI", value: "4.2x" },
    ],
    bars: [60, 45, 78, 52, 40, 65, 55],
  },
  {
    icon: ShieldCheck,
    title: "보안 관제",
    subtitle: "Security",
    accent: "#34D399",
    stats: [
      { label: "위협 차단", value: "99.7%" },
      { label: "SOC", value: "24/7" },
    ],
    bars: [92, 96, 88, 94, 97, 91, 95],
  },
  {
    icon: Server,
    title: "인프라 구축",
    subtitle: "Infrastructure",
    accent: "#4F8FFF",
    stats: [
      { label: "가동률", value: "99.9%" },
      { label: "서버", value: "500+" },
    ],
    bars: [98, 95, 92, 97, 99, 94, 96],
  },
  {
    icon: Activity,
    title: "성능 모니터링",
    subtitle: "Monitoring",
    accent: "#FB7185",
    stats: [
      { label: "응답", value: "< 50ms" },
      { label: "알림", value: "실시간" },
    ],
    bars: [88, 92, 76, 95, 82, 90, 86],
  },
  {
    icon: Headphones,
    title: "기술 지원",
    subtitle: "Support",
    accent: "#FBBF24",
    stats: [
      { label: "초기대응", value: "< 5분" },
      { label: "만족도", value: "98%" },
    ],
    bars: [90, 85, 95, 80, 88, 92, 87],
  },
];

function DashboardCard({
  card,
}: {
  card: (typeof showcaseCards)[0];
}) {
  const Icon = card.icon;

  return (
    <div className="w-full h-full bg-[#0D0D1A]/90 backdrop-blur-sm border border-white/[0.08] rounded-2xl p-5 flex flex-col overflow-hidden relative">
      <div
        className="absolute top-0 left-4 right-4 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${card.accent}40, transparent)`,
        }}
      />

      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{
            backgroundColor: `${card.accent}12`,
            border: `1px solid ${card.accent}25`,
          }}
        >
          <Icon className="w-4 h-4" style={{ color: card.accent }} />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] text-white/80 truncate">{card.title}</p>
          <p className="text-[9px] text-white/20 font-['Space_Grotesk',sans-serif] tracking-wider uppercase">
            {card.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-5">
        {card.stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/[0.03] border border-white/[0.04] rounded-lg px-3 py-2.5"
          >
            <p className="text-[9px] text-white/20 mb-0.5">{stat.label}</p>
            <p
              className="font-['Space_Grotesk',sans-serif] text-[15px] tracking-tight"
              style={{ color: card.accent }}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex-1 flex items-end gap-[3px] min-h-[60px]">
        {card.bars.map((height, j) => (
          <div
            key={j}
            className="flex-1 rounded-t-sm transition-all"
            style={{
              height: `${height}%`,
              backgroundColor:
                j === card.bars.length - 1
                  ? `${card.accent}80`
                  : `${card.accent}18`,
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: card.accent }}
          />
          <span className="text-[9px] text-white/25 font-['Space_Grotesk',sans-serif]">
            Live
          </span>
        </div>
        <span className="text-[9px] text-white/15 font-['Space_Grotesk',sans-serif]">
          Updated now
        </span>
      </div>
    </div>
  );
}

export function ServiceShowcase3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const cards =
        cardsWrapRef.current?.querySelectorAll<HTMLElement>(".sc-card");
      if (!cards || cards.length === 0) return;

      const count = cards.length;
      const centerIdx = (count - 1) / 2;

      cards.forEach((card, i) => {
        const offset = i - centerIdx;
        gsap.set(card, {
          x: offset * 8,
          y: offset * -2,
          rotateY: offset * -2,
          rotateX: 0,
          z: -Math.abs(offset) * 15,
          opacity: i === Math.round(centerIdx) ? 1 : 0.15,
          scale: 1 - Math.abs(offset) * 0.02,
        });
      });

      gsap.set(".sc-heading", { opacity: 0, y: 60 });
      gsap.set(".sc-sub", { opacity: 0, y: 30 });
      gsap.set(".sc-glow", { opacity: 0, scale: 0.5 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      tl.to(".sc-glow", { opacity: 1, scale: 1, duration: 0.3 }, 0);
      tl.to(".sc-heading", { opacity: 1, y: 0, duration: 0.4 }, 0);
      tl.to(
        ".sc-sub",
        { opacity: 1, y: 0, duration: 0.3 },
        0.15
      );

      tl.to(
        cards[Math.round(centerIdx)],
        {
          scale: 1.02,
          rotateY: -5,
          duration: 0.3,
        },
        0.2
      );

      tl.addLabel("fan", 0.6);

      cards.forEach((card, i) => {
        const offset = i - centerIdx;
        tl.to(
          card,
          {
            x: offset * 230,
            rotateY: offset * -14,
            z: -Math.abs(offset) * 130,
            opacity: 1,
            scale: 1,
            y: Math.abs(offset) * 15,
            duration: 1.2,
            ease: "power2.inOut",
          },
          "fan"
        );
      });

      tl.to({}, { duration: 0.6 });

      tl.to(
        ".sc-glow",
        {
          scale: 1.3,
          opacity: 0.8,
          duration: 0.5,
        },
        ">"
      );

      tl.addLabel("exit");
      tl.to(
        ".sc-heading",
        { opacity: 0, y: -50, duration: 0.4 },
        "exit"
      );
      tl.to(".sc-sub", { opacity: 0, y: -30, duration: 0.3 }, "exit");
      tl.to(
        ".sc-glow",
        { opacity: 0, scale: 0.3, duration: 0.5 },
        "exit"
      );

      cards.forEach((card) => {
        tl.to(
          card,
          {
            y: -120,
            opacity: 0,
            scale: 0.9,
            duration: 0.5,
          },
          "exit"
        );
      });
    });

    mm.add("(max-width: 767px)", () => {
      gsap.from(".sc-heading", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      const mobileCards =
        sectionRef.current?.querySelectorAll<HTMLElement>(".sc-mobile-card");
      mobileCards?.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%" },
          delay: i * 0.08,
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0F] md:h-screen overflow-hidden"
    >
      <div className="sc-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#4F8FFF]/8 rounded-full blur-[150px] pointer-events-none will-change-transform" />

      <div className="hidden md:flex flex-col items-center justify-start h-full pt-[10vh]">
        <div className="relative z-10 text-center mb-12">
          <h2 className="sc-heading font-['Noto_Sans_KR',sans-serif] text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            엔터프라이즈급 서비스를
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8FFF] to-[#8BB8FF]">
              하나의 파트너에서.
            </span>
          </h2>
          <p className="sc-sub text-white/30 mt-4 text-sm">
            6가지 핵심 서비스로 인프라의 모든 것을 책임집니다
          </p>
        </div>

        <div
          ref={cardsWrapRef}
          className="relative flex-1 w-full"
          style={{
            perspective: "1400px",
            perspectiveOrigin: "50% 35%",
          }}
        >
          <div
            className="absolute top-[35%] left-1/2"
            style={{ transformStyle: "preserve-3d" }}
          >
            {showcaseCards.map((card, i) => (
              <div
                key={card.title}
                className="sc-card absolute will-change-transform"
                style={{
                  width: "240px",
                  height: "340px",
                  left: "-120px",
                  top: "-170px",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                <DashboardCard card={card} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="md:hidden px-6 py-20">
        <h2 className="sc-heading font-['Noto_Sans_KR',sans-serif] text-2xl text-white tracking-tight leading-tight mb-3 text-center">
          엔터프라이즈급 서비스를
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F8FFF] to-[#8BB8FF]">
            하나의 파트너에서.
          </span>
        </h2>
        <p className="text-white/30 text-sm text-center mb-10">
          6가지 핵심 서비스로 인프라의 모든 것을 책임집니다
        </p>

        <div className="grid grid-cols-2 gap-3">
          {showcaseCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="sc-mobile-card bg-white/[0.03] border border-white/[0.06] rounded-xl p-4"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                  style={{
                    backgroundColor: `${card.accent}12`,
                    border: `1px solid ${card.accent}25`,
                  }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: card.accent }}
                  />
                </div>
                <p className="text-sm text-white/80">{card.title}</p>
                <p className="text-[9px] text-white/20 font-['Space_Grotesk',sans-serif] tracking-wider">
                  {card.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
