"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ─── Figma 에셋 ────────────────────────────────────────────────────────────────
const imgBanner        = "https://www.figma.com/api/mcp/asset/92dfb582-f566-40f8-89d2-b0c0011e3f52"; // IMG_2390
const imgProfileFace   = "https://www.figma.com/api/mcp/asset/0cb59d67-6c6f-4876-9479-206b3ccd2cbb"; // 여자 인물
const imgProfileFrame  = "https://www.figma.com/api/mcp/asset/b5d0b443-a246-47af-b770-89281fce68bc"; // 프로필 오버레이
const imgIconSetting   = "https://www.figma.com/api/mcp/asset/726e607c-d166-4de2-8fd5-ea32d9a0d9f3"; // system_setting
const imgIconClose     = "https://www.figma.com/api/mcp/asset/e0b19a36-69f1-4f3c-8a13-4ec07070301c"; // system-close
const imgIconArrowRight = "https://www.figma.com/api/mcp/asset/217d750e-fe86-45e2-b8f0-1df7bd7b0d19"; // arrowRight (추천 섹션)
const imgIconArrowSm   = "https://www.figma.com/api/mcp/asset/8478f9cf-3d43-4bd7-9c5e-e34cbffd21a7"; // arrowRight (작은)
const imgBell          = "https://www.figma.com/api/mcp/asset/b063d8e0-804f-4a38-8a78-16108643a1c5"; // bell stroke
const imgScrapOff      = "https://www.figma.com/api/mcp/asset/0d5a9864-cc1d-4ecb-aead-de37c9c914d7"; // scrap off
const imgKeywordMask   = "https://www.figma.com/api/mcp/asset/faf25be6-11e5-4684-b2e5-2076549b410d"; // keyword mask
const imgBarochugun    = "https://www.figma.com/api/mcp/asset/e5cfefa9-7f47-49ef-ac42-03ad3d434912"; // 바로출근 캐릭터
const imgDotYellow     = "https://www.figma.com/api/mcp/asset/09c10103-1557-43ab-afe7-308f9711da23"; // 노란 타임라인 dot
const imgDotGray       = "https://www.figma.com/api/mcp/asset/dc45b099-7c4d-4c3d-b7c2-62ee34371a20"; // 회색 타임라인 dot
const imgIconNew       = "https://www.figma.com/api/mcp/asset/eff0a10b-e79a-45b1-bed5-bdfc2536d565"; // NEW 아이콘
const imgIconArrowTl   = "https://www.figma.com/api/mcp/asset/e92fc5c5-3db9-4203-925f-21847c1ada05"; // 타임라인 배너 arrow
const imgBottomBanner  = "https://www.figma.com/api/mcp/asset/b33d308b-dac7-4be3-9d5c-31584e762b12"; // 하단 배너
// 함께하면 더 좋은 서비스 로고들
const imgLogoJobkorea  = "https://www.figma.com/api/mcp/asset/f93fda8a-6e47-4aef-9699-76022995f219"; // 잡코리아 Group
const imgLogoGamejob   = "https://www.figma.com/api/mcp/asset/06090be9-1ae0-48c2-89fa-8cf2b9bf07be"; // 게임잡
const imgLogoBossmon   = "https://www.figma.com/api/mcp/asset/3602980b-05cd-44fd-900f-09a740711a8b"; // 보스몬
const imgLogoCrewmon   = "https://www.figma.com/api/mcp/asset/fd64a507-e9b7-4472-b46c-79a272c18516"; // 크루몬
const imgLogoClickV    = "https://www.figma.com/api/mcp/asset/55e5fa11-4cd8-447a-87b0-97814f5f662e"; // 클릭 V
const imgLogoClickV1   = "https://www.figma.com/api/mcp/asset/4e535a98-ae51-433e-8c98-90c75c63ad93";
const imgLogoClickV2   = "https://www.figma.com/api/mcp/asset/e4870067-3cf1-4502-bead-854a29a26ba1";
const imgLogoClickV3   = "https://www.figma.com/api/mcp/asset/b7bf9b5e-53f7-49ce-81b1-6e2ad999f133";
const imgLogoNoocV4    = "https://www.figma.com/api/mcp/asset/b42e844e-95eb-4503-8b82-8e073496887c"; // nooc
const imgLogoNoocV5    = "https://www.figma.com/api/mcp/asset/c74ec029-1215-4fc5-97d6-4ea38940ea76";
const imgLogoNinehire  = "https://www.figma.com/api/mcp/asset/6e672c90-9b4b-4c7f-9af0-52b24aec1281"; // 나인하이어 Group2

