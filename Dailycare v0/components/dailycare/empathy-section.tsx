export function EmpathySection() {
  return (
    <section className="bg-[#F9FAFB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-lg">
              <img
                src="https://source.unsplash.com/random/1600x1200/?lonely,elderly,window,korean"
                alt="창가에서 바라보는 어르신"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 max-w-xl lg:order-2">
            <span className="mb-2 inline-block text-lg font-bold text-[#FFD02E]">
              공감과 위로
            </span>
            <h2 className="text-balance text-3xl font-extrabold leading-tight text-[#191F28] sm:text-4xl lg:text-5xl">
              부모님은 괜찮다고 하시지만
              <br />
              늘 걱정되시죠?
            </h2>
            <div className="mt-8 space-y-6">
              <p className="text-lg leading-relaxed text-[#4B5563]">
                &ldquo;요양보호사는 너무 부담이 되고...&rdquo;
              </p>
              <p className="text-lg leading-relaxed text-[#4B5563]">
                &ldquo;그냥 가끔 얘기 나눌 사람만 있으면 좋겠는데...&rdquo;
              </p>
              <p className="text-lg leading-relaxed text-[#4B5563]">
                &ldquo;혼자 병원 가시는 것도 걱정이고...&rdquo;
              </p>
              <div className="pt-4">
                <p className="text-xl font-semibold text-[#191F28]">
                  그 마음에 Dailycare가 응답합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
