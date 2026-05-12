"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import BottomNav from "@/components/BottomNav";

// ─── Figma 에셋 ────────────────────────────────────────────────────────────────
const imgBack       = "https://www.figma.com/api/mcp/asset/9ebec2cf-b76a-4f1e-a808-36a7bed120df"; // system_back
const imgClear      = "https://www.figma.com/api/mcp/asset/fe676efc-1a0b-4dd2-b895-786913ac3c31"; // system_clear (X in input)
const imgMenuUnion  = "https://www.figma.com/api/mcp/asset/76fe8830-494f-4448-a416-6a84e7ad17b0"; // system_menu Union
const imgFilterIcon = "https://www.figma.com/api/mcp/asset/44ad439a-7a31-4d05-a154-94762a63dfd6"; // system_filter
const imgTooltip2   = "https://www.figma.com/api/mcp/asset/43643f88-4499-47fc-8bea-24643429d157"; // system_tooltip2
const imgArrowRight = "https://www.figma.com/api/mcp/asset/00c62bc6-295c-458b-afb1-ec9cd007e595"; // arrowRight (→)
const imgCheckbox   = "https://www.figma.com/api/mcp/asset/6a0ea9e8-4866-45d1-a228-a5be383fb03d"; // checkbox off
const imgArrowDown  = "https://www.figma.com/api/mcp/asset/a7a94dc9-9b36-43d5-8355-7495b0ead7e4"; // system_arrowDown
const imgPin        = "https://www.figma.com/api/mcp/asset/76596250-543f-4557-a928-c751193b8e47"; // system_pin
const imgDot        = "https://www.figma.com/api/mcp/asset/0323711b-9b6a-424f-a5a2-16292f2002e4"; // 2px dot
const imgScrapOff   = "https://www.figma.com/api/mcp/asset/ad5e31a5-ece3-4d59-b82d-4e3160edeba1"; // scrap off

// ─── 검색 결과 샘플 데이터 ─────────────────────────────────────────────────────
const SEARCH_RESULTS = [
  {
    id: "emart-001",
    company: "이마트24",
    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",
    tags: ["야간알바", "주말근무", "편의점"],
    location: "서울 서초구 서초동",
    payType: "시", payTypeColor: "#00b0a6", pay: "12,000원",
    distance: "240m", date: "01/02",
  },
  {
    id: "olive-001",
    company: "CJ올리브영",
    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",
    tags: ["뷰티", "주말근무", "직원할인"],
    location: "서울 강남구 역삼동",
    payType: "시", payTypeColor: "#00b0a6", pay: "10,200원",
    distance: "350m", date: "01/03",
  },
  {
    id: "duree-001",
    company: "뚜레쥬르",
    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",
    tags: ["베이커리", "판매", "식사제공"],
    location: "서울 서초구 서초동",
    payType: "일", payTypeColor: "#ff501b", pay: "148,000원",
    distance: "500m", date: "01/01",
  },
  {
    id: "coupang-001",
    company: "쿠팡풀필먼트서비스",
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    tags: ["물류", "포장", "하루알바"],
    location: "서울 송파구 장지동",
    payType: "일", payTypeColor: "#ff501b", pay: "166,995원",
    distance: "1.3km", date: "01/04",
  },
  {
    id: "westin-001",
    company: "웨스틴서울파르나스",
    title: "[시급15,250원] 삼성역 웨스틴서울 파르나스 호텔 연회서빙",
    tags: ["서빙", "단기", "식사제공"],
    location: "서울 강남구 삼성동",
    payType: "일", payTypeColor: "#ff501b", pay: "161,890원",
    distance: "780m", date: "04/20",
  },
  {
    id: "nike-001",
    company: "나이키 강남점",
    title: "[급구/주말] 나이키 강남점 야간 알바 모집CLS 물류관리자 채용",
    tags: ["판매", "야간", "직원할인"],
    location: "서울 강남구 강남대로",
    payType: "월", payTypeColor: "#ff501b", pay: "3,000,000원",
    distance: "420m", date: "05/01",
  },
  {
    id: "korean-air-001",
    company: "대한항공",
    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",
    tags: ["상담", "4대보험", "항공할인"],
    location: "서울 강서구 공항동",
    payType: "월", payTypeColor: "#ff501b", pay: "3,200,000원",
    distance: "12km", date: "04/15",
  },
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    tags: ["사무보조", "데이터입력", "장기근무"],
    location: "서울 강남구 테헤란로",
    payType: "시", payTypeColor: "#00b0a6", pay: "12,000원",
    distance: "200m", date: "04/20",
  },
  {
    id: "coupang-logis-001",
    company: "#초보가능 #동반근무 #하루알바",
    title: "프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일",
    tags: ["물류", "하루알바", "초보가능"],
    location: "서울 송파구 장지동",
    payType: "일", payTypeColor: "#ff501b", pay: "208,040원",
    distance: "1.2km", date: "01/01",
  },
];