// ─── 추천 공고 데이터 ─────────────────────────────────────────────────────────
const RECOMMEND_JOBS = [
  {
    id: "albamon-001",
    company: "잡코리아 알바몬",
    title: "알바몬에서 사무보조 직원을 구합니다!",
    tags: ["4대보험", "설립20년차", "우량기업"],
    location: "서울 강남구 테헤란로",
    date: "01/01",
  },
  {
    id: "coupang-001",
    company: "쿠팡풀필먼트서비스",
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    tags: ["4대보험", "하루알바", "초보가능"],
    location: "서울 송파구 장지동",
    date: "01/02",
  },
  {
    id: "olive-001",
    company: "CJ올리브영",
    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",
    tags: ["4대보험", "직원할인", "우량기업"],
    location: "서울 강남구 역삼동",
    date: "01/03",
  },
];

// ─── 나의 소식 타임라인 데이터 ────────────────────────────────────────────────
const TIMELINE = [
  {
    type: "banner",
    text: "김알바님께 적합하다고 판단된 공고가 있어요!\n지금 확인하고 지원하면 빠르게 검토될 가능성이 높아요.",
    link: "적극채용제안 보기",
  },
  {
    type: "event",
    chips: [{ label: "이력서 연락처 열람", color: "#ff501b" }, { label: "내일마감", color: "#ff0000", filled: true }],
    time: "방금",
    content: "(주)라이프워시퍼 등의 기업에서 김알바님의 이력서",
    content2: "를 열람했어요. (연락처열람 1건)",
    hasNew: true,
  },
  {
    type: "event",
    chips: [{ label: "동영상", color: "#5e2bb8" }],
    time: "10분전",
    content: "동영상 관리자 심사가 완료되었습니다.\n개인서비스 > 동영상 사진관리에서 심사결과를 확인해주세요.",
  },
  {
    type: "event",
    chips: [{ label: "안내", color: "#171717" }],
    time: "어제 16:04",
    content: "현금을 전달하는 업무는 무조건 거절하세요!\n범죄에 연루될 수 있습니다.",
  },
  {
    type: "banner",
    text: "공고 찾아 지원하기 넘나 귀찮다면, 그냥 있어도 알바제의 받는 법을 알려 드립니다.",
    link: "인재정보에 이력서 올리기",
  },
  {
    type: "banner",
    text: "나를 소개하거나 특기를 보여줄 수 있는 동영상을 등록해보세요.",
    link: "동영상 등록하러 가기",
  },
  {
    type: "banner",
    text: "지금 이력서를 등록하면 23,927개의 공고에 지원할 수 있어요.",
    link: "이력서 작성하기",
  },
  {
    type: "banner",
    text: "계약 완료된 근로계약서는 이력서 경력으로 바로 추가해 두세요.",
    link: "경력 업데이트 하기",
  },
];


// ─── 하위 컴포넌트들 ─────────────────────────────────────────────────────────

