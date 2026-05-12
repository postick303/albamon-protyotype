"use client";
import { useRouter } from "next/navigation";
import { JobCard } from "../../components/JobCard";
import BottomNav from "@/components/BottomNav";

// ─── 상단 에셋 (524-13003) ────────────────────────────────────────────────────
const imgQsVec3415    = "https://www.figma.com/api/mcp/asset/d3a60b08-e348-4e02-843a-669823ad8cb2";
const imgQsGroup      = "https://www.figma.com/api/mcp/asset/0c78e734-8fa6-489e-9055-8b17bda56c3d";
const imgQsUnion      = "https://www.figma.com/api/mcp/asset/77ea602d-33a4-4e8f-8e2b-4b31001e9e89";
const imgQsEllipse    = "https://www.figma.com/api/mcp/asset/bc8a88d6-36ac-4c78-8d2d-d418c55fb74b";
const imgMenuIcon     = "https://www.figma.com/api/mcp/asset/0c78e734-8fa6-489e-9055-8b17bda56c3d";
const imgSearchIcon   = "https://www.figma.com/api/mcp/asset/c0f6923c-1581-45b2-84d7-7bada901361d";
const imgMenuUnion    = "https://www.figma.com/api/mcp/asset/7cca11c7-8fc4-48c9-964d-2d3f49c9e761";
const imgTooltip      = "https://www.figma.com/api/mcp/asset/22d06cd2-355e-4e50-bca3-5c23f660b29c";
const imgFilter       = "https://www.figma.com/api/mcp/asset/9cf994da-7351-46f6-8bd2-9182947d38e6";
const imgArrowDownSm  = "https://www.figma.com/api/mcp/asset/a79f1179-f93e-4b61-aff8-b16584da4e17";
const imgCheckbox     = "https://www.figma.com/api/mcp/asset/d1b3f292-8e86-42e1-bb90-a434c4c38a23";

// ─── M 급구 TOP 배너 에셋 (524-13017) ─────────────────────────────────────────
const imgTopLogo      = "https://www.figma.com/api/mcp/asset/31ddaf11-72ec-4e0c-8da8-1b1e165cefad";
const imgAdBanner     = "https://www.figma.com/api/mcp/asset/0cab46b5-b901-4d13-93a7-042c98e3ae21";
const imgTopArrow     = "https://www.figma.com/api/mcp/asset/33ac9587-412c-43f6-9570-f80d61fe02b2";
const imgTopPin       = "https://www.figma.com/api/mcp/asset/5e77599e-6402-4a6b-80ca-f69326eb9f16";
const imgTopDot       = "https://www.figma.com/api/mcp/asset/35fd217e-6b5f-4f7c-806a-6d013540f230";
const imgTopAvatar    = "https://www.figma.com/api/mcp/asset/708dd660-e41b-4d32-bda1-9bad2f0c30e7";
const imgPageSlash    = "https://www.figma.com/api/mcp/asset/fc462f67-6988-4b3f-901a-8e36900f1ed1";

// ─── M 급구 에셋 (524-13024) ──────────────────────────────────────────────────
const imgScrapOff     = "https://www.figma.com/api/mcp/asset/afd0f0e5-4626-4c4e-90ed-450fd4eb0ec4";
const imgArrowRight   = "https://www.figma.com/api/mcp/asset/94c11085-433f-4201-85fa-e15946b44657";
const imgCompanyLogo  = "https://www.figma.com/api/mcp/asset/14b95fef-3378-455a-8f5b-14b2ac796020";
const imgDot          = "https://www.figma.com/api/mcp/asset/f9f6d5de-0f2c-49b3-b651-12901c5ba962";

// ─── 일반공고 에셋 (524-13030) ────────────────────────────────────────────────
const imgScrapOffSm   = "https://www.figma.com/api/mcp/asset/f98458b3-29d5-4eb5-924f-bf577b47a3e3";
const imgScrapStarSm  = "https://www.figma.com/api/mcp/asset/8914933e-18f6-42a1-bb14-5149f074df46";
const imgPagArrow     = "https://www.figma.com/api/mcp/asset/4007d496-abfb-4d15-a410-0a1f46c8a3d1";


