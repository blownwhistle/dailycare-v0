import { 
  MessageCircle, 
  Footprints, 
  UtensilsCrossed, 
  Sparkles, 
  ShieldCheck, 
  Pill, 
  Building2, 
  Palette,
  Info
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const features = [
  {
    icon: MessageCircle,
    title: "말벗 · 대화",
    description: "일상 이야기부터 고민 상담까지 따뜻한 대화를 나눕니다",
  },
  {
    icon: Footprints,
    title: "산책 동행",
    description: "근처 공원이나 마트까지 안전하게 함께 걸어요",
  },
  {
    icon: UtensilsCrossed,
    title: "식사 보조",
    description: "식사 시간에 함께하며 즐거운 식사를 돕습니다",
  },
  {
    icon: Sparkles,
    title: "간단한 정리",
    description: "가벼운 뒷정리와 정돈을 도와드려요",
  },
  {
    icon: ShieldCheck,
    title: "안부 확인",
    description: "정기적인 방문으로 안전을 확인합니다",
  },
  {
    icon: Pill,
    title: "복약 알림",
    description: "약 드실 시간을 챙겨드리고 확인해요",
  },
  {
    icon: Building2,
    title: "병원 동행",
    description: "진료 예약부터 병원 이동까지 함께합니다",
  },
  {
    icon: Palette,
    title: "취미 활동",
    description: "그림, 음악 감상 등 즐거운 활동을 함께해요",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-[#F9FAFB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
            어떤 서비스를 제공하나요?
          </span>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#191F28] sm:text-4xl lg:text-5xl">
            일상의 활력을 채우는
            <br />
            8가지 맞춤 돌봄
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl bg-background p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFD02E]/20 transition-colors group-hover:bg-[#FFD02E]/30">
                <feature.icon className="h-7 w-7 text-[#FFD02E]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-[#191F28]">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-[#4B5563]">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Tooltip Notice */}
        <div className="mt-10 flex items-start justify-center gap-2 lg:mt-14">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-[#4B5563] transition-colors hover:bg-muted/80">
                  <Info className="h-4 w-4" />
                  <span>서비스 범위 안내</span>
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs p-4">
                <p className="text-sm leading-relaxed">
                  Dailycare는 &apos;정서 지원&apos;과 &apos;일상 활력&apos;에 집중합니다. 
                  전문 영역(목욕, 배설 케어 등)은 자격증 소지자를 이용해 주세요.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </section>
  )
}