function RecommendJobCard({ job }) {
  const router = useRouter();
  return (
    <div className="bg-white shrink-0 w-[320px] rounded-[8px]"
      style={{ boxShadow: "0px 4px 16px rgba(0,0,0,0.12)", cursor: "pointer" }}
      onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>
      <div className="flex flex-col gap-[12px] pt-[16px] pb-[20px] px-[16px]">
        {/* 회사명 + 스크랩 + 타이틀 */}
        <div className="flex flex-col gap-[8px] w-full">
          <div className="flex flex-col items-start w-full">
            <div className="flex items-start justify-between w-full">
              <p className="text-[14px] font-bold leading-[20px] text-[#171717] whitespace-nowrap" style={{ maxWidth: 197, overflow: "hidden", textOverflow: "ellipsis" }}>{job.company}</p>
              <div className="flex gap-[4px] items-center justify-end w-[75px] shrink-0">
                <div className="relative w-[24px] h-[24px] shrink-0">
                  <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                    <img alt="스크랩" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapOff} />
                  </div>
                </div>
              </div>
            </div>
            <p className="text-[14px] font-medium leading-[20px] text-[#171717] w-[288px]">{job.title}</p>
          </div>
          {/* 키워드 칩 (마스크 처리) */}
          <div style={{ maskImage: `url('${imgKeywordMask}')`, maskSize: "288px 24px", maskRepeat: "no-repeat", WebkitMaskImage: `url('${imgKeywordMask}')`, WebkitMaskSize: "288px 24px", WebkitMaskRepeat: "no-repeat" }}>
            <div className="flex gap-[4px]">
              {job.tags.map((tag, i) => (
                <div key={i} className="flex items-center justify-center px-[8px] py-[4px] rounded-[4px] shrink-0"
                  style={{ border: "0.5px solid #e8e8e8" }}>
                  <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap" style={{ letterSpacing: "-0.06px" }}>{tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* 위치 */}
        <p className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap" style={{ letterSpacing: "-0.06px" }}>{job.location}</p>
      </div>
    </div>
  );
}

function TimelineItem({ item }) {
  if (item.type === "banner") {
    return (
      <div className="flex gap-[14px] items-start w-full">
        {/* 라인 */}
        <div className="flex flex-col items-center self-stretch shrink-0">
          <div className="w-[9px] h-[9px] relative shrink-0">
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDotYellow} />
          </div>
          <div className="flex-1 w-px bg-[#e8e8e8] min-h-[1px]" />
        </div>
        {/* 배너 카드 */}
        <div className="pb-[16px] pt-[4px] flex-1 min-w-0">
          <div className="bg-[#fffadd] rounded-tl-[2px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[16px] px-[16px] py-[12px] flex flex-col gap-[8px] w-full"
            style={{ border: "1px solid rgba(247,214,73,0.5)" }}>
            <p className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-pre-line">{item.text}</p>
            <div className="flex items-center shrink-0">
              <span className="text-[12px] leading-[16px] text-[#171717] font-bold whitespace-nowrap">{item.link}</span>
              <div className="overflow-clip w-[16px] h-[16px] relative shrink-0">
                <div className="absolute" style={{ top: "26.04%", right: "30.21%", bottom: "21.87%", left: "38.54%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgIconArrowTl} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // type === "event"
  return (
    <div className="flex gap-[12px] items-start w-full">
      {/* 라인 */}
      <div className="flex flex-col items-center self-stretch shrink-0 pt-[8px]">
        <div className="w-[9px] h-[9px] relative shrink-0">
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDotGray} />
        </div>
        <div className="flex-1 w-px bg-[#e8e8e8] min-h-[1px]" />
      </div>
      {/* 컨텐츠 — flex-1 so it fills remaining width */}
      <div className="flex flex-col gap-[4px] pb-[20px] flex-1 min-w-0">
        {/* 칩 + 시간 */}
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-[4px] items-start">
            {item.chips.map((chip, i) => (
              chip.filled
                ? <div key={i} className="rounded-[15px] px-[8px] py-[4px] flex items-center justify-center shrink-0"
                    style={{ background: chip.color }}>
                    <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">{chip.label}</span>
                  </div>
                : <div key={i} className="rounded-[28px] px-[8px] py-[4px] border flex items-center justify-center shrink-0 bg-white"
                    style={{ borderColor: chip.color }}>
                    <span className="text-[12px] leading-[16px] whitespace-nowrap" style={{ color: chip.color }}>{chip.label}</span>
                  </div>
            ))}
          </div>
          <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">{item.time}</span>
        </div>
        {/* 내용 */}
        <div className="flex flex-col">
          {item.content2 ? (
            <>
              <p className="text-[14px] leading-[20px] text-[#171717]">{item.content}</p>
              <div className="flex items-center gap-[4px]">
                <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap">{item.content2}</span>
                {item.hasNew && (
                  <div className="overflow-clip w-[16px] h-[16px] relative shrink-0">
                    <div className="absolute" style={{ inset: "16.67%" }}>
                      <img alt="NEW" className="absolute inset-0 block max-w-none w-full h-full" src={imgIconNew} />
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <p className="text-[14px] leading-[20px] text-[#171717] whitespace-pre-line">{item.content}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// PartnerLogo 컴포넌트 제거 — 섹션 인라인으로 처리

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function MyPage() {
  const router = useRouter();
  const [baroOn, setBaroOn] = useState(false);
  const [recPage, setRecPage] = useState(0);

  return (
    <div className="bg-white min-h-screen max-w-[900px] mx-auto"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          1. 헤더
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="flex items-center justify-between px-[16px] py-[8px] h-[56px]">
        <span className="text-[18px] font-bold leading-[24px] text-[#1a1a1e]">마이페이지</span>
        <button className="p-[8px]" onClick={() => router.push('/home')}>
          <div className="w-[24px] h-[24px] relative">
            <div className="absolute" style={{ inset: "13.54% 14.46% 15.39% 14.47%" }}>
              <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgIconClose} />
            </div>
          </div>
        </button>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          2. 사용자 정보 섹션
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white flex flex-col gap-[24px] items-center pb-[20px] px-[20px]">

        {/* 배너 이미지 */}
        <div className="relative w-full rounded-[8px] overflow-hidden shrink-0" style={{ aspectRatio: "960/218" }}>
          <img alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none rounded-[8px]" src={imgBanner} />
        </div>

        <div className="flex flex-col gap-[20px] items-center w-full">
          <div className="flex flex-col gap-[24px] items-start w-full">

            {/* 프로필 */}
            <div className="flex gap-[16px] items-start w-full">
              {/* 프로필 사진 56×56 */}
              <div className="relative w-[56px] h-[56px] shrink-0">
                <div className="absolute left-0 top-0 bg-[#f8f8f8] overflow-clip rounded-[60px] w-[56px] h-[56px]">
                  <div className="absolute" style={{ inset: "21.43% 14.29% -21.43% 14.29%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgProfileFace} />
                  </div>
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none w-full h-full" src={imgProfileFrame} />
                </div>
                <div className="absolute inset-0 rounded-[56px] border border-[#e8e8e8]" />
              </div>

              {/* 이름 + 설정 + 공개상태 — flex-1 */}
              <div className="flex flex-1 flex-col gap-[4px] items-start min-w-0">
                {/* 이름 행: justify-between으로 회원정보 버튼 오른쪽 끝 */}
                <div className="flex items-start justify-between w-full">
                  <p className="text-[20px] font-bold leading-[28px] text-[#171717] whitespace-nowrap" style={{ letterSpacing: "-0.1px" }}>
                    김알바님
                  </p>
                  <button className="flex gap-[4px] items-center justify-center shrink-0">
                    <div className="overflow-clip w-[16px] h-[16px] relative shrink-0">
                      <div className="absolute" style={{ inset: "10.92% 9.37% 10.91% 9.38%" }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgIconSetting} />
                      </div>
                    </div>
                    <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">회원정보</span>
                  </button>
                </div>

                {/* 이력서 공개 상태 */}
                <div className="flex items-center">
                  <div className="flex gap-[8px] items-center">
                    <div className="bg-[#fff8f6] flex items-center px-[8px] py-[4px] rounded-[4px] shrink-0">
                      <span className="text-[12px] leading-[16px] text-[#ff501b] whitespace-nowrap">이력서 공개중</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">공개종료일 : 2022-06-12</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 통계 (이력서관리 / 지원현황 / 스크랩 / 최근본알바) */}
            <div className="flex gap-[3px] items-center justify-center w-full">
              {[
                { count: 1,  label: "이력서관리" },
                { count: 10, label: "지원현황" },
                { count: 4,  label: "스크랩" },
                { count: 50, label: "최근본알바" },
              ].map((item, i, arr) => (
                <div key={item.label} className="flex flex-1 flex-row items-center self-stretch">
                  <div className="flex flex-1 flex-col gap-[4px] h-full items-center min-w-0 text-center whitespace-nowrap">
                    <span className="text-[14px] font-medium leading-[20px] text-[#ff501b]">{item.count}</span>
                    <span className="text-[12px] leading-[16px] text-black">{item.label}</span>
                  </div>
                  {i < arr.length - 1 && <div className="w-px h-[20px] bg-[#f4f4f4] shrink-0" />}
                </div>
              ))}
            </div>

            {/* 받은 제안 / 이력서열람 / 관심기업 */}
            <div className="flex items-center justify-between h-[48px] w-full rounded-[8px] border border-[#f4f4f4] px-[8px] py-[16px] text-[12px] text-center whitespace-nowrap">
              {[
                { label: "받은 제안", count: 0 },
                { label: "이력서열람", count: 10 },
                { label: "관심기업", count: 10 },
              ].map((item) => (
                <div key={item.label} className="flex flex-1 gap-[4px] items-center justify-center min-w-0">
                  <span className="text-[12px] leading-[16px] text-black">{item.label}</span>
                  <span className="text-[12px] font-bold leading-[16px] text-[#171717]">{item.count}</span>
                </div>
              ))}
            </div>

          </div>

          {/* 바로출근 배너 — w-full */}
          <div className="flex gap-[4px] items-center rounded-[8px] bg-[#fff8f6] pl-[12px] pr-[14px] py-[12px] h-[48px] w-full relative">
            {/* 캐릭터 이미지 — 일반 flex 자식 */}
            <div className="h-[47px] overflow-clip relative shrink-0 w-[66px]">
              <div className="absolute h-[72px] left-[-4px] top-[-5.5px] w-[71px]">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none w-full h-full" src={imgBarochugun} />
              </div>
            </div>
            {/* 텍스트 */}
            <div className="flex gap-[2px] items-center shrink-0">
              <span className="text-[13px] font-bold leading-[19px] text-[#ff501b] whitespace-nowrap">바로출근 </span>
              <span className="text-[13px] leading-[19px] text-[#6a6a6a] whitespace-nowrap">설정하고 더 빠르게 일하자!</span>
            </div>
            {/* 토글 */}
            <button
              onClick={() => setBaroOn((v) => !v)}
              className="flex items-center pl-[2px] py-[2px] rounded-[16px] w-[26px] shrink-0 ml-auto transition-colors duration-200"
              style={{ background: baroOn ? "#ff501b" : "#b8b8b8" }}
            >
              <div className="w-[12px] h-[12px] bg-white rounded-full shadow-sm transition-transform duration-200"
                style={{ transform: baroOn ? "translateX(10px)" : "translateX(0)" }} />
            </button>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          3. AI 추천알바 섹션
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-[#f8f8f8] pt-[24px] pb-[24px]">
        {/* 타이틀 — mb-[12px]로 카드와 간격 */}
        <div className="flex items-center justify-between w-full px-[20px] mb-[12px]">
          <p className="text-[16px] font-bold leading-[22px] text-[#ff501b] whitespace-nowrap">AI 추천알바</p>
          <button className="flex items-center shrink-0">
            <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">AI추천알바</span>
            <div className="overflow-clip w-[16px] h-[16px] relative shrink-0">
              <div className="absolute" style={{ top: "26.04%", right: "30.21%", bottom: "21.87%", left: "38.54%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgIconArrowRight} />
              </div>
            </div>
          </button>
        </div>

        {/* 카드 스크롤 — pl-[20px]만, pb-[20px]으로 그림자 + 인디케이터 간격 확보 */}
        <div className="flex gap-[8px] overflow-x-auto no-scrollbar w-full pl-[20px] pb-[20px]"
          onScroll={(e) => {
            const idx = Math.round(e.currentTarget.scrollLeft / 328);
            setRecPage(Math.max(0, Math.min(RECOMMEND_JOBS.length - 1, idx)));
          }}>
          {RECOMMEND_JOBS.map((job) => (
            <RecommendJobCard key={job.id} job={job} />
          ))}
        </div>

        {/* 스와이퍼 인디케이터 — 화면 너비에 맞게 꽉 차게 */}
        <div className="px-[20px] w-full">
          <div className="relative h-[2px] w-full">
            <div className="absolute inset-0 bg-[#e8e8e8]" />
            <div className="absolute top-0 left-0 h-[2px] bg-[#171717] transition-all duration-200"
              style={{
                width: `${100 / RECOMMEND_JOBS.length}%`,
                left: `${recPage * (100 / RECOMMEND_JOBS.length)}%`,
              }} />
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          4. 나의 소식 (타임라인)
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white pt-[24px] pb-[40px] px-[20px]">
        <div className="flex flex-col gap-[16px] items-center w-full">

          {/* 타이틀 행 */}
          <div className="flex items-center justify-between w-full">
            <p className="text-[20px] font-bold leading-[28px] text-black whitespace-nowrap" style={{ letterSpacing: "-0.1px" }}>
              나의 소식 <span className="text-[#ff501b]">5</span>
            </p>
            <button className="flex items-center gap-[4px]">
              <div className="overflow-clip w-[16px] h-[16px] relative shrink-0">
                <div className="absolute" style={{ inset: "10.42% 10.38% 10.42% 10.46%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgBell} />
                </div>
              </div>
              <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">푸시알림설정</span>
            </button>
          </div>

          {/* 타임라인 목록 */}
          <div className="flex flex-col gap-[8px] items-start w-full">
            {TIMELINE.map((item, i) => (
              <TimelineItem key={i} item={item} />
            ))}
          </div>

          {/* 안내 문구 */}
          <div className="flex flex-col items-center text-[14px] leading-[20px] text-[#9e9e9e] text-center whitespace-nowrap">
            <p>최근 30일 이내 소식만 확인 가능합니다.</p>
            <p>(알람 소식은 10일 이내)</p>
          </div>
        </div>
      </section>

      {/* 구분선 */}
      <div className="h-[8px] bg-[#f8f8f8]" />

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          5. 함께하면 더 좋은 서비스
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white px-[20px]">
        <div className="h-[40px]" />
        <p className="text-[18px] font-semibold leading-[24px] text-[#171717]" style={{ letterSpacing: "-0.09px" }}>
          함께하면 더 좋은 서비스
        </p>
        <div className="h-[16px]" />
        <div className="flex flex-col gap-[12px] w-full">

          {/* Row 1: 잡코리아 / 게임잡 */}
          <div className="flex items-start w-full">
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="bg-white border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] flex flex-col items-center justify-center">
                <div className="relative shrink-0" style={{ width: 25, height: 7.273 }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoJobkorea} />
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>취업·채용</span><span className="font-bold">잡코리아</span>
              </div>
            </div>
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] relative">
                <div className="absolute" style={{ top: "calc(20% - 0.3px)", right: "calc(28.14% - 0.22px)", bottom: "calc(20% - 0.3px)", left: "calc(30.12% - 0.2px)" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoGamejob} />
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>게임취업포털</span><span className="font-bold">게임잡</span>
              </div>
            </div>
          </div>

          {/* Row 2: 보스몬 / 크루몬 */}
          <div className="flex items-start w-full">
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="bg-white border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] flex flex-col items-center justify-center">
                <div className="relative shrink-0" style={{ width: 15, height: 17.86 }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoBossmon} />
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>알바관리</span><span className="font-bold">보스몬</span>
              </div>
            </div>
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="shrink-0 w-[30px] h-[30px] relative">
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoCrewmon} />
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>출퇴근관리</span><span className="font-bold">크루몬</span>
              </div>
            </div>
          </div>

          {/* Row 3: 클릭 / nooc */}
          <div className="flex items-start w-full">
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="bg-white border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] flex flex-col items-center justify-center">
                <div className="bg-white overflow-clip relative shrink-0" style={{ width: 24, height: 8.471 }}>
                  <div className="absolute" style={{ top: "3.02%", right: "36.82%", bottom: "75.76%", left: "55.62%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoClickV} />
                  </div>
                  <div className="absolute" style={{ top: "2.99%", right: "73%", bottom: "3.01%", left: "0" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoClickV1} />
                  </div>
                  <div className="absolute" style={{ top: "2.99%", right: "1.18%", bottom: "3.01%", left: "71.82%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoClickV2} />
                  </div>
                  <div className="absolute" style={{ inset: "0 30.47% 0 28.1%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoClickV3} />
                  </div>
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>외국인 채용</span><span className="font-bold">클릭</span>
              </div>
            </div>
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] relative">
                <div className="absolute" style={{ top: "23.34%", right: "33.7%", bottom: "33.69%", left: "23.33%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoNoocV4} />
                </div>
                <div className="absolute mix-blend-multiply" style={{ top: "33.71%", right: "23.33%", bottom: "23.32%", left: "33.7%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoNoocV5} />
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>디지털 명함</span><span className="font-bold">nooc</span>
              </div>
            </div>
          </div>

          {/* Row 4: 나인하이어 */}
          <div className="flex items-start w-full">
            <div className="flex flex-[1_0_0] gap-[8px] items-center min-w-0">
              <div className="bg-white border-[0.5px] border-[#e8e8e8] rounded-[6px] shrink-0 w-[30px] h-[30px] flex flex-col items-center justify-center">
                <div className="relative shrink-0" style={{ width: 18, height: 15.943 }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLogoNinehire} />
                </div>
              </div>
              <div className="flex gap-[4px] items-center text-[13px] leading-[20px] text-[#333] whitespace-nowrap" style={{ letterSpacing: "-0.065px" }}>
                <span>채용관리</span><span className="font-bold">나인하이어</span>
              </div>
            </div>
          </div>

        </div>
        <div className="h-[40px]" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          6. 하단 배너
         ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="relative w-full h-[90px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none w-full h-full" src={imgBottomBanner} />
      </div>

    </div>
  );
}
