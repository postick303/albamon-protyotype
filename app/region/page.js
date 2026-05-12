"use client";
import { useRouter } from "next/navigation";
import { JobCard } from "../../components/JobCard";
import BottomNav from "@/components/BottomNav";

// ─── 상단 에셋 (524-13034) ────────────────────────────────────────────────────
const imgQsVec        = "https://www.figma.com/api/mcp/asset/14ec9bb3-3206-4d2f-a8fa-295946ba562f";
const imgQsGroup      = "https://www.figma.com/api/mcp/asset/a22541b6-1659-4658-bf99-5b303e594027";
const imgQsUnion      = "https://www.figma.com/api/mcp/asset/5a3041b0-e124-43d5-b822-a9e1c9c6a35b";
const imgQsEllipse    = "https://www.figma.com/api/mcp/asset/f7bb2157-1c2e-4f7d-8e6e-fd48d68644eb";
const imgMenuIcon     = "https://www.figma.com/api/mcp/asset/b687cdad-1dbc-4d2c-bd94-9eaf17edfa78";
const imgSearchIcon   = "https://www.figma.com/api/mcp/asset/da855a3c-2c7d-457a-85d4-51d0ffaa6245";
const imgTooltip      = "https://www.figma.com/api/mcp/asset/3efab8de-1187-42aa-8c1d-264b162491c7";
const imgFilter       = "https://www.figma.com/api/mcp/asset/8c93a9ff-f505-4ae3-b6f5-c019764ef934";
const imgCheckbox     = "https://www.figma.com/api/mcp/asset/d9c0ea30-db51-4ab6-a62b-415e007769a7";
const imgArrowDown    = "https://www.figma.com/api/mcp/asset/03da202e-0b0b-4fac-9976-eb40be03e5e9";

// ─── 상품 에셋 (524-13064) ────────────────────────────────────────────────────
const imgScrapOff     = "https://www.figma.com/api/mcp/asset/8010fdc1-0cb1-4a55-9a8c-52f9ba7900ae";
const imgScrapStar    = "https://www.figma.com/api/mcp/asset/0f311318-fcb7-4c62-b7e9-52ad3b70e7f0";
const imgCompanyLogo  = "https://www.figma.com/api/mcp/asset/093db66e-df61-4a81-9601-0d4ab4659629";
const imgBannerBg     = "https://www.figma.com/api/mcp/asset/e24a3e6b-9869-4b5d-90aa-32d5754adece";
const imgArrowRight   = "https://www.figma.com/api/mcp/asset/0efdda7b-abcf-4f88-9265-784e84245426";
const imgPinIcon      = "https://www.figma.com/api/mcp/asset/03a5e8a2-49c8-4f43-bbb1-cf0d84860d6e";
const imgAvatarCircle = "https://www.figma.com/api/mcp/asset/e86ec6a0-f014-4b77-b6ce-18fcca88d989";
const imgSlash        = "https://www.figma.com/api/mcp/asset/e03bdcff-4003-4017-8c69-94ab964e084d";
const imgDot          = "https://www.figma.com/api/mcp/asset/215214ba-d057-4282-8ee6-3f98aee06dbb";
const imgAlbamonLg    = "https://www.figma.com/api/mcp/asset/575e1854-74b6-4c75-8542-215ae42ca6b3";
const imgAlbamonSm    = "https://www.figma.com/api/mcp/asset/ab30f37f-7df5-4c37-a97f-7ec7b43f58b8";
const imgPat06        = "https://www.figma.com/api/mcp/asset/44f7e786-86f7-41da-9058-e8554c75a760";
const imgPat01a       = "https://www.figma.com/api/mcp/asset/49fdd808-4514-45bc-a0c5-a82c58b051db";
const imgPat01b       = "https://www.figma.com/api/mcp/asset/881c6c80-880a-4414-be4e-2372b889dd11";
const imgPat01c       = "https://www.figma.com/api/mcp/asset/0493668c-9de1-4413-ac3e-f78f3084befb";
const imgPat05        = "https://www.figma.com/api/mcp/asset/dfdb4461-4b22-45cc-8b56-b1275c9e026a";

// ─── 일반공고/가까운동네 에셋 (524-13095) ─────────────────────────────────────
const imgDot2         = "https://www.figma.com/api/mcp/asset/aae70e28-5b75-4dc6-a305-423dc482f5ab";
const imgScrapStarSm  = "https://www.figma.com/api/mcp/asset/a0c9182f-efc8-411d-8490-197d11ded4e8";
const imgScrapOffSm   = "https://www.figma.com/api/mcp/asset/f6d7028d-d4ac-4a67-9719-0f0556703e33";
const imgPagArrow     = "https://www.figma.com/api/mcp/asset/eb4f4741-aee9-49ba-9954-18b7f14099a0";

