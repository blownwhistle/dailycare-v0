import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section id="matching" className="bg-[#191F28] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
            지금 시작하세요
          </span>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            부모님께 따뜻한 일상을
            <br />
            선물해 드리세요
          </h2>
          <p className="mt-6 max-w-xl text-lg text-[#9CA3AF]">
            무료 상담을 통해 부모님께 딱 맞는 대학생 파트너를 찾아드립니다.
            첫 이용 시 만족하지 않으시면 100% 환불해 드려요.
          </p>
          
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button 
              size="lg"
              className="bg-[#FFD02E] px-8 py-6 text-lg font-semibold text-[#191F28] hover:bg-[#FFD02E]/90"
            >
              무료 매칭 상담받기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-[#4B5563] bg-transparent px-8 py-6 text-lg font-semibold text-white hover:bg-[#4B5563]/20 hover:text-white"
            >
              <Phone className="mr-2 h-5 w-5" />
              전화 문의하기
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-[#9CA3AF]">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-[#FFD02E]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">배상책임보험 가입</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-[#FFD02E]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">첫 이용 불만족 시 100% 환불</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-[#FFD02E]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">6단계 파트너 검증</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
