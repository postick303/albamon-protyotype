"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { JobCard } from "../../components/JobCard";
import BottomNav from "@/components/BottomNav";

// ─── 에셋 ──────────────────────────────────────────────────────────────────────
const imgDot          = "https://www.figma.com/api/mcp/asset/e8b3a13a-a0aa-4c72-8727-58a7d7ec489a"; // 2px dot
const imgScrapStar    = "https://www.figma.com/api/mcp/asset/fe64de5d-6d47-4052-9ace-2fb00a746085"; // 후기 별
const imgScrapOff     = "https://www.figma.com/api/mcp/asset/ce108164-e5eb-4d4c-8c89-efa4862139e9"; // 스크랩 off
const imgArrowRight   = "https://www.figma.com/api/mcp/asset/4441445b-c80e-4fc6-8aa0-66d3f9263b86"; // 검색
const imgMenuIcon     = "https://www.figma.com/api/mcp/asset/cfe324fc-2efc-4f79-83cb-6e37d641571c"; // 메뉴
const imgSearchIcon   = "https://www.figma.com/api/mcp/asset/4441445b-c80e-4fc6-8aa0-66d3f9263b86"; // 검색
const imgAdBanner     = "https://www.figma.com/api/mcp/asset/0cab46b5-b901-4d13-93a7-042c98e3ae21"; // 광고배너
const imgTooltip      = "https://www.figma.com/api/mcp/asset/9e84df59-0c65-4d2a-8377-1d66cf67b8de"; // 툴팁
const imgFilter       = "https://www.figma.com/api/mcp/asset/cd625a81-f805-46a1-a644-d2c27ad75824"; // 필터
const imgCheckbox     = "https://www.figma.com/api/mcp/asset/a307542006a8"; // checkbox (fallback)
const imgArrowDown    = "https://www.figma.com/api/mcp/asset/aa1fcf7d-2cb1-4035-8247-1e729263dc5c"; // 아래화살표
const imgArrowSmRight = "https://www.figma.com/api/mcp/asset/1f26ed64-8517-4bcc-8624-094aac8136f8"; // 오른쪽화살표
const imgPagArrow     = "https://www.figma.com/api/mcp/asset/0a96f118-748d-4580-b71b-064298382116"; // 페이지네이션 화살표
const imgAlbamonLogo  = "https://www.figma.com/api/mcp/asset/486a753d-3eab-4bca-a3c5-9f664db8f714"; // 알바몬 로고
// emoji-quickstart 파트
const imgQsVec        = "https://www.figma.com/api/mcp/asset/fb822c54-7bbd-4a8c-aa84-da022bf05b1a";
const imgQsGroup      = "https://www.figma.com/api/mcp/asset/d377d150-3725-4154-b97e-61099c997d8f";
const imgQsUnion      = "https://www.figma.com/api/mcp/asset/4784d8e2-4f36-4b17-834c-55b2da37477b";
const imgQsEllipse    = "https://www.figma.com/api/mcp/asset/eab84d5e-5d0e-4980-9fe5-62f54a233552";

// ─── 샘플 데이터 ──────────────────────────────────────────────────────────────
const TOP_LOGO_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    time: "09:00~18:00", period: "3개월 이상", reviews: "28건",
    chips: [{ text: "4대보험", blue: true }, { text: "설립20년차" }, { text: "우량기업" }, { text: "기업인증" }],
    location: "서울 강남구 테헤란로", payType: "시", pay: "12,000원",
    date: "01/01",
  },
  {
    id: "coupang-001",
    company: "쿠팡풀필먼트서비스",
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    time: "시간협의", period: "하루(1일) 이상", reviews: "15건",
    chips: [{ text: "4대보험", blue: true }, { text: "하루알바" }, { text: "초보가능" }, { text: "동반근무" }],
    location: "서울 송파구 장지동", payType: "일", pay: "166,995원",
    date: "01/02",
  },
];

const TOP_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    time: "09:00~18:00", period: "3개월 이상", reviews: "28건",
    chips: [{ text: "4대보험", blue: true }, { text: "설립20년차" }, { text: "우량기업" }, { text: "기업인증" }],
    location: "서울 강남구 테헤란로", payType: "시", pay: "12,000원",
    date: "01/01",
  },
  {
    id: "emart-001",
    company: "이마트24",
    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",
    time: "22:00~06:00", period: "3개월 이상", reviews: "12건",
    chips: [{ text: "4대보험", blue: true }, { text: "야간알바" }, { text: "주휴수당" }],
    location: "서울 서초구 서초동", payType: "시", pay: "12,000원",
    date: "01/03",
  },
];