// ─── 추천_핫스팟 에셋 (524-13097) ────────────────────────────────────────────
const imgHotspotPin   = "https://www.figma.com/api/mcp/asset/7d4bffd8-e99c-494b-b1b8-b5134fd4f512";
const imgHotspotThumb = "https://www.figma.com/api/mcp/asset/7c9b1475-12c0-4a53-890a-4a3fb79c71e4";


// ─── 샘플 데이터 ──────────────────────────────────────────────────────────────
const TOP_LOGO_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    time: "09:00~18:00", period: "3개월 이상", reviews: "28건",
    chips: [{ text: "4대보험", blue: true }, { text: "설립20년차" }, { text: "우량기업" }, { text: "기업인증" }],
    location: "서울 강남구 테헤란로", payType: "시", pay: "12,000원",
  },
  {
    id: "coupang-001",
    company: "쿠팡풀필먼트서비스",
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    time: "시간협의", period: "하루(1일) 이상", reviews: "15건",
    chips: [{ text: "4대보험", blue: true }, { text: "하루알바" }, { text: "초보가능" }, { text: "동반근무" }],
    location: "서울 송파구 장지동", payType: "일", pay: "166,995원",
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
  },
  {
    id: "emart-001",
    company: "이마트24",
    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",
    time: "22:00~06:00", period: "3개월 이상", reviews: "42건",
    chips: [{ text: "4대보험", blue: true }, { text: "야간알바" }, { text: "주휴수당" }],
    location: "서울 서초구 서초동", payType: "시", pay: "12,000원",
  },
];

const _R_IDS = ["coupang-logis-001", "westin-001", "duree-001", "olive-001"];
const NORMAL_JOBS = Array.from({ length: 4 }, (_, i) => ({
  id: _R_IDS[i % 4],
  company: ["#초보가능 #동반근무 #하루알바", "웨스틴서울파르나스", "뚜레쥬르", "CJ올리브영"][i % 4],
  title: ["프로모션35만)쿠팡알바/원하는날/단기/야간/포장/주급/부업/셔틀/평일", "[시급15,250원] 삼성역 웨스틴서울 파르나스 호텔 연회서빙", "뚜레쥬르 함께 할 스텝분들을 모집합니다.", "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)"][i % 4],
  time: ["시간협의", "시간협의", "06:00~14:00", "09:00~14:00"][i % 4],
  period: ["하루(1일)", "단기(1개월 이내)", "1개월 이상", "3개월 이상"][i % 4],
  reviews: ["28건", "12건", "35건", "21건"][i % 4],
  location: ["서울 송파구 장지동", "서울 강남구 삼성동", "서울 서초구 서초동", "서울 강남구 역삼동"][i % 4],
  payType: ["일", "일", "일", "시"][i % 4],
  pay: ["208,040원", "161,890원", "148,000원", "10,200원"][i % 4],
  date: ["01/01", "01/02", "01/03", "01/04"][i % 4],
}));

const _N_IDS = ["korean-air-001", "nike-001", "olive-001", "duree-001"];
const NEARBY_JOBS = Array.from({ length: 4 }, (_, i) => ({
  id: _N_IDS[i % 4],
  company: ["대한항공", "나이키 강남점", "CJ올리브영", "뚜레쥬르"][i % 4],
  title: ["항공 국제선 예약/발권센터 전문상담 업무 지원 담당", "[급구/주말] 나이키 강남점 야간 알바 모집CLS 물류관리자 채용", "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)", "뚜레쥬르 함께 할 스텝분들을 모집합니다."][i % 4],
  time: ["09:00~18:00", "18:00~23:00", "09:00~14:00", "06:00~14:00"][i % 4],
  period: ["1년 이상", "3개월 이상", "3개월 이상", "1개월 이상"][i % 4],
  reviews: ["18건", "9건", "26건", "14건"][i % 4],
  location: ["서울 강서구 공항동", "서울 강남구 강남대로", "서울 강남구 역삼동", "서울 서초구 서초동"][i % 4],
  payType: ["월", "월", "시", "일"][i % 4],
  pay: ["3,200,000원", "3,000,000원", "10,200원", "148,000원"][i % 4],
  date: ["01/01", "01/02", "01/03", "01/04"][i % 4],
}));

