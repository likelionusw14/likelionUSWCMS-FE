import { motion, useReducedMotion } from 'framer-motion'
import { WindowPanel } from '@atoms'
import { APPLY_FORM_URL, RECRUIT_COHORT } from '@constants'

// 홈 하단 지원 CTA 섹션 — 다크 배경 위에 창(window) 패널을 얹고 지원 페이지로 유도한다.
export function HomeApply() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="w-full bg-background-2 py-96 lg:py-[180px]">
      <div className="mx-auto w-full max-w-[1280px] px-24 sm:px-32 lg:px-64">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {/* 본문 배경 #EEF3FF — 아톰 기본값(bg-white)을 덮으려면 important 필요 (cn 은 단순 join) */}
          <WindowPanel bodyClassName="!bg-background-1">
            {/* 아톰 본문 패딩(32px) + 58px = 디자인 상하 여백 90px */}
            <div className="flex w-full flex-col items-center gap-32 py-40 sm:gap-48 sm:py-[58px]">
              <div className="flex w-full flex-col items-center gap-16 text-center">
                {/* text-h1(40px Bold) + 디자인 값(줄간격 53px·자간 2px)은 토큰에 없어 임의값으로 보정 */}
                <h2 className="w-full break-keep text-sm-22 text-black sm:text-h1 sm:leading-[53px] sm:tracking-[2px]">
                  멋쟁이 사자처럼 수원대학교에서
                  <br />
                  <span className="text-primary">{RECRUIT_COHORT}기 아기사자를 모집 중</span>
                  이에요!
                </h2>
                <p className="w-full break-keep text-m-18 text-black">
                  열정만 있다면 충분해요. 함께 성장할 여러분을 기다립니다!
                </p>
              </div>
              {/* 디자인 24px Semibold → 토큰에 없어 가장 가까운 text-sm-22 사용.
                  지원서는 외부 구글폼이라 새 탭으로 연다. */}
              <a
                href={APPLY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center overflow-hidden rounded-full bg-secondary-2 px-24 py-12 text-center text-sm-16 whitespace-nowrap text-white transition-opacity hover:opacity-90 sm:px-32 sm:py-16 sm:text-sm-22"
              >
                {RECRUIT_COHORT}기 지원하기
              </a>
            </div>
          </WindowPanel>
        </motion.div>
      </div>
    </section>
  )
}
