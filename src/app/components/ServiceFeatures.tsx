import { useState, useEffect, useRef } from "react";
import {
  Server,
  ShieldCheck,
  Activity,
  Headphones,
  Zap,
  Database,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "infra",
    icon: Server,
    title: "인프라 구축",
    subtitle: "Infrastructure",
    description:
      "AWS, GCP 기반 멀티 클라우드 아키텍처 설계. Auto Scaling, Load Balancing, Multi-AZ 이중화 구성으로 어떤 트래픽에도 끄떡없는 인프라를 만듭니다.",
    tags: ["Auto Scaling", "Multi-AZ", "IaC"],
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "보안 관제",
    subtitle: "Security",
    description:
      "24시간 SOC 운영. WAF, IDS/IPS, 취약점 진단, 침해사고 대응까지. ISO 27001 기반의 체계적 보안 관리 프로세스를 적용합니다.",
    tags: ["SOC 24/7", "WAF", "침입탐지"],
  },
  {
    id: "monitoring",
    icon: Activity,
    title: "성능 모니터링",
    subtitle: "Monitoring",
    description:
      "서버, 네트워크, 애플리케이션 전 구간 실시간 감시. 이상 징후를 사전에 감지하고, 커스텀 대시보드와 주간 리포트를 제공합니다.",
    tags: ["APM", "실시간 알림", "리포트"],
  },
  {
    id: "support",
    icon: Headphones,
    title: "기술 지원",
    subtitle: "Support",
    description:
      "전담 엔지니어 배정. 장애 대응 5분 이내 초기 대응을 보장하며, 정기 점검과 기술 컨설팅을 병행합니다.",
    tags: ["전담 배정", "SLA 보장", "컨설팅"],
  },
  {
    id: "cost",
    icon: Zap,
    title: "비용 최적화",
    subtitle: "Cost Optimization",
    description:
      "리소스 사용 패턴을 분석하여 평균 30% 이상 클라우드 비용을 절감합니다. RI, Spot 인스턴스 전략 수립을 지원합니다.",
    tags: ["비용 분석", "RI 전략", "절감 리포트"],
  },
  {
    id: "backup",
    icon: Database,
    title: "백업 & DR",
    subtitle: "Disaster Recovery",
    description:
      "자동화된 멀티 리전 백업과 재해복구 시스템. RPO/RTO 목표에 맞춤 DR 전략을 설계하고 정기 훈련을 진행합니다.",
    tags: ["멀티 리전", "자동 백업", "DR 훈련"],
  },
];

export function ServiceFeatures() {
  const [activeId, setActiveId] = useState("infra");
  const active = services.find((s) => s.id === activeId)!;
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".svc-label", {
        opacity: 0,
        x: -40,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".svc-heading", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".svc-list-item", {
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".svc-list",
          start: "top 75%",
        },
      });

      gsap.from(".svc-detail", {
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".svc-detail",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (detailRef.current) {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0.5, y: 15 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [activeId]);

  return (
    <section ref={sectionRef} className="bg-[#0A0A0F] py-28 px-6" id="services">
      <div className="max-w-6xl mx-auto">
        <div className="svc-label flex items-center gap-4 mb-16">
          <div className="w-8 h-px bg-[#4F8FFF]" />
          <span className="text-[12px] tracking-[0.2em] text-[#4F8FFF] uppercase font-['Space_Grotesk',sans-serif]">
            Services
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <h2 className="svc-heading font-['Noto_Sans_KR',sans-serif] text-3xl md:text-4xl text-white tracking-tight leading-tight mb-12">
              기업이 필요로 하는
              <br />
              <span className="text-white/30">모든 인프라 서비스</span>
            </h2>

            <div className="svc-list space-y-1">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveId(service.id)}
                  className={`svc-list-item w-full text-left px-5 py-4 rounded-xl flex items-center justify-between group transition-all duration-300 ${
                    activeId === service.id
                      ? "bg-white/5"
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <service.icon
                      className={`w-5 h-5 transition-colors ${
                        activeId === service.id
                          ? "text-[#4F8FFF]"
                          : "text-white/20"
                      }`}
                    />
                    <div>
                      <p
                        className={`transition-colors ${
                          activeId === service.id
                            ? "text-white"
                            : "text-white/40"
                        }`}
                      >
                        {service.title}
                      </p>
                      <p className="text-[11px] text-white/20 font-['Space_Grotesk',sans-serif] tracking-wider">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-all ${
                      activeId === service.id
                        ? "text-[#4F8FFF] opacity-100"
                        : "text-white/10 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex items-center">
            <div
              ref={detailRef}
              className="svc-detail w-full bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.06] rounded-3xl p-10 md:p-12"
            >
              <div className="w-14 h-14 bg-[#4F8FFF]/10 border border-[#4F8FFF]/20 rounded-2xl flex items-center justify-center mb-8">
                <active.icon className="w-7 h-7 text-[#4F8FFF]" />
              </div>

              <p className="text-[11px] text-[#4F8FFF]/60 font-['Space_Grotesk',sans-serif] tracking-[0.2em] uppercase mb-3">
                {active.subtitle}
              </p>
              <h3 className="font-['Noto_Sans_KR',sans-serif] text-2xl text-white tracking-tight mb-4">
                {active.title}
              </h3>
              <p className="text-white/40 leading-relaxed mb-8">
                {active.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[12px] text-white/30 border border-white/10 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#4F8FFF]/5 rounded-full blur-[80px] pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