const HOTSPOTS = [
  { name: "압구정 로데오 거리", location: "서울 강남구" },
  { name: "홍대 걷고싶은거리", location: "서울 마포구" },
  { name: "이태원 관광특구", location: "서울 용산구" },
  { name: "명동 쇼핑거리", location: "서울 중구" },
];

// ─── 공통 서브 컴포넌트 ──────────────────────────────────────────────────────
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

// ─── 상품 섹션 타이틀 ─────────────────────────────────────────────────────────
function SectionTitle({ title }) {
  return (
    <div className="flex items-center px-[20px] pt-[20px] pb-[12px] w-full">
      <div className="flex flex-1 gap-[8px] items-center min-w-0">
        <span className="text-[14px] font-medium leading-[20px] text-[#171717] whitespace-nowrap">{title}</span>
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
  );
}

// ─── TOP 배너 카드 (지역 TOP 배너, 150px) ────────────────────────────────────
function TopBannerCard({ bgColor }) {
  return (
    <div className="relative shrink-0 w-[320px] h-[150px] rounded-[8px] overflow-clip" style={{ background: bgColor }}>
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
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAvatarCircle} />
            </div>
            <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">월 250만원</span>
          </div>
        </div>
        <div className="relative shrink-0 w-[80px] h-[80px]">
          <div className="absolute inset-0 w-[80px] h-[80px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover size-full rounded-full" src={imgAvatarCircle} />
          </div>
          <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 70, height: 28 }}>
            <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgCompanyLogo} />
          </div>
        </div>
      </div>
      {/* page indicator */}
      <div className="absolute right-[12px] bottom-[12px] flex gap-[4px] items-center px-[8px] py-[2px] rounded-[20px]"
        style={{ background: "rgba(66,66,66,0.6)" }}>
        <span className="text-[12px] leading-[16px] text-white">1</span>
        <div className="relative w-[4px] h-[8px]">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSlash} />
        </div>
        <span className="text-[12px] leading-[16px] text-[#d2d2d2]">5</span>
      </div>
    </div>
  );
}

// ─── M TOP-Plus 카드 ──────────────────────────────────────────────────────────
function TopPlusCard({ job }) {
  const router = useRouter();
  return (
    <div className="bg-white rounded-[8px] w-[328px] shrink-0" style={{ boxShadow: "0px 1px 3px rgba(0,0,0,0.06)", cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
      {/* 이미지 영역 */}
      <div className="relative h-[80px] w-full overflow-clip rounded-tl-[8px] rounded-tr-[8px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgBannerBg} />
        {/* 로고 */}
        <div className="absolute bg-white h-[40px] w-[120px] rounded-tl-[8px] rounded-tr-[8px]"
          style={{ left: "calc(50% - 88px)", top: 40 }}>
          <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: "90.667px", height: 17 }}>
            <img alt="" className="absolute inset-0 max-w-none size-full" src={imgAlbamonLg} />
          </div>
        </div>
        {/* D-30 chip */}
        <div className="absolute right-[12px] top-[12px] bg-[#ff501b] px-[8px] py-[4px] rounded-[4px]">
          <span className="text-[12px] leading-[16px] text-white">D-30</span>
        </div>
      </div>
      {/* 공고 내용 */}
      <div className="flex items-start justify-between p-[20px] relative">
        <div className="flex flex-col gap-[12px] flex-1 min-w-0">
          <div className="flex items-center bg-[#fbf8ff] border border-[rgba(94,43,184,0.5)] rounded-[4px] px-[8px] py-[4px]">
            <span className="text-[12px] leading-[16px] text-[#5e2bb8] whitespace-nowrap">공공기관 파견/ 급여 협의가능</span>
          </div>
          <div className="flex flex-col gap-[6px]">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap">{job.company}</span>
              <span className="text-[16px] font-medium leading-[22px] text-[#171717]">{job.title}</span>
            </div>
            <div className="flex gap-[4px] items-center">
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.location}</span>
              <Dot />
              <span className="text-[12px] leading-[16px]">
                <span className="text-[#00a1ef]">{job.payType}</span>
                <span className="text-[#9e9e9e]"> {job.pay}</span>
              </span>
              <Dot />
              <ReviewBadge />
              <span className="text-[12px] leading-[16px] text-[#9e9e9e]">{job.reviews}</span>
            </div>
          </div>
          <Chips chips={job.chips} />
        </div>
        <div className="absolute right-[12px] top-[54px]">
          <ScrapBtn />
        </div>
      </div>
    </div>
  );
}

