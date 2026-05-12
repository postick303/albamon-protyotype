"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getJobDetail } from "../../data/jobDetails";

// ─── 아이콘 에셋 (node 542-53925) ────────────────────────────────────────────
const imgClose      = "https://www.figma.com/api/mcp/asset/92cd85b4-ac7c-45be-850d-0038198b1206";
const imgCelebrate  = "https://www.figma.com/api/mcp/asset/b9196a87-95b8-400d-b3ca-2ecf1a801c8a";
const imgScrapIcon  = "https://www.figma.com/api/mcp/asset/56e4133c-fd78-4c43-8efd-e6891754f894";
const imgCalIcon    = "https://www.figma.com/api/mcp/asset/2ff846b4-747a-491a-a5ac-c933dc0973a0";
const imgPinIcon    = "https://www.figma.com/api/mcp/asset/90b070c2-c723-45ff-bf2e-11b5d1f51836";
const imgDot        = "https://www.figma.com/api/mcp/asset/43a17913-e416-430d-adfe-d8c4a6f20c4a";
const imgBulletDot  = "https://www.figma.com/api/mcp/asset/184ae1b1-a94f-4952-82de-e81e9cbf89ad";
const imgMascot     = "https://www.figma.com/api/mcp/asset/59f4f8bb-96c5-495f-a677-141a121dc5b9";
const imgArrowRight = "https://www.figma.com/api/mcp/asset/3ce8fbc7-46a4-4213-9e06-9d1948e9552a";

// ─── 급여 색상 ────────────────────────────────────────────────────────────────
const PAY_COLORS = { 월: "#ff501b", 연: "#00a1ef", 시: "#00b0a6", 일: "#ff501b" };

// ─── 동시지원 공고 목록 ────────────────────────────────────────────────────────
const SIMILAR_JOBS = [
  {
    company: "농협본사",
    title: "[면접2만] NH농협본사/10-4시칼퇴/월400만+중식제공/교육비200만",
    period: "3개월~6개월",
    time: "09:00~18:00",
    location: "서울시 강남구 논현동",
    payType: "월",
    pay: "2,160,000원",
    date: "10분전",
  },
  {
    company: "신라호텔",
    title: "호텔신라에서 서비스 크루를 모집합니다.",
    period: "6개월~1년",
    time: "10:00~18:00",
    location: "중구 장충동",
    payType: "연",
    pay: "50,000,000원",
    date: "15분전",
  },
  {
    company: "매드포갈릭",
    title: "매드포갈릭 아르바이트(PT) 모집",
    period: "1년이상",
    time: "10:00~19:00",
    location: "서초구 방배1동",
    payType: "연",
    pay: "48,000,000원",
    date: "07/15",
  },
  {
    company: "쏘카",
    title: "[쏘카] 순수채팅상담, 입사축하금10만원 #정착지원금 #신입환영",
    period: "1년이상",
    time: "10:00~18:00",
    location: "성동구 성수동",
    payType: "월",
    pay: "3,660,000원",
    date: "07/10",
  },
  {
    company: "스시이안앤 별내역점",
    title: "(시급12,100원)스시이안앤 별내역(8호선)점에서 알바생 모집합니다.",
    period: "6개월~1년",
    time: "시간협의",
    location: "경기 남양주시 별내동",
    payType: "시",
    pay: "12,100원",
    date: "07/10",
  },
];

// ─── 지원완료 카드 내 공고 행 ─────────────────────────────────────────────────
function JobRow({ company, title, hasBorder, topPadding }) {
  return (
    <div
      className="flex flex-col gap-[10px]"
      style={{
        paddingTop: topPadding ? 16 : 0,
        paddingBottom: 16,
        borderBottom: hasBorder ? "1px solid #e8e8e8" : "none",
      }}
    >
      <div className="flex flex-col gap-[1px]">
        <p className="text-[13px] leading-[19px] text-[#9e9e9e]">{company}</p>
        <p
          className="text-[14px] leading-[20px] text-[#333] overflow-hidden whitespace-nowrap"
          style={{ textOverflow: "ellipsis" }}
        >{title}</p>
      </div>
      <div className="flex gap-[8px]">
        <button className="flex-1 h-[32px] bg-[#f4f4f4] rounded-[4px] px-[10px] py-[6px] flex items-center justify-center">
          <span className="text-[13px] leading-[19px] text-[#171717]">전달메시지 작성</span>
        </button>
        <button className="flex-1 h-[32px] bg-[#fff4f3] rounded-[4px] px-[10px] py-[6px] flex items-center justify-center">
          <span className="text-[13px] leading-[19px] text-[#ff501b]">채팅하기</span>
        </button>
      </div>
    </div>
  );
}

