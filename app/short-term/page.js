"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { JobCard } from "../../components/JobCard";
import BottomNav from "@/components/BottomNav";

// ─── 상단 에셋 (524-13226) ────────────────────────────────────────────────────
const imgQsVec        = "https://www.figma.com/api/mcp/asset/bf97560d-29b5-429d-8d14-0d5851d59e33";
const imgQsGroup      = "https://www.figma.com/api/mcp/asset/9acb1ade-ac3c-40f4-bebb-d070f3b22bcd";
const imgQsUnion      = "https://www.figma.com/api/mcp/asset/6b9a23e8-e8bd-40a6-89b9-624440a91acd";
const imgQsEllipse    = "https://www.figma.com/api/mcp/asset/5553748c-fe80-4d45-b790-f6f659fab6dd";
const imgArrowDown    = "https://www.figma.com/api/mcp/asset/fba923dd-4176-4a5f-8fc2-8c04b237c2af";
const imgMenuIcon     = "https://www.figma.com/api/mcp/asset/77516c11-51a9-44bd-bf50-0d1d49f227e5";
const imgSearchIcon   = "https://www.figma.com/api/mcp/asset/8ceb6b45-28ae-4f29-a510-34219ac08ddf";
const imgAdBanner     = "https://www.figma.com/api/mcp/asset/0cab46b5-b901-4d13-93a7-042c98e3ae21";
const imgCalendar     = "https://www.figma.com/api/mcp/asset/e55de6ad-218e-46a4-be3b-c05581518d01";
const imgTooltip      = "https://www.figma.com/api/mcp/asset/bed31a0c-080d-4ad9-8116-0b25c8e19e43";
const imgFilter       = "https://www.figma.com/api/mcp/asset/e5645501-87e9-4a36-b863-ec238eacb571";
const imgCheckbox     = "https://www.figma.com/api/mcp/asset/351d5f56-d0e4-4c55-a969-f35fa33451b1";
const imgArrowDownSm  = "https://www.figma.com/api/mcp/asset/32a1d505-ccb1-48d8-91c8-8fb8875ca636";

// ─── 상품 에셋 (524-13243) ────────────────────────────────────────────────────
const imgScrapOff     = "https://www.figma.com/api/mcp/asset/92c04f15-cfd5-47dc-9f9b-3db5fff9655b";
const imgCompanyLogo  = "https://www.figma.com/api/mcp/asset/77efd8b2-5d29-4191-90fb-825330ea124d";
const imgArrowRight   = "https://www.figma.com/api/mcp/asset/930aa90b-6e79-4930-a5eb-0f2b33a34a29";
const imgPinIcon      = "https://www.figma.com/api/mcp/asset/1e27fdd8-cc95-4175-b193-0b988e369a94";
const imgDot          = "https://www.figma.com/api/mcp/asset/d4ad3367-9c6b-4769-af53-5917653dd76c";
const imgAvatarCircle = "https://www.figma.com/api/mcp/asset/0e7e3126-fb4d-4985-9f63-72c9f67a411c";
const imgAlbamonSm    = "https://www.figma.com/api/mcp/asset/5415f0c4-d1c1-417b-a717-ec9899f787d9";
const imgDot2         = "https://www.figma.com/api/mcp/asset/ace454bc-efab-4323-98be-2209fc65257e";

// ─── 일반공고 에셋 ─────────────────────────────────────────────────────────────
const imgScrapStarSm  = "https://www.figma.com/api/mcp/asset/a0c9182f-efc8-411d-8490-197d11ded4e8";
const imgScrapOffSm   = "https://www.figma.com/api/mcp/asset/f6d7028d-d4ac-4a67-9719-0f0556703e33";
const imgPagArrow     = "https://www.figma.com/api/mcp/asset/eb4f4741-aee9-49ba-9954-18b7f14099a0";


