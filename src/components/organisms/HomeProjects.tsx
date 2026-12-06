import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

import arrowRight from '@/assets/home/projects/arrow-right.svg'
import { useUserProjects } from '@hooks'
import type { HomeProjectsProps } from '@types'
import { cn } from '@utils'

// 홈에 흘릴 최근 프로젝트 수 (공개 프로젝트 목록 API 최신순 첫 페이지).
const HOME_PROJECT_COUNT = 10

// 한 벌이 너무 짧으면 화면 폭보다 트랙이 좁아 빈 틈이 보인다 — 이 개수가 될 때까지 목록을 반복한다.
const MIN_MARQUEE_SET = 4

// 로딩 중 자리를 잡아 두는 빈 썸네일 칸 수.
const SKELETON_COUNT = 3

// 한 칸(썸네일 484 + 간격 24)이 흐르는 데 걸리는 시간(초). 기존 3장 24초 속도를 칸 수와 무관하게 유지한다.
const SECONDS_PER_ITEM = 8

// 썸네일 한 칸 — Figma 588:4572 (484x272).
const THUMB_BOX = 'aspect-[121/68] w-[min(484px,calc(100vw-96px))] overflow-hidden rounded-16'

// 홈 "프로젝트" 섹션 (Figma 588:4565 — 1280x995, 밝은 배경 background-1).
// 썸네일은 공개 프로젝트 목록 API 에서 가져온다(백엔드 미연동 시 훅의 목 데이터).
// downloadUrl 은 10분짜리 S3 presigned URL 이라 lazy 로딩하지 않는다 — 늦게 요청하면 만료된 주소로 깨질 수 있다.
export function HomeProjects({ moreHref = '/projects' }: HomeProjectsProps) {
  const reduceMotion = useReducedMotion()
  const { data, isLoading } = useUserProjects({ page: 0, size: HOME_PROJECT_COUNT })

  // 썸네일이 없는 프로젝트는 빈 칸이 되므로 흐름에서 뺀다.
  const projects = data.content.filter((project) => project.thumbnailUrl)

  // 한 벌(baseSet) — 너무 짧으면 반복해서 최소 길이를 맞춘다.
  const repeat = projects.length > 0 ? Math.ceil(MIN_MARQUEE_SET / projects.length) : 0
  const baseSet = Array.from({ length: repeat }, () => projects).flat()

  // 이음매를 없애려고 같은 목록을 2벌 렌더하고 트랙을 -50% 이동시킨다.
  // (아이템마다 pr-24 로 간격을 주므로 트랙의 정확히 절반이 한 벌과 일치한다)
  // 모션을 끄면 흐름이 없으니 원본 목록만 렌더한다 (중복 낭독 방지).
  const items = reduceMotion ? projects : [...baseSet, ...baseSet]
  const duration = baseSet.length * SECONDS_PER_ITEM
  const showTrack = isLoading || projects.length > 0

  return (
    <section
      aria-labelledby="home-projects-title"
      className="relative w-full overflow-hidden bg-background-1 pb-[90px] pt-96 lg:pt-[180px]"
    >
      {/* 장식: 좌상단 640x640 방사형 글로우 (디자인의 "그라디언트 효과" 근사) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[190px] -top-[117px] h-[640px] w-[640px] rounded-full bg-primary/20 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-64 px-24 sm:px-32 lg:gap-96 lg:px-64">
        <motion.div
          className="flex flex-col items-center gap-12 text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="home-projects-title" className="text-h1 text-black">
            프로젝트
          </h2>
          <p className="text-m-18 text-secondary-2">멋쟁이사자처럼의 프로젝트를 소개합니다</p>
        </motion.div>

        {/* 프로젝트 UI 그래픽 — 디자인 모서리는 24px 이지만 radius 토큰(4·8·16)에 없어 16px 로 근사한다 */}
        <div className="w-full overflow-hidden rounded-16">
          {showTrack && (
            <div className="bg-white/60 p-24 shadow-emboss-light">
              {/* 모션을 끈 사용자는 흐름 대신 가로 스크롤로 볼 수 있게 한다 */}
              <div className={cn('overflow-hidden', reduceMotion && 'overflow-x-auto')}>
                {isLoading ? (
                  <ul className="flex w-max" aria-busy="true" aria-label="프로젝트 불러오는 중">
                    {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                      <li key={index} className="shrink-0 pr-24">
                        <div className={cn(THUMB_BOX, 'animate-pulse bg-secondary-1')} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <motion.ul
                    // 목록 길이가 바뀌면 애니메이션을 처음부터 다시 건다.
                    key={items.length}
                    className="flex w-max"
                    animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
                    transition={
                      reduceMotion ? undefined : { repeat: Infinity, ease: 'linear', duration }
                    }
                  >
                    {items.map((project, index) => (
                      <li
                        key={`${project.id}-${index}`}
                        className="shrink-0 pr-24"
                        aria-hidden={index >= projects.length}
                      >
                        <div className={THUMB_BOX}>
                          <img
                            src={project.thumbnailUrl}
                            alt={index < projects.length ? `${project.title} 프로젝트 썸네일` : ''}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>
            </div>
          )}

          <div className="flex min-h-[108px] flex-col items-stretch justify-between gap-16 border-t-2 border-secondary-1 bg-white/60 px-24 py-16 shadow-emboss-light sm:flex-row sm:items-center">
            {/* 디자인은 24px Medium 이지만 타이포 토큰에 24px 이 없어 가장 가까운 text-m-20 으로 근사한다 */}
            <p className="break-keep text-m-16-home text-primary/70 sm:text-m-20">
              지금 멋쟁이사자처럼 수원대학교의 프로젝트를 확인해보세요!
            </p>
            <Link
              to={moreHref}
              className="flex shrink-0 items-center justify-center gap-12 self-end rounded-full bg-secondary-2 px-24 py-12 text-m-16 text-white transition-opacity hover:opacity-90 sm:self-auto sm:text-m-20"
            >
              프로젝트 더보기
              <img src={arrowRight} alt="" className="h-[20px] w-[11px]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
