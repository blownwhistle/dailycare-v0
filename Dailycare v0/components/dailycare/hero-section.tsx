import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <div className="max-w-xl">
            <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
              홈 · 케어
            </span>
            <h1 className="text-balance text-4xl font-extrabold leading-tight text-[#191F28] sm:text-5xl lg:text-6xl">
              소중한 우리 부모님,
              <br />
              아무에게나 맡길 수 없으니까
            </h1>
            <p className="mt-6 text-lg text-[#4B5563] lg:text-xl">
              Dailycare는 <span className="font-bold text-[#FFD02E]">검증된 사회복지 전공자</span>와 함께합니다.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button 
                size="lg"
                className="bg-[#FFD02E] px-8 py-6 text-lg font-semibold text-[#191F28] hover:bg-[#FFD02E]/90"
              >
                지금 매칭 시작하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 overflow-hidden rounded-full border-2 border-background bg-muted"
                  >
                    <img
                      src={`https://source.unsplash.com/random/100x100/?portrait,korean,person&sig=${i}`}
                      alt="사용자"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-sm text-[#4B5563]">
                <span className="font-bold text-[#191F28]">1,200+</span> 가정이 선택했습니다
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-2xl">
              <img
                src="https://source.unsplash.com/random/1600x1200/?grandmother,happy,home,korean"
                alt="행복한 어르신과 대학생 돌봄이"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-background p-4 shadow-lg sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD02E]/20">
                  <svg className="h-6 w-6 text-[#FFD02E]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#4B5563]">검증된 파트너</p>
                  <p className="text-lg font-bold text-[#191F28]">6단계 심사 완료</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