// ─── 샘플 데이터 ──────────────────────────────────────────────────────────────
const CATEGORY_TABS = ["전체", "물류/택배", "판매/판촉", "서빙", "청소/가사도우미"];
const PERIOD_TABS   = ["날짜별", "하루", "1주일이내", "1주~1달"];

const MDANGI_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    tag: "#단기",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    time: "09:00~18:00", period: "3개월 이상",
    chips: [{ text: "4대보험", blue: true }, { text: "설립20년차" }, { text: "우량기업" }, { text: "기업인증" }],
    location: "서울 강남구 테헤란로", payType: "시", pay: "12,000원",
  },
  {
    id: "coupang-001",
    company: "쿠팡풀필먼트서비스",
    tag: "#단기",
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    time: "시간협의", period: "하루(1일) 이상",
    chips: [{ text: "4대보험", blue: true }, { text: "하루알바" }, { text: "초보가능" }],
    location: "서울 송파구 장지동", payType: "일", pay: "166,995원",
  },
];

const _S_IDS = ["emart-001", "westin-001", "olive-001", "duree-001"];
const NORMAL_JOBS = Array.from({ length: 4 }, (_, i) => ({
  id: _S_IDS[i % 4],
  company: ["이마트24", "웨스틴서울파르나스", "CJ올리브영", "뚜레쥬르"][i % 4],
  title: ["[야간]이마트 편의점에서 주말 근무자 구합니다.", "[시급15,250원] 삼성역 웨스틴서울 파르나스 호텔 연회서빙", "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", "뚜레쥬르 함께 할 스텝분들을 모집합니다."][i % 4],
  time: ["22:00~06:00", "시간협의", "09:00~14:00", "06:00~14:00"][i % 4],
  period: ["3개월 이상", "단기(1개월 이내)", "3개월 이상", "1개월 이상"][i % 4],
  reviews: ["12건", "21건", "9건", "35건"][i % 4],
  location: ["서울 서초구 서초동", "서울 강남구 삼성동", "서울 강남구 역삼동", "서울 서초구 서초동"][i % 4],
  payType: ["시", "일", "시", "일"][i % 4],
  pay: ["12,000원", "161,890원", "10,200원", "148,000원"][i % 4],
  date: ["01/01", "01/02", "01/03", "01/04"][i % 4],
}));

const _A_IDS = ["korean-air-001", "nike-001", "olive-001", "coupang-logis-001"];
const AI_JOBS = Array.from({ length: 4 }, (_, i) => ({
  id: _A_IDS[i % 4],
  company: ["대한항공", "나이키 강남점", "CJ올리브영", "#초보가능 #동반근무 #하루알바"][i % 4],
  title: ["항공 국제선 예약/발권센터 전문상담 업무 지원 담당", "[급구/주말] 나이키 강남점 야간 알바 모집CLS 물류관리자 채용", "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", "프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일"][i % 4],
  time: ["09:00~18:00", "18:00~23:00", "09:00~14:00", "시간협의"][i % 4],
  period: ["1년 이상", "3개월 이상", "3개월 이상", "하루(1일)"][i % 4],
  reviews: ["18건", "9건", "26건", "14건"][i % 4],
  location: ["서울 강서구 공항동", "서울 강남구 강남대로", "서울 강남구 역삼동", "서울 송파구 장지동"][i % 4],
  payType: ["월", "월", "시", "일"][i % 4],
  pay: ["3,200,000원", "3,000,000원", "10,200원", "208,040원"][i % 4],
  date: ["01/01", "01/02", "01/03", "01/04"][i % 4],
}));

// ─── 공통 서브 컴포넌트 ──────────────────────────────────────────────────────
function Dot() {
  return (
    <div className="relative shrink-0 w-[2px] h-[2px]">
      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot2} />
    </div>
  );
}

function ScrapBtn() {
  return (
    <div className="relative shrink-0 w-[24px] h-[24px]">
      <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOffSm} />
      </div>
    </div>
  );
}

