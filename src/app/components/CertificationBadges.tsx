import { useEffect, useRef } from "react";
import { Shield, Award, GraduationCap, Cloud } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const certs = [
  { icon: Shield, label: "ISO 27001", sub: "정보보안" },
  { icon: Award, label: "ISO 9001", sub: "품질경영" },
  { icon: GraduationCap, label: "상위권 대학 출신", sub: "검증된 인력" },
  { icon: Cloud, label: "AWS Certified", sub: "공인 전문가" },
];

export function CertificationBadges() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const label = sectionRef.current?.querySelector(".cert-label");
      const items = sectionRef.current?.querySelectorAll(".cert-item");

      gsap.from(label!, {
        opacity: 0,
        x: -30,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      gsap.from(items!, {
        opacity: 0,
        y: 20,
        x: -20,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0A0A0F] border-y border-white/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
          <p className="cert-label text-[12px] text-white/20 tracking-wider uppercase font-['Space_Grotesk',sans-serif] shrink-0">
            Trusted by
          </p>
          <div className="grid grid-cols-2 md:flex md:items-center gap-6 md:gap-12 w-full md:justify-between">
            {certs.map((cert) => (
              <div
                key={cert.label}
                className="cert-item flex items-center gap-3 group"
              >
                <div className="w-10 h-10 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#4F8FFF]/30 group-hover:bg-[#4F8FFF]/5 transition-all">
                  <cert.icon className="w-5 h-5 text-white/20 group-hover:text-[#4F8FFF] transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-white/60 group-hover:text-white transition-colors">
                    {cert.label}
                  </p>
                  <p className="text-[11px] text-white/20">{cert.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
