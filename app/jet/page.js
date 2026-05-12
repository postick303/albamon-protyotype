"use client";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";

// ─── 헤더 에셋 (524-23971) ────────────────────────────────────────────────────
const imgWordmark     = "https://www.figma.com/api/mcp/asset/0876051b-7f58-4f04-8702-008dc43cbb72";
const imgSearchIcon   = "https://www.figma.com/api/mcp/asset/8cc246eb-99bc-4301-a45d-bd05ec7dd374";

// ─── 로케이션 바 에셋 (524-23972) ─────────────────────────────────────────────
const imgArrowDown    = "https://www.figma.com/api/mcp/asset/eccf1cc9-9895-4fbc-8712-9ff24f26147e";
const imgAlarmIcon    = "https://www.figma.com/api/mcp/asset/c6595a51-d35d-4534-9e7e-c20b48f8b9dd";
const imgFilterIcon   = "https://www.figma.com/api/mcp/asset/31de83e0-739e-41d2-9274-b4e378edc0c1";

// ─── 제트추천알바 카드 에셋 (524-23984) ──────────────────────────────────────
const imgZLogo1       = "https://www.figma.com/api/mcp/asset/bfdc4965-7db4-40c6-a42c-f955b2ec8b9c";
const imgZLogo2       = "https://www.figma.com/api/mcp/asset/1a25ffd3-4bf7-4421-917e-db79bca83522";
const imgZLogo3       = "https://www.figma.com/api/mcp/asset/320e8a18-8dab-4692-b700-d69b85844911";
const imgHomeplusLogo = "https://www.figma.com/api/mcp/asset/f68f2fd8-fc96-4f21-a4ad-fd36a5813787";
const imgCardDot      = "https://www.figma.com/api/mcp/asset/5711b907-93bf-4235-82b7-c50733d82c8b";

// ─── 유형별추천알바 에셋 (524-24016) ──────────────────────────────────────────
const imgCatCheck     = "https://www.figma.com/api/mcp/asset/edbaa00e-911f-4402-be9f-b7efaaa331a6";
const imgCatHigh      = "https://www.figma.com/api/mcp/asset/29ccfde5-41f1-441c-8449-a512ef8d484c";
const imgCatDeadline  = "https://www.figma.com/api/mcp/asset/726843e7-4baf-477f-9029-3be74a1c524d";
const imgCatSameDay   = "https://www.figma.com/api/mcp/asset/652050f5-826a-4267-8791-2da82a762fab";
const imgCatMeal      = "https://www.figma.com/api/mcp/asset/1193c59f-4e22-47b3-8bd0-362efce13faa";

// ─── 필터 에셋 (524-24023) ────────────────────────────────────────────────────
const imgFilterArrow  = "https://www.figma.com/api/mcp/asset/c110ab2e-a15e-4f96-bc0a-350f276432d1";

// ─── 리스트 에셋 (524-24033) ──────────────────────────────────────────────────
const imgScrapOff     = "https://www.figma.com/api/mcp/asset/adf972eb-36fe-4b44-964e-7d6da8a1a632";
const imgZBadge       = "https://www.figma.com/api/mcp/asset/6855917b-c753-4e3b-849c-e80f896e0bbf";
const imgCircleBg     = "https://www.figma.com/api/mcp/asset/c1a08fe6-40e1-4790-9304-d3e645eb01b3";
const imgCoupangRect  = "https://www.figma.com/api/mcp/asset/3cdddaf3-3244-4c20-a48e-668704f5a7e5";
const imgCoupangLogo  = "https://www.figma.com/api/mcp/asset/dcbdb46f-e6fa-4f28-b2ae-c4e24615bec1";
const imgCalIcon      = "https://www.figma.com/api/mcp/asset/53cf56f1-e189-422f-a3a5-257a4b2b3f26";
const imgCashIcon     = "https://www.figma.com/api/mcp/asset/e6c46e6b-dc46-4584-97e0-fa5f4daf7495";
const imgPinIcon      = "https://www.figma.com/api/mcp/asset/335766c9-2a99-42c2-8f53-11c11cc4efc0";
const imgDot          = "https://www.figma.com/api/mcp/asset/239dc384-e212-4da4-a917-f63071d8c0e4";

