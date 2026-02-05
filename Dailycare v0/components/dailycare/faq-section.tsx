import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "대학생이라 믿을 수 있나요? 갑자기 그만두거나 시간을 펑크내면 어쩌죠?",
    answer: "Dailycare의 데일리 파트너는 단순 알바생이 아니라 학과장 추천이나 엄격한 심사를 통과한 학생들입니다. 만일 학생의 소재로 무단 결근이 발생할 시 해당 이용금 전액 환불이 보장되며, 해당 학생은 영구 제명 등 강력한 패널티를 받게 됩니다.",
  },
  {
    question: "혹시 서비스 이용 도중 사고가 나면 책임지나요?",
    answer: "Dailycare는 활동 중 발생하는 대인/대물 사고에 대비해 배상책임보험에 가입되어 있습니다. 아울러 데일리 파트너는 유사 시 긴급상황 대처에 대한 교육 및 테스트가 진행되어 신속한 대처가 가능합니다.",
  },
  {
    question: "밥도 차려주고, 빨래나 청소도 해주시나요?",
    answer: "Dailycare는 가사도움 아닌 일상, 정서 지원에 초점이 맞춰져 있습니다. 식사 조리나 대청소는 지원하지 않고, 식사 시에 도움을 드리거나 간단한 뒷정리는 기쁜 마음으로 돕습니다.",
  },
  {
    question: "부모님이 거동이 많이 불편하신데 목욕이나 기저귀 교체도 되나요?",
    answer: "데일리 파트너는 법적으로 고강도 신체 수발, 침습적 의료 행위, 전문 가사 노동이 불가합니다. Dailycare는 어르신의 안전을 최우선으로 생각합니다. 전문적인 신체 수발이 필요한 경우, 사고 예방을 위해 해당 서비스 요청이 거부될 수 있음을 양해 부탁드립니다.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="bg-[#F9FAFB] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center lg:mb-16">
          <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
            자주 묻는 질문
          </span>
          <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#191F28] sm:text-4xl">
            궁금한 점이 있으신가요?
          </h2>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl border border-border bg-background px-6 shadow-sm"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#191F28] hover:no-underline sm:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[#4B5563]">
                <p className="leading-relaxed">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