const RELATED_KEYWORDS = ["스타벅스", "당일알바", "커피빈코리아", "투썸플레이스", "편의점알바"];

// ─── 공통 텍스트 스타일 헬퍼 ────────────────────────────────────────────────
const T = (size, weight, lineH, color, extra = {}) => ({
  fontFamily: "Pretendard, sans-serif",
  fontSize: size,
  fontWeight: weight,
  lineHeight: lineH,
  color,
  ...extra,
});

// ─── 결과 카드 ────────────────────────────────────────────────────────────────
function ResultCard({ job, onClick }) {
  return (
    <div onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="bg-white relative px-[16px] pt-[20px] pb-[8px]">
        {/* 날짜 + 스크랩 (우상단) */}
        <div className="absolute top-[18px] right-[12px] flex items-center gap-[4px]">
          <span style={T(12, 400, "16px", "#9e9e9e")}>{job.date}</span>
          <div className="relative w-[24px] h-[24px] shrink-0">
            <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
              <img alt="스크랩" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOff} />
            </div>
          </div>
        </div>

        {/* 회사명 */}
        <p style={T(14, 700, "20px", "#171717")} className="mb-[4px] truncate pr-[80px]">{job.company}</p>

        {/* 공고명 */}
        <p style={T(16, 400, "22px", "#171717")} className="mb-[12px] line-clamp-2 pr-[80px]">{job.title}</p>

        {/* 키워드 태그 + 거리 */}
        <div className="relative flex items-center h-[24px]">
          <div className="flex items-center gap-[4px] overflow-hidden flex-1">
            {job.tags.map((tag) => (
              <span
                key={tag}
                className="shrink-0"
                style={{
                  border: "0.5px solid #e8e8e8",
                  borderRadius: 4,
                  padding: "4px 8px",
                  ...T(12, 400, "16px", "#9e9e9e"),
                  whiteSpace: "nowrap",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          {job.distance && (
            <div className="absolute right-0 flex items-center gap-[4px] bg-white pl-[8px]">
              <div className="relative w-[16px] h-[16px] shrink-0">
                <div className="absolute" style={{ inset: "12.5% 16.67%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPin} />
                </div>
              </div>
              <span style={T(12, 400, "16px", "#ff501b")}>{job.distance}</span>
            </div>
          )}
        </div>
      </div>

      {/* 구분선 */}
      <div style={{ height: 1, background: "#f4f4f4" }} />

      {/* 하단: 위치·급여 + 지원하기 */}
      <div className="flex items-center justify-between px-[16px] py-[8px]">
        <div className="flex items-center gap-[4px] flex-1 min-w-0">
          <span style={T(12, 400, "16px", "#9e9e9e")} className="shrink-0 truncate">{job.location}</span>
          <div className="relative w-[2px] h-[2px] shrink-0">
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
          </div>
          <span style={T(12, 400, "16px", "#9e9e9e")} className="shrink-0 whitespace-nowrap">
            <span style={{ color: job.payTypeColor }}>{job.payType}</span>
            {` ${job.pay}`}
          </span>
        </div>
        <button
          className="shrink-0 ml-[12px]"
          style={{
            border: "1px solid #d2d2d2",
            borderRadius: 50,
            padding: "4px 10px",
            background: "white",
            ...T(12, 400, "16px", "#6a6a6a"),
            whiteSpace: "nowrap",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          지원하기
        </button>
      </div>
    </div>
  );
}

// ─── 메인 (Suspense 감싸기용) ─────────────────────────────────────────────────
function SearchResultsInner() {
  const router = useRouter();
  const params = useSearchParams();
  const query  = params.get("q") || "";

  return (
    <div className="relative min-h-screen max-w-[900px] mx-auto bg-white">

      {/* ─── 고정 헤더 ────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white"
        style={{ borderBottom: "1px solid #f4f4f4" }}>

        {/* 검색 인풋 바 */}
        <div className="flex items-center gap-[4px] px-[12px] py-[8px] h-[56px]">
          {/* 뒤로가기 + 검색 pill */}
          <div className="flex flex-[1_0_0] items-center gap-[4px] min-w-0">
            <button className="flex items-start overflow-hidden p-[8px] shrink-0" onClick={() => router.back()}>
              <div className="relative shrink-0 w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "15.63% 12.5% 15.63% 11.46%" }}>
                  <img alt="뒤로" className="absolute inset-0 block max-w-none w-full h-full" src={imgBack} />
                </div>
              </div>
            </button>

            {/* 검색어 표시 (gray pill) */}
            <div
              className="flex flex-[1_0_0] items-center justify-end min-w-0 rounded-[40px] pl-[16px] pr-[8px] py-[6px] gap-[10px]"
              style={{ background: "#f4f4f4" }}
              onClick={() => router.push(`/search`)}
            >
              <span className="flex-[1_0_0] min-w-0 truncate" style={T(14, 500, "20px", "#171717")}>{query}</span>
              <div className="relative shrink-0 w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "16.67%" }}>
                  <img alt="지우기" className="absolute inset-0 block max-w-none w-full h-full" src={imgClear} />
                </div>
              </div>
            </div>
          </div>

          {/* 메뉴 */}
          <div className="flex items-start shrink-0">
            <button className="flex items-start overflow-hidden p-[8px] shrink-0">
              <div className="relative shrink-0 w-[24px] h-[24px] overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 17.5, height: 13.5 }}>
                    <img alt="메뉴" className="absolute inset-0 block max-w-none w-full h-full" src={imgMenuUnion} />
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* 연관 검색어 */}
        <div className="flex items-center gap-[10px] pl-[20px] py-[16px] overflow-x-auto no-scrollbar"
          style={{ borderBottom: "1px solid #f4f4f4" }}>
          <span className="shrink-0" style={T(14, 500, "20px", "#6a6a6a", { letterSpacing: "-0.07px" })}>연관</span>
          <div className="shrink-0 w-px h-[12px]" style={{ background: "#e8e8e8" }} />
          <div className="flex items-center gap-[12px] overflow-x-auto no-scrollbar">
            {RELATED_KEYWORDS.map((kw) => (
              <button
                key={kw}
                onClick={() => router.push(`/search/results?q=${encodeURIComponent(kw)}`)}
                className="shrink-0"
                style={T(14, 400, "20px", "#6a6a6a", { letterSpacing: "-0.07px", whiteSpace: "nowrap" })}
              >
                {kw}
              </button>
            ))}
          </div>
        </div>

        {/* 필터 칩 영역 */}
        <div className="flex items-center gap-[6px] px-[20px] py-[10px] overflow-x-auto no-scrollbar" style={{ borderBottom: "1px solid #e8e8e8" }}>
            <button onClick={() => router.push("/map-filter")}
              className="shrink-0 w-[34px] h-[34px] bg-white border border-[#e8e8e8] rounded-full flex items-center justify-center">
              <div className="relative shrink-0 w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                  <img alt="필터" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterIcon} />
                </div>
              </div>
            </button>
            {["업직종", "근무기간", "근무요일", "근무시간"].map((label) => (
              <button key={label} onClick={() => router.push("/map-filter")}
                className="shrink-0 h-[34px] pl-[12px] pr-[6px] py-[8px] bg-white border border-[#e8e8e8] rounded-[40px] flex items-center">
                <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">{label}</span>
                <div className="overflow-clip relative shrink-0 w-[20px] h-[20px]">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                  </div>
                </div>
              </button>
            ))}
        </div>
      </header>

      {/* ─── 스크롤 콘텐츠 ─────────────────────────────────────────────────── */}
      {/* 헤더 높이 = 56(검색바) + 52(연관) + 54(필터 1행) = 162px */}
      <div style={{ paddingTop: 162 }}>

        {/* 8px 회색 여백 */}
        <div style={{ height: 8, background: "#f4f4f4" }} />

        {/* 오타제안 */}
        <div className="flex items-center gap-[4px] px-[20px] py-[16px]" style={{ background: "#fff" }}>
          <span style={T(14, 400, "20px", "#171717")}>이것을 찾으셨나요?</span>
          <button
            onClick={() => router.push(`/search/results?q=${encodeURIComponent(query)}`)}
            style={T(14, 700, "20px", "#ff501b")}
          >
            &apos;{query}&apos;
          </button>
          <span style={T(14, 400, "20px", "#ff501b")}>검색하기</span>
        </div>

        {/* 8px 회색 여백 */}
        <div style={{ height: 8, background: "#f4f4f4" }} />

        {/* 조건미반영 안내 */}
        <div className="flex items-start gap-[6px] px-[20px] py-[12px] bg-white">
          <div className="relative w-[24px] h-[24px] shrink-0">
            <div className="absolute" style={{ inset: "16.67%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip2} />
            </div>
          </div>
          <div className="flex flex-col gap-[4px]">
            <p style={T(14, 400, "20px", "#171717", { letterSpacing: "-0.07px" })}>
              <strong style={{ fontWeight: 700 }}>상세검색 지역 조건</strong>을{" "}
              <strong style={{ fontWeight: 700 }}>미반영한 결과</strong>입니다.
            </p>
            <button className="flex items-center">
              <span style={T(12, 400, "16px", "#ff501b", { letterSpacing: "-0.06px" })}>지역 조건 반영 결과로 보기</span>
              <div className="relative w-[16px] h-[16px] overflow-hidden shrink-0">
                <div className="absolute" style={{ inset: "23.96% 34.38% 23.96% 34.37%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowRight} />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* 8px 회색 여백 */}
        <div style={{ height: 8, background: "#f4f4f4" }} />

        {/* 지도 배너 */}
        <div
          className="mx-[16px] my-[16px] rounded-[8px] flex items-center justify-between px-[16px] py-[14px]"
          style={{ background: "linear-gradient(135deg, #ff6d12 0%, #ff9e5e 100%)" }}
        >
          <div>
            <p style={T(13, 700, "19px", "#fff")}>내 주변 알바 지도로 보기</p>
            <p style={T(12, 400, "16px", "rgba(255,255,255,0.8)")}>위치 기반으로 가까운 공고 확인</p>
          </div>
          <button
            className="rounded-[20px] px-[14px] py-[6px]"
            style={{ background: "white", ...T(12, 600, "16px", "#ff6d12") }}
            onClick={() => router.push("/map")}
          >
            지도 보기
          </button>
        </div>

        {/* ListHeader: 건수 + 정렬 */}
        <div className="relative bg-white h-[48px]" style={{ borderBottom: "1px solid #e8e8e8" }}>
          {/* 건수 */}
          <div className="absolute left-[20px] top-1/2 -translate-y-1/2 flex items-center gap-px">
            <span style={T(13, 400, "19px", "#6a6a6a")}>{SEARCH_RESULTS.length.toLocaleString()}</span>
            <span style={T(13, 400, "19px", "#6a6a6a")}>건</span>
          </div>
          {/* 정렬 옵션 */}
          <div className="absolute right-[20px] top-1/2 -translate-y-1/2 flex items-center gap-[12px]">
            {/* 후기 체크박스 */}
            <div className="flex items-center gap-[4px]">
              <div className="relative w-[16px] h-[16px] overflow-hidden shrink-0">
                <div className="absolute" style={{ inset: "27.61% 15.78% 26% 19.27%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCheckbox} />
                </div>
              </div>
              <span style={T(13, 400, "19px", "#6a6a6a")}>후기</span>
            </div>
            <div className="w-px h-[12px]" style={{ background: "#f4f4f4" }} />
            {/* 등록일 */}
            <div className="flex items-center gap-[2px]">
              <span style={T(13, 400, "19px", "#6a6a6a")}>등록일 전체</span>
              <div className="relative w-[20px] h-[20px] overflow-hidden">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                </div>
              </div>
            </div>
            <div className="w-px h-[12px]" style={{ background: "#f4f4f4" }} />
            {/* 정렬 */}
            <div className="flex items-center gap-[2px]">
              <span style={T(13, 400, "19px", "#6a6a6a")}>정렬</span>
              <div className="relative w-[20px] h-[20px] overflow-hidden">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 공고 목록 */}
        <div>
          {SEARCH_RESULTS.map((job, i) => (
            <div key={job.id + i}>
              <ResultCard
                job={job}
                onClick={() => router.push(`/job-detail?id=${job.id}`)}
              />
              <div style={{ height: 1, background: "#f4f4f4" }} />
            </div>
          ))}
        </div>

        <div style={{ height: 80 }} />
      </div>

      <BottomNav />
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense>
      <SearchResultsInner />
    </Suspense>
  );
}
