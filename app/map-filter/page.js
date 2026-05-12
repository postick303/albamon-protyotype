"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import JobBottomSheet from "../../components/JobBottomSheet";

// ─── Figma 에셋 (544-105461) ─────────────────────────────────────────────────
const imgClose24    = "https://www.figma.com/api/mcp/asset/d66fd77a-b966-4cf8-a8de-bf130ba22204";
const imgFilterBar  = "https://www.figma.com/api/mcp/asset/c9748e41-364d-4dbd-a1ae-f69b77aa8698";
const imgPlusIcon   = "https://www.figma.com/api/mcp/asset/67d4fab7-0cdd-48d9-9571-6390ca6166e2";
const imgTooltip    = "https://www.figma.com/api/mcp/asset/fb038919-6a92-41c3-86a3-31e717a2e95d";
const imgRedo16     = "https://www.figma.com/api/mcp/asset/77eb761d-e96c-475a-b3f7-e43925313a73";
const imgHideIcon   = "https://www.figma.com/api/mcp/asset/2cfcde67-3e93-4841-adc3-00bb7698578b";
const imgCashIcon   = "https://www.figma.com/api/mcp/asset/a110f8ad-67a3-4084-bdc6-003dc86db0da";
const imgCommentIcon = "https://www.figma.com/api/mcp/asset/08c8d54b-1cd1-4b58-9bc4-5742de1aa478";
const imgSelectArrow = "https://www.figma.com/api/mcp/asset/8690c234-e875-43c0-898b-a69e44b48d09";
const imgInfoIcon   = "https://www.figma.com/api/mcp/asset/c8ac2e81-1655-4520-8e7b-d2a4022cbd42";
const imgInfoKw     = "https://www.figma.com/api/mcp/asset/85ba90bf-5050-40cb-9b47-f49b4c4dc90f";
// FilterBottomSheet에서 공유 (동일한 에셋)
const imgClose14    = "https://www.figma.com/api/mcp/asset/026ddcd4-3eb5-4729-b408-bf913ef0a4d2";

// ─── 데이터 ───────────────────────────────────────────────────────────────────
const TABS = ["탐색 태그", "일하는 곳", "하는 일", "일하는 기간", "일하는 요일", "일하는 시간", "기본 정보", "고용형태", "키워드"];

const PERIOD_OPTIONS = ["하루 (1일)", "1주일 이하", "1주일~1개월", "1주일~3개월", "3개월~6개월", "6개월~1년", "1년 이상"];
const DAY_SCHEDULE_OPTIONS = ["월~일", "월~토", "월~금", "주말 (토,일)", "주 6일", "주 5일", "주 4일", "주 3일", "주 2일", "주 1일"];
const DAY_DIRECT_OPTIONS = ["월", "화", "수", "목", "금", "토", "일"];
const TIME_SCHEDULE_OPTIONS = ["오전", "오후", "저녁", "새벽", "오전~오후", "오후~저녁", "저녁~새벽", "새벽~오전", "풀타임 (8시간 이상)"];
const HOURS = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);
const EMPLOYMENT_OPTIONS = ["알바", "정규직", "계약직", "파견직", "청년 인턴", "위촉직 (프리랜서)", "연수생/교육생"];

// ─── 공통 서브 컴포넌트 ───────────────────────────────────────────────────────

function SectionTitle({ title, count, total }) {
  return (
    <div className="flex items-center gap-[8px] h-[42px]">
      <span className="text-[18px] font-bold leading-[26px] text-[#1a1a1e]">{title}</span>
      {count !== undefined && total !== undefined && (
        <div className="flex items-center text-[13px] font-medium">
          <span className="text-[#1a1a1e] leading-[18px]">{count}</span>
          <span className="text-[12px] text-[#949ba8] leading-[17px]">/</span>
          <span className="text-[13px] text-[#949ba8] leading-[18px]">{total}</span>
        </div>
      )}
    </div>
  );
}

function SectionDivider() {
  return <div className="h-px w-full bg-[#e6e8ea] mt-[32px]" />;
}