function ReviewBadge() {
  return (
    <div className="flex items-center gap-[2px]">
      <div className="relative shrink-0 w-[12px] h-[12px]">
        <div className="absolute" style={{ inset: "10.42% 10.42% 14.58% 10.42%" }}>
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapStarSm} />
        </div>
      </div>
      <span className="text-[12px] leading-[16px] text-[#3a3d5a]">후기</span>
    </div>
  );
}

function Chips({ chips }) {
  return (
    <div className="flex gap-[4px] items-start flex-wrap">
      {chips.map((chip, i) => (
        <div key={i} className={`flex items-center justify-center px-[8px] py-[4px] rounded-[4px] ${chip.blue ? "bg-[#f4fcff]" : "bg-[#f8f8f8]"}`}>
          <span className={`text-[12px] leading-[16px] whitespace-nowrap ${chip.blue ? "text-[#00a1ef]" : "text-[#6a6a6a]"}`}>{chip.text}</span>
        </div>
      ))}
    </div>
  );
}

// ─── M 단기 카드 ──────────────────────────────────────────────────────────────
function MDangiCard({ job }) {
  const router = useRouter();
  return (
    <>
      <div className="bg-white relative w-full h-[209px]" style={{ cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
        <div className="absolute flex flex-col items-start left-0 top-0 w-full">
          <div className="flex flex-col gap-[16px] items-start pb-[16px] pt-[20px] px-[16px] w-full">
            <div className="flex gap-[16px] items-start w-full">
              {/* 80x80 로고 */}
              <div className="border border-[#f8f8f8] shrink-0 w-[80px] h-[80px] flex items-center justify-center">
                <div className="w-[64px] h-[12px] overflow-clip">
                  <img alt="" className="block max-w-none w-full h-full" src={imgAlbamonSm} />
                </div>
              </div>
              <div className="flex flex-col gap-[8px] flex-1 min-w-0">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap">{job.company}</span>
                  <div className="flex flex-col gap-[2px] w-[232px]">
                    <div className="flex gap-[4px] items-center w-full">
                      <span className="text-[14px] leading-[20px] text-[#00a1ef] whitespace-nowrap">{job.tag}</span>
                      <span className="text-[16px] font-medium leading-[22px] text-[#171717] flex-1 min-w-0">{job.title}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[4px] items-center">
                  <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.time}</span>
                  <Dot />
                  <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.period}</span>
                </div>
              </div>
            </div>
            <Chips chips={job.chips} />
          </div>
          <div className="h-px w-full bg-[#f4f4f4]" />
          <div className="flex gap-[20px] items-center px-[16px] py-[8px] w-full">
            <div className="flex flex-1 gap-[4px] items-center min-w-0">
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.location}</span>
              <Dot />
              <span className="text-[12px] leading-[16px]">
                <span className="text-[#00a1ef]">{job.payType}</span>
                <span className="text-[#9e9e9e]"> {job.pay}</span>
              </span>
            </div>
            <div className="border border-[#d2d2d2] px-[10px] py-[4px] rounded-[50px]">
              <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">지원하기</span>
            </div>
          </div>
        </div>
        <div className="absolute right-[12px] top-[18px]">
          <ScrapBtn />
        </div>
      </div>
    </>
  );
}

