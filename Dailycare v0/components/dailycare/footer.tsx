import Link from "next/link"
import BrandLogo from "@/components/dailycare/brand-logo"

const footerLinks = {
  services: [
    { label: "서비스 소개", href: "/service" },
    { label: "신뢰와 안전", href: "/safety" },
    { label: "비용 및 환불", href: "/pricing" },
    { label: "매칭 신청", href: "/apply" },
  ],
  support: [
    { label: "자주 묻는 질문", href: "#faq" },
    { label: "이용 가이드", href: "#" },
    { label: "고객센터", href: "#" },
    { label: "파트너 지원", href: "#" },
  ],
  legal: [
    { label: "이용약관", href: "#" },
    { label: "개인정보처리방침", href: "#" },
    { label: "환불정책", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-1">
              <span className="-mt-1">
                <BrandLogo />
              </span>
              <span className="text-xl font-bold text-[#191F28]">Dailycare</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
              소중한 부모님을 위한
              <br />
              대학생 돌봄 매칭 서비스
            </p>
            <div className="mt-6 space-y-2 text-sm text-[#4B5563]">
              <p>고객센터: 1588-0000</p>
              <p>운영시간: 평일 09:00 - 18:00</p>
              <p>이메일: help@dailycare.kr</p>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h3 className="mb-4 font-semibold text-[#191F28]">서비스</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#4B5563] transition-colors hover:text-[#191F28]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold text-[#191F28]">고객지원</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#4B5563] transition-colors hover:text-[#191F28]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold text-[#191F28]">법적 고지</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#4B5563] transition-colors hover:text-[#191F28]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-[#4B5563]">
              © 2026 Dailycare. All rights reserved.
            </p>
            <p className="text-xs text-[#9CA3AF]">
              Dailycare는 의료 서비스가 아닌 일상 돌봄 매칭 플랫폼입니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