// FilterBottomSheet와 동일한 스타일
function FilterChip({ label, selected, onToggle, icon }) {
  return (
    <button onClick={onToggle}
      className={`h-[40px] px-[14px] rounded-full border flex items-center gap-[4px] text-[14px] whitespace-nowrap font-medium ${
        selected
          ? "bg-[#fbf4ef] border-[#ff6d12] text-[#ff6d12] font-semibold"
          : "bg-white border-[#e6e8ea] text-[#1a1a1e]"
      }`}>
      {icon && <div className="relative w-[16px] h-[16px] shrink-0"><img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={icon} /></div>}
      {label}
    </button>
  );
}

function ChipTag({ label, onRemove }) {
  return (
    <div className="bg-[#f6f7f8] h-[32px] px-[8px] rounded-[4px] flex items-center gap-[4px] shrink-0">
      <span className="text-[14px] font-medium text-[#575f6c] whitespace-nowrap">{label}</span>
      <button onClick={onRemove} className="shrink-0 flex items-center justify-center">
        <div className="relative w-[14px] h-[14px]">
          <div className="absolute" style={{ inset: "13.54% 14.46% 15.39% 14.47%" }}>
            <img alt="삭제" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose14} />
          </div>
        </div>
      </button>
    </div>
  );
}

// FilterBottomSheet와 동일한 ModeTab
function ModeTab({ options, active, onChange }) {
  return (
    <div className="flex items-center bg-[#f6f7f8] rounded-full p-[4px] w-full">
      {options.map((opt, i) => (
        <button key={opt} onClick={() => onChange(i)}
          className={`flex-1 h-[44px] rounded-full flex items-center justify-center text-[15px] transition-all ${
            active === i ? "bg-white text-[#1a1a1e] font-medium" : "text-[#768091] font-normal"
          }`}
          style={active === i ? { boxShadow: "0px 0px 2px rgba(0,0,0,0.1)" } : {}}>
          {opt}
        </button>
      ))}
    </div>
  );
}

