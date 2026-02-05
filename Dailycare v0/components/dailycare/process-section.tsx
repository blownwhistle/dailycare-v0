import { 
  GraduationCap, 
  FileCheck, 
  Users, 
  BookOpen, 
  ClipboardCheck, 
  BadgeCheck,
  ShieldCheck
} from "lucide-react"

const steps = [
  {
    step: 1,
    icon: GraduationCap,
    title: "전공 확인",
    description: "사회복지학과 재학/졸업 확인",
  },
  {
    step: 2,
    icon: FileCheck,
    title: "서류 심사",
    description: "학과장 추천서 및 이력서 검토",
  },
  {
    step: 3,
    icon: Users,
    title: "심층 면접",
    description: "인성 및 적합성 평가",
  },
  {
    step: 4,
    icon: BookOpen,
    title: "교육 이수",
    description: "노인심리, 응급처치 교육",
  },
  {
    step: 5,
    icon: ClipboardCheck,
    title: "시뮬레이션",
    description: "실전 상황 대응 테스트",
  },
  {
    step: 6,
    icon: BadgeCheck,
    title: "최종 인증",
    description: "데일리 파트너 자격 부여",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
            엄선된 파트너만 근무할 수 있어요
          </span>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#191F28] sm:text-4xl lg:text-5xl">
            깐깐한 6단계 검증 시스템
          </h2>
        </div>

        {/* Process Steps */}
        <div className="mt-12 lg:mt-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {steps.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connector Line (hidden on mobile and last item) */}
                {index < steps.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden h-0.5 w-4 -translate-y-1/2 translate-x-full bg-[#FFD02E]/30 xl:block" />
                )}
                
                <div className="flex h-full flex-col items-center rounded-2xl bg-[#F9FAFB] p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFD02E]">
                    <item.icon className="h-8 w-8 text-[#191F28]" />
                  </div>
                  <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#191F28]">
                    <span className="text-sm font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="mb-1 font-bold text-[#191F28]">{item.title}</h3>
                  <p className="text-sm text-[#4B5563]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Badge */}
        <div className="mt-12 flex justify-center lg:mt-16">
          <div className="inline-flex items-center gap-4 rounded-2xl bg-[#191F28] px-8 py-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFD02E]">
              <ShieldCheck className="h-7 w-7 text-[#191F28]" />
            </div>
            <div className="text-left">
              <p className="text-sm text-[#9CA3AF]">Dailycare 보장</p>
              <p className="text-xl font-bold text-white">파트너 무단결근 시 100% 환불</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
