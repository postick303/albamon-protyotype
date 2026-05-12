"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ─── 에셋 ──────────────────────────────────────────────────────────────────────
// 헤더 아이콘 (아이콘 박스 내 벡터)
const imgBackIcon     = "https://www.figma.com/api/mcp/asset/de353524-f7e1-4225-85a6-b9eefd85ffd3";
const imgSettingIcon  = "https://www.figma.com/api/mcp/asset/19641269-ba28-4634-a871-1396f1d16876";

// 필터 칩
const imgBetaText     = "https://www.figma.com/api/mcp/asset/7059bfb1-3c74-4858-9619-df4ef21e1a5f";

// 알바몬 공식 프로필
const imgAlbamonBg    = "https://www.figma.com/api/mcp/asset/e723a02d-9254-4cb7-b8e0-c4cc57512d14";
const imgCircleBorder = "https://www.figma.com/api/mcp/asset/16719fb1-805f-43f4-a167-0ed0aa330378";
const imgAlbamonMark  = "https://www.figma.com/api/mcp/asset/125509ef-f6bb-41fc-afa9-9c615942d76e";
const imgOfficialCircle = "https://www.figma.com/api/mcp/asset/0e29a80a-8003-4d2b-a5de-b0b56f7e1eac";
const imgOfficialCheck  = "https://www.figma.com/api/mcp/asset/10fe7131-612d-4a6a-a078-9e8294fcaa0c";

// 기업 채팅 프로필 (sparkle)
const imgProfile      = "https://www.figma.com/api/mcp/asset/47c560b5-5914-4156-805c-702462cfce67";

// AI 배지
const imgBadge        = "https://www.figma.com/api/mcp/asset/0715892e-a57f-4436-a2e5-43713be277dd";

// 개인 채팅 프로필 (로고 마스크)
const imgMaskGroup    = "https://www.figma.com/api/mcp/asset/43225b70-74e8-44ab-a744-90576e14c260";
const imgPfMask       = "https://www.figma.com/api/mcp/asset/5f78e2e6-0704-460d-af4d-a5253e6f7765";
const imgPfLogo1      = "https://www.figma.com/api/mcp/asset/e93ec9d2-f06e-4454-aa4c-b77a3d793e00";
const imgPfLogo2      = "https://www.figma.com/api/mcp/asset/461c3ece-e9bb-4d88-a680-82df625f075f";
const imgPfLogo3      = "https://www.figma.com/api/mcp/asset/494b6328-05dd-4885-a8e2-d9b40f32f77b";

// 공고상태 행
const imgDot          = "https://www.figma.com/api/mcp/asset/1e6244e9-65ad-45a3-b870-bd094d62bdc8";
const imgArrow        = "https://www.figma.com/api/mcp/asset/2a828d0d-19ab-4568-bfd8-2536716b7fd8";


// ─── 채팅 목록 데이터 ──────────────────────────────────────────────────────────
const CHAT_LIST = [
  {
    id: "albamon",
    type: "official",
    name: "알바몬",
    lastMsg: "안녕하세요 길동님! 지원하신 공고에 답변이 ...",
    time: "오전 03:31",
    unread: 0,
  },
  {
    id: "chat-1",
    type: "company",
    name: "투썸플레이스 가산디지털단지",
    hasAI: true,
    lastMsg: "길동님! 알바무물봇 이에요 궁금한건 무엇이든",
    time: "오전 10:40",
    unread: 9,
    job: { status: "게재중", title: "[평일/주말] 맥도날드 서초점에서 함께 일할..." },
  },
  {
    id: "chat-2",
    type: "company",
    name: "스타벅스 서초점",
    hasAI: true,
    lastMsg: "길동님! 알바무물봇 이에요 궁금한건 무엇이든 물어보세요!",
    time: "오전 09:35",
    unread: 0,
    job: { status: "게재중", title: "[평일/주말] 맥도날드 서초점에서 함께 일할..." },
  },
  {
    id: "chat-3",
    type: "personal",
    logo: imgPfLogo1,
    name: "배달의 민족 서초점",
    lastMsg: "안녕하세요. 담당자 입니다.",
    time: "오전 03:31",
    unread: 0,
    job: { status: "게재중", title: "스타벅스 교대점 주말 오전/오후 알바 구합..." },
  },
  {
    id: "chat-4",
    type: "personal",
    logo: imgPfLogo2,
    name: "배달의 민족 서초점",
    hasEmoticon: true,
    lastMsg: "이모티콘을 보냈습니다.",
    time: "오전 03:31",
    unread: 0,
    job: { status: "게재중", title: "스타벅스 교대점 주말 오전/오후 알바 구합..." },
  },
  {
    id: "chat-5",
    type: "personal",
    logo: imgPfLogo3,
    name: "배달의 민족 서초점",
    lastMsg: "안녕하세요. 담당자 입니다.",
    time: "오전 03:31",
    unread: 1,
    expiry: "2024.09.25",
    job: { status: "게재중", title: "스타벅스 교대점 주말 오전/오후 알바 구합..." },
  },
];