// ─── M 급구 TOP 배너 데이터 ───────────────────────────────────────────────────
const TOP_BANNERS = [
  { bg: "#1cc6b0" },
  { bg: "#507ced" },
  { bg: "#ff9255" },
];

// ─── M 급구 카드 데이터 ────────────────────────────────────────────────────────
const MGUGU_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    time: "09:00~18:00",
    period: "3개월 이상",
    chips: ["4대보험", "설립20년차", "우량기업", "기업인증"],
    location: "서울 강남구 테헤란로",
    payType: "시",
    pay: "12,000원",
  },
  {
    id: "coupang-logis-001",
    company: "#초보가능 #동반근무 #하루알바",
    title: "프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일",
    time: "시간협의",
    period: "하루(1일)",
    chips: ["4대보험", "하루알바", "초보가능", "동반근무"],
    location: "서울 송파구 장지동",
    payType: "일",
    pay: "208,040원",
  },
];

// ─── 일반공고 데이터 ──────────────────────────────────────────────────────────
const NORMAL_JOBS = [
  { id: "duree-001",       company: "뚜레쥬르",          title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                        time: "06:00~14:00", period: "1개월 이상",  location: "서울 서초구 서초동",    payType: "일", pay: "148,000원", date: "01/01" },
  { id: "emart-001",       company: "이마트24",           title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",                   time: "22:00~06:00", period: "3개월 이상",  location: "서울 서초구 서초동",    payType: "시", pay: "12,000원",  date: "01/02" },
  { id: "olive-001",       company: "CJ올리브영",         title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",    time: "09:00~14:00", period: "3개월 이상",  location: "서울 강남구 역삼동",    payType: "시", pay: "10,200원", date: "01/03" },
  { id: "korean-air-001",  company: "대한항공",           title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",              time: "09:00~18:00", period: "1년 이상",    location: "서울 강서구 공항동",    payType: "월", pay: "3,200,000원", date: "01/04" },
];

export default function UrgentPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen max-w-[900px] mx-auto bg-white">

      {/* ─── 고정 헤더 ────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white"
        style={{ borderBottom: "1px solid #f4f4f4" }}>

        {/* 타이틀 바 */}
        <div className="flex items-center justify-between h-[56px] pl-[20px] pr-[12px] py-[8px]">
          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 700, fontSize: 16, lineHeight: "22px", color: "#171717" }}>
            급구알바
          </span>
          <div className="flex items-center">
            <div className="flex items-start">
              <div className="flex items-start p-[8px]">
                <div className="relative w-[24px] h-[24px]">
                  <div className="absolute" style={{ inset: "11.52% 12.43% 16.46% 12.21%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSearchIcon} />
                  </div>
                </div>
              </div>
              <div className="flex items-start p-[8px]">
                <div className="relative w-[24px] h-[24px]">
                  <div className="absolute" style={{ inset: "27.08% 25%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMenuUnion} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 바로출근 배너 */}
        <div className="flex items-center justify-end gap-[6px] h-[48px] px-[20px] py-[12px]"
          style={{ borderBottom: "1px solid #f4f4f4" }}>
          <div className="flex items-center gap-[2px]">
            {/* emoji-quickstart */}
            <div className="relative w-[20px] h-[20px] overflow-clip shrink-0">
              <div className="absolute flex items-center justify-center" style={{ inset: "26.33% 12.92% 12.07% 7.65%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsVec3415} />
              </div>
              <div className="absolute flex items-center justify-center" style={{ inset: "62.81% 44.93% 3.86% 13.88%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsGroup} />
              </div>
              <div className="absolute flex items-center justify-center" style={{ inset: "8.55% 9.38% 17.92% 17.78%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsUnion} />
              </div>
              <div className="absolute flex items-center justify-center" style={{ inset: "30.32% 31.53% 43.07% 41.86%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsEllipse} />
              </div>
            </div>
            <div className="flex items-center">
              <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 700, fontSize: 13, lineHeight: "19px", color: "#ff501b", whiteSpace: "nowrap" }}>
                <span style={{ textDecoration: "underline" }}>여기서 바로출근 설정</span>
                <span style={{ fontWeight: 400, color: "#6a6a6a" }}>하고 더 빠르게 일하자!</span>
              </p>
              <div className="relative w-[20px] h-[20px] shrink-0">
                <div className="absolute" style={{ inset: "16.67%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 필터 바 */}
        <div className="relative flex items-center h-[52px]" style={{ borderBottom: "1px solid #e8e8e8" }}>
          <p className="absolute left-[20px]"
            style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#b8b8b8", whiteSpace: "nowrap" }}>
            검색조건을 추가해보세요.
          </p>
          <div className="absolute right-0 flex items-center pb-[15px] pt-[16px] px-[20px]"
            style={{ background: "linear-gradient(-89.9999deg, #fff 87.5%, rgba(255,255,255,0) 100%)" }}>
            <div className="relative w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilter} />
              </div>
            </div>
          </div>
        </div>

        {/* 리스트 헤더 */}
        <div className="relative flex items-center h-[48px] bg-white" style={{ borderBottom: "1px solid #e8e8e8" }}>
          <div className="absolute left-[20px] flex items-center gap-[1px]"
            style={{ top: "50%", transform: "translateY(-50%)" }}>
            <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 13, lineHeight: "19px", color: "#6a6a6a" }}>1,000</span>
            <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", letterSpacing: "-0.065px" }}>건</span>
          </div>
          <div className="absolute right-[20px] flex items-center gap-[12px]"
            style={{ top: "50%", transform: "translateY(-50%)" }}>
            <div className="flex items-center gap-[4px]">
              <div className="relative w-[16px] h-[16px] overflow-clip">
                <div className="absolute" style={{ inset: "27.61% 15.78% 26% 19.27%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCheckbox} />
                </div>
              </div>
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a" }}>후기</span>
            </div>
            <div className="w-px h-[12px] bg-[#f4f4f4]" />
            <div className="flex items-center gap-[2px]">
              <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", letterSpacing: "-0.065px" }}>등록일 전체</span>
              <div className="relative w-[20px] h-[20px] overflow-clip">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDownSm} />
                </div>
              </div>
            </div>
            <div className="w-px h-[12px] bg-[#f4f4f4]" />
            <div className="flex items-center gap-[2px]">
              <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", letterSpacing: "-0.065px" }}>정렬</span>
              <div className="relative w-[20px] h-[20px] overflow-clip">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDownSm} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── 스크롤 본문 ──────────────────────────────────────────────────── */}
      <main style={{ paddingTop: 204, paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

        {/* ─── M 급구 TOP 배너 ────────────────────────────────────────────── */}
        <section>
          {/* 섹션 타이틀 */}
          <div className="flex items-center px-[20px] pt-[20px] pb-[12px]">
            <div className="flex flex-1 items-center gap-[8px] min-w-0">
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>
                M 급구TOP 배너
              </span>
              <div className="flex items-center">
                <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#6a6a6a" }}>상품안내</span>
                <div className="relative w-[16px] h-[16px] overflow-clip">
                  <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTopArrow} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 가로 스크롤 카드 */}
          <div className="relative overflow-x-auto" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
            <div className="flex" style={{ paddingLeft: 20, gap: 8 }}>
              {TOP_BANNERS.map((item, i) => (
                <div key={i} className="relative shrink-0 rounded-[8px] overflow-hidden"
                  style={{ width: 320, height: 150, background: item.bg }}>
                  {/* 카드 콘텐츠 */}
                  <div className="absolute flex items-center gap-[8px]" style={{ left: 16, top: 30 }}>
                    <div className="flex flex-col gap-[9px]">
                      <div className="flex flex-col gap-[2px]" style={{ color: "white", width: 200 }}>
                        <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", opacity: 0.8 }}>
                          잡코리아
                        </p>
                        <div style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16 }}>
                          <p style={{ lineHeight: "22px", margin: 0 }}>알바몬 디자인팀에서 성실한</p>
                          <p style={{ lineHeight: "22px", margin: 0 }}>디자이너를 모집합니다.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-[4px]">
                        <div className="flex items-start gap-[1px]">
                          <div className="relative shrink-0" style={{ width: 12, height: 16 }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTopPin} />
                          </div>
                          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "white", whiteSpace: "nowrap" }}>
                            서초구 서초동
                          </span>
                        </div>
                        <div className="relative" style={{ width: 2, height: 2 }}>
                          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTopDot} />
                        </div>
                        <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "white", whiteSpace: "nowrap" }}>
                          월 250만원
                        </span>
                      </div>
                    </div>
                    {/* 로고 */}
                    <div className="relative shrink-0" style={{ width: 80, height: 80 }}>
                      <div className="absolute inset-0">
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTopAvatar} />
                      </div>
                      <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 70, height: 28 }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full object-cover" src={imgTopLogo} />
                      </div>
                    </div>
                  </div>
                  {/* 페이지 인디케이터 (두번째 카드에만) */}
                  {i === 1 && (
                    <div className="absolute flex items-center gap-[4px] px-[8px] py-[2px] rounded-[20px]"
                      style={{ background: "rgba(66,66,66,0.6)", right: 14, bottom: 12 }}>
                      <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "white" }}>1</span>
                      <div className="relative" style={{ width: 4, height: 8 }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPageSlash} />
                      </div>
                      <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#d2d2d2" }}>5</span>
                    </div>
                  )}
                </div>
              ))}
              <div style={{ width: 20, flexShrink: 0 }} />
            </div>
          </div>

          {/* 광고 배너 */}
          <div className="pt-[20px]">
            <img alt="" className="block w-full" src={imgAdBanner} />
          </div>
        </section>

        {/* ─── M 급구 ─────────────────────────────────────────────────────── */}
        <section>
          {/* 섹션 타이틀 */}
          <div className="flex items-center px-[20px] pt-[20px] pb-[12px]">
            <div className="flex flex-1 items-center gap-[8px] min-w-0">
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>
                M 급구
              </span>
              <div className="flex items-center">
                <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#6a6a6a" }}>상품안내</span>
                <div className="relative w-[16px] h-[16px] overflow-clip">
                  <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowRight} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 카드 목록 */}
          {MGUGU_JOBS.map((job, i) => (
            <div key={i}>
              <div className="relative bg-white" style={{ height: 209, cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
                {/* 스크랩 아이콘 */}
                <div className="absolute" style={{ right: 12, top: 18, width: 24, height: 24 }}>
                  <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOff} />
                  </div>
                </div>

                {/* 콘텐츠 */}
                <div className="flex flex-col">
                  {/* 상단 정보 */}
                  <div className="flex flex-col gap-[16px] px-[16px] pt-[20px] pb-[16px]">
                    <div className="flex items-start gap-[16px]">
                      {/* 로고 박스 */}
                      <div className="relative shrink-0" style={{ width: 80, height: 80, border: "1px solid #f4f4f4" }}>
                        <div className="absolute" style={{ top: "50%", left: 1, transform: "translateY(-50%)", width: 75, height: 30 }}>
                          <div className="absolute overflow-hidden" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 64, height: 12 }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCompanyLogo} />
                          </div>
                        </div>
                      </div>
                      {/* 텍스트 */}
                      <div className="flex flex-col flex-1 gap-[8px] min-w-0">
                        <div className="flex flex-col gap-[2px]">
                          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>
                            {job.company}
                          </span>
                          <div className="flex flex-col gap-[2px]">
                            <div className="flex items-center gap-[4px]">
                              <span className="px-[4px] py-[2px] rounded-[4px]"
                                style={{ background: "#fa5252", fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 12, lineHeight: "16px", color: "white", whiteSpace: "nowrap" }}>
                                급구
                              </span>
                              <p className="flex-1 min-w-0"
                                style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", color: "#171717", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {job.title}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-[4px]">
                          <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.time}</span>
                          <div className="relative" style={{ width: 2, height: 2 }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                          </div>
                          <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.period}</span>
                        </div>
                      </div>
                    </div>
                    {/* 칩 */}
                    <div className="flex items-start gap-[4px]">
                      {job.chips.map((chip, ci) => (
                        <span key={ci} className="px-[8px] py-[4px] rounded-[4px]"
                          style={{
                            background: ci === 0 ? "#f4fcff" : "#f8f8f8",
                            fontFamily: "'Noto Sans KR', sans-serif",
                            fontWeight: 400,
                            fontSize: 12,
                            lineHeight: "16px",
                            color: ci === 0 ? "#00a1ef" : "#6a6a6a",
                            whiteSpace: "nowrap",
                          }}>
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* 구분선 */}
                  <div style={{ height: 1, background: "#f4f4f4" }} />
                  {/* 하단 정보 */}
                  <div className="flex items-center gap-[20px] px-[16px] py-[8px]">
                    <div className="flex flex-1 items-center gap-[4px] min-w-0">
                      <span style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.location}</span>
                      <div className="relative shrink-0" style={{ width: 2, height: 2 }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                      </div>
                      <p style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400, fontSize: 0, lineHeight: 0, color: "#9e9e9e", whiteSpace: "nowrap" }}>
                        <span style={{ fontSize: 12, lineHeight: "16px", color: "#00a1ef" }}>{job.payType}</span>
                        <span style={{ fontSize: 12, lineHeight: "16px" }}> {job.pay}</span>
                      </p>
                    </div>
                    <div className="shrink-0">
                      <span className="px-[10px] py-[4px] rounded-[50px]"
                        style={{ border: "1px solid #d2d2d2", background: "white", fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#6a6a6a" }}>
                        지원하기
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* 카드 간 구분 */}
              {i < MGUGU_JOBS.length - 1 && <div style={{ height: 8, background: "#f4f4f4" }} />}
            </div>
          ))}

          {/* 하단 여백 */}
          <div style={{ height: 8, background: "#f4f4f4" }} />
        </section>

        {/* ─── 일반공고 ────────────────────────────────────────────────────── */}
        <section className="bg-white">
          {NORMAL_JOBS.map((job, i) => (
            <div key={i}>
              <JobCard variant="default" {...job} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)} />
              {i < NORMAL_JOBS.length - 1 && <div className="h-px bg-[#e8e8e8]" />}
            </div>
          ))}

          {/* 페이지네이션 */}
          <div className="flex items-center justify-center gap-[16px] pb-[40px] pt-[40px]">
            <div className="p-[4px] rounded-[4px]" style={{ border: "1px solid #d2d2d2", background: "white" }}>
              <div className="relative" style={{ width: 24, height: 24, transform: "rotate(180deg)" }}>
                <div className="absolute" style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
                  <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
                    <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              {[1,2,3,4,5].map(n => (
                <div key={n} className="flex items-center justify-center p-[4px] rounded-[16px]" style={{ width: 32, height: 32 }}>
                  <span style={{
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontWeight: n === 1 ? 500 : 400,
                    fontSize: 14,
                    lineHeight: "20px",
                    color: n === 1 ? "#ff501b" : "#6a6a6a",
                    textAlign: "center",
                    letterSpacing: "-0.07px",
                    whiteSpace: "nowrap",
                  }}>{n}</span>
                </div>
              ))}
            </div>
            <div className="p-[4px] rounded-[4px]" style={{ border: "1px solid #d2d2d2", background: "white" }}>
              <div className="relative overflow-clip" style={{ width: 24, height: 24 }}>
                <div className="absolute" style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
                  <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
                    <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Visual_Thin 배너 ───────────────────────────────────────────── */}
        <div className="relative" style={{ height: 60, background: "#4452d1" }}>
          <p className="absolute"
            style={{ left: 92, top: "50%", transform: "translateY(-50%)", fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "white", whiteSpace: "nowrap" }}>
            <span style={{ color: "#fdb579" }}>강원,울산</span> 지역의<br />재능 판매자가 되어보세요
          </p>
        </div>

      </main>

      <BottomNav active="home" />
    </div>
  );
}