const _ID_CYCLE = ["coupang-logis-001", "albamon-001", "duree-001", "olive-001", "korean-air-001"];

// 일반 공고 20개
const GENERAL_JOBS = Array.from({ length: 20 }, (_, i) => ({
  id: _ID_CYCLE[i % 5],
  company: ["#초보가능 #동반근무 #하루알바", "잡코리아 알바몬", "뚜레쥬르", "CJ올리브영", "대한항공"][i % 5],
  title: [
    "프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일",
    "알바몬에서 사무보조 직원을 구합니다!",
    "뚜레쥬르 함께 할 스텝분들을 모집합니다.",
    "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",
    "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",
  ][i % 5],
  time: ["시간협의", "09:00~18:00", "06:00~14:00", "09:00~14:00", "09:00~18:00"][i % 5],
  period: ["하루(1일)", "상시모집", "1개월 이상", "3개월 이상", "1년 이상"][i % 5],
  reviews: `${(i + 1) * 3}건`,
  location: ["서울 송파구 장지동", "서울 강남구 테헤란로", "서울 서초구 서초동", "서울 강남구 역삼동", "서울 강서구 공항동"][i % 5],
  payType: ["일", "시", "일", "시", "월"][i % 5],
  pay: ["208,040원", "12,000원", "148,000원", "10,200원", "3,200,000원"][i % 5],
  date: `0${(i % 9) + 1}/0${(i % 9) + 1}`,
}));

// ─── 공통 컴포넌트 ─────────────────────────────────────────────────────────────
function Dot() {
  return (
    <div className="relative shrink-0 w-[2px] h-[2px]">
      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
    </div>
  );
}

function ScrapBtn({ className = "" }) {
  return (
    <div className={`w-[24px] h-[24px] shrink-0 ${className}`}>
      <div className="relative w-full h-full">
        <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
          <img alt="스크랩" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOff} />
        </div>
      </div>
    </div>
  );
}

function ReviewBadge({ count }) {
  return (
    <div className="flex gap-[4px] items-center shrink-0">
      <Dot />
      <div className="flex gap-[2px] items-center">
        <div className="flex items-center shrink-0">
          <div className="relative shrink-0 w-[12px] h-[12px]">
            <div className="absolute" style={{ inset: "10.42% 10.42% 14.58% 10.42%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapStar} />
            </div>
          </div>
          <span className="text-[12px] leading-[16px] text-[#3a3d5a]">후기</span>
        </div>
        <span className="text-[12px] leading-[16px] text-[#6a6a6a]">{count}</span>
      </div>
    </div>
  );
}

function Chips({ chips }) {
  return (
    <div className="flex gap-[4px] items-start flex-wrap">
      {chips.map((chip, i) => (
        <div key={i}
          className="flex items-center justify-center px-[8px] py-[4px] rounded-[4px] shrink-0"
          style={{ background: chip.blue ? "#f4fcff" : "#f8f8f8" }}>
          <span className="text-[12px] leading-[16px] whitespace-nowrap"
            style={{ color: chip.blue ? "#00a1ef" : "#6a6a6a" }}>{chip.text}</span>
        </div>
      ))}
    </div>
  );
}

function PayText({ payType, pay }) {
  return (
    <span className="text-[12px] leading-[16px]">
      <span style={{ color: "#00a1ef" }}>{payType}</span>
      <span style={{ color: "#171717" }}> {pay}</span>
    </span>
  );
}

function ApplyBtn() {
  return (
    <div className="border border-[#d2d2d2] flex items-center justify-center px-[10px] py-[4px] rounded-full shrink-0 bg-white">
      <span className="text-[12px] leading-[16px] text-[#6a6a6a]">지원하기</span>
    </div>
  );
}

// ─── M 맞춤TOP-Logo 카드 ───────────────────────────────────────────────────────
function TopLogoCard({ job }) {
  return (
    <div className="bg-white relative w-full">
      {/* 스크랩 */}
      <ScrapBtn className="absolute top-[18px] right-[12px]" />
      <div className="flex flex-col gap-[10px] pt-[20px] pb-[16px] px-[16px]">
        {/* 내용 */}
        <div className="flex gap-[16px] items-start">
          {/* 로고 80×80 */}
          <div className="shrink-0 w-[80px] h-[80px] border border-[#f4f4f4] flex items-center justify-center bg-white">
            <img src={imgAlbamonLogo} alt="" className="w-[64px] h-[12px] object-contain" />
          </div>
          {/* 텍스트 */}
          <div className="flex-1 min-w-0 flex flex-col gap-[8px]">
            <div className="flex flex-col gap-[2px]">
              <p className="text-[14px] leading-[20px] text-[#171717] truncate pr-[28px]">{job.company}</p>
              <p className="text-[16px] font-medium leading-[22px] text-[#171717]">{job.title}</p>
            </div>
            <div className="flex gap-[4px] items-center">
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.time}</span>
              <Dot />
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.period}</span>
              <ReviewBadge count={job.reviews} />
            </div>
          </div>
        </div>
        <Chips chips={job.chips} />
      </div>
      {/* 구분선 */}
      <div className="h-px bg-[#f4f4f4] mx-0" />
      {/* 하단 */}
      <div className="flex gap-[20px] items-center px-[16px] py-[8px]">
        <div className="flex-1 min-w-0 flex gap-[4px] items-center">
          <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap truncate">{job.location}</span>
          <Dot />
          <PayText payType={job.payType} pay={job.pay} />
        </div>
        <ApplyBtn />
      </div>
    </div>
  );
}