// ─── M TOP-Logo 카드 ──────────────────────────────────────────────────────────
function TopLogoCard({ job }) {
  const router = useRouter();
  return (
    <>
      <div className="bg-white relative w-full" style={{ cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
        <div className="flex flex-col gap-[10px] items-start pb-[16px] pt-[20px] px-[16px]">
          <div className="flex gap-[16px] items-start w-full">
            <div className="border border-[#f4f4f4] shrink-0 w-[80px] h-[80px] flex items-center justify-center">
              <div className="w-[64px] h-[12px] overflow-clip">
                <img alt="" className="block max-w-none w-full h-full" src={imgAlbamonSm} />
              </div>
            </div>
            <div className="flex flex-col gap-[8px] flex-1 min-w-0">
              <div className="flex flex-col gap-[2px]">
                <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap">{job.company}</span>
                <span className="text-[16px] font-medium leading-[22px] text-[#171717]">{job.title}</span>
              </div>
              <div className="flex gap-[4px] items-center flex-wrap">
                <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.time}</span>
                <Dot />
                <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.period}</span>
                <Dot />
                <ReviewBadge />
                <span className="text-[12px] leading-[16px] text-[#9e9e9e]">{job.reviews}</span>
              </div>
            </div>
          </div>
          <Chips chips={job.chips} />
        </div>
        {/* 구분선 */}
        <div className="h-px w-full bg-[#f4f4f4]" />
        <div className="flex gap-[20px] items-center px-[16px] py-[8px]">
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
        <div className="absolute right-[12px] top-[18px]">
          <ScrapBtn />
        </div>
      </div>
      <div className="h-[8px] w-full bg-[#f4f4f4]" />
    </>
  );
}

