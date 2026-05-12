"use client";
import { Suspense, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { getJobDetail } from "../../data/jobDetails";

// ─── 헤더 아이콘 (system 컴포넌트) ────────────────────────────────────────────
const imgBack    = "https://www.figma.com/api/mcp/asset/45f0d06a-fa60-4f25-9ef6-d5ed7add2a4f";
const imgCapture = "https://www.figma.com/api/mcp/asset/89cd3292-afda-44f1-8dd4-3b8d51e00993";
const imgScrap   = "https://www.figma.com/api/mcp/asset/47d837f4-113b-4ffb-975c-1e6f469f871e";
const imgShare   = "https://www.figma.com/api/mcp/asset/d10d5781-6f95-43ac-b31a-38e71cdd0a5f";
// 근무조건
const imgCalcStroke = "https://www.figma.com/api/mcp/asset/5308fe68-10d9-4c01-aae7-78aafee51c73";
// 근무지역
const imgMapBg  = "https://www.figma.com/api/mcp/asset/839c652c-20ab-4871-a4e8-241c4b39d1c8";
const imgMapPin = "https://www.figma.com/api/mcp/asset/095a5b75-eb1e-4122-9074-c0d526a73d6c";
const imgArrow  = "https://www.figma.com/api/mcp/asset/a39aff74-9e94-4268-bde6-042b38699178";
// AI 추천 카드
const imgAiCal   = "https://www.figma.com/api/mcp/asset/d33aa608-1944-49e2-9f3d-45c84742e93f";
const imgAiDot   = "https://www.figma.com/api/mcp/asset/ee29f1a4-e328-43ce-9c35-f98e5bab9573";
const imgAiPinZ  = "https://www.figma.com/api/mcp/asset/fd190894-fd1f-48d1-ac95-b2a474d4cf85";
const imgAiStar  = "https://www.figma.com/api/mcp/asset/031c354b-1082-4463-85bd-034d794a75bd";

// ─── 지원하기 바텀시트 아이콘 ───────────────────────────────────────────────────
const imgBsDoor    = "https://www.figma.com/api/mcp/asset/dbb71b8c-e9e8-46a5-9b28-55171cd82648";
const imgBsCall    = "https://www.figma.com/api/mcp/asset/31c05901-ea01-4d96-b6f4-324fd7c57e48";
const imgBsMonitor = "https://www.figma.com/api/mcp/asset/92632f13-2e56-4c0f-a355-ac9e8d6a5f85";
const imgBsMail    = "https://www.figma.com/api/mcp/asset/46eda326-cb0b-4d19-8005-767e767051e4";
const imgBsPhone   = "https://www.figma.com/api/mcp/asset/d5510123-1219-4424-8a69-7c1bbb2fce9c";
const imgBsOnline  = "https://www.figma.com/api/mcp/asset/1a7e28b4-d6c1-4e6a-8ef3-7e4860fb7cfd";
const imgBsClose   = "https://www.figma.com/api/mcp/asset/a276171e-fe78-43f3-982a-ff62a8ff8b9c";

// 지원 방법 전체 목록 (순서 고정)
const ALL_APPLY_METHODS = [
  { key: "online",   label: "온라인지원",    src: imgBsOnline,  inset: "14.58% 10.42%" },
  { key: "sms",      label: "간편문자 지원", src: imgBsPhone,   inset: "10.42% 18.75%" },
  { key: "email",    label: "이메일 지원",   src: imgBsMail,    inset: "16.67% 12.5%" },
  { key: "homepage", label: "홈페이지 지원", src: imgBsMonitor, inset: "22.92% 16.67% 20.83% 16.67%" },
  { key: "phone",    label: "전화지원",      src: imgBsCall,    inset: "12.5%" },
  { key: "visit",    label: "바로 방문",     src: imgBsDoor,    inset: "18.75% 18.75% 19.79% 18.75%" },
];

// ─── AI 추천 카드 데이터 ────────────────────────────────────────────────────────
const AI_CARDS = [
  {
    company: "쿠팡 교대역점",
    title: "[초보 환영/추석 연휴 알바] 새벽 알바 모집",
    period: "3개월~6개월",
    time: "09:00~18:00",
    location: "서울시 강남구 논현동",
    payType: "연",
    pay: "35,000,000",
  },
  {
    company: "이마트 역삼점",
    title: "[주말알바] 편의점 주말 오전/오후 스텝 모집",
    period: "단기",
    time: "09:00~14:00",
    location: "서울시 강남구 역삼동",
    payType: "시",
    pay: "12,000",
  },
];

// ─── 공통 컴포넌트 ─────────────────────────────────────────────────────────────
function IconBtn({ src, alt, inset, size = 24 }) {
  return (
    <div className="p-[8px] flex items-center justify-center">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        {inset ? (
          <div className="absolute" style={{ inset }}>
            <img alt={alt} className="absolute inset-0 block max-w-none w-full h-full" src={src} />
          </div>
        ) : (
          <img alt={alt} className="absolute inset-0 block max-w-none w-full h-full" src={src} />
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <p className="text-[20px] font-bold leading-[28px] text-[#171717] tracking-[-0.1px]">{children}</p>
  );
}

function Divider() {
  return <div className="mx-[20px] h-[1px] bg-[#f4f4f4]" />;
}

function InfoRow({ label, children }) {
  return (
    <div className="flex items-start text-[14px] leading-[20px]">
      <span className="shrink-0 w-[70px] text-[#6a6a6a]">{label}</span>
      <span className="flex-1 min-w-0 text-[#171717]">{children}</span>
    </div>
  );
}

// ─── 상세요강 렌더러 ────────────────────────────────────────────────────────────
function DescriptionContent({ desc }) {
  switch (desc.type) {
    case "image":
      return (
        <div className="flex flex-col gap-0">
          {desc.images.map((url, i) =>
            url ? (
              <img key={i} src={url} alt={`상세요강 이미지 ${i + 1}`} className="w-full block" />
            ) : (
              <div key={i} className="w-full bg-[#f0f0f0] flex items-center justify-center"
                style={{ height: 280 }}>
                <span className="text-[13px] text-[#aaa]">이미지 {i + 1}</span>
              </div>
            )
          )}
        </div>
      );

    case "text":
      return (
        <div className="px-[20px] py-[8px]">
          {desc.text.split("\n").map((line, i) => {
            if (line.startsWith("<b>") && line.endsWith("</b>")) {
              return <p key={i} className="text-[15px] font-bold leading-[24px] text-[#171717] mt-[16px] first:mt-0">{line.replace(/<\/?b>/g, "")}</p>;
            }
            return line ? (
              <p key={i} className="text-[14px] leading-[22px] text-[#3d3d3d]">{line}</p>
            ) : <div key={i} className="h-[8px]" />;
          })}
        </div>
      );

    case "template":
      return (
        <div className="px-[20px] flex flex-col gap-[16px]">
          {desc.template.sections.map((s, i) => (
            <InfoRow key={i} label={s.label}>{s.content}</InfoRow>
          ))}
        </div>
      );

    case "video":
      return (
        <div className="px-[20px]">
          <div className="w-full rounded-[8px] bg-[#f0f0f0] flex items-center justify-center" style={{ height: 200 }}>
            <span className="text-[14px] text-[#6a6a6a]">동영상 플레이어</span>
          </div>
        </div>
      );

    case "mixed":
    default:
      return (
        <div className="flex flex-col gap-[16px]">
          {desc.images.map((url, i) =>
            url ? (
              <img key={i} src={url} alt={`상세요강 ${i + 1}`} className="w-full block" />
            ) : (
              <div key={i} className="mx-[20px] rounded-[8px] bg-[#f0f0f0] flex items-center justify-center" style={{ height: 220 }}>
                <span className="text-[13px] text-[#aaa]">이미지 {i + 1}</span>
              </div>
            )
          )}
          {desc.text && (
            <div className="px-[20px]">
              <p className="text-[14px] leading-[22px] text-[#3d3d3d]">{desc.text}</p>
            </div>
          )}
        </div>
      );
  }
}

// ─── 실제 내용 컴포넌트 (useSearchParams 사용) ────────────────────────────────
function JobDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "coupang-logis-001";
  const JOB = getJobDetail(id);
  const desc = JOB.desc;
  const [showApply, setShowApply] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[900px] mx-auto">
      {/* ── 고정 헤더 ── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white border-b border-[#f4f4f4]"
        style={{ height: 56 }}>
        <div className="flex items-center justify-between px-[4px] h-full">
          {/* 좌측: 뒤로가기 + 제목 */}
          <div className="flex items-center gap-[4px]">
            <button onClick={() => router.back()}>
              <IconBtn src={imgBack} alt="뒤로가기" inset="15.63% 12.5% 15.63% 11.46%" />
            </button>
            <span className="text-[16px] font-bold leading-[22px] text-[#171717]">채용정보</span>
          </div>
          {/* 우측: 아이콘들 */}
          <div className="flex items-center">
            <button><IconBtn src={imgCapture} alt="캡처" inset="13.54%" /></button>
            <button className="relative">
              <IconBtn src={imgScrap} alt="스크랩" />
              {/* 알림 뱃지 */}
              <span className="absolute top-[14px] right-[7px] min-w-[14px] h-[14px] bg-[#ff501b] rounded-full flex items-center justify-center px-[3px]">
                <span className="text-[10px] font-bold text-white leading-none">2</span>
              </span>
            </button>
            <button><IconBtn src={imgShare} alt="공유" inset="12.67% 12.5% 11.83% 12.5%" /></button>
          </div>
        </div>
      </header>

      {/* ── 스크롤 영역 ── */}
      <main className="flex-1 overflow-y-auto" style={{ paddingTop: 56, paddingBottom: 80 }}>

        {/* 1. 상단정보 */}
        <section className="bg-white pt-[20px] px-[20px] pb-[24px] flex flex-col gap-[16px]">
          {/* 등록일 */}
          <p className="text-right text-[12px] leading-[16px] text-[#9e9e9e]">{JOB.postedDate}</p>
          {/* 공고 제목 */}
          <div className="relative">
            <p className="text-[20px] font-bold leading-[28px] text-[#171717] tracking-[-0.1px] pr-[80px]">
              {JOB.title}
            </p>
            <span className="absolute right-0 top-[6px] text-[14px] leading-[20px] text-[#5d5d5d]">{JOB.deadline}</span>
          </div>
          {/* 기업명 + 로고 */}
          <div className="flex items-center gap-[16px]">
            <div className="shrink-0 w-[40px] h-[40px] rounded-[8px] border border-[#e8e8e8] bg-white flex items-center justify-center p-[4px]">
              {JOB.companyLogo
                ? <img src={JOB.companyLogo} alt={JOB.companyName} className="w-full h-full object-contain" />
                : <span className="text-[10px] font-bold text-white flex items-center justify-center w-full h-full rounded-[6px]"
                    style={{ background: "#ff6d12" }}>AM</span>
              }
            </div>
            <p className="flex-1 text-[14px] leading-[20px] text-[#171717]">{JOB.companyName}</p>
          </div>
          {/* 인증 칩들 */}
          <div className="flex flex-wrap gap-[8px]">
            {JOB.chips.map((chip, i) => (
              <div key={i} className="bg-[#f8f8f8] px-[8px] py-[4px] rounded-[4px]">
                <span className="text-[12px] leading-[16px] text-[#6a6a6a]">{chip}</span>
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* 2. 근무조건 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>근무조건</SectionTitle>
          <div className="flex flex-col gap-[16px]">
            {/* 급여 */}
            <div className="flex items-start text-[14px] leading-[20px]">
              <span className="shrink-0 w-[70px] text-[#6a6a6a]">급여</span>
              <div className="flex-1 flex flex-col gap-[12px]">
                <div className="flex items-center gap-[4px]">
                  <div className="border border-[#ff501b] rounded-full px-[8px] py-[4px]">
                    <span className="text-[12px] leading-[16px] text-[#ff501b]">{JOB.payType}</span>
                  </div>
                  <span className="text-[14px] font-medium text-[#171717]">{JOB.pay}</span>
                </div>
                <div className="flex flex-col gap-[8px]">
                  <p className="text-[14px] leading-[20px] text-[#6a6a6a] w-full">{JOB.payNote}</p>
                  <p className="text-[12px] leading-[16px] text-[#9e9e9e]">{JOB.minWage}</p>
                </div>
                <button className="self-start border border-[#d2d2d2] rounded-[4px] px-[12px] py-[8px] flex items-center gap-[2px] bg-white">
                  <div className="relative w-[16px] h-[16px]">
                    <div className="absolute" style={{ inset: "11.46% 8.33% 14.33% 11.46%" }}>
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCalcStroke} />
                    </div>
                  </div>
                  <span className="text-[12px] leading-[16px] text-[#171717]">급여계산기</span>
                </button>
              </div>
            </div>
            <InfoRow label="근무기간">{JOB.workPeriod}</InfoRow>
            <InfoRow label="근무요일">
              <span className="text-[#171717]">{JOB.workDay} </span>
              <span className="text-[#6a6a6a]">{JOB.workDayNote}</span>
            </InfoRow>
            <InfoRow label="근무시간">{JOB.workTime}</InfoRow>
            <InfoRow label="업직종">{JOB.jobType}</InfoRow>
            <InfoRow label="브랜드">{JOB.brand}</InfoRow>
            <InfoRow label="고용형태">{JOB.employType}</InfoRow>
            <InfoRow label="복리후생">{JOB.benefits}</InfoRow>
          </div>
        </section>

        <Divider />

        {/* 3. 모집조건 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>모집조건</SectionTitle>
          <div className="flex flex-col gap-[16px]">
            <InfoRow label="모집마감">{JOB.recruitDeadline}</InfoRow>
            <InfoRow label="모집인원">{JOB.recruitCount}</InfoRow>
            <InfoRow label="학력">{JOB.education}</InfoRow>
            <InfoRow label="우대사항">{JOB.preferred}</InfoRow>
          </div>
        </section>

        <Divider />

        {/* 4. 근무지역 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>근무지역</SectionTitle>
          <div className="flex flex-col gap-[24px]">
            {/* 주소 + 노선 */}
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-end gap-[8px]">
                <p className="text-[14px] leading-[20px] text-[#171717]">{JOB.address}</p>
                <button className="shrink-0 text-[13px] leading-[19px] text-[#00a1ef]">복사</button>
              </div>
              {/* 지하철 */}
              {JOB.subway.length > 0 && (
                <div className="flex flex-col gap-[8px]">
                  <div className="flex gap-[8px] items-start">
                    <div className="shrink-0 px-[8px] py-[4px] rounded-full"
                      style={{ backgroundColor: JOB.subwayColor }}>
                      <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">{JOB.subwayLine}</span>
                    </div>
                    <div className="flex flex-col gap-[8px]">
                      {JOB.subway.map((s, i) => (
                        <div key={i} className="flex gap-[4px] items-center text-[14px] leading-[20px] whitespace-nowrap">
                          <span className="font-medium text-[#171717]">{s.name}</span>
                          <span className="text-[#6a6a6a]">{s.walk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* 인근 대학 */}
                  {JOB.school.map((s, i) => (
                    <div key={i} className="flex gap-[8px] items-center">
                      <div className="shrink-0 px-[8px] py-[4px] rounded-full bg-[#6a6a6a]">
                        <span className="text-[12px] leading-[16px] text-white whitespace-nowrap">인근대학</span>
                      </div>
                      <div className="flex gap-[4px] items-center text-[14px] leading-[20px] whitespace-nowrap">
                        <span className="font-medium text-[#171717]">{s.name}</span>
                        <span className="text-[#6a6a6a]">{s.walk}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* 지도 */}
            <div className="relative h-[60px] rounded-[8px] overflow-hidden">
              <img src={imgMapBg} alt="지도" className="absolute inset-0 w-full h-full object-cover" />
              <button className="absolute inset-0 flex items-center justify-center gap-[4px]">
                <div className="relative w-[24px] h-[24px]">
                  <div className="absolute" style={{ inset: "12.5% 16.67%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMapPin} />
                  </div>
                </div>
                <span className="text-[14px] leading-[20px] text-[#171717]">근무지 지도 보기</span>
                <div className="relative w-[20px] h-[20px] overflow-clip">
                  <div className="absolute flex items-center justify-center"
                    style={{ inset: "23.96% 34.38% 23.96% 34.37%" }}>
                    <img alt="" className="block max-w-none w-full h-full" src={imgArrow} />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        <Divider />

        {/* 5. 상세요강 */}
        <section className="bg-white pt-[28px] pb-[28px]">
          <div className="px-[20px] flex items-center justify-between mb-[8px]">
            <SectionTitle>상세요강</SectionTitle>
          </div>
          {desc.type === "image" && (
            <p className="px-[20px] text-[13px] leading-[20px] text-[#9e9e9e] mb-[12px]">
              상세요강을 확대할 수 있습니다
            </p>
          )}
          <DescriptionContent desc={desc} />
        </section>

        <Divider />

        {/* 6. 지원방법 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>지원방법</SectionTitle>
          <div className="flex flex-col gap-[16px]">
            <p className="text-[14px] leading-[20px] text-[#3d3d3d]">{JOB.applyNote}</p>
            <div className="flex flex-col gap-[8px]">
              {ALL_APPLY_METHODS.filter(m => (JOB.applyMethods || []).includes(m.key)).map(m => (
                <div key={m.key} className="rounded-[8px] border border-[#f0f0f0] py-[16px] px-[20px]">
                  <div className="flex items-center gap-[12px]">
                    <div className="relative shrink-0 w-[24px] h-[24px]">
                      <div className="absolute" style={{ inset: m.inset }}>
                        <img alt={m.label} className="absolute inset-0 block max-w-none w-full h-full" src={m.src} />
                      </div>
                    </div>
                    <span className="text-[14px] leading-[20px] text-[#171717]">{m.label}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[13px] leading-[20px] text-[#6a6a6a]">
              "알바몬에서 보고 전화드렸습니다."라고 한 후, 공고제목과 근무지역을 말씀하시면 빠른 문의가 가능합니다.
            </p>
            <div className="flex flex-col gap-[12px]">
              <p className="text-[14px] font-medium leading-[20px] text-[#171717]">지원 전 주의사항</p>
              <p className="text-[13px] leading-[20px] text-[#6a6a6a]">
                채권추심 보조 고액알바 및 체크카드, 계좌 비밀번호 요구는 취업을 빙자한 보이스피싱 사기 범죄일 수 있습니다. 보이스피싱 범죄에 가담하면 사기방조죄로 처벌받을 수 있습니다.
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* 7. 채용담당자 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>채용담당자</SectionTitle>
          <div className="flex flex-col gap-[16px]">
            <InfoRow label="담당자">{JOB.contactName}</InfoRow>
            <InfoRow label="전화">{JOB.contactPhone}</InfoRow>
            <InfoRow label="홈페이지">
              <span className="break-all text-[14px] leading-[20px] text-[#00a1ef]">{JOB.contactUrl}</span>
            </InfoRow>
            <p className="text-[13px] leading-[20px] text-[#9e9e9e]">
              구직이 아닌 광고 등의 목적으로 연락처를 이용할 경우 법적 처벌을 받을 수 있습니다.
            </p>
          </div>
        </section>

        <Divider />

        {/* 8. 기업정보 */}
        <section className="bg-white px-[20px] py-[28px] flex flex-col gap-[20px]">
          <SectionTitle>기업정보</SectionTitle>
          <div className="rounded-[12px] border border-[#f0f0f0] overflow-hidden">
            {/* 로고 영역 */}
            <div className="flex items-center justify-center py-[24px] border-b border-[#f0f0f0]">
              {JOB.companyLogo
                ? <img src={JOB.companyLogo} alt={JOB.corpName} className="h-[40px] object-contain" />
                : <span className="text-[20px] font-bold text-white flex items-center justify-center w-[60px] h-[40px] rounded-[8px]"
                    style={{ background: "#ff6d12", fontSize: 14 }}>AM</span>
              }
            </div>
            {/* 기업 정보 */}
            <div className="px-[20px] py-[16px] flex flex-col gap-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-bold leading-[22px] text-[#171717]">{JOB.corpName}</span>
                <button className="border border-[#d2d2d2] rounded-[4px] px-[12px] py-[6px]">
                  <span className="text-[13px] text-[#6a6a6a]">기업정보 보기</span>
                </button>
              </div>
              <p className="text-[14px] leading-[20px] text-[#6a6a6a]">{JOB.corpIndustry}</p>
              <p className="text-[14px] leading-[20px] text-[#6a6a6a]">{JOB.corpAddress}</p>
              <p className="text-[14px] leading-[20px] text-[#00a1ef] break-all">{JOB.corpUrl}</p>
            </div>
          </div>
          {/* 구인 활발 */}
          <div className="rounded-[12px] border border-[#f0f0f0] px-[20px] py-[16px]">
            <p className="text-[14px] font-medium leading-[20px] text-[#171717] mb-[12px]">구인이 활발한 기업이에요</p>
            <div className="h-[1px] bg-[#f0f0f0] mb-[12px]" />
            <div className="flex items-center gap-[8px]">
              <span className="text-[16px]">📋</span>
              <p className="text-[14px] leading-[20px] text-[#171717]">{JOB.corpHires}</p>
            </div>
          </div>
        </section>

        <Divider />

        {/* 9. AI 추천 섹션 */}
        <section className="bg-white pt-[32px] pb-[40px]">
          <div className="px-[20px] flex items-center gap-[4px] mb-[12px]">
            <span className="text-[20px] font-bold leading-[24px] text-[#ff501b]">AI가 추천한</span>
            <span className="text-[20px] font-bold leading-[24px] text-[#171717]"> 공고예요</span>
            <span className="ml-[4px] text-[20px]">👨‍👩‍👧</span>
          </div>
          <div className="flex gap-[12px] px-[20px] overflow-x-auto no-scrollbar">
            {AI_CARDS.map((card, i) => (
              <div key={i}
                className="shrink-0 w-[320px] bg-white rounded-[8px] p-[16px] flex flex-col gap-[14px]"
                style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
                {/* 상단: 기업명 + 제목 */}
                <div className="flex flex-col gap-[4px] relative">
                  <p className="text-[14px] font-medium leading-[20px] text-[#171717] pr-[28px]">{card.company}</p>
                  <p className="text-[16px] font-bold leading-[22px] text-[#171717]">{card.title}</p>
                  {/* 스크랩 */}
                  <div className="absolute top-0 right-0 w-[24px] h-[24px]">
                    <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                      <img alt="스크랩" className="absolute inset-0 block max-w-none w-full h-full" src={imgAiStar} />
                    </div>
                  </div>
                </div>
                {/* 근무 조건 */}
                <div className="flex flex-col gap-[8px]">
                  <div className="flex items-center gap-[4px]">
                    <div className="relative w-[16px] h-[16px] overflow-clip">
                      <div className="absolute" style={{ inset: "9.38% 8.33% 14.58% 8.33%" }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAiCal} />
                      </div>
                    </div>
                    <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{card.period}</span>
                    <div className="relative w-[2px] h-[2px]">
                      <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAiDot} />
                    </div>
                    <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{card.time}</span>
                  </div>
                  <div className="flex items-center gap-[4px]">
                    <div className="relative w-[16px] h-[16px]">
                      <div className="absolute" style={{ inset: "8.33% 12.97% 8.33% 12.96%" }}>
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgAiPinZ} />
                      </div>
                    </div>
                    <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{card.location}</span>
                  </div>
                </div>
                {/* 급여 + 지원 버튼 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[4px]">
                    <span className="text-[14px] font-bold leading-[20px] text-[#00a1ef]">{card.payType}</span>
                    <span className="text-[14px] font-bold leading-[20px] text-[#171717]">{card.pay}</span>
                  </div>
                  <button className="border border-[#e8e8e8] rounded-full px-[8px] py-[6px]">
                    <span className="text-[12px] font-medium leading-[16px] text-[#6a6a6a]">지원하기</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ── 고정 하단 지원 버튼 ── */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white border-t border-[#f4f4f4]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="px-[16px] py-[12px]">
          <button className="w-full h-[52px] rounded-[12px] flex items-center justify-center"
            style={{ background: "#ff501b" }}
            onClick={() => setShowApply(true)}>
            <span className="text-[16px] font-bold leading-[22px] text-white">지원하기</span>
          </button>
        </div>
      </footer>

      {/* ── 지원하기 바텀시트 ── */}
      {showApply && (
        <>
          {/* 백드롭 */}
          <div
            className="fixed inset-0 z-[60]"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={() => setShowApply(false)}
          />
          {/* 시트 패널 */}
          <div
            className="fixed bottom-0 left-0 right-0 z-[70] bg-white max-w-[900px] mx-auto"
            style={{ borderRadius: "20px 20px 0 0" }}
          >
            {/* 타이틀 행 */}
            <div className="flex items-center justify-between px-[20px] pt-[32px] pb-[24px]">
              <span className="text-[18px] font-bold leading-[26px] text-[#171717]">지원하기</span>
              <button onClick={() => setShowApply(false)} className="relative w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "16.67%" }}>
                  <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgBsClose} />
                </div>
              </button>
            </div>

            {/* 지원 방법 목록 */}
            {ALL_APPLY_METHODS.filter(m => (JOB.applyMethods || []).includes(m.key)).map(({ key, label, src, inset }) => (
              <button
                key={key}
                className="w-full flex items-center gap-[12px] px-[16px]"
                style={{ height: 56 }}
                onClick={() => {
                  setShowApply(false);
                  router.push(`/apply-complete?method=${key}&jobId=${id}`);
                }}
              >
                <div className="relative shrink-0 w-[24px] h-[24px]">
                  <div className="absolute" style={{ inset }}>
                    <img alt={label} className="absolute inset-0 block max-w-none w-full h-full" src={src} />
                  </div>
                </div>
                <span className="text-[14px] leading-[20px] text-[#171717]">{label}</span>
              </button>
            ))}

            {/* 안내 박스 */}
            <div className="mx-auto mt-[8px] mb-[24px] px-[16px] py-[16px] rounded-[8px] bg-[#f8f8f8]"
              style={{ width: 320, maxWidth: "calc(100% - 40px)" }}>
              <p className="text-[12px] leading-[18px] text-[#9e9e9e]">
                "알바몬에서 보고 전화드렸습니다."라고 한 후,<br />
                공고제목과 근무지역을 말씀하시면<br />
                빠른 문의가 가능합니다.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── 메인 페이지 (Suspense 래퍼) ──────────────────────────────────────────────
export default function JobDetailPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-[14px] text-[#9e9e9e]">로딩 중...</span>
      </div>
    }>
      <JobDetailContent />
    </Suspense>
  );
}