// FilterBottomSheet와 동일한 Checkbox
function Checkbox({ checked, onChange, disabled = false }) {
  return (
    <div
      onClick={!disabled ? () => onChange(!checked) : undefined}
      className={`w-[20px] h-[20px] rounded-[4px] border flex items-center justify-center shrink-0 ${
        disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
      } ${checked ? "bg-[#ff6d12] border-[#ff6d12]" : "bg-white border-[#d5d8dc]"}`}>
      {checked && (
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
          <path d="M1 4.5L4.5 8L11 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

// FilterBottomSheet와 동일한 TimeSelect
function TimeSelect({ placeholder, value, onChange }) {
  return (
    <div className="flex-1 h-[52px] bg-white border border-[#d5d8dc] rounded-[16px] flex items-center pl-[16px] pr-[12px] gap-[8px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 text-[15px] bg-transparent border-none outline-none appearance-none cursor-pointer"
        style={{ color: value ? "#1a1a1e" : "#949ba8" }}>
        <option value="">{placeholder}</option>
        {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
      </select>
      <div className="relative shrink-0 w-[24px] h-[24px]">
        <div className="absolute" style={{ bottom: "33.33%", left: "25%", right: "25%", top: "37.5%" }}>
          <div className="absolute" style={{ inset: "0 9.77% 7.67% 9.77%" }}>
            <img alt="" className="block max-w-none w-full h-full" src={imgSelectArrow} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function MapFilterPage() {
  const router = useRouter();
  const scrollRef = useRef(null);
  const sectionRefs = useRef({});
  const tabBarRef = useRef(null);

  const [activeTab, setActiveTab] = useState(0);

  // 탐색 태그
  const [hideDup, setHideDup] = useState(false);
  const [sameDayPay, setSameDayPay] = useState(false);
  const [hasReview, setHasReview] = useState(false);

  // 하는 일
  const [jobChips, setJobChips] = useState([]);
  const [jobOpen, setJobOpen] = useState(false);

  // 일하는 기간
  const [selectedPeriods, setSelectedPeriods] = useState(new Set());

  // 일하는 요일
  const [dayMode, setDayMode] = useState(0);
  const [selectedDaySchedule, setSelectedDaySchedule] = useState(new Set());
  const [selectedDayDirect, setSelectedDayDirect] = useState(new Set());
  const [dayExclude, setDayExclude] = useState(false);

  // 일하는 시간
  const [timeMode, setTimeMode] = useState(0);
  const [selectedTimeSchedule, setSelectedTimeSchedule] = useState(new Set());
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [timeExclude, setTimeExclude] = useState(false);

  // 기본 정보
  const [gender, setGender] = useState(null); // null | "남자" | "여자"
  const [genderExclude, setGenderExclude] = useState(false);
  const [age, setAge] = useState("21");
  const [ageExclude, setAgeExclude] = useState(false);

  // 고용형태
  const [selectedEmployment, setSelectedEmployment] = useState(new Set());

  // 검색 키워드
  const [includeInput, setIncludeInput] = useState("");
  const [includeKeywords, setIncludeKeywords] = useState([]);
  const [excludeInput, setExcludeInput] = useState("");
  const [excludeKeywords, setExcludeKeywords] = useState([]);

  const toggleSet = (set, setFn, val) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    setFn(next);
  };

  const handleReset = () => {
    setHideDup(false); setSameDayPay(false); setHasReview(false);
    setJobChips([]);
    setSelectedPeriods(new Set());
    setSelectedDaySchedule(new Set()); setSelectedDayDirect(new Set()); setDayExclude(false);
    setSelectedTimeSchedule(new Set()); setStartTime(""); setEndTime(""); setTimeExclude(false);
    setGender(null); setGenderExclude(false); setAge("21"); setAgeExclude(false);
    setSelectedEmployment(new Set());
    setIncludeKeywords([]); setExcludeKeywords([]);
    setIncludeInput(""); setExcludeInput("");
  };

  const scrollToSection = (idx) => {
    setActiveTab(idx);
    const key = TABS[idx];
    const el = sectionRefs.current[key];
    if (el && scrollRef.current) {
      const offset = el.offsetTop - 8;
      scrollRef.current.scrollTo({ top: offset, behavior: "smooth" });
    }
    // 탭바도 해당 탭이 보이도록 스크롤
    const tabEl = tabBarRef.current?.children[idx];
    tabEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const setSectionRef = (key) => (el) => {
    sectionRefs.current[key] = el;
  };

  return (
    <>
    <div className="flex flex-col w-full h-[100dvh] bg-white max-w-[900px] mx-auto overflow-hidden">

      {/* ── 헤더 ──────────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-center px-[16px] h-[48px] relative shrink-0">
        <span className="text-[18px] font-bold leading-[26px] text-[#1a1a1e]">알바 매칭 필터</span>
        <button onClick={() => router.back()} className="absolute right-[8px] top-1/2 -translate-y-1/2 p-[8px]">
          <div className="relative w-[24px] h-[24px]">
            <div className="absolute" style={{ inset: "13.54% 14.47% 15.39% 14.47%" }}>
              <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose24} />
            </div>
          </div>
        </button>
      </div>

      {/* ── 안내 바 (gray) ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-[4px] px-[16px] h-[40px] bg-[#f6f7f8] shrink-0">
        <div className="relative w-[20px] h-[20px] shrink-0">
          <div className="absolute" style={{ inset: "23.05% 17.21% 25.42% 17.21%" }}>
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterBar} />
          </div>
        </div>
        <span className="text-[13px] text-[#3e434b] leading-[20px]">필터 조건은 모든 채용 메뉴에 적용됩니다</span>
      </div>

      {/* ── 필터 프리셋 행 ───────────────────────────────────────────────────── */}
      <div className="flex items-center gap-[8px] px-[16px] py-[8px] shrink-0">
        {/* "기본" chip (dark) */}
        <div className="h-[32px] px-[12px] rounded-full bg-[#3e434b] flex items-center shrink-0">
          <span className="text-[14px] text-white leading-[22px]">기본</span>
        </div>
        {/* + 추가 버튼 */}
        <button className="w-[32px] h-[32px] rounded-full bg-white border border-[#d5d8dc] flex items-center justify-center shrink-0">
          <div className="relative w-[14px] h-[14px]">
            <div className="absolute flex items-center justify-center" style={{ inset: "9.37%", containerType: "size" }}>
              <div className="flex-none w-[100cqh] h-[100cqw] -rotate-90">
                <img alt="" className="block max-w-none w-full h-full" src={imgPlusIcon} />
              </div>
            </div>
          </div>
        </button>
        {/* 툴팁 버블 */}
        <div className="relative h-[32px] flex items-center shrink-0">
          <img alt="" className="h-[32px] w-auto" src={imgTooltip} />
          <span className="absolute left-0 right-0 text-center text-[12px] text-[#f6f7f8] whitespace-nowrap px-[16px]">상황에 따라 필터를 저장하세요</span>
        </div>
      </div>

      {/* ── 탭 바 ────────────────────────────────────────────────────────────── */}
      <div className="relative shrink-0 border-b border-[#e6e8ea]">
        <div ref={tabBarRef} className="flex gap-[16px] px-[16px] overflow-x-auto no-scrollbar">
          {TABS.map((tab, i) => (
            <button key={tab} onClick={() => scrollToSection(i)}
              className={`relative h-[48px] px-[4px] py-[12px] shrink-0 ${activeTab === i ? "border-b-2 border-[#1a1a1e]" : ""}`}>
              <span className={`text-[16px] font-bold leading-[24px] whitespace-nowrap ${activeTab === i ? "text-[#1a1a1e]" : "text-[#afb5be]"}`}>{tab}</span>
            </button>
          ))}
        </div>
        {/* 오른쪽 그라데이션 + redo 버튼 */}
        <div className="absolute right-0 top-0 bottom-0 flex items-center">
          <div className="w-[32px] h-full bg-gradient-to-r from-transparent to-white" />
          <button onClick={handleReset} className="w-[32px] h-[32px] bg-white border border-[#d5d8dc] rounded-full flex items-center justify-center mr-[8px]">
            <div className="relative w-[16px] h-[16px]">
              <div className="absolute" style={{ inset: "8.33% 5.79% 8.33% 8.33%" }}>
                <img alt="초기화" className="absolute inset-0 block max-w-none w-full h-full" src={imgRedo16} />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* ── 스크롤 콘텐츠 ────────────────────────────────────────────────────── */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-[16px]">

        {/* ─ 탐색 태그 ─ */}
        <div ref={setSectionRef("탐색 태그")} className="mt-[24px]">
          <SectionTitle title="탐색 태그" />
          <div className="h-[8px]" />
          <div className="flex flex-wrap gap-[8px]">
            <FilterChip label="겹치는 공고 숨기기" icon={imgHideIcon} selected={hideDup} onToggle={() => setHideDup(v => !v)} />
            <FilterChip label="당일지급 공고만" icon={imgCashIcon} selected={sameDayPay} onToggle={() => setSameDayPay(v => !v)} />
            <FilterChip label="후기 있는 공고만" icon={imgCommentIcon} selected={hasReview} onToggle={() => setHasReview(v => !v)} />
          </div>
        </div>

        {/* ─ 일하는 곳 ─ */}
        <SectionDivider />
        <div ref={setSectionRef("일하는 곳")} className="mt-[24px]">
          <SectionTitle title="일하는 곳" />
          <div className="h-[8px]" />
          <button className="w-full h-[40px] border border-[#d5d8dc] rounded-[8px] flex items-center justify-center gap-[4px] text-[14px] font-medium text-[#1a1a1e]">
            추가하기 <span className="text-[#949ba8]">›</span>
          </button>
          <div className="h-[16px]" />
          <label className="flex items-center gap-[8px] cursor-pointer">
            <Checkbox checked={false} onChange={() => {}} />
            <span className="text-[14px] text-[#1a1a1e] leading-[20px]">재택 근무</span>
          </label>
        </div>

        {/* ─ 하는 일 (FilterBottomSheet와 동일) ─ */}
        <SectionDivider />
        <div ref={setSectionRef("하는 일")} className="mt-[24px]">
          <SectionTitle title="하는 일" count={jobChips.length} total={10} />
          <div className="h-[8px]" />
          {jobChips.length > 0 && (
            <div className="flex flex-wrap gap-[8px] mb-[16px]">
              {jobChips.map((chip) => (
                <ChipTag key={chip} label={chip}
                  onRemove={() => setJobChips((p) => p.filter((c) => c !== chip))} />
              ))}
            </div>
          )}
          <button onClick={() => setJobOpen(true)}
            className="w-full h-[40px] border border-[#d5d8dc] rounded-[8px] flex items-center justify-center gap-[4px] text-[14px] font-medium text-[#1a1a1e]">
            추가하기 <span className="text-[#949ba8]">›</span>
          </button>
        </div>

        {/* ─ 일하는 기간 (FilterBottomSheet와 동일) ─ */}
        <SectionDivider />
        <div ref={setSectionRef("일하는 기간")} className="mt-[24px]">
          <SectionTitle title="일하는 기간" count={selectedPeriods.size} total={6} />
          <div className="h-[8px]" />
          <div className="flex flex-wrap gap-[8px]">
            {PERIOD_OPTIONS.map((p) => (
              <FilterChip key={p} label={p}
                selected={selectedPeriods.has(p)}
                onToggle={() => toggleSet(selectedPeriods, setSelectedPeriods, p)} />
            ))}
          </div>
        </div>

        {/* ─ 일하는 요일 ─ */}
        <SectionDivider />
        <div ref={setSectionRef("일하는 요일")} className="mt-[24px]">
          <SectionTitle title="일하는 요일" count={dayMode === 0 ? selectedDaySchedule.size : selectedDayDirect.size} total={3} />
          <div className="h-[8px]" />
          <ModeTab options={["일정으로 선택", "직접 선택"]} active={dayMode} onChange={setDayMode} />
          <div className="h-[16px]" />
          {dayMode === 0 ? (
            <div className="flex flex-wrap gap-[8px]">
              {DAY_SCHEDULE_OPTIONS.map((d) => (
                <FilterChip key={d} label={d}
                  selected={selectedDaySchedule.has(d)}
                  onToggle={() => toggleSet(selectedDaySchedule, setSelectedDaySchedule, d)} />
              ))}
            </div>
          ) : (
            <div className="flex gap-[8px] flex-wrap">
              {DAY_DIRECT_OPTIONS.map((d) => (
                <button key={d}
                  onClick={() => toggleSet(selectedDayDirect, setSelectedDayDirect, d)}
                  className={`w-[40px] h-[40px] rounded-full border flex items-center justify-center text-[14px] ${
                    selectedDayDirect.has(d)
                      ? "bg-[#fbf4ef] border-[#ff6d12] text-[#ff6d12] font-semibold"
                      : "bg-white border-[#e6e8ea] text-[#1a1a1e] font-medium"
                  }`}>{d}</button>
              ))}
            </div>
          )}
          <div className="h-[16px]" />
          <label className="flex items-center gap-[8px] cursor-pointer">
            <Checkbox checked={dayExclude} onChange={setDayExclude} />
            <span className="text-[14px] text-[#1a1a1e] leading-[20px]">협의 제외</span>
          </label>
        </div>

        {/* ─ 일하는 시간 ─ */}
        <SectionDivider />
        <div ref={setSectionRef("일하는 시간")} className="mt-[24px]">
          <SectionTitle title="일하는 시간" count={timeMode === 0 ? selectedTimeSchedule.size : undefined} total={timeMode === 0 ? 3 : undefined} />
          <div className="h-[8px]" />
          <ModeTab options={["시간으로 선택", "직접 선택"]} active={timeMode} onChange={setTimeMode} />
          <div className="h-[20px]" />
          {timeMode === 0 ? (
            <div className="flex flex-wrap gap-[8px]">
              {TIME_SCHEDULE_OPTIONS.map((t) => (
                <FilterChip key={t} label={t}
                  selected={selectedTimeSchedule.has(t)}
                  onToggle={() => toggleSet(selectedTimeSchedule, setSelectedTimeSchedule, t)} />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-[8px]">
              <TimeSelect placeholder="시작 시간" value={startTime} onChange={setStartTime} />
              <span className="text-[14px] text-[#afb5be] shrink-0">~</span>
              <TimeSelect placeholder="종료 시간" value={endTime} onChange={setEndTime} />
            </div>
          )}
          <div className="h-[16px]" />
          <label className="flex items-center gap-[8px]">
            <Checkbox checked={timeExclude} onChange={setTimeExclude} />
            <span className="text-[14px] text-[#1a1a1e] leading-[20px]">협의 제외</span>
          </label>
        </div>

        {/* ─ 기본 정보 ─ */}
        <SectionDivider />
        <div ref={setSectionRef("기본 정보")} className="mt-[24px]">
          <SectionTitle title="기본 정보" />
          <div className="h-[8px]" />

          {/* 성별 토글 */}
          <div className="flex border border-[#d5d8dc] rounded-[16px] overflow-hidden">
            {["남자", "여자"].map((g) => (
              <button key={g} onClick={() => setGender(gender === g ? null : g)}
                className={`flex-1 h-[52px] flex items-center justify-center gap-[4px] text-[15px] transition-colors ${
                  gender === g ? "bg-white text-[#1a1a1e] font-medium" : "bg-[#f6f7f8] text-[#afb5be]"
                } ${g === "남자" ? "border-r border-[#d5d8dc]" : ""}`}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d={gender === g ? "M4 10.5L8.5 15L16 7" : ""} stroke={gender === g ? "#ff6d12" : "#afb5be"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {g}
              </button>
            ))}
          </div>
          <div className="h-[16px]" />
          <label className="flex items-center gap-[8px] cursor-pointer">
            <Checkbox checked={genderExclude} onChange={setGenderExclude} />
            <span className="text-[14px] text-[#1a1a1e] leading-[20px]">무관 제외</span>
          </label>

          <div className="h-[32px]" />

          {/* 나이 선택 */}
          <div className="flex items-center px-[16px] pr-[12px] h-[52px] bg-white border border-[#e6e8ea] rounded-[16px] gap-[8px]">
            <select value={age} onChange={(e) => setAge(e.target.value)}
              className="flex-1 text-[15px] bg-transparent border-none outline-none appearance-none cursor-pointer text-[#1a1a1e]">
              {Array.from({ length: 60 }, (_, i) => `${i + 15}세`).map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
            <div className="relative w-[24px] h-[24px] shrink-0">
              <div className="absolute" style={{ bottom: "33.33%", left: "25%", right: "25%", top: "37.5%" }}>
                <div className="absolute" style={{ inset: "0 9.77% 7.67% 9.77%" }}>
                  <img alt="" className="block max-w-none w-full h-full" src={imgSelectArrow} />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[16px]" />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-[8px] cursor-pointer">
              <Checkbox checked={ageExclude} onChange={setAgeExclude} />
              <span className="text-[14px] text-[#1a1a1e] leading-[20px]">무관 제외</span>
            </label>
            <div className="flex items-center gap-[2px]">
              <span className="text-[12px] text-[#768091] leading-[18px]">만 나이 기준 안내</span>
              <div className="relative w-[20px] h-[20px] shrink-0">
                <div className="absolute" style={{ inset: "16.67%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgInfoIcon} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─ 고용형태 (FilterBottomSheet와 동일) ─ */}
        <SectionDivider />
        <div ref={setSectionRef("고용형태")} className="mt-[24px]">
          <SectionTitle title="고용형태" count={selectedEmployment.size} total={7} />
          <div className="h-[8px]" />
          <div className="flex flex-wrap gap-[8px]">
            {EMPLOYMENT_OPTIONS.map((e) => (
              <FilterChip key={e} label={e}
                selected={selectedEmployment.has(e)}
                onToggle={() => toggleSet(selectedEmployment, setSelectedEmployment, e)} />
            ))}
          </div>
        </div>

        {/* ─ 검색 키워드 (FilterBottomSheet와 동일) ─ */}
        <SectionDivider />
        <div ref={setSectionRef("키워드")} className="mt-[24px] pb-[24px]">
          <SectionTitle title="검색 키워드" />

          {/* 포함 키워드 */}
          <div className="mt-[16px] flex flex-col gap-[8px]">
            <div className="flex gap-[8px]">
              <div className="flex-1 h-[52px] bg-white border border-[#d5d8dc] rounded-[16px] flex items-center px-[16px] gap-[8px]">
                <input value={includeInput} onChange={(e) => setIncludeInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && includeInput.trim() && includeKeywords.length < 10) { setIncludeKeywords((p) => [...p, includeInput.trim()]); setIncludeInput(""); }}}
                  placeholder="포함 키워드" className="flex-1 text-[15px] bg-transparent border-none outline-none placeholder-[#949ba8]" />
                <span className="text-[13px] text-[#949ba8] shrink-0">{includeKeywords.length}/10</span>
              </div>
              <button onClick={() => { if (includeInput.trim() && includeKeywords.length < 10) { setIncludeKeywords((p) => [...p, includeInput.trim()]); setIncludeInput(""); }}}
                className="h-[52px] px-[16px] border border-[#d5d8dc] rounded-[16px] text-[14px] font-medium text-[#1a1a1e] whitespace-nowrap shrink-0">추가</button>
            </div>
            <div className="flex items-start gap-[4px]">
              <div className="relative w-[16px] h-[16px] shrink-0 mt-[2px]"><div className="absolute" style={{ inset: "8.33%" }}><img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgInfoKw} /></div></div>
              <p className="text-[14px] text-[#768091] leading-[20px]">입력한 키워드가 모두 포함된 공고를 검색해요</p>
            </div>
            {includeKeywords.length > 0 && (
              <div className="flex flex-wrap gap-[8px]">
                {includeKeywords.map((kw) => (<ChipTag key={kw} label={kw} onRemove={() => setIncludeKeywords((p) => p.filter((k) => k !== kw))} />))}
              </div>
            )}
          </div>

          {/* 제외 키워드 */}
          <div className="mt-[24px] flex flex-col gap-[8px]">
            <div className="flex gap-[8px]">
              <div className="flex-1 h-[52px] bg-white border border-[#d5d8dc] rounded-[16px] flex items-center px-[16px] gap-[8px]">
                <input value={excludeInput} onChange={(e) => setExcludeInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && excludeInput.trim() && excludeKeywords.length < 10) { setExcludeKeywords((p) => [...p, excludeInput.trim()]); setExcludeInput(""); }}}
                  placeholder="제외 키워드" className="flex-1 text-[15px] bg-transparent border-none outline-none placeholder-[#949ba8]" />
                <span className="text-[13px] text-[#949ba8] shrink-0">{excludeKeywords.length}/10</span>
              </div>
              <button onClick={() => { if (excludeInput.trim() && excludeKeywords.length < 10) { setExcludeKeywords((p) => [...p, excludeInput.trim()]); setExcludeInput(""); }}}
                className="h-[52px] px-[16px] border border-[#d5d8dc] rounded-[16px] text-[14px] font-medium text-[#1a1a1e] whitespace-nowrap shrink-0">추가</button>
            </div>
            <div className="flex items-start gap-[4px]">
              <div className="relative w-[16px] h-[16px] shrink-0 mt-[2px]"><div className="absolute" style={{ inset: "8.33%" }}><img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgInfoKw} /></div></div>
              <p className="text-[14px] text-[#768091] leading-[20px]">입력한 키워드 중 하나라도 포함된 공고는 제외돼요</p>
            </div>
            {excludeKeywords.length > 0 && (
              <div className="flex flex-wrap gap-[8px]">
                {excludeKeywords.map((kw) => (<ChipTag key={kw} label={kw} onRemove={() => setExcludeKeywords((p) => p.filter((k) => k !== kw))} />))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ── 푸터 CTA ─────────────────────────────────────────────────────────── */}
      <div className="bg-white px-[16px] py-[16px] shrink-0" style={{ boxShadow: "0px -2px 6px rgba(0,0,0,0.12)" }}>
        <button onClick={() => router.back()}
          className="w-full h-[52px] bg-[#ff6d12] rounded-[12px] text-white text-[16px] font-bold leading-[24px]">
          2,222건 공고보기
        </button>
      </div>

    </div>

    <JobBottomSheet
      isOpen={jobOpen}
      onClose={() => setJobOpen(false)}
      selected={jobChips}
      onApply={(cats) => setJobChips(cats)}
    />
    </>
  );
}