// ─── 일반 공고 행 ─────────────────────────────────────────────────────────────
function NormalJobRow({ job }) {
  const router = useRouter();
  return (
    <>
      <JobCard variant="default" {...job} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)} />
      <div className="h-px w-full bg-[#e8e8e8]" />
    </>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function ShortTermPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(0);
  const [activePeriod, setActivePeriod]     = useState(0);
  const [alarmOn, setAlarmOn]               = useState(false);

  return (
    <div className="w-full min-h-screen bg-white relative">

      {/* ─── 고정 헤더 ─────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 max-w-[900px] mx-auto bg-white border-b border-[#f4f4f4]"
        style={{ height: 56 }}>
        <div className="flex items-center justify-between pl-[20px] pr-[12px] h-full">
          <span className="text-[16px] font-bold leading-[22px] text-[#171717]">단기알바</span>
          <div className="flex items-start">
            <div className="flex items-start overflow-clip p-[8px]">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "11.52% 12.43% 16.46% 12.21%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSearchIcon} />
                </div>
              </div>
            </div>
            <div className="flex items-start overflow-clip p-[8px]">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute inset-0 overflow-clip">
                  <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: "17.5px", height: "13.5px" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMenuIcon} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── 스크롤 본문 ────────────────────────────────────────────────────── */}
      <main style={{ paddingTop: 56, paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

        {/* 2depth / Fixed: 카테고리 탭 */}
        <div className="bg-white relative h-[48px] overflow-clip border-b border-[#e8e8e8]">
          <div className="flex gap-[16px] items-start absolute left-[20px] top-0 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}>
            {CATEGORY_TABS.map((tab, i) => (
              <button key={i} onClick={() => setActiveCategory(i)}
                className="relative flex flex-col items-start px-[4px] py-[14px] shrink-0"
                style={{ background: "white" }}>
                <span className={`text-[13px] leading-[19px] whitespace-nowrap ${activeCategory === i ? "font-medium text-[#171717]" : "text-[#9e9e9e]"}`}>{tab}</span>
                {activeCategory === i && (
                  <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0px -3px 0px 0px #ff501b" }} />
                )}
              </button>
            ))}
          </div>
          {/* 우측 그라데이션 + 화살표 */}
          <div className="absolute right-0 top-0 w-[48px] h-[48px]">
            <div className="absolute inset-0" style={{ background: "linear-gradient(to left, white 75%, rgba(255,255,255,0) 100%)" }} />
            <div className="absolute" style={{ inset: "25%" }}>
              <div className="relative w-full h-full overflow-clip">
                <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2depth / Fixed: 기간 탭 */}
        <div className="bg-white relative h-[50px] border-b border-[#e8e8e8]">
          <div className="absolute flex gap-[8px] items-center left-0 pl-[20px] right-0"
            style={{ top: "50%", transform: "translateY(-50%)" }}>
            {PERIOD_TABS.map((tab, i) => (
              <button key={i} onClick={() => setActivePeriod(i)}
                className={`flex items-start px-[12px] py-[6px] rounded-[50px] shrink-0 ${activePeriod === i ? "border border-[#171717]" : ""}`}>
                <span className="text-[12px] leading-[16px] text-[#171717] whitespace-nowrap">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 날짜 선택 */}
        <div className="bg-[#f8f8f8] flex gap-[22px] items-center px-[20px] py-[10px] h-[52px]">
          <span className="text-[14px] font-medium leading-[20px] text-[#171717] whitespace-nowrap">날짜</span>
          <div className="flex-1 min-w-0 bg-white border border-[#d2d2d2] flex gap-[8px] h-[32px] items-center overflow-clip pl-[16px] pr-[8px] py-[12px] rounded-[4px]">
            <span className="flex-1 min-w-0 text-[12px] leading-[16px] text-[#b8b8b8]">전체</span>
            <div className="relative shrink-0 w-[24px] h-[24px] overflow-clip">
              <div className="absolute" style={{ inset: "9.38% 8.33% 14.58% 8.33%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCalendar} />
              </div>
            </div>
          </div>
        </div>

        {/* 구분선 + 회색 여백 */}
        <div className="h-px w-full bg-[#e8e8e8]" />
        <div className="h-[8px] bg-[#f4f4f4]" />

        {/* 알람 스위치 */}
        <div className="bg-white border-b border-[#f4f4f4] flex gap-[8px] items-center justify-end pr-[20px] py-[12px] h-[44px]">
          <span className="text-[13px] leading-[19px] text-[#6a6a6a] text-right">날짜별 단기알바 알림받기</span>
          <button onClick={() => setAlarmOn(!alarmOn)}
            className="flex items-center pl-[2px] py-[2px] rounded-[16px] w-[26px] shrink-0 transition-colors"
            style={{ background: alarmOn ? "#ff501b" : "#b8b8b8" }}>
            <div className="w-[12px] h-[12px] bg-white rounded-full shadow-sm transition-transform"
              style={{ transform: alarmOn ? "translateX(10px)" : "translateX(0)" }} />
          </button>
        </div>

        {/* 바로출근 배너 */}
        <div className="bg-white border-b border-[#f4f4f4] flex gap-[6px] h-[48px] items-center justify-end px-[20px]">
          <div className="flex gap-[2px] items-center">
            {/* emoji-quickstart */}
            <div className="relative overflow-clip shrink-0 w-[20px] h-[20px]">
              <div className="absolute flex items-center justify-center"
                style={{ inset: "8.55% 9.38% 17.92% 17.78%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsUnion} />
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-[13px] font-bold leading-[19px] text-[#ff501b] underline">여기서 바로출근 설정</span>
              <span className="text-[13px] leading-[19px] text-[#6a6a6a]">하고 더 빠르게 일하자!</span>
              <div className="relative shrink-0 w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "16.67%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 필터 바 */}
        <div className="relative bg-white border-b border-[#e8e8e8] h-[52px]">
          <span className="absolute text-[14px] leading-[20px] text-[#b8b8b8] left-[20px] whitespace-nowrap"
            style={{ top: "calc(50% - 9.5px)" }}>
            검색조건을 추가해보세요.
          </span>
          <div className="absolute right-0 top-0 bottom-0 flex items-center pb-[15px] pt-[16px] px-[20px] pl-[32px]"
            style={{ backgroundImage: "linear-gradient(-89.99999950802894deg, rgb(255, 255, 255) 87.5%, rgba(255, 255, 255, 0) 100%)" }}>
            <div className="relative shrink-0 w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilter} />
              </div>
            </div>
          </div>
        </div>

        {/* 리스트 헤더 */}
        <div className="relative bg-white h-[48px]">
          <div className="absolute h-px left-0 right-0 bottom-0 bg-[#e8e8e8]" />
          <div className="absolute left-[20px]" style={{ top: "50%", transform: "translateY(-50%)" }}>
            <div className="flex gap-px items-start text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">
              <span className="font-medium">1,000</span>
              <span>건</span>
            </div>
          </div>
          <div className="absolute right-[20px]" style={{ top: "50%", transform: "translateY(-50%)" }}>
            <div className="flex gap-[12px] items-center">
              <div className="flex gap-[4px] h-[20px] items-center">
                <div className="relative w-[16px] h-[16px] overflow-clip">
                  <div className="absolute" style={{ inset: "27.61% 15.79% 25.99% 19.27%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCheckbox} />
                  </div>
                </div>
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">후기</span>
              </div>
              <div className="w-px h-[12px] bg-[#f4f4f4]" />
              <div className="flex gap-[2px] items-center">
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">등록일 전체</span>
                <div className="relative w-[20px] h-[20px] overflow-clip">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDownSm} />
                  </div>
                </div>
              </div>
              <div className="w-px h-[12px] bg-[#f4f4f4]" />
              <div className="flex gap-[2px] items-center">
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">정렬</span>
                <div className="relative w-[20px] h-[20px] overflow-clip">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDownSm} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 광고 배너 */}
        <img alt="광고배너" className="block w-full" src={imgAdBanner} />

        {/* ━━━ 상품 섹션 ━━━ */}
        <div className="bg-[#f8f8f8] flex flex-col items-start">

          {/* M 단기 TOP 배너 */}
          <div className="flex flex-col items-start w-full">
            <div className="flex items-center px-[20px] pt-[20px] pb-[12px] w-full">
              <div className="flex flex-1 gap-[8px] items-center min-w-0">
                <span className="text-[14px] font-medium leading-[20px] text-[#171717] whitespace-nowrap">M 단기TOP 배너</span>
                <div className="flex items-center ml-auto">
                  <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">상품안내</span>
                  <div className="relative shrink-0 w-[16px] h-[16px] overflow-clip">
                    <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowRight} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center w-full pb-[4px]">
              {/* 단기 TOP 배너 카드 */}
              <div className="relative w-[320px] h-[150px] rounded-[8px] overflow-clip bg-[#507ced]">
                <div className="absolute flex gap-[8px] items-center left-[16px] top-[30px]">
                  <div className="flex flex-col gap-[9px] items-start justify-center">
                    <div className="flex flex-col gap-[2px] items-start w-[200px] text-white">
                      <span className="text-[13px] leading-[19px] opacity-80">잡코리아</span>
                      <div className="text-[16px] font-medium leading-[22px]">
                        <p className="m-0">알바몬 디자인팀에서 성실한</p>
                        <p className="m-0">디자이너를 모집합니다.</p>
                      </div>
                    </div>
                    <div className="flex gap-[4px] items-center">
                      <div className="relative w-[12px] h-[16px]">
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinIcon} />
                      </div>
                      <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">서초구 서초동</span>
                      <div className="relative w-[2px] h-[2px]">
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                      </div>
                      <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">월 250만원</span>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-[80px] h-[80px]">
                    <div className="absolute inset-0">
                      <img alt="" className="absolute inset-0 max-w-none object-cover size-full rounded-full" src={imgAvatarCircle} />
                    </div>
                    <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 70, height: 28 }}>
                      <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgCompanyLogo} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* M 단기 */}
          <div className="flex flex-col items-start w-full">
            <div className="flex items-center px-[20px] pt-[20px] pb-[12px] w-full">
              <div className="flex flex-1 gap-[8px] items-center min-w-0">
                <span className="text-[14px] font-medium leading-[20px] text-[#171717] whitespace-nowrap">M 단기</span>
                <div className="flex items-center ml-auto">
                  <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">상품안내</span>
                  <div className="relative shrink-0 w-[16px] h-[16px] overflow-clip">
                    <div className="absolute" style={{ inset: "26.04% 42.71% 21.87% 26.04%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowRight} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {MDANGI_JOBS.map((job, i) => (
              <div key={i} className="w-full">
                <MDangiCard job={job} />
                {i < MDANGI_JOBS.length - 1 && <div className="h-[8px] w-full bg-[#f4f4f4]" />}
              </div>
            ))}
          </div>

          <div className="h-[8px] w-full bg-[#f4f4f4]" />
        </div>

        {/* ━━━ 일반공고 ━━━ */}
        <div className="bg-white flex flex-col items-start">
          {NORMAL_JOBS.map((job, i) => (
            <NormalJobRow key={i} job={job} />
          ))}
        </div>

        {/* 회색 여백 */}
        <div className="h-[8px] bg-[#f4f4f4]" />

        {/* ━━━ 단기 AI 추천알바 ━━━ */}
        <div className="bg-white flex flex-col items-start">
          {/* 타이틀 */}
          <div className="flex flex-col gap-[10px] items-start pt-[40px] pb-[0] px-[20px] w-full">
            <div className="flex items-center gap-[4px]">
              <span className="text-[22px] font-bold leading-[28px] text-[#ff501b]">단기</span>
              <span className="text-[22px] font-bold leading-[28px] text-[#171717]"> AI 추천알바</span>
            </div>
            <div className="h-px w-[320px] bg-[#f4f4f4]" />
          </div>
          {/* AI 추천 공고 리스트 */}
          <div className="flex flex-col items-start pb-[40px] w-full">
            {AI_JOBS.map((job, i) => (
              <NormalJobRow key={i} job={job} />
            ))}
          </div>
        </div>

      </main>

      <BottomNav active="home" />
    </div>
  );
}