// ─── 페이지네이션 에셋 (524-25280) ────────────────────────────────────────────
const imgPagArrow     = "https://www.figma.com/api/mcp/asset/9e645e69-47a4-466c-9520-556560e6509b";

// ─── img_main 에셋 (524-25282) ────────────────────────────────────────────────
const imgMain         = "https://www.figma.com/api/mcp/asset/58c79fa7-5086-4763-a361-90890dd4e036";


// ─── 유형별 카테고리 데이터 ───────────────────────────────────────────────────
const CATEGORIES = [
  { label1: "합격률", label2: "높은 알바", img: imgCatCheck },
  { label1: "시급높은", label2: "알바 ︎", img: imgCatHigh },
  { label1: "마감임박", label2: "알바", img: imgCatDeadline },
  { label1: "당일지급알바", label2: null, img: imgCatSameDay },
  { label1: "식사제공알바︎", label2: null, img: imgCatMeal },
];

// ─── 리스트 데이터 ────────────────────────────────────────────────────────────
const LIST_JOBS = [
  { id: "coupang-001",      company: "쿠팡",    hasZ: true,  title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",              period: "1주일~1개월", days: "월~일", time: "09:00~18:00", payType: "일", pay: "166,995원", dist: "우리집에서 135m (도보 5분)" },
  { id: "emart-001",        company: "이마트",  hasZ: true,  title: "[야간] 이마트 편의점에서 주말 근무자 구합니다.",               period: "3개월~6개월", days: "월~일", time: "22:00~06:00", payType: "시", pay: "12,000원",  dist: "우리집에서 240m (도보 3분)" },
  { id: "olive-001",        company: "올리브영", hasZ: true, title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",  period: "3개월 이상",  days: "주말",  time: "09:00~14:00", payType: "시", pay: "10,200원", dist: "우리집에서 500m (도보 7분)" },
  { id: "duree-001",        company: "뚜레쥬르", hasZ: true, title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                     period: "1개월 이상",  days: "월~금", time: "06:00~14:00", payType: "일", pay: "148,000원", dist: "우리집에서 700m (도보 10분)" },
  { id: "coupang-logis-001", company: "#초보가능 #동반근무 #하루알바", hasZ: false, title: "프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일", period: "하루(1일)", days: "요일협의", time: "시간협의", payType: "일", pay: "208,040원", dist: "우리집에서 1.2km (도보 15분)" },
];

export default function JetPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen max-w-[900px] mx-auto bg-white">

      {/* ─── 고정 헤더 ────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white">

        {/* 알바몬Z 워드마크 + 검색 */}
        <div className="flex items-center justify-between h-[56px] pl-[20px] pr-[12px] py-[8px]"
          style={{ borderBottom: "1px solid #f4f4f4" }}>
          <div className="relative overflow-clip" style={{ width: 96, height: 26 }}>
            <div className="absolute" style={{ inset: "0 0 17.01% 0" }}>
              <img alt="알바몬Z" className="absolute inset-0 block max-w-none w-full h-full" src={imgWordmark} />
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex items-start p-[8px]">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "11.52% 12.43% 16.46% 12.21%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSearchIcon} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 로케이션 바 */}
        <div className="flex items-center h-[52px] pl-[20px] pr-[12px] bg-white">
          {/* 좌측: 위치명 + 반경 칩 + 화살표 */}
          <div className="flex flex-1 items-center min-w-0">
            <div className="flex items-center gap-[2px] shrink-0">
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 700, fontSize: 16, lineHeight: "22px", color: "#171717", whiteSpace: "nowrap" }}>
                강원특별자치도 홍천군
              </span>
              <div className="flex items-center justify-center px-[6px] py-[2px] rounded-[15px] shrink-0"
                style={{ background: "#fff8f6" }}>
                <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 700, fontSize: 11, lineHeight: "14px", color: "#ff501b", whiteSpace: "nowrap" }}>
                  7km 이내
                </span>
              </div>
            </div>
            <div className="relative overflow-clip shrink-0 w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
              </div>
            </div>
          </div>
          {/* 우측: 알람 + 필터 */}
          <div className="flex items-center shrink-0">
            <div className="flex items-center justify-center w-[40px] h-[40px]">
              <div className="relative w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "9.38% 13.54%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAlarmIcon} />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center w-[40px] h-[40px]">
              <div className="relative w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterIcon} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── 스크롤 본문 ──────────────────────────────────────────────────── */}
      <main style={{ paddingTop: 108, paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

        {/* ─── 추천공고 섹션 ───────────────────────────────────────────────── */}
        <section className="bg-white relative">

          {/* img_main 마스코트 (우측 상단, x=210 y=118→10 from section top) */}
          <div className="absolute" style={{ right: 20, top: 10, width: 130, height: 76, zIndex: 1, pointerEvents: "none" }}>
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMain} />
          </div>

          {/* 제트추천알바 */}
          <div className="flex flex-col gap-[16px] pt-[28px]">
            {/* 타이틀 */}
            <div className="px-[20px]">
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 700, fontSize: 20, lineHeight: "28px", color: "#171717", letterSpacing: "-0.1px" }}>
                제트가 추천해요!
              </span>
            </div>
            {/* 카드 가로 스크롤 */}
            <div className="overflow-x-auto" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
              <div className="flex gap-[12px]" style={{ paddingLeft: 20, paddingRight: 20 }}>
                {/* 카드 1: 제트커피 */}
                <div className="bg-white flex flex-col gap-[12px] p-[20px] rounded-[8px] shrink-0"
                  style={{ width: 254, boxShadow: "0px 2px 8px rgba(0,0,0,0.08)" }}>
                  <div className="bg-white relative overflow-clip" style={{ width: 80, height: 32 }}>
                    <div className="absolute" style={{ left: 10.25, top: 1.75, width: 11.5, height: 3.5 }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgZLogo1} />
                    </div>
                    <div className="absolute" style={{ left: 2, top: 26, width: 28, height: 4 }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgZLogo2} />
                    </div>
                    <div className="absolute" style={{ left: 5, top: 7, width: 25, height: 19 }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgZLogo3} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[4px]" style={{ height: 67 }}>
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>제트커피</span>
                    <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", color: "#171717" }}>
                      주말 오픈/마감 파트타임 성실한 알바생 구합니다
                    </p>
                  </div>
                  <div className="flex items-center gap-[4px]">
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>1주일~1개월</span>
                    <div className="relative shrink-0" style={{ width: 2, height: 2 }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCardDot} />
                    </div>
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px" }}>
                      <span style={{ color: "#00b0a6" }}>시</span>
                      <span style={{ color: "#171717" }}> 10,000원</span>
                    </span>
                  </div>
                </div>
                {/* 카드 2: 홈플러스 */}
                <div className="bg-white flex flex-col gap-[12px] p-[20px] rounded-[8px] shrink-0"
                  style={{ width: 254, boxShadow: "0px 2px 8px rgba(0,0,0,0.08)" }}>
                  <div className="relative" style={{ width: 80, height: 32 }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full object-contain" src={imgHomeplusLogo} />
                  </div>
                  <div className="flex flex-col gap-[4px]" style={{ height: 67 }}>
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>홈플러스</span>
                    <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", color: "#171717" }}>
                      주말 파트타임 모집
                    </p>
                  </div>
                  <div className="flex items-center gap-[4px]">
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>1주일~1개월</span>
                    <div className="relative shrink-0" style={{ width: 2, height: 2 }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCardDot} />
                    </div>
                    <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px" }}>
                      <span style={{ color: "#00b0a6" }}>시</span>
                      <span style={{ color: "#171717" }}> 10,000원</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* 스와이퍼 바 */}
            <div className="px-[20px]">
              <div className="relative h-[2px]" style={{ width: 320 }}>
                <div className="absolute inset-0 rounded-full" style={{ background: "#e8e8e8" }} />
                <div className="absolute left-0 top-0 h-[2px] rounded-full" style={{ width: 80, background: "#171717" }} />
              </div>
            </div>
          </div>

          {/* 유형별 추천알바 */}
          <div className="overflow-x-auto mt-[20px]" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
            <div className="flex gap-[8px]" style={{ paddingLeft: 20, paddingRight: 20 }}>
              {CATEGORIES.map((cat, i) => (
                <div key={i} className="flex items-end justify-between p-[12px] rounded-[8px] shrink-0"
                  style={{ width: 121, height: 80, background: "#f8f8f8" }}>
                  <div style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#171717", width: 52 }}>
                    {cat.label2 ? (
                      <>
                        <p style={{ margin: 0 }}>{cat.label1}</p>
                        <p style={{ margin: 0 }}>{cat.label2}</p>
                      </>
                    ) : (
                      <p style={{ margin: 0 }}>{cat.label1}</p>
                    )}
                  </div>
                  <div className="relative shrink-0" style={{ width: 36, height: 36, overflow: "clip" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full object-cover" src={cat.img} />
                  </div>
                </div>
              ))}
              <div style={{ width: 20, flexShrink: 0 }} />
            </div>
          </div>

          <div className="mt-[36px]" />
        </section>

        {/* ─── 8px 구분 마진 ─────────────────────────────────────────────── */}
        <div style={{ height: 8, background: "#f4f4f4" }} />

        {/* ─── 필터 바 ────────────────────────────────────────────────────── */}
        <div className="overflow-x-auto bg-white" style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
          <div className="flex items-center gap-[12px] px-[20px] py-[12px]" style={{ height: 58 }}>
            {/* 추천순 드롭다운 */}
            <div className="flex items-center h-[34px] pl-[16px] pr-[8px] py-[8px] rounded-[40px] shrink-0"
              style={{ border: "1px solid #e8e8e8", background: "white" }}>
              <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", whiteSpace: "nowrap" }}>추천순</span>
              <div className="relative overflow-clip shrink-0 w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterArrow} />
                </div>
              </div>
            </div>
            {/* 구분선 */}
            <div className="shrink-0" style={{ width: 1, height: 24, background: "#e8e8e8" }} />
            {/* 필터 칩들 */}
            <div className="flex items-center gap-[6px] shrink-0">
              {["빠른근무", "재택제외"].map((label) => (
                <div key={label} className="flex items-center h-[34px] px-[16px] py-[8px] rounded-[40px] shrink-0"
                  style={{ border: "1px solid #e8e8e8", background: "white" }}>
                  <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", whiteSpace: "nowrap" }}>{label}</span>
                </div>
              ))}
              {["급여", "업직종"].map((label) => (
                <div key={label} className="flex items-center h-[34px] pl-[16px] pr-[8px] py-[8px] rounded-[40px] shrink-0"
                  style={{ border: "1px solid #e8e8e8", background: "white" }}>
                  <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 13, lineHeight: "19px", color: "#6a6a6a", whiteSpace: "nowrap" }}>{label}</span>
                  <div className="relative overflow-clip shrink-0 w-[20px] h-[20px]">
                    <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterArrow} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── 리스트 ─────────────────────────────────────────────────────── */}
        <section className="bg-white">
          {LIST_JOBS.map((job, i) => (
            <div key={i}>
              <div className="relative bg-white" style={{ cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
                {/* 스크랩 아이콘 */}
                <div className="absolute" style={{ right: 20, top: 20, width: 24, height: 24 }}>
                  <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOff} />
                  </div>
                </div>
                {/* 콘텐츠 */}
                <div className="flex items-start gap-[12px] p-[20px]">
                  {/* 로고 원형 */}
                  <div className="relative shrink-0" style={{ width: 54, height: 54 }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCircleBg} />
                    {/* 쿠팡 로고 (첫번째 항목에만 실제 로고) */}
                    {i === 0 && (
                      <div className="absolute" style={{ left: 3, top: 17.4, width: 48, height: 19.2 }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full object-contain" src={imgCoupangRect} />
                        <img alt="" className="absolute" style={{ top: 1.6, left: 0, width: 48, height: 16.74, objectFit: "cover" }} src={imgCoupangLogo} />
                      </div>
                    )}
                  </div>
                  {/* 텍스트 영역 */}
                  <div className="flex flex-col flex-1 gap-[12px] min-w-0">
                    {/* 기업명 + 공고명 */}
                    <div className="flex flex-col gap-[4px]">
                      <div className="flex items-center gap-[2px] w-[200px]">
                        <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 14, lineHeight: "20px", color: "#171717", whiteSpace: "nowrap" }}>
                          {job.company}
                        </span>
                        {job.hasZ && (
                          <div className="relative overflow-clip shrink-0" style={{ width: 20, height: 20 }}>
                            <div className="absolute" style={{ inset: "15.63% 4.17%" }}>
                              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgZBadge} />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="w-[200px]">
                        <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", color: "#171717" }}>
                          {job.title}
                        </p>
                      </div>
                    </div>
                    {/* 정보 */}
                    <div className="flex flex-col gap-[6px]">
                      {/* 날짜/시간 */}
                      <div className="flex items-center gap-[4px]">
                        <div className="relative overflow-clip shrink-0" style={{ width: 16, height: 16 }}>
                          <div className="absolute" style={{ inset: "11.46% 8.33% 14.58% 8.33%" }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCalIcon} />
                          </div>
                        </div>
                        <div className="flex items-center gap-[4px]">
                          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.period}</span>
                          <div className="relative shrink-0" style={{ width: 2, height: 2 }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                          </div>
                          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.days}</span>
                          <div className="relative shrink-0" style={{ width: 2, height: 2 }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                          </div>
                          <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.time}</span>
                        </div>
                      </div>
                      {/* 급여 */}
                      <div className="flex items-center gap-[4px]">
                        <div className="relative overflow-clip shrink-0" style={{ width: 16, height: 16 }}>
                          <div className="absolute" style={{ inset: "8.33%" }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCashIcon} />
                          </div>
                        </div>
                        <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", whiteSpace: "nowrap" }}>
                          <span style={{ color: "#00b9c8" }}>{job.payType}</span>
                          <span style={{ color: "#9e9e9e" }}> {job.pay}</span>
                        </span>
                      </div>
                      {/* 거리 */}
                      <div className="flex items-center gap-[4px]">
                        <div className="relative shrink-0" style={{ width: 16, height: 16 }}>
                          <div className="absolute" style={{ inset: "8.33% 12.97% 8.33% 12.96%" }}>
                            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinIcon} />
                          </div>
                        </div>
                        <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", color: "#9e9e9e", whiteSpace: "nowrap" }}>{job.dist}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* 구분선 (20px inset) */}
              {i < LIST_JOBS.length - 1 && (
                <div style={{ marginLeft: 20, marginRight: 20, height: 1, background: "#f4f4f4" }} />
              )}
            </div>
          ))}

          {/* 페이지네이션 */}
          <div className="flex items-center justify-center gap-[16px] py-[40px]">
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
                    fontFamily: "Pretendard, sans-serif",
                    fontWeight: n === 1 ? 500 : 400,
                    fontSize: 14,
                    lineHeight: "20px",
                    color: n === 1 ? "#ff501b" : "#6a6a6a",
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

      </main>

      <BottomNav active="home" />
    </div>
  );
}
