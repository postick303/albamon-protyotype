"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import FilterBottomSheet from "../../components/FilterBottomSheet";
import BottomNav from "@/components/BottomNav";

// ─── Figma 에셋 ────────────────────────────────────────────────────────────────
const imgLogoAm       = "https://www.figma.com/api/mcp/asset/3d6a7498-e126-4a24-af0b-d6609909aec3";
const imgDSampleLogo22 = "https://www.figma.com/api/mcp/asset/b3d67f3d-6e81-4193-ab00-caffc31056f0"; // 뚜레쥬르
const imgImage79390    = "https://www.figma.com/api/mcp/asset/a12d9905-474e-43df-afe6-7e7e1b44ce5b"; // 이마트
const imgImage79379    = "https://www.figma.com/api/mcp/asset/d8e4ed39-ad59-42dd-9ba6-c5149f8c76e5"; // 쿠팡
const imgDSampleLogo26 = "https://www.figma.com/api/mcp/asset/143ec7cd-621e-4ed0-ae4c-52d2b32fdd7b"; // 대한항공
const imgDSampleLogo21 = "https://www.figma.com/api/mcp/asset/bb93dcc8-20c7-4257-9ebc-a9c83b7ff6aa"; // 올리브영
const imgDSampleLogo23 = "https://www.figma.com/api/mcp/asset/66f7ef33-f9ed-434e-8c3f-4f2b47850d09"; // 이마트2
const imgHot           = "https://www.figma.com/api/mcp/asset/9138d691-bfba-4a78-8574-924714fb4d49";
const imgSubtract      = "https://www.figma.com/api/mcp/asset/96b19783-b282-4c87-ad07-541661941740"; // 당일 아이콘 (system-daypay)
// 퀵메뉴 (emoji 컴포넌트 내부 에셋)
const imgQAlbaz   = "https://www.figma.com/api/mcp/asset/3e944e6f-0fa3-4f5a-8137-b4c63c3af60d"; // emoji-albaz (제트) - Group
const imgQFit     = "https://www.figma.com/api/mcp/asset/2082f4cb-1d33-410f-b182-93b31bf47053"; // emoji-passassay (맞춤)
const imgQRegion  = "https://www.figma.com/api/mcp/asset/0e0eddb4-5751-4a89-ad46-1a3e7d1009cc"; // emoji-place2 (지역별)
const imgQCal     = "https://www.figma.com/api/mcp/asset/4266d4bf-b289-41bd-9cc7-51d0871bac4e"; // emoji-date 달력
const imgQClock   = "https://www.figma.com/api/mcp/asset/273605cf-f7c5-40bc-8c45-92446e4b4960"; // emoji-date 시계
const imgQUrgent  = "https://www.figma.com/api/mcp/asset/dad44640-59f3-491d-930b-fc22f091c7b4"; // emoji-emergency (급구)
// 필터
const imgFilterIcon = "https://www.figma.com/api/mcp/asset/77647ff8-d6b7-4f24-a05f-92aad5074e6d"; // sistem-filter02
const imgArrowDown  = "https://www.figma.com/api/mcp/asset/328e588b-7548-42a9-83fb-39a1a1a919b9"; // system-arrowdown (right arrow, rotated 90deg)
// 불 이모지
const imgFireV1 = "https://www.figma.com/api/mcp/asset/7716b9ba-aadd-467e-bf54-0bbf863b0f08";
const imgFireV2 = "https://www.figma.com/api/mcp/asset/71555820-2f9e-4fea-9165-1e74c6066b75";
// 일반 공고 섹션 에셋
const imgKoreanAir      = "https://www.figma.com/api/mcp/asset/95f23c44-4b87-4718-bd22-4506fe60b17b"; // 대한항공
const imgCoupangLogis   = "https://www.figma.com/api/mcp/asset/95245c42-5e82-47c8-bcff-21a6cd34114d"; // 쿠팡 로지스틱스
const imgPinIcon        = "https://www.figma.com/api/mcp/asset/84a27664-ce70-46ff-a59d-6de50f33b64f"; // 위치 핀 아이콘 (system-pincontain)
// 콕! 찍은 알바 섹션 에셋
const imgNike           = "https://www.figma.com/api/mcp/asset/bc799736-ebf5-40a4-b8db-b647946c4107"; // 나이키
// GNB 에셋
const imgGnbPin         = "https://www.figma.com/api/mcp/asset/95fa2be4-9bfb-4c95-bcf8-ef0875a70b9d"; // 위치 핀 (주황)
const imgGnbChevron     = "https://www.figma.com/api/mcp/asset/c14cc11b-471d-4d5d-8384-d0176271e66a"; // 아래 화살표
const imgGnbSearch      = "https://www.figma.com/api/mcp/asset/e06b717b-22ef-4df8-afb0-20be03b46b65"; // 검색 아이콘
const imgGnbMenu        = "https://www.figma.com/api/mcp/asset/a0ea824b-436c-4ccd-a0e7-d32501fb2032"; // 메뉴 아이콘