// ─── M 맞춤TOP 카드 (로고 없음) ───────────────────────────────────────────────
function TopCard({ job }) {
  return (
    <div className="bg-white relative w-full">
      <ScrapBtn className="absolute top-[18px] right-[12px]" />
      <div className="flex flex-col gap-[16px] pt-[20px] pb-[16px] px-[16px]">
        <div className="flex flex-col gap-[8px]">
          <div className="flex flex-col gap-[2px]">
            <p className="text-[14px] leading-[20px] text-[#171717] pr-[28px]">{job.company}</p>
            <p className="text-[16px] font-medium leading-[22px] text-[#171717]">{job.title}</p>
          </div>
          <div className="flex gap-[4px] items-center">
            <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.time}</span>
            <Dot />
            <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.period}</span>
            <ReviewBadge count={job.reviews} />
          </div>
        </div>
        <Chips chips={job.chips} />
      </div>
      <div className="h-px bg-[#f4f4f4]" />
      <div className="flex gap-[20px] items-center px-[16px] py-[8px]">
        <div className="flex-1 min-w-0 flex gap-[4px] items-center">
          <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap truncate">{job.location}</span>
          <Dot />
          <PayText payType={job.payType} pay={job.pay} />
        </div>
        <ApplyBtn />
      </div>
    </div>
  );
}

// ─── 일반 공고 카드 ────────────────────────────────────────────────────────────
function ListCard({ job }) {
  const router = useRouter();
  return <JobCard variant="default" {...job} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)} />;
}