const FILTERS = ["전체", "사장님 채팅", "AI 에이전트", "읽지않음"];

export default function ChatPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("전체");

  return (
    <div className="relative flex flex-col bg-white" style={{ minHeight: "100dvh", paddingTop: "56px", paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

      {/* ── 헤더 ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-[56px] px-[12px] py-[8px] bg-white border-b border-[#f5f5f5]">
        {/* 뒤로가기 + 타이틀 */}
        <div className="flex items-center gap-[8px]">
          <button className="flex items-start p-[8px]" onClick={() => router.push('/home')}>
            {/* chat_back: 24×24, icon 안에 inset 15.63% 11.46% 15.63% 12.5% */}
            <div className="relative shrink-0 w-[24px] h-[24px]">
              <div className="absolute" style={{ top: "15.63%", right: "12.5%", bottom: "15.63%", left: "11.46%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgBackIcon} />
              </div>
            </div>
          </button>
          <div className="flex items-center">
            <span className="font-bold text-[16px] leading-[1.4] tracking-[-0.08px] text-[#222]">채팅</span>
          </div>
        </div>
        {/* 설정 */}
        <button className="flex items-start overflow-clip p-[8px]">
          {/* chat_line_setting: 24×24, icon inset 10.92% 9.38% 10.91% 9.37% */}
          <div className="overflow-clip relative w-[24px] h-[24px]">
            <div className="absolute" style={{ top: "10.92%", right: "9.37%", bottom: "10.91%", left: "9.38%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSettingIcon} />
            </div>
          </div>
        </button>
      </header>

      {/* ── 필터 칩 ── */}
      <div className="flex flex-col shrink-0">
        <div className="bg-white h-[12px]" />
        <div className="flex items-center gap-[6px] px-[20px]">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="flex items-center gap-[2px] shrink-0 py-[7px] px-[12px] rounded-[30px]"
                style={{ background: isActive ? "#3a3d5a" : "#fafafa" }}
              >
                <span
                  className="text-[14px] leading-[1.4] tracking-[-0.07px] whitespace-nowrap"
                  style={{
                    fontWeight: isActive ? 700 : 400,
                    color: isActive ? "#fff" : f === "읽지않음" ? "#bbb" : "#888",
                  }}
                >
                  {f}
                </span>
                {f === "AI 에이전트" && (
                  <div className="relative shrink-0 h-[12px] w-[22px]">
                    <div className="absolute" style={{ top: "13.33%", right: "0.78%", bottom: "20.01%", left: "0.75%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgBetaText} />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <div className="h-[12px]" />
      </div>

      {/* ── 채팅 목록 ── */}
      <div className="flex-1 overflow-y-auto">
        {CHAT_LIST.map((chat) => {
          if (chat.type === "official") return <OfficialItem key={chat.id} chat={chat} />;
          if (chat.type === "company") return <CompanyItem key={chat.id} chat={chat} />;
          return <PersonalItem key={chat.id} chat={chat} />;
        })}
      </div>

    </div>
  );
}

// ── 알바몬 공식 채팅 ──────────────────────────────────────────────────────────
function OfficialItem({ chat }) {
  return (
    <div className="bg-white border-b border-[#f5f5f5] flex flex-col gap-[8px] items-start p-[20px] shrink-0">
      <div className="flex gap-[12px] items-center w-full">
        {/* 알바몬 공식 프로필 */}
        <div className="relative shrink-0 w-[48px] h-[48px]">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAlbamonBg} />
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCircleBorder} />
          <div className="absolute" style={{ top: "27.08%", right: "29.17%", bottom: "24.94%", left: "29.17%" }}>
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAlbamonMark} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-[4px] min-w-0">
          <div className="flex items-center justify-between">
            {/* 이름 + 공식 배지 */}
            <div className="flex items-center gap-[2px]">
              <span className="font-bold text-[16px] leading-[1.4] tracking-[-0.08px] text-[#222] text-justify whitespace-nowrap">
                {chat.name}
              </span>
              {/* chat_official 배지 16×16 */}
              <div className="overflow-clip relative shrink-0 w-[16px] h-[16px]">
                <div className="absolute" style={{ inset: "8.21%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgOfficialCircle} />
                </div>
                <div className="absolute" style={{ top: "41.67%", right: "37.5%", bottom: "41.67%", left: "37.5%" }}>
                  <div className="absolute" style={{ inset: "-18.75% -12.5%" }}>
                    <img className="block max-w-none w-full h-full" src={imgOfficialCheck} alt="" />
                  </div>
                </div>
              </div>
            </div>
            <span className="text-[11px] leading-[1.4] tracking-[-0.055px] text-[#888] text-justify whitespace-nowrap">{chat.time}</span>
          </div>
          <div className="h-[20px] relative w-full overflow-hidden">
            <p className="absolute inset-0 text-[14px] leading-[1.4] tracking-[-0.07px] text-[#222] text-justify whitespace-nowrap">
              {chat.lastMsg}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 기업 채팅 ─────────────────────────────────────────────────────────────────
function CompanyItem({ chat }) {
  return (
    <div className="bg-white border-b border-[#f5f5f5] flex flex-col gap-[8px] items-start p-[20px] shrink-0">
      <div className="flex gap-[12px] items-start w-full">
        {/* sparkle 프로필 */}
        <div className="relative shrink-0 w-[48px] h-[48px]">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgProfile} />
        </div>

        <div className="flex flex-1 flex-col gap-[8px] min-w-0">
          <div className="flex flex-col gap-[4px]">
            {/* 이름 행 */}
            <div className="flex gap-[12px] items-center">
              <div className="flex flex-1 gap-[2px] items-center min-w-0">
                <p className="flex-1 font-bold text-[16px] leading-[1.4] tracking-[-0.08px] text-[#222] truncate">
                  {chat.name}
                </p>
                {chat.hasAI && (
                  <div className="relative flex flex-col items-center justify-center h-[16px] pl-[5px] pr-[6px] rounded-[8px] shrink-0">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] w-full h-full" src={imgBadge} />
                    <p className="font-bold text-[11px] leading-[1.4] text-center text-white tracking-[-0.055px] relative z-10 w-[min-content] min-w-full">AI</p>
                  </div>
                )}
              </div>
              <p className="text-[11px] leading-[1.4] tracking-[-0.055px] text-[#888] text-right whitespace-nowrap shrink-0">{chat.time}</p>
            </div>
            {/* 미리보기 + 미읽음 */}
            <div className="flex items-center justify-between">
              <div className="flex-1 h-[20px] min-w-0 relative overflow-hidden">
                <p className="absolute inset-0 text-[14px] leading-[1.4] tracking-[-0.07px] text-[#222]">
                  {chat.lastMsg}
                </p>
              </div>
              {chat.unread > 0 && (
                <div className="bg-[#ff501b] flex items-center justify-center pb-px px-[4px] rounded-[100px] shrink-0 w-[18px] h-[18px]">
                  <p className="font-bold text-[10px] leading-[16px] text-white tracking-[-0.05px] text-right whitespace-nowrap">{chat.unread}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 공고상태 행 */}
      {chat.job && <JobStatusRow job={chat.job} />}
    </div>
  );
}

// ── 개인 채팅 ─────────────────────────────────────────────────────────────────
function PersonalItem({ chat }) {
  return (
    <div className="bg-white border-b border-[#f5f5f5] flex flex-col gap-[8px] items-start p-[20px] shrink-0">
      <div className="flex gap-[12px] items-start w-full">
        {/* 로고 프로필 (마스크 그룹) */}
        <div className="relative shrink-0 w-[48px] h-[48px]">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMaskGroup} />
          <div
            className="absolute overflow-hidden"
            style={{
              top: "31.25%", right: "3.13%", bottom: "31.25%", left: "3.13%",
              WebkitMaskImage: `url('${imgPfMask}')`,
              WebkitMaskSize: "48px 48px",
              WebkitMaskPosition: "-1.5px -15px",
              maskImage: `url('${imgPfMask}')`,
              maskSize: "48px 48px",
              maskPosition: "-1.5px -15px",
            }}
          >
            <img alt="" className="absolute left-0 max-w-none w-full h-full top-0" src={chat.logo} />
          </div>
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: `url('${imgPfMask}')`,
              WebkitMaskSize: "48px 48px",
              WebkitMaskPosition: "0px 0px",
              maskImage: `url('${imgPfMask}')`,
              maskSize: "48px 48px",
              maskPosition: "0px 0px",
            }}
          >
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCircleBorder} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-[8px] min-w-0">
          <div className="flex flex-col gap-[4px]">
            {/* 이름 + 시간 */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-[16px] leading-[1.4] tracking-[-0.08px] text-[#222] whitespace-nowrap">{chat.name}</span>
              <span className="text-[11px] leading-[1.4] tracking-[-0.055px] text-[#888] text-right whitespace-nowrap">{chat.time}</span>
            </div>
            {/* 미리보기 + 미읽음 */}
            <div className="flex items-center justify-between">
              <div className="flex flex-1 gap-[4px] items-center min-w-0">
                <div className="flex-1 h-[20px] min-w-0 relative overflow-hidden">
                  <p className="absolute inset-0 text-[14px] leading-[1.4] tracking-[-0.07px] text-[#222]">
                    {chat.lastMsg}
                  </p>
                </div>
              </div>
              {chat.unread > 0 && (
                <div className="bg-[#ff501b] flex items-center justify-center px-[6.5px] rounded-[100px] shrink-0 w-[18px] h-[18px]">
                  <p className="font-bold text-[10px] leading-[10px] text-white tracking-[-0.05px] text-center">{chat.unread}</p>
                </div>
              )}
            </div>
          </div>
          {/* 채팅기간 */}
          {chat.expiry && (
            <div className="flex gap-[6px] items-center h-[18px]">
              <span className="text-[12px] leading-[16px] tracking-[-0.06px] text-[#888] text-right whitespace-nowrap">
                채팅기간 ~ {chat.expiry}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 공고상태 행 */}
      {chat.job && <JobStatusRow job={chat.job} />}
    </div>
  );
}

// ── 공고상태 공통 컴포넌트 ─────────────────────────────────────────────────────
function JobStatusRow({ job }) {
  return (
    <div className="bg-[#fafafa] flex gap-[5px] h-[30px] items-center pl-[12px] pr-[4px] rounded-[8px] w-full">
      <span className="text-[13px] leading-[1.4] tracking-[-0.065px] text-[#ff501b] text-center whitespace-nowrap shrink-0">
        {job.status}
      </span>
      <div className="relative shrink-0 w-[2px] h-[2px]">
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
      </div>
      <div className="flex flex-1 items-center justify-between min-w-0">
        <p className="flex-1 text-[13px] leading-[1.4] tracking-[-0.065px] text-[#666] text-center truncate">
          {job.title}
        </p>
        <div className="overflow-clip relative shrink-0 w-[20px] h-[20px]">
          <div className="absolute -translate-x-1/2 -translate-y-1/2 flex h-[10.417px] items-center justify-center left-1/2 top-1/2 w-[6.25px]">
            <div className="-scale-y-100 flex-none">
              <div className="relative w-[6.25px] h-[10.417px]">
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