// ─── 체크박스 컴포넌트 ────────────────────────────────────────────────────────
function Checkbox({ checked, onChange }) {
  return (
    <button onClick={onChange}>
      <div
        className="w-[20px] h-[20px] rounded-[2px] border flex items-center justify-center"
        style={{
          background: checked ? "#ff501b" : "#fff",
          borderColor: checked ? "#ff501b" : "#d2d2d2",
        }}
      >
        {checked && (
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}

// ─── 메인 컨텐츠 ──────────────────────────────────────────────────────────────
function ApplyCompleteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = searchParams.get("jobId") || "coupang-logis-001";
  const JOB = getJobDetail(jobId);

  // 동시지원 체크박스 (SIMILAR_JOBS 인덱스)
  const [selected, setSelected] = useState([]);
  // 동시지원으로 완료된 공고 목록
  const [extraApplied, setExtraApplied] = useState([]); // { company, title }[]
  // 카드 펼치기/접기
  const [showAllJobs, setShowAllJobs] = useState(false);

  const appliedCount = 1 + extraApplied.length;

  // 동시지원 목록에서 이미 지원 완료된 항목 제외
  const [appliedIndexes, setAppliedIndexes] = useState([]);
  const visibleJobs = SIMILAR_JOBS.filter((_, i) => !appliedIndexes.includes(i));
  const allSelected = visibleJobs.length > 0 && selected.length === visibleJobs.length;

  const toggleAll = () =>
    setSelected(allSelected ? [] : visibleJobs.map((job) => SIMILAR_JOBS.indexOf(job)));
  const toggleItem = (originalIdx) =>
    setSelected((prev) =>
      prev.includes(originalIdx) ? prev.filter((x) => x !== originalIdx) : [...prev, originalIdx]
    );

  const handleSimultaneousApply = () => {
    if (selected.length === 0) return;
    const newJobs = selected.map((idx) => ({
      company: SIMILAR_JOBS[idx].company,
      title: SIMILAR_JOBS[idx].title,
    }));
    setExtraApplied((prev) => [...prev, ...newJobs]);
    setAppliedIndexes((prev) => [...prev, ...selected]);
    setSelected([]);
    setShowAllJobs(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[900px] mx-auto">

      {/* ── 고정 헤더 ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white border-b border-[#f4f4f4]"
        style={{ height: 56 }}
      >
        <div className="flex items-center justify-between pl-[20px] pr-[12px] h-full">
          <span className="text-[16px] font-bold leading-[22px] text-[#171717]">지원완료</span>
          <button onClick={() => router.push("/home")} className="p-[8px]">
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "16.67%" }}>
                <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose} />
              </div>
            </div>
          </button>
        </div>
      </header>

      {/* ── 스크롤 영역 ── */}
      <main className="flex-1 overflow-y-auto" style={{ paddingTop: 56, paddingBottom: 68 }}>

        {/* ── 1. 지원완료 상단 (bg gray) ── */}
        <div className="bg-[#f3f5f7] flex flex-col items-center pb-[24px] pt-[32px] px-[20px]">
          {/* 타이틀 */}
          <div className="flex items-center justify-center gap-[0px] mb-[8px]">
            <p className="text-[20px] font-bold leading-[28px] text-center tracking-[-0.1px] whitespace-nowrap">
              <span className="text-[#171717]">총 </span>
              <span className="text-[#ff501b]">{appliedCount}건 지원완료</span>
              <span className="text-[#171717]"> 되었습니다</span>
            </p>
          </div>

          {/* 지원현황 버튼 */}
          <button className="bg-white border border-[#d2d2d2] rounded-[6px] px-[12px] py-[8px] h-[32px] flex items-center justify-center mb-[16px]">
            <span className="text-[13px] leading-[19px] text-[#6a6a6a]">지원현황</span>
          </button>

          {/* 완료 카드 */}
          <div
            className="bg-white rounded-[12px] w-full overflow-hidden"
            style={{ maxWidth: 320, boxShadow: "0 1px 8px rgba(0,0,0,0.1)" }}
          >
            <div className="h-[20px]" />

            {/* 완료 N + 열람 알림받기 */}
            <div className="flex items-center justify-between px-[20px]">
              <p className="text-[14px] font-bold leading-[20px] text-[#242424]">
                완료 <span className="text-[#ff501b]">{appliedCount}</span>
              </p>
              <div className="flex items-center gap-[4px]">
                <span className="text-[13px] leading-[19px] text-[#6a6a6a]">열람 알림받기</span>
                <div
                  className="flex items-center pl-[2px] py-[2px] rounded-[16px]"
                  style={{ width: 26, background: "#b8b8b8" }}
                >
                  <div
                    className="w-[12px] h-[12px] bg-white rounded-full"
                    style={{ boxShadow: "0 1px 1px rgba(0,35,11,0.2)" }}
                  />
                </div>
              </div>
            </div>

            <div className="h-[8px]" />

            {/* 공고 정보 */}
            <div className="px-[20px] w-full">
              {/* 원래 지원 공고 */}
              <JobRow
                company={JOB.companyName}
                title={JOB.title}
                hasBorder={showAllJobs && extraApplied.length > 0}
              />

              {/* 동시지원 완료 공고 (더보기 열었을 때) */}
              {showAllJobs && extraApplied.map((job, i) => (
                <JobRow
                  key={i}
                  company={job.company}
                  title={job.title}
                  hasBorder={i < extraApplied.length - 1}
                  topPadding
                />
              ))}

              {/* 더보기 / 접기 버튼 (2건 이상일 때만) */}
              {appliedCount >= 2 && (
                <div
                  className="flex flex-col items-center pt-[16px]"
                  style={
                    !showAllJobs
                      ? { background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.9) 29%, #fff 50%)" }
                      : {}
                  }
                >
                  <button
                    onClick={() => setShowAllJobs((v) => !v)}
                    className="flex items-center"
                  >
                    <span className="text-[14px] leading-[20px] text-[#6a6a6a]">
                      {showAllJobs ? "접기" : "더보기"}
                    </span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      {showAllJobs ? (
                        <path d="M5 12.5L10 7.5L15 12.5" stroke="#6a6a6a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      ) : (
                        <path d="M5 7.5L10 12.5L15 7.5" stroke="#6a6a6a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      )}
                    </svg>
                  </button>
                </div>
              )}
            </div>

            <div className="h-[20px]" />
          </div>

          <div className="h-[24px]" />
        </div>

        {/* ── 2. 동시지원 공고 목록 ── */}
        <div className="bg-white px-[20px]">
          <div className="h-[24px]" />

          {/* 섹션 타이틀 */}
          <div className="flex items-center gap-[6px]">
            <div className="relative shrink-0 w-[20px] h-[20px]">
              <div className="absolute" style={{ inset: "4.02% 4.17% 16.15% 15.71%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCelebrate} />
              </div>
            </div>
            <p className="text-[18px] font-bold leading-[24px] text-[#171717] tracking-[-0.09px] whitespace-nowrap">
              방금 지원한 유사공고에 <span className="text-[#ff501b]">동시지원</span> 하세요!
            </p>
          </div>

          <div className="h-[20px]" />

          {/* 전체선택 */}
          <div className="flex items-center gap-[12px]">
            <Checkbox checked={allSelected} onChange={toggleAll} />
            <span className="text-[13px] leading-[19px] text-[#171717]">전체선택</span>
          </div>

          <div className="h-[12px]" />

          {/* 공고 리스트 */}
          <div className="flex flex-col">
            {SIMILAR_JOBS.map((job, i) => {
              if (appliedIndexes.includes(i)) return null;
              return (
              <div
                key={i}
                className="bg-white flex gap-[12px] items-start overflow-hidden"
                style={{ borderTop: "1px solid #f4f4f4", borderBottom: "1px solid #f4f4f4" }}
              >
                {/* 체크박스 */}
                <div className="pt-[12px] shrink-0">
                  <Checkbox checked={selected.includes(i)} onChange={() => toggleItem(i)} />
                </div>

                {/* 카드 내용 */}
                <div className="flex-1 min-w-0 py-[12px] flex flex-col gap-[8px]">
                  {/* 회사명 + 날짜 + 스크랩 */}
                  <div className="flex flex-col gap-[2px]">
                    <div className="flex items-center gap-[8px]">
                      <p className="flex-1 min-w-0 text-[14px] leading-[20px] text-[#171717]">{job.company}</p>
                      <div className="flex items-center gap-[2px] shrink-0">
                        <span className="text-[12px] leading-[16px] text-[#9e9e9e]">{job.date}</span>
                        <div className="relative w-[18px] h-[18px] shrink-0">
                          <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                            <img alt="스크랩" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapIcon} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p
                      className="text-[16px] font-bold leading-[22px] text-[#171717] overflow-hidden whitespace-nowrap"
                      style={{ height: 22, textOverflow: "ellipsis" }}
                    >{job.title}</p>
                  </div>

                  {/* 근무기간·시간 + 지역 */}
                  <div className="flex flex-col" style={{ gap: 0, height: 40, justifyContent: "space-between" }}>
                    <div className="flex items-center gap-[2px]">
                      <div className="relative w-[16px] h-[16px] overflow-clip shrink-0">
                        <div className="absolute" style={{ inset: "9.38% 8.33% 14.58% 8.33%" }}>
                          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCalIcon} />
                        </div>
                      </div>
                      <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.period}</span>
                      <div className="relative w-[2px] h-[2px] shrink-0 mx-[2px]">
                        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDot} />
                      </div>
                      <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.time}</span>
                    </div>
                    <div className="flex items-center gap-[2px]">
                      <div className="relative w-[16px] h-[16px] shrink-0">
                        <div className="absolute" style={{ inset: "8.33% 12.97% 8.33% 12.96%" }}>
                          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinIcon} />
                        </div>
                      </div>
                      <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.location}</span>
                    </div>
                  </div>

                  {/* 급여 + 지원하기 버튼 */}
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] font-bold leading-[20px]">
                      <span style={{ color: PAY_COLORS[job.payType] }}>{job.payType}</span>
                      <span className="text-[#171717]"> {job.pay}</span>
                    </p>
                    <button className="border border-[#e8e8e8] rounded-full px-[8px] py-[6px]">
                      <span className="text-[12px] leading-[16px] text-[#6a6a6a]">지원하기</span>
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          <div className="h-[16px]" />

          {/* AI추천 더보기 버튼 */}
          <div className="flex justify-center">
            <button
              className="border border-[#d2d2d2] rounded-[8px] h-[40px] flex items-center justify-center"
              style={{ width: 128 }}
            >
              <span className="text-[14px] leading-[20px] text-[#171717]">AI추천 더보기</span>
              <div
                className="relative w-[20px] h-[20px] overflow-clip shrink-0"
                style={{ transform: "rotate(180deg) scaleX(-1)" }}
              >
                <div
                  className="absolute flex items-center justify-center"
                  style={{ inset: "23.96% 34.38% 23.96% 34.37%" }}
                >
                  <img alt="" className="block max-w-none w-full h-full" src={imgArrowRight} />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* ── 3. 주의 문구 ── */}
        <div className="h-[32px]" />
        <div className="flex justify-center">
          <div className="flex flex-col gap-[6px]" style={{ width: 320 }}>
            {[
              "궁금한 점은 '채팅하기' 로 사장님에게 문의해 보세요!",
              "동시 지원 불가한 공고는 스크랩됩니다.",
              "온라인 지원 후 이력서를 수정하셔도 이미 지원한 이력서에는 반영되지 않습니다.",
            ].map((text, i) => (
              <div key={i} className="flex gap-[6px] items-start">
                <div className="shrink-0 flex items-start pt-[8px]">
                  <div className="relative w-[2px] h-[2px]">
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgBulletDot} />
                  </div>
                </div>
                <p className="flex-1 text-[12px] leading-[16px] text-[#9e9e9e]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 4. 경고 배너 ── */}
        <div className="h-[20px]" />
        <div className="flex justify-center">
          <div
            className="flex items-center gap-[8px] rounded-[8px] overflow-hidden px-[32px]"
            style={{ width: 320, background: "#fff5f2", border: "1px solid #ffeee9" }}
          >
            <div className="relative shrink-0 w-[56px] h-[56px]">
              <div className="absolute" style={{ left: 4, top: 9, width: 50, height: 53 }}>
                <img
                  alt=""
                  className="absolute inset-0 block max-w-none w-full h-full"
                  style={{ height: "99.02%", top: "1.43%", left: 0, position: "absolute" }}
                  src={imgMascot}
                />
              </div>
            </div>
            <div className="flex flex-col shrink-0">
              <p className="text-[13px] leading-[19px] text-[#171717]">
                현금카드, 통장비밀번호 요구엔 <span className="text-[#ff501b]">NO!</span>
              </p>
              <p className="text-[12px] leading-[16px] text-[#6a6a6a]">취업을 빙자한 사기의 위험이 있습니다.</p>
            </div>
          </div>
        </div>

        <div className="h-[40px]" />
      </main>

      {/* ── 고정 하단 버튼 ── */}
      <footer
        className="fixed bottom-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white"
        style={{ borderTop: "0.5px solid #d2d2d2", paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="p-[8px]">
          <button
            className="w-full h-[48px] rounded-[8px] flex items-center justify-center transition-colors"
            style={{ background: selected.length > 0 ? "#ff501b" : "#d2d2d2" }}
            onClick={handleSimultaneousApply}
          >
            <span className="text-[16px] font-bold leading-[22px] text-white">지원하기</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

export default function ApplyCompletePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <span className="text-[14px] text-[#9e9e9e]">로딩 중...</span>
      </div>
    }>
      <ApplyCompleteContent />
    </Suspense>
  );
}