// ─── AI 추천 공고 데이터 (캐러셀 3개씩) ────────────────────────────────────────
const AI_CAROUSEL = [
  [
    { id: "duree-001",       company: "뚜레쥬르",          location: "서초동",    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                        payType: "일급", pay: "148,000원", badge: "당일", logo: imgDSampleLogo22 },
    { id: "emart-001",       company: "이마트",            location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",                  payType: "시급", pay: "12,000원",  badge: null,   logo: imgImage79390 },
    { id: "olive-001",       company: "CJ올리브영",        location: "서초동",    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",    payType: "시급", pay: "10,200원",  badge: null,   logo: imgDSampleLogo21 },
  ],
  [
    { id: "coupang-001",     company: "쿠팡풀필먼트서비스", location: "송파구",    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",                payType: "일급", pay: "166,995원", badge: null,   logo: imgImage79379 },
    { id: "korean-air-001",  company: "대한항공",          location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",              payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
    { id: "emart-001",       company: "이마트",            location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",                  payType: "시급", pay: "12,000원",  badge: null,   logo: imgDSampleLogo23 },
  ],
  [
    { id: "albamon-001",     company: "잡코리아 알바몬",   location: "서울 전체", title: "알바몬에서 사무보조 직원을 구합니다!",                          payType: "시급", pay: "12,000원",  badge: "HOT",  logo: null },
    { id: "duree-001",       company: "뚜레쥬르",          location: "서초동",    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                        payType: "일급", pay: "148,000원", badge: "당일", logo: imgDSampleLogo22 },
    { id: "korean-air-001",  company: "대한항공",          location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",              payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
  ],
  [
    { id: "olive-001",       company: "CJ올리브영",        location: "역삼동",    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",    payType: "시급", pay: "10,200원",  badge: null,   logo: imgDSampleLogo21 },
    { id: "coupang-001",     company: "쿠팡풀필먼트서비스", location: "송파구",    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",                payType: "일급", pay: "166,995원", badge: "HOT",  logo: imgImage79379 },
    { id: "emart-001",       company: "이마트",            location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",                  payType: "시급", pay: "12,000원",  badge: null,   logo: imgDSampleLogo23 },
  ],
  [
    { id: "korean-air-001",  company: "대한항공",          location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",              payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
    { id: "albamon-001",     company: "잡코리아 알바몬",   location: "서울 전체", title: "알바몬에서 사무보조 직원을 구합니다!",                          payType: "시급", pay: "12,000원",  badge: "HOT",  logo: null },
    { id: "duree-001",       company: "뚜레쥬르",          location: "서초동",    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                        payType: "일급", pay: "148,000원", badge: "당일", logo: imgDSampleLogo22 },
  ],
];

// 적극 채용중 (3-column grid carousel)
const FOCUS_ROWS = [
  [
    { id: "albamon-001",    company: "잡코리아 알바몬",    location: "서울 전체", title: "알바몬에서 사무보조 직원을 구합니다!",                       payType: "시급", pay: "12,000원",  badge: "HOT",  logo: null,           isAm: true },
    { id: "duree-001",      company: "뚜레쥬르",           location: "서초동",    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                     payType: "일급", pay: "148,000원", badge: "당일", logo: imgDSampleLogo22 },
    { id: "coupang-001",    company: "쿠팡풀필먼트서비스",  location: "송파구",    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",              payType: "일급", pay: "166,995원", badge: null,   logo: imgImage79379 },
  ],
  [
    { id: "emart-001",      company: "이마트",             location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",               payType: "시급", pay: "12,000원",  badge: null,   logo: imgImage79390 },
    { id: "coupang-001",    company: "쿠팡풀필먼트서비스",  location: "송파구",    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",              payType: "일급", pay: "166,995원", badge: null,   logo: imgImage79379 },
    { id: "olive-001",      company: "CJ올리브영",         location: "서초동",    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", payType: "시급", pay: "10,200원",  badge: null,   logo: imgDSampleLogo21 },
  ],
  [
    { id: "korean-air-001", company: "대한항공",           location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",           payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
    { id: "olive-001",      company: "CJ올리브영",         location: "서초동",    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", payType: "시급", pay: "10,200원",  badge: null,   logo: imgDSampleLogo21 },
    { id: "albamon-001",    company: "잡코리아 알바몬",    location: "서울 전체", title: "알바몬에서 사무보조 직원을 구합니다!",                       payType: "시급", pay: "12,000원",  badge: "HOT",  logo: null,           isAm: true },
  ],
];

const QUICK_MENU = [
  { label: "제트",   type: "albaz",     href: "/jet" },
  { label: "맞춤",   type: "passassay", href: "/custom" },
  { label: "지역별", type: "place2",    href: "/region" },
  { label: "단기",   type: "date",      href: "/short-term" },
  { label: "급구",   type: "emergency", href: "/urgent" },
];

const FILTER_CHIPS = [
  { id: "job",    label: "하는 일" },
  { id: "period", label: "일하는 기간" },
  { id: "day",    label: "일하는 요일" },
  { id: "time",   label: "일하는 시간" },
];

// 콕! 찍은 알바 (3×3 FocusCard grid)
const FOCUS_ROWS_AD = [
  [
    { id: "nike-001",       company: "나이키",             location: "서초동",    title: "[급구/주말] 나이키 강남점 야간 알바 모집CLS 물류관리자 채용", payType: "월급", pay: "300만원",   badge: "HOT",  logo: imgNike },
    { id: "duree-001",      company: "뚜레쥬르",           location: "서초동",    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",                     payType: "일급", pay: "148,000원", badge: "당일", logo: imgDSampleLogo22 },
    { id: "emart-001",      company: "이마트",             location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",               payType: "시급", pay: "12,000원",  badge: null,   logo: imgImage79390 },
  ],
  [
    { id: "emart-001",      company: "이마트",             location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",               payType: "시급", pay: "12,000원",  badge: null,   logo: imgDSampleLogo23 },
    { id: "coupang-001",    company: "쿠팡풀필먼트서비스",  location: "송파구",    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",              payType: "일급", pay: "166,995원", badge: null,   logo: imgImage79379 },
    { id: "korean-air-001", company: "대한항공",           location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",           payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
  ],
  [
    { id: "korean-air-001", company: "대한항공",           location: "공항동",    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",           payType: "월급", pay: "320만원",   badge: null,   logo: imgDSampleLogo26 },
    { id: "olive-001",      company: "CJ올리브영",         location: "서초동",    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", payType: "시급", pay: "10,200원",  badge: null,   logo: imgDSampleLogo21 },
    { id: "emart-001",      company: "이마트",             location: "서초동",    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",               payType: "시급", pay: "12,000원",  badge: null,   logo: imgImage79390 },
  ],
];

// 일반 공고 (ListBasicSection)
const LIST_BASIC_JOBS = [
  {
    id: "korean-air-001",
    company: "대한항공",
    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",
    payType: "월급", pay: "320만원",
    logo: imgKoreanAir,
    tags: ["강서구", "09:00~18:00", "단기알바"],
  },
  {
    id: "westin-001",
    company: "웨스틴서울파르나스",
    title: "[시급15,250원] 삼성역 웨스틴서울 파르나스 호텔 연회서빙",
    payType: "일급", pay: "161,890원",
    logo: null,
    tags: ["삼성동", "시간협의", "단기알바", "친구와함께"],
  },
  {
    id: "coupang-logis-001",
    company: "#초보가능 #동반근무 #하루알바",
    title: "[기간한정!]쿠팡알바 29만원 인센티브 선착순 지급! 셔틀/원하는날/단기/학력 경력무관",
    payType: "일급", pay: "161,890원",
    logo: imgCoupangLogis,
    tags: ["양재시민의숲", "시간협의", "하루알바", "장년가능"],
  },
];

// ─── 퀵메뉴 이모지 컴포넌트 ────────────────────────────────────────────────────
function QuickMenuEmoji({ type }) {
  // emoji-albaz (제트): Group inset 12.5% 0 12.54% 0
  if (type === "albaz") return (
    <div className="relative shrink-0 w-[32px] h-[32px]">
      <div className="absolute" style={{ inset: "12.5% 0 12.54% 0" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQAlbaz} />
      </div>
    </div>
  );
  // emoji-passassay (맞춤): default inset 0 0 6.25% 6.25%
  if (type === "passassay") return (
    <div className="relative shrink-0 w-[32px] h-[32px]">
      <div className="absolute" style={{ inset: "0 0 6.25% 6.25%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQFit} />
      </div>
    </div>
  );
  // emoji-place2 (지역별): default inset 3.13% 3.12% 3.12% 3.13%
  if (type === "place2") return (
    <div className="relative shrink-0 w-[32px] h-[32px]">
      <div className="absolute" style={{ inset: "3.13% 3.12% 3.12% 3.13%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQRegion} />
      </div>
    </div>
  );
  // emoji-date (단기): 달력 + 시계 두 이미지
  if (type === "date") return (
    <div className="relative shrink-0 w-[32px] h-[32px]">
      <div className="absolute" style={{ inset: "6.25% 8.06% 13.57% 3.13%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQCal} />
      </div>
      <div className="absolute" style={{ inset: "45.72% 3.13% 4.93% 47.53%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQClock} />
      </div>
    </div>
  );
  // emoji-emergency (급구): default inset 6.25% 9.72% 6.25% 12.5%
  return (
    <div className="relative shrink-0 w-[32px] h-[32px]">
      <div className="absolute" style={{ inset: "6.25% 9.72% 6.25% 12.5%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQUrgent} />
      </div>
    </div>
  );
}

// ─── 공통 아이콘 ──────────────────────────────────────────────────────────────
function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="10" cy="10" r="6.5" stroke="#1a1a1e" strokeWidth="1.6" />
      <path d="M15 15L19 19" stroke="#1a1a1e" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 3a6 6 0 00-6 6v4.5l-1.5 2h15L17 13.5V9a6 6 0 00-6-6z" stroke="#1a1a1e" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 18a2 2 0 004 0" stroke="#1a1a1e" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function BookmarkIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4 3h10a1 1 0 011 1v10.9a.5.5 0 01-.776.416L9 13.118l-5.224 2.68A.5.5 0 013 15.382V4a1 1 0 011-1z"
        fill={filled ? "#ff6d12" : "none"} stroke={filled ? "#ff6d12" : "#c5c9cf"} strokeWidth="1.5" />
    </svg>
  );
}

// ─── 로고 컴포넌트 ────────────────────────────────────────────────────────────
function CompanyLogo({ logo, logoText, logoColor, size = 70, bgSize = 28 }) {
  // bgSize: 내부 흰 배경 박스 크기
  return (
    <div className="bg-white rounded-[6px] overflow-hidden flex items-center justify-center shrink-0"
      style={{ width: bgSize, height: bgSize }}>
      {logo
        ? <img src={logo} alt="" className="w-full h-full object-contain" />
        : logoText
          ? <span className="font-bold text-white text-[10px] flex items-center justify-center w-full h-full rounded-[6px]"
              style={{ background: logoColor || "#ff6d12", fontSize: 10 }}>{logoText}</span>
          : <div className="w-full h-full rounded-[6px] flex items-center justify-center font-bold text-white text-[10px]"
              style={{ background: "#ff6d12" }}>AM</div>
      }
    </div>
  );
}

function ListJobLogo({ logo, logoText, logoColor }) {
  return (
    <div className="shrink-0 w-[48px] h-[48px] rounded-[10px] overflow-hidden flex items-center justify-center"
      style={{ background: logo ? "#fff" : (logoColor || "#ff6d12"), border: logo ? "1px solid #f0f1f3" : "none" }}>
      {logo
        ? <img src={logo} alt="" className="w-full h-full object-contain p-[6px]" />
        : <span className="font-bold text-white text-[12px]">{logoText || "AM"}</span>
      }
    </div>
  );
}

// ─── 뱃지 ─────────────────────────────────────────────────────────────────────
function HotBadge() {
  return (
    <div className="flex items-center justify-center px-[6px] py-[4px] rounded-[8px] shrink-0"
      style={{ background: "linear-gradient(-60deg, #f76707 5%, #fa5252 103%)" }}>
      <span className="text-white font-bold" style={{ fontSize: 10, lineHeight: 1, letterSpacing: "0.5px" }}>HOT</span>
    </div>
  );
}
function DayBadge() {
  return (
    <div className="flex items-center gap-[2px]">
      {/* system-daypay 14×14 */}
      <div className="relative shrink-0 w-[14px] h-[14px] overflow-clip">
        <div className="absolute" style={{ inset: "12.88% 12.78% 13.13% 0.9%" }}>
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSubtract} />
        </div>
      </div>
      <span className="text-[12px] font-semibold leading-[16px]" style={{ color: "#f0b500" }}>당일</span>
    </div>
  );
}
function AdTag() {
  return (
    <div className="border border-[#d5d8dc] h-[20px] flex items-center justify-center px-[6px] rounded-[4px] shrink-0">
      <span className="text-[11px] font-semibold leading-none text-[#afb5be]">AD</span>
    </div>
  );
}

// ─── AI 추천 캐러셀 카드 ──────────────────────────────────────────────────────
function AiJobRow({ job, onClick }) {
  return (
    <div className="flex flex-col gap-[4px]" onClick={onClick} style={{ cursor: "pointer" }}>
      {/* 회사 · 지역 */}
      <div className="flex items-center gap-[4px]">
        <span className="text-[14px] font-normal leading-[20px] text-[#575f6c] truncate max-w-[120px]">{job.company}</span>
        <span className="w-[2px] h-[2px] rounded-full bg-[#afb5be] shrink-0" />
        <span className="text-[14px] font-normal leading-[20px] text-[#575f6c] shrink-0">{job.location}</span>
      </div>
      {/* 공고 제목 */}
      <p className="text-[15px] font-medium leading-[22px] text-[#1a1a1e] overflow-hidden text-ellipsis whitespace-nowrap">{job.title}</p>
      {/* 급여 */}
      <div className="flex items-center gap-[4px]">
        <span className="text-[14px] font-medium leading-[20px] text-[#ff6d12]">{job.payType}</span>
        <span className="text-[14px] font-medium leading-[20px] text-[#1a1a1e]">{job.pay}</span>
        {job.badge === "당일" && <DayBadge />}
      </div>
    </div>
  );
}

// ─── 적극채용중 카드 (200px) ──────────────────────────────────────────────────
function FocusCard({ job, onClick }) {
  return (
    <div className="bg-white rounded-[16px] p-[16px] flex flex-col gap-[12px] shrink-0 w-[200px] md:w-auto"
      onClick={onClick} style={{ cursor: "pointer" }}>
      {/* 상단: 로고 + 뱃지 */}
      <div className="flex items-start justify-between">
        <div className="w-[64px] h-[28px] bg-white rounded-[6px] border border-[#f0f1f3] overflow-hidden flex items-center justify-center">
          {job.isAm
            ? (
              <div className="relative w-full h-full overflow-hidden">
                <img src={imgLogoAm} alt="알바몬"
                  className="absolute"
                  style={{ width: 84, height: 15, left: "calc(50% + 10px)", top: "calc(50% + 0.5px)", transform: "translate(-50%, -50%)", maxWidth: "none" }} />
              </div>
            )
            : job.logo
              ? <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
              : null
          }
        </div>
      </div>

      {/* 하단: 공고 정보 */}
      <div className="flex flex-col gap-[4px]">
        <div className="flex items-center gap-[4px]">
          <span className="text-[14px] text-[#575f6c] truncate max-w-[80px]">{job.company}</span>
          <span className="w-[2px] h-[2px] rounded-full bg-[#afb5be] shrink-0" />
          <span className="text-[14px] text-[#575f6c] shrink-0">{job.location}</span>
        </div>
        <p className="text-[15px] font-medium text-[#1a1a1e] leading-[22px] line-clamp-2" style={{ height: 44 }}>{job.title}</p>
        <div className="flex items-center gap-[6px]">
          <span className="text-[14px] font-medium text-[#ff6d12]">{job.payType}</span>
          <span className="text-[14px] font-medium text-[#1a1a1e]">{job.pay}</span>
          {job.badge === "당일" && <DayBadge />}
        </div>
      </div>
    </div>
  );
}

// ─── 일반 공고 카드 (AMBasicJobCard) ─────────────────────────────────────────
function BasicJobCard({ job, onClick }) {
  return (
    <div className="bg-white rounded-[16px] pt-[16px] px-[20px] pb-[20px] flex flex-col gap-[12px] w-full"
      onClick={onClick} style={{ cursor: "pointer" }}>
      {/* 회사명 */}
      <div className="h-[28px] flex items-center">
        <p className="text-[14px] font-normal leading-[22px] text-[#575f6c] overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-w-0">
          {job.company}
        </p>
      </div>
      {/* 제목 + 급여 + 로고 */}
      <div className="flex items-center gap-[8px]">
        <div className="flex flex-col gap-[4px] flex-1 min-w-0">
          <p className="text-[17px] font-semibold leading-[26px] text-[#1a1a1e] overflow-hidden"
            style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
            {job.title}
          </p>
          <div className="flex items-center gap-[4px]">
            <span className="text-[15px] font-medium leading-[22px] text-[#ff6d12]">{job.payType}</span>
            <span className="text-[15px] font-medium leading-[22px] text-[#1a1a1e]">{job.pay}</span>
          </div>
        </div>
        {job.logo && (
          <div className="shrink-0 w-[72px] h-[72px] rounded-[12px] border-[0.5px] border-[#e6e8ea] bg-white overflow-hidden flex items-center justify-center p-[4px]">
            <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      {/* 태그 칩 */}
      {job.tags && job.tags.length > 0 && (
        <div className="flex items-center gap-[6px] overflow-x-auto no-scrollbar flex-nowrap h-[32px]">
          {job.tags.map((tag, i) => (
            <div key={i} className="h-[32px] flex items-center gap-[2px] px-[12px] bg-[#f6f7f8] rounded-full shrink-0">
              {i === 0 && (
                // system-pincontain 16×16
                <div className="relative shrink-0 w-[16px] h-[16px]">
                  <div className="absolute" style={{ inset: "8.34% 14.58% 8.33% 14.58%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinIcon} />
                  </div>
                </div>
              )}
              <span className="text-[12px] font-medium leading-[18px] text-[#575f6c] whitespace-nowrap">{tag}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
// 무한 순환용 확장 배열: [마지막 클론, ...실제, 첫 클론]
const AI_N = AI_CAROUSEL.length;
const AI_EXTENDED = [AI_CAROUSEL[AI_N - 1], ...AI_CAROUSEL, AI_CAROUSEL[0]];

export default function HomePage() {
  const router = useRouter();
  const goToDetail = (id) => router.push(`/job-detail?id=${id}`);

  const CARD_W = 306;
  const CARD_GAP = 8;

  // aiPage: 논리 인덱스 (0..AI_N-1), 인디케이터와 스케일에 사용
  const [aiPage, setAiPage] = useState(0);
  const [filterValues, setFilterValues] = useState({ job: null, period: null, day: null, time: null });
  const [filterOpen, setFilterOpen] = useState(false);
  const [carouselContainerWidth, setCarouselContainerWidth] = useState(390);
  const [headerStuck, setHeaderStuck] = useState(false);
  const [filterStuck, setFilterStuck] = useState(false);
  const carouselRef = useRef(null);
  const loopTimerRef = useRef(null);
  const headerSentinelRef = useRef(null);
  const filterSentinelRef = useRef(null);

  useEffect(() => {
    const hObs = new IntersectionObserver(([e]) => setHeaderStuck(!e.isIntersecting), { threshold: 0 });
    if (headerSentinelRef.current) hObs.observe(headerSentinelRef.current);
    const fObs = new IntersectionObserver(([e]) => setFilterStuck(!e.isIntersecting), { threshold: 0, rootMargin: "-57px 0px 0px 0px" });
    if (filterSentinelRef.current) fObs.observe(filterSentinelRef.current);
    return () => { hObs.disconnect(); fObs.disconnect(); };
  }, []);

  // 초기 스크롤 + debounced resize (ResizeObserver 미사용 → 수직 스크롤 중 흔들림 방지)
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    setCarouselContainerWidth(el.clientWidth);
    // DOM index 1 = 실제 첫 카드 (앞에 마지막 클론이 위치)
    el.scrollLeft = 1 * (CARD_W + CARD_GAP);

    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (carouselRef.current) {
          setCarouselContainerWidth(carouselRef.current.clientWidth);
        }
      }, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
      if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
    };
  }, []);

  const CAROUSEL_PAD = Math.max(20, Math.round((carouselContainerWidth - CARD_W) / 2));

  function handleScroll(e) {
    const el = e.currentTarget;
    const domIdx = Math.round(el.scrollLeft / (CARD_W + CARD_GAP));

    // DOM → 논리 인덱스 변환
    let logical;
    if (domIdx <= 0) logical = AI_N - 1;          // 마지막 클론
    else if (domIdx >= AI_N + 1) logical = 0;      // 첫 클론
    else logical = domIdx - 1;
    setAiPage(logical);

    // 스크롤이 멈춘 후 클론 위치에 있으면 실제 카드로 순간 이동
    if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
    loopTimerRef.current = setTimeout(() => {
      const cur = Math.round(el.scrollLeft / (CARD_W + CARD_GAP));
      if (cur <= 0) {
        el.scrollLeft = AI_N * (CARD_W + CARD_GAP); // 실제 마지막 카드
      } else if (cur >= AI_N + 1) {
        el.scrollLeft = 1 * (CARD_W + CARD_GAP);    // 실제 첫 카드
      }
    }, 320);
  }

  function scrollToCard(logicalIndex) {
    const el = carouselRef.current;
    if (el) el.scrollTo({ left: (logicalIndex + 1) * (CARD_W + CARD_GAP), behavior: "smooth" });
    setAiPage(logicalIndex);
  }

  return (
    <div className="bg-white min-h-screen max-w-[900px] mx-auto" style={{ paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          1. AI 추천 알바 섹션
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {/* ─── 상단 헤더 (sticky) ──────────────────────────────────────────────── */}
      <div ref={headerSentinelRef} className="h-px" />
      <div
        className={`sticky top-0 z-50 flex items-center justify-between px-[16px] py-[8px] transition-all duration-200 ${headerStuck ? "backdrop-blur-md" : ""}`}
        style={{ background: headerStuck ? "rgba(255,255,255,0.85)" : "linear-gradient(145deg, #fff6ee 0%, #fff0f7 100%)" }}>
        <button className="flex items-center gap-[4px] py-[6px]">
          <div className="relative shrink-0 w-[20px] h-[20px] overflow-clip">
            <div className="absolute" style={{ inset: "8.33% 14.58% 8.34% 14.58%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgGnbPin} />
            </div>
          </div>
          <span className="text-[18px] font-bold leading-[26px] text-[#1a1a1e] whitespace-nowrap">서울 전체</span>
          <div className="relative shrink-0 w-[22px] h-[22px] overflow-clip">
            <div className="absolute" style={{ inset: "36.46% 22.79% 32.29% 22.08%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgGnbChevron} />
            </div>
          </div>
        </button>
        <div className="flex items-center">
          <button className="flex items-center justify-center p-[8px]" onClick={() => router.push("/search")}>
            <div className="relative shrink-0 w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "12.5% 13.75% 13.75% 12.5%" }}>
                <img alt="검색" className="absolute inset-0 block max-w-none w-full h-full" src={imgGnbSearch} />
              </div>
            </div>
          </button>
          <button className="flex items-center justify-center p-[8px]" onClick={() => router.push("/menu")}>
            <div className="relative shrink-0 w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "17.71% 13.54%" }}>
                <img alt="메뉴" className="absolute inset-0 block max-w-none w-full h-full" src={imgGnbMenu} />
              </div>
            </div>
          </button>
        </div>
      </div>

      <section className="relative" style={{ background: "linear-gradient(145deg, #fff6ee 0%, #fff0f7 60%, #fafafa 100%)", overflowX: "clip" }}>

        {/* 배경 글로우 */}
        <div className="absolute pointer-events-none overflow-hidden"
          style={{ top: -24, left: "50%", transform: "translateX(-50%)", width: 580, height: 580 }}>
          <div className="absolute" style={{ left: 152, top: 140, width: 274, height: 289 }}>
            <div className="absolute" style={{ inset: "-58.22% -61.43%" }}>
              <img alt="" className="block max-w-none w-full h-full"
                src="https://www.figma.com/api/mcp/asset/210f7a94-b1e6-45c6-9134-f095f38b93f7" />
            </div>
          </div>
        </div>

        {/* 플로팅 라벨 */}
        <div className="relative flex justify-center" style={{ marginBottom: 6 }}>
          <div className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-full"
            style={{ background: "rgba(255,255,255,0.88)", boxShadow: "0 2px 12px rgba(0, 0, 0, 0.01)" }}>
            <span className="text-[13px]">🤖</span>
            <span className="text-[13px] font-semibold text-[#1a1a1e]">AI가 초보 환영 알바를 찾았어요!</span>
          </div>
        </div>

        {/* AI 카드 + 인디케이터 + 퀵메뉴 공통 컨테이너 */}
        <div className="relative" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, #f6f7f8 100%)" }}>
          {/* AI 추천 캐러셀 */}
          <div
            ref={carouselRef}
            className="flex items-center overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory pt-[10px] pb-[24px]"
            style={{
              gap: 8,
              scrollSnapType: "x mandatory",
              paddingInline: CAROUSEL_PAD,
              minHeight: 328,
              touchAction: "pan-y",
            }}
            onScroll={handleScroll}
          >
            {AI_EXTENDED.map((jobs, i) => {
              // DOM index → 논리 인덱스 (클론 포함)
              const logicalIdx = i === 0 ? AI_N - 1 : i >= AI_N + 1 ? 0 : i - 1;
              const isActive = logicalIdx === aiPage;
              return (
                <div key={i}
                  className={`shrink-0 snap-center ${isActive ? "rounded-[20px] backdrop-blur-[5px] bg-[rgba(255,255,255,0.8)] p-[4px]" : "bg-white rounded-[20px]"}`}
                  style={{
                    width: CARD_W,
                    boxShadow: isActive
                      ? "0px 0px 12px 0px white, 0px 0px 50px 0px rgba(255,255,255,0.6)"
                      : "0 4px 24px rgba(0, 0, 0, 0.02)",
                    scrollSnapStop: "always",
                    transform: `scale(${isActive ? 1 : 0.935})`,
                    transformOrigin: "center center",
                    transition: "transform 180ms ease, box-shadow 180ms ease",
                  }}>
                  <div style={isActive ? { background: "linear-gradient(135deg, #FF6D12, #ffffff, #FF6D12)", padding: 1, borderRadius: 16 } : {}}>
                  <div
                    style={isActive ? { background: "white", borderRadius: 15, padding: "20px 16px" } : { padding: "20px 16px" }}>
                    <div className="flex flex-col" style={{ rowGap: isActive ? 16 : 12, transition: "row-gap 180ms ease" }}>
                      {jobs.map((job, j) => (
                        <AiJobRow key={j} job={job} onClick={() => goToDetail(job.id)} />
                      ))}
                    </div>
                  </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 인디케이터 */}
          <div className="flex justify-center gap-[5px]">
            {AI_CAROUSEL.map((_, i) => (
              <button key={i}
                onClick={() => scrollToCard(i)}
                className="rounded-full transition-all duration-200"
                style={{ width: i === aiPage ? 16 : 6, height: 6,
                  background: i === aiPage ? "#ff6d12" : "#e0e0e0" }} />
            ))}
          </div>

          {/* 퀵메뉴 */}
          <div className="flex items-start justify-between px-[20px] pt-[32px] pb-[16px]">
            {QUICK_MENU.map((item) => (
              <button key={item.label}
                className="flex flex-col items-center gap-[4px] w-[56px]"
                onClick={() => item.href && router.push(item.href)}>
                <QuickMenuEmoji type={item.type} />
                <span className="text-[13px] font-medium leading-[18px] text-[#1a1a1e] text-center whitespace-nowrap">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          3. 필터 섹션
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div ref={filterSentinelRef} className="h-px" />
      <section
        className={`sticky top-[56px] z-40 pl-[16px] py-[12px] transition-all duration-200 ${filterStuck ? "backdrop-blur-md" : ""}`}
        style={{ background: filterStuck ? "rgba(255,255,255,0.85)" : "#f6f7f8" }}>
        <div className="flex items-center gap-[6px] overflow-x-auto no-scrollbar">
          {/* 기본 버튼 */}
          <button onClick={() => setFilterOpen(true)} className="shrink-0 h-[32px] pl-[12px] pr-[10px] bg-white rounded-[40px] border border-[#e6e8ea] flex items-center gap-[2px]">
            <span className="text-[13px] font-medium leading-[18px] text-[#768091] whitespace-nowrap">기본</span>
            <div className="relative shrink-0 w-[16px] h-[16px]">
              <div className="absolute flex items-center justify-center" style={{ inset: "34.37% 14.58% 26.97% 14.34%", containerType: "size" }}>
                <div className="flex-none w-[100cqh] h-[100cqw] rotate-90">
                  <div className="relative w-full h-full">
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                  </div>
                </div>
              </div>
            </div>
          </button>
          {/* 구분선 */}
          <div className="shrink-0 w-px h-[16px] bg-[#e6e8ea]" />
          {/* 필터 아이콘 버튼 */}
          <button onClick={() => setFilterOpen(true)} className="relative shrink-0 w-[32px] h-[32px] bg-white rounded-full border border-[#e6e8ea] flex items-center justify-center">
            <div className="overflow-clip relative shrink-0 w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "23.05% 17.21% 25.42% 17.21%" }}>
                <img alt="필터" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterIcon} />
              </div>
            </div>
            {Object.values(filterValues).some((v) => v != null) && (
              <span className="absolute -top-[1px] -right-[1px] w-[8px] h-[8px] rounded-full bg-[#ff6d12]" />
            )}
          </button>
          {/* 필터 칩 */}
          {FILTER_CHIPS.map((chip) => {
            const isSelected = filterValues[chip.id] != null;
            return (
              <button key={chip.id} onClick={() => setFilterOpen(true)}
                className={`shrink-0 h-[32px] pl-[12px] pr-[10px] bg-white rounded-[40px] border flex items-center gap-[2px] ${
                  isSelected ? "border-[#292c32]" : "border-[#e6e8ea]"
                }`}>
                <span className={`text-[13px] font-medium leading-[18px] whitespace-nowrap ${
                  isSelected ? "text-[#3e434b]" : "text-[#768091]"
                }`}>
                  {isSelected ? filterValues[chip.id] : chip.label}
                </span>
                <div className="relative shrink-0 w-[16px] h-[16px]">
                  <div className="absolute flex items-center justify-center" style={{ inset: "34.37% 14.58% 26.97% 14.34%", containerType: "size" }}>
                    <div className="flex-none w-[100cqh] h-[100cqw] rotate-90">
                      <div className="relative w-full h-full">
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          4. 공고 리스트 섹션
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

      {/* 적극 채용중 (2-column grid, 가로 스크롤) */}
      <section className="bg-[#f6f7f8] pt-[4px] pb-[20px]">
        <div className="flex items-center justify-between px-[16px] pb-[12px] pt-[14px]">
          <div className="flex items-center gap-[4px]">
            {/* 불 이모지 (Figma 에셋) */}
            <div className="relative w-[20px] h-[20px] overflow-hidden shrink-0">
              <div className="absolute" style={{ inset: "3.13% 9.34% 3.08% 9.39%" }}>
                <img src={imgFireV1} alt="" className="absolute inset-0 block max-w-none w-full h-full" />
              </div>
              <div className="absolute" style={{ inset: "34.9% 27.19% 10.63% 27.24%" }}>
                <img src={imgFireV2} alt="" className="absolute inset-0 block max-w-none w-full h-full" />
              </div>
            </div>
            <span className="text-[18px] font-bold text-[#1a1a1e]">적극 채용중</span>
            <AdTag />
          </div>
        </div>

        {/* 모바일: 가로 스크롤 / 데스크탑: 그리드 */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-[12px] px-[16px]">
          {FOCUS_ROWS.flat().map((job, i) => (
            <FocusCard key={i} job={job} onClick={() => goToDetail(job.id)} />
          ))}
        </div>
        <div className="md:hidden overflow-x-auto no-scrollbar px-[16px]">
          <div className="flex flex-col gap-[12px]" style={{ minWidth: "max-content" }}>
            {FOCUS_ROWS.map((row, ri) => (
              <div key={ri} className="flex gap-[12px]">
                {row.map((job, ci) => (
                  <FocusCard key={ci} job={job} onClick={() => goToDetail(job.id)} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 구분선 */}
      <div className="h-[8px] bg-[#f6f7f8]" />

      {/* 일반 공고 */}
      <section className="bg-[#f6f7f8]">
        <div className="flex flex-col gap-[12px] px-[16px] pt-[12px] pb-[20px]">
          {LIST_BASIC_JOBS.map((job, i) => <BasicJobCard key={i} job={job} onClick={() => goToDetail(job.id)} />)}
        </div>
      </section>

      {/* 구분선 */}
      <div className="h-[8px] bg-[#f6f7f8]" />

      {/* 콕! 찍은 알바 (AD) */}
      <section className="bg-[#f6f7f8] pt-[4px] pb-[20px]">
        <div className="flex items-center justify-between px-[16px] pb-[12px] pt-[14px]">
          <div className="flex items-center gap-[4px]">
            <span className="text-[20px] leading-none">👀</span>
            <span className="text-[18px] font-bold text-[#1a1a1e]">콕! 찍은 알바</span>
            <AdTag />
          </div>
        </div>
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-[12px] px-[16px]">
          {FOCUS_ROWS_AD.flat().map((job, i) => (
            <FocusCard key={i} job={job} onClick={() => goToDetail(job.id)} />
          ))}
        </div>
        <div className="md:hidden overflow-x-auto no-scrollbar px-[16px]">
          <div className="flex flex-col gap-[12px]" style={{ minWidth: "max-content" }}>
            {FOCUS_ROWS_AD.map((row, ri) => (
              <div key={ri} className="flex gap-[12px]">
                {row.map((job, ci) => (
                  <FocusCard key={ci} job={job} onClick={() => goToDetail(job.id)} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 구분선 */}
      <div className="h-[8px] bg-[#f6f7f8]" />

      {/* 일반 공고 2 */}
      <section className="bg-[#f6f7f8]">
        <div className="flex flex-col gap-[12px] px-[16px] pt-[12px] pb-[20px]">
          {LIST_BASIC_JOBS.map((job, i) => <BasicJobCard key={i} job={job} onClick={() => goToDetail(job.id)} />)}
        </div>
      </section>

      <BottomNav active="home" />

      <FilterBottomSheet
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApply={(labels) => setFilterValues((prev) => ({ ...prev, ...labels }))}
      />
    </div>
  );
}