// ─── M TOP 카드 ───────────────────────────────────────────────────────────────
function TopCard({ job }) {
  const router = useRouter();
  return (
    <>
      <div className="bg-white relative w-full" style={{ cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
        <div className="flex flex-col gap-[16px] items-start pb-[16px] pt-[20px] px-[16px]">
          <div className="flex flex-col gap-[8px] w-full">
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap">{job.company}</span>
              <span className="text-[16px] font-medium leading-[22px] text-[#171717]">{job.title}</span>
            </div>
            <div className="flex gap-[4px] items-center flex-wrap">
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.time}</span>
              <Dot />
              <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">{job.period}</span>
              <Dot />
              <ReviewBadge />
              <span className="text-[12px] leading-[16px] text-[#9e9e9e]">{job.reviews}</span>
            </div>
          </div>
          <Chips chips={job.chips} />
        </div>
        <div className="h-px w-full bg-[#f4f4f4]" />
        <div className="flex gap-[20px] items-center px-[16px] py-[8px]">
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
        <div className="absolute right-[12px] top-[18px]">
          <ScrapBtn />
        </div>
      </div>
      <div className="h-[8px] w-full bg-[#f4f4f4]" />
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

// ─── 지역 배너 카드 (110px) ───────────────────────────────────────────────────
function RegionBannerCard({ bgColor }) {
  return (
    <div className="relative shrink-0 w-[320px] h-[110px] rounded-[8px] overflow-clip" style={{ background: bgColor }}>
      <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(calc(-50% - 35px), -50%)", width: 210 }}>
        <div className="flex flex-col gap-[4px] items-center text-[#171717]">
          <span className="text-[12px] leading-[16px] opacity-80 w-full">알바몬 디자인팀</span>
          <span className="text-[16px] font-medium leading-[22px] w-full">알바몬 디자인팀에서 열정있는 신입 디자이너를 찾습니다.</span>
        </div>
      </div>
      <div className="absolute right-[12px] bottom-[10px] flex gap-[4px] items-center px-[8px] py-[2px] rounded-[20px]"
        style={{ background: "rgba(66,66,66,0.6)" }}>
        <span className="text-[12px] leading-[16px] text-white">1</span>
        <div className="relative w-[4px] h-[8px]">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSlash} />
        </div>
        <span className="text-[12px] leading-[16px] text-[#d2d2d2]">5</span>
      </div>
    </div>
  );
}

// ─── 페이지네이션 ─────────────────────────────────────────────────────────────
function Pagination() {
  return (
    <div className="flex gap-[16px] items-center py-[20px]">
      <div className="bg-white border border-[#d2d2d2] p-[4px] rounded-[4px]">
        <div className="flex items-center justify-center rotate-180">
          <div className="relative w-[24px] h-[24px] overflow-clip">
            <div className="absolute" style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
              <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
                <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center">
        {[1,2,3,4,5].map(n => (
          <div key={n} className="flex items-center justify-center p-[4px] rounded-[16px] w-[32px] h-[32px]">
            <span className={`text-[14px] leading-[20px] text-center whitespace-nowrap ${n === 1 ? "font-medium text-[#ff501b]" : "text-[#6a6a6a]"}`}>{n}</span>
          </div>
        ))}
      </div>
      <div className="bg-white border border-[#d2d2d2] p-[4px] rounded-[4px]">
        <div className="relative w-[24px] h-[24px] overflow-clip">
          <div className="absolute" style={{ bottom: "25%", left: "41.67%", right: "33.33%", top: "29.17%" }}>
            <div className="absolute" style={{ inset: "-6.82% -12.5%" }}>
              <img alt="" className="block max-w-none w-full h-full" src={imgPagArrow} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function RegionPage() {
  const router = useRouter();

  return (
    <div className="w-full min-h-screen bg-white relative">
      {/* ─── 고정 헤더 ────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 max-w-[900px] mx-auto bg-white border-b border-[#f4f4f4]"
        style={{ height: 56 }}>
        <div className="flex items-center justify-between pl-[20px] pr-[12px] h-full">
          <span className="text-[16px] font-bold leading-[22px] text-[#171717]">지역별</span>
          <div className="flex items-start">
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
        </div>
      </header>

      {/* ─── 스크롤 본문 ──────────────────────────────────────────────────────── */}
      <main style={{ paddingTop: 56, paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

        {/* 지역 선택 바 */}
        <div className="relative bg-white h-[48px] overflow-clip border-b border-[#e8e8e8]">
          <span className="absolute text-[14px] leading-[20px] text-[#b8b8b8] left-[20px]"
            style={{ top: "calc(50% - 10px)" }}>
            지역을 선택해주세요.
          </span>
          <div className="absolute right-[12px] border border-[#d2d2d2] px-[12px] py-[8px] rounded-[4px] bg-white"
            style={{ top: "50%", transform: "translateY(-50%)" }}>
            <span className="text-[12px] leading-[16px] text-[#171717]">선택</span>
          </div>
        </div>

        {/* 회색 여백 */}
        <div className="h-[8px] bg-[#f4f4f4]" />

        {/* 바로출근 배너 */}
        <div className="bg-white border-b border-[#f4f4f4] flex gap-[6px] h-[48px] items-center justify-end px-[20px]">
          <div className="flex gap-[2px] items-center">
            {/* emoji-quickstart */}
            <div className="relative overflow-clip shrink-0 w-[20px] h-[20px]">
              <div className="absolute flex items-center justify-center"
                style={{ inset: "26.33% 12.92% 12.07% 7.65%", containerType: "size" }}>
                <div style={{ flexShrink: 0, height: "hypot(-17.1674cqw,38.3387cqh)", width: "hypot(82.8326cqw,61.6613cqh)", transform: "rotate(30deg)", position: "relative" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgQsVec} />
                </div>
              </div>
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
              {/* 후기 체크박스 */}
              <div className="flex gap-[4px] h-[20px] items-center justify-end">
                <div className="relative w-[16px] h-[16px] overflow-clip">
                  <div className="absolute" style={{ inset: "27.61% 15.79% 25.99% 19.27%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCheckbox} />
                  </div>
                </div>
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">후기</span>
              </div>
              <div className="w-px h-[12px] bg-[#f4f4f4]" />
              {/* 등록일 */}
              <div className="flex gap-[2px] items-center justify-end">
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">등록일 전체</span>
                <div className="relative w-[20px] h-[20px] overflow-clip">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                  </div>
                </div>
              </div>
              <div className="w-px h-[12px] bg-[#f4f4f4]" />
              {/* 정렬 */}
              <div className="flex gap-[2px] items-center justify-end">
                <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">정렬</span>
                <div className="relative w-[20px] h-[20px] overflow-clip">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ━━━ 상품 섹션 ━━━ */}
        <div className="bg-[#f8f8f8] flex flex-col items-start">

          {/* M 지역 TOP 배너 */}
          <div className="flex flex-col items-start w-full">
            <SectionTitle title="M 지역TOP 배너" />
            <div className="flex items-start justify-center w-full">
              <div className="relative h-[150px] w-full overflow-hidden">
                <div className="flex gap-[16px] pl-[20px] overflow-x-auto pb-[4px]"
                  style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
                  <TopBannerCard bgColor="#11be76" />
                  <TopBannerCard bgColor="#507ced" />
                  <TopBannerCard bgColor="#ff9255" />
                </div>
              </div>
            </div>
          </div>

          {/* M TOP-Plus */}
          <div className="flex flex-col items-center w-full">
            <SectionTitle title="M TOP-Plus" />
            <div className="flex flex-col gap-[16px] items-start px-[16px] pb-[16px]">
              {TOP_LOGO_JOBS.map((job, i) => (
                <TopPlusCard key={i} job={job} />
              ))}
            </div>
          </div>

          {/* M TOP-Logo */}
          <div className="flex flex-col items-start w-full">
            <SectionTitle title="M TOP-Logo" />
            {TOP_LOGO_JOBS.map((job, i) => (
              <TopLogoCard key={i} job={job} />
            ))}
          </div>

          {/* M TOP */}
          <div className="flex flex-col items-start w-full">
            <SectionTitle title="M TOP" />
            {TOP_JOBS.map((job, i) => (
              <TopCard key={i} job={job} />
            ))}
          </div>

          {/* M 지역 배너 */}
          <div className="py-[24px] w-full">
            <div className="relative h-[110px] overflow-hidden">
              <div className="flex gap-[16px] pl-[20px] overflow-x-auto"
                style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
                <RegionBannerCard bgColor="#e7fbcb" />
                <RegionBannerCard bgColor="#fff5c3" />
                <RegionBannerCard bgColor="#dff1ff" />
              </div>
            </div>
          </div>

          <div className="h-[8px] w-full bg-[#f4f4f4]" />
        </div>

        {/* ━━━ 일반공고 ━━━ */}
        <div className="bg-white flex flex-col items-center pb-[40px]">
          <div className="flex flex-col items-start w-full">
            {NORMAL_JOBS.map((job, i) => (
              <NormalJobRow key={i} job={job} />
            ))}
          </div>
          <Pagination />
        </div>

        {/* ━━━ 추천_핫스팟 ━━━ */}
        <div className="bg-white flex flex-col items-start border-t border-[#f4f4f4]">
          <div className="flex flex-col gap-[10px] items-start pb-[16px] pt-[24px] px-[20px] w-full">
            <span className="text-[16px] font-bold leading-[22px] text-[#171717]">핫스팟 알바 추천</span>
          </div>
          <div className="flex gap-[10px] items-start pb-[24px] pl-[16px] overflow-x-auto w-full"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
            {HOTSPOTS.map((spot, i) => (
              <div key={i} className="flex-shrink-0 bg-[#f4f4f4] flex gap-[20px] items-center px-[20px] py-[12px] rounded-[8px]">
                <div className="relative w-[60px] h-[60px] rounded-full overflow-clip">
                  <img alt="" className="absolute inset-0 max-w-none object-cover size-full rounded-full" src={imgHotspotThumb} />
                  <div className="absolute left-[18px] top-[18px] w-[24px] h-[24px]">
                    <div className="absolute" style={{ inset: "12.5% 16.67%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgHotspotPin} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[4px] whitespace-nowrap">
                  <span className="text-[14px] font-bold leading-[20px] text-[#171717]">{spot.name}</span>
                  <span className="text-[12px] leading-[16px] text-[#6a6a6a]">{spot.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ━━━ 가까운동네알바 ━━━ */}
        <div className="flex flex-col items-start border-t border-[#f4f4f4]">
          <div className="bg-white flex flex-col gap-[24px] items-start pt-[40px] px-[20px] pb-[0] w-full">
            <div className="text-[20px] font-bold leading-[28px] w-[320px]">
              <span className="text-[#ff501b]">잠깐! 가까운 동네 알바</span>
              <span className="text-[#171717]">도</span>
              <br />
              <span className="text-[#171717]">함께 확인해 보세요.</span>
            </div>
            <div className="bg-[#f4f4f4] h-px w-[320px]" />
          </div>
          <div className="bg-white flex flex-col items-center pb-[40px] w-full">
            <div className="flex flex-col items-start w-full">
              {NEARBY_JOBS.map((job, i) => (
                <NormalJobRow key={i} job={job} />
              ))}
            </div>
          </div>
        </div>

      </main>

      <BottomNav active="home" />
    </div>
  );
}
