import { Check, X } from "lucide-react"

const comparisonData = [
  {
    category: "비용",
    existing: "시간당 3-4만원",
    dailycare: "시간당 1.5만원",
    highlight: true,
  },
  {
    category: "전문성",
    existing: "의료 전문 인력",
    dailycare: "사회복지 전공 대학생",
    highlight: false,
  },
  {
    category: "서비스 범위",
    existing: "의료적 케어 중심",
    dailycare: "일상 동행 · 정서 지원",
    highlight: false,
  },
  {
    category: "부담감",
    existing: "전문적이라 무겁게 느껴짐",
    dailycare: "손주처럼 편안한 동행",
    highlight: false,
  },
]

export function SolutionSection() {
  return (
    <section id="service" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
            Dailycare, 이렇게 달라요
          </span>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#191F28] sm:text-4xl lg:text-5xl">
            요양보호사까진 필요없으니까.
            <br />
            부담은 반으로, 전문성은 그대로.
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 lg:mt-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-3 border-b border-border bg-muted/50">
              <div className="p-4 sm:p-6">
                <span className="text-sm font-medium text-[#4B5563]">비교 항목</span>
              </div>
              <div className="border-l border-border p-4 sm:p-6">
                <span className="text-sm font-medium text-[#4B5563]">기존 서비스</span>
              </div>
              <div className="border-l border-border bg-[#FFD02E]/10 p-4 sm:p-6">
                <span className="text-sm font-bold text-[#191F28]">Dailycare</span>
              </div>
            </div>

            {/* Table Body */}
            {comparisonData.map((row, index) => (
              <div
                key={row.category}
                className={`grid grid-cols-3 ${
                  index !== comparisonData.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center p-4 sm:p-6">
                  <span className="font-medium text-[#191F28]">{row.category}</span>
                </div>
                <div className="flex items-center border-l border-border p-4 sm:p-6">
                  <div className="flex items-center gap-2">
                    <X className="h-4 w-4 flex-shrink-0 text-[#9CA3AF]" />
                    <span className="text-sm text-[#4B5563]">{row.existing}</span>
                  </div>
                </div>
                <div className="flex items-center border-l border-border bg-[#FFD02E]/10 p-4 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 flex-shrink-0 text-[#FFD02E]" />
                    <span className={`text-sm ${row.highlight ? "font-bold text-[#191F28]" : "text-[#191F28]"}`}>
                      {row.dailycare}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cost Highlight */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 rounded-xl bg-[#FFD02E]/10 p-6 lg:mt-12">
          <div className="text-center">
            <p className="text-sm text-[#4B5563]">기존 서비스 평균</p>
            <p className="text-2xl font-bold text-[#9CA3AF] line-through">35,000원/시간</p>
          </div>
          <div className="text-4xl text-[#4B5563]">→</div>
          <div className="text-center">
            <p className="text-sm font-medium text-[#FFD02E]">Dailycare</p>
            <p className="text-3xl font-extrabold text-[#191F28]">15,000원/시간</p>
          </div>
          <div className="rounded-full bg-[#FFD02E] px-4 py-2">
            <span className="font-bold text-[#191F28]">50% 이상 절감</span>
          </div>
        </div>
      </div>
    </section>
  )
}