// ─── 페이지네이션 ──────────────────────────────────────────────────────────────
function Pagination({ current, total, onChange }) {
  const pages = Array.from({ length: Math.min(5, total) }, (_, i) => i + 1);
  return (
    <div className="flex gap-[16px] items-center justify-center py-[40px]">
      {/* prev */}
      <button
        onClick={() => onChange(Math.max(1, current - 1))}
        className="bg-white border border-[#d2d2d2] rounded-[4px] p-[4px] flex items-center">
        <div className="relative w-[24px] h-[24px] overflow-clip rotate-180">
          <div className="absolute"
            style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
            <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
            </div>
          </div>
        </div>
      </button>
      {/* numbers */}
      <div className="flex items-center">
        {pages.map(p => (
          <button key={p}
            onClick={() => onChange(p)}
            className="flex items-center justify-center p-[4px] rounded-full w-[32px] h-[32px]">
            <span className="text-[14px] leading-[20px] text-center"
              style={{ color: p === current ? "#ff501b" : "#6a6a6a",
                fontWeight: p === current ? 500 : 400 }}>
              {p}
            </span>
          </button>
        ))}
      </div>
      {/* next */}
      <button
        onClick={() => onChange(Math.min(total, current + 1))}
        className="bg-white border border-[#d2d2d2] rounded-[4px] p-[4px] flex items-center">
        <div className="relative w-[24px] h-[24px] overflow-clip">
          <div className="absolute"
            style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
            <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function CustomPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const [alarmOn, setAlarmOn] = useState(false);
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[900px] mx-auto">

      {/* ── 고정 헤더 ── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white border-b border-[#f4f4f4]"
        style={{ height: 56 }}>
        <div className="flex items-center justify-between h-full pl-[20px] pr-[12px]">
          <span className="text-[16px] font-bold leading-[22px] text-[#171717]">맞춤알바</span>
          <div className="flex items-center">
            {/* 검색 */}
            <button className="flex items-center justify-center p-[8px]">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "11.52% 12.43% 16.46% 12.21%" }}>
                  <img alt="검색" className="absolute inset-0 block max-w-none w-full h-full" src={imgSearchIcon} />
                </div>
              </div>
            </button>
            {/* 메뉴 */}
            <button className="flex items-center justify-center p-[8px]">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute inset-0 overflow-clip flex items-center justify-center">
                  <div className="w-[17.5px] h-[13.5px] relative">
                    <img alt="메뉴" className="absolute inset-0 block max-w-none w-full h-full" src={imgMenuIcon} />
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── 스크롤 영역 ── */}
      <main className="flex-1" style={{ paddingTop: 56, paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

        {/* 탭 */}
        <div className="relative h-[48px] bg-white border-b border-[#e8e8e8]">
          {/* 맞춤조건1 */}
          <button
            onClick={() => setActiveTab(0)}
            className="absolute left-0 top-0 w-1/2 h-full flex items-center justify-center">
            <span className="text-[13px] leading-[19px]"
              style={{ fontWeight: activeTab === 0 ? 500 : 400,
                color: activeTab === 0 ? "#171717" : "#9e9e9e" }}>
              맞춤조건1
            </span>
            {activeTab === 0 && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#ff501b]" />
            )}
          </button>
          {/* + 조건추가 */}
          <button
            onClick={() => setActiveTab(1)}
            className="absolute right-0 top-0 w-1/2 h-full flex items-center justify-center">
            <span className="text-[13px] leading-[19px]"
              style={{ fontWeight: activeTab === 1 ? 500 : 400,
                color: activeTab === 1 ? "#171717" : "#9e9e9e" }}>
              + 조건추가
            </span>
            {activeTab === 1 && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#ff501b]" />
            )}
          </button>
        </div>

        {/* 8px 구분 */}
        <div className="h-[8px] bg-[#f4f4f4]" />

        {/* 알림 스위치 */}
        <div className="bg-white border-b border-[#f4f4f4] flex gap-[8px] items-center justify-end pr-[20px] py-[12px]">
          <span className="text-[13px] leading-[19px] text-[#6a6a6a]">맞춤알바정보 알림받기</span>
          {/* 토글 */}
          <button
            onClick={() => setAlarmOn(v => !v)}
            className="flex items-center pl-[2px] py-[2px] rounded-full w-[26px] shrink-0 transition-colors"
            style={{ background: alarmOn ? "#ff501b" : "#b8b8b8" }}>
            <div className="bg-white rounded-full w-[12px] h-[12px] shadow-sm transition-transform"
              style={{ transform: alarmOn ? "translateX(10px)" : "translateX(0)" }} />
          </button>
        </div>

        {/* 바로출근 배너 */}
        <div className="bg-white border-b border-[#f4f4f4] flex gap-[6px] h-[48px] items-center justify-end px-[20px]">
          {/* emoji-quickstart 20×20 */}
          <div className="relative shrink-0 w-[20px] h-[20px] overflow-clip">
            <div className="absolute" style={{ inset: "26.33% 12.92% 12.07% 7.65%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsVec} />
            </div>
            <div className="absolute" style={{ inset: "62.81% 44.93% 3.86% 13.88%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsGroup} />
            </div>
            <div className="absolute" style={{ inset: "8.55% 9.38% 17.92% 17.78%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsUnion} />
            </div>
            <div className="absolute" style={{ inset: "30.32% 31.53% 43.07% 41.86%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsEllipse} />
            </div>
          </div>
          <div className="flex items-center">
            <span className="text-[13px] leading-[19px] font-bold text-[#ff501b] underline">여기서 바로출근 설정</span>
            <span className="text-[13px] leading-[19px] text-[#6a6a6a]">하고 더 빠르게 일하자!</span>
            <div className="relative w-[20px] h-[20px] shrink-0">
              <div className="absolute" style={{ inset: "16.67%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip} />
              </div>
            </div>
          </div>
        </div>

        {/* 필터 */}
        <div className="bg-white border-b border-[#e8e8e8] relative h-[52px] flex items-center">
          <span className="absolute left-[20px] text-[14px] leading-[20px] text-[#b8b8b8]">
            검색조건을 추가해보세요.
          </span>
          <div className="absolute right-0 top-0 bottom-0 flex items-center pr-[20px] pl-[32px]"
            style={{ background: "linear-gradient(to right, transparent, white 60%)" }}>
            <div className="relative w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                <img alt="필터" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilter} />
              </div>
            </div>
          </div>
        </div>

        {/* 리스트 헤더 */}
        <div className="bg-white relative h-[48px] border-b border-[#e8e8e8]">
          {/* 좌: 건수 */}
          <div className="absolute left-[20px] top-1/2 -translate-y-1/2 flex items-center gap-[1px]">
            <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a]">1,000</span>
            <span className="text-[13px] leading-[19px] text-[#6a6a6a]">건</span>
          </div>
          {/* 우: 정렬 옵션 */}
          <div className="absolute right-[20px] top-1/2 -translate-y-1/2 flex gap-[12px] items-center">
            {/* 후기 체크 */}
            <div className="flex gap-[4px] items-center">
              <div className="relative w-[16px] h-[16px] overflow-clip">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="1" width="14" height="14" rx="2" stroke="#d2d2d2" strokeWidth="1.2"/>
                </svg>
              </div>
              <span className="text-[13px] leading-[19px] text-[#6a6a6a]">후기</span>
            </div>
            <div className="w-px h-[12px] bg-[#f4f4f4]" />
            {/* 등록일 */}
            <button className="flex gap-[2px] items-center">
              <span className="text-[13px] leading-[19px] text-[#6a6a6a]">등록일 전체</span>
              <div className="relative w-[20px] h-[20px] overflow-clip">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                </div>
              </div>
            </button>
            <div className="w-px h-[12px] bg-[#f4f4f4]" />
            {/* 정렬 */}
            <button className="flex gap-[2px] items-center">
              <span className="text-[13px] leading-[19px] text-[#6a6a6a]">정렬</span>
              <div className="relative w-[20px] h-[20px] overflow-clip">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* 광고 배너 */}
        <img alt="광고" className="block w-full" src={imgAdBanner} />

        {/* ── 상품 영역 ── */}
        <div className="bg-[#f8f8f8]">

          {/* M 맞춤TOP-Logo */}
          <div className="flex items-center gap-[8px] pt-[20px] pb-[12px] px-[20px]">
            <span className="text-[14px] font-medium leading-[20px] text-[#171717]">M 맞춤TOP-Logo</span>
            <button className="flex items-center">
              <span className="text-[12px] leading-[16px] text-[#6a6a6a]">상품안내</span>
              <div className="relative w-[16px] h-[16px] overflow-clip">
                <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowSmRight} />
                </div>
              </div>
            </button>
          </div>

          {TOP_LOGO_JOBS.map((job, i) => (
            <div key={i}>
              <TopLogoCard job={job} />
              {i < TOP_LOGO_JOBS.length - 1 && <div className="h-[8px] bg-[#f4f4f4]" />}
            </div>
          ))}

          <div className="h-[8px] bg-[#f4f4f4]" />

          {/* M 맞춤TOP */}
          <div className="flex items-center gap-[8px] pt-[20px] pb-[12px] px-[20px]">
            <span className="text-[14px] font-medium leading-[20px] text-[#171717]">M 맞춤TOP</span>
            <button className="flex items-center">
              <span className="text-[12px] leading-[16px] text-[#6a6a6a]">상품안내</span>
              <div className="relative w-[16px] h-[16px] overflow-clip">
                <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowSmRight} />
                </div>
              </div>
            </button>
          </div>

          {TOP_JOBS.map((job, i) => (
            <div key={i}>
              <TopCard job={job} />
              {i < TOP_JOBS.length - 1 && <div className="h-[8px] bg-[#f4f4f4]" />}
            </div>
          ))}

          <div className="h-[8px] bg-[#f4f4f4]" />
        </div>

        {/* ── 일반 공고 20개 ── */}
        <div className="bg-white">
          {GENERAL_JOBS.map((job, i) => (
            <div key={i}>
              <ListCard job={job} />
              {i < GENERAL_JOBS.length - 1 && (
                <div className="h-px bg-[#e8e8e8]" />
              )}
            </div>
          ))}
        </div>

        {/* 페이지네이션 */}
        <div className="h-[8px] bg-[#f4f4f4]" />
        <div className="bg-white">
          <Pagination current={page} total={5} onChange={setPage} />
        </div>

      </main>

      <BottomNav active="home" />
    </div>
  );
}
