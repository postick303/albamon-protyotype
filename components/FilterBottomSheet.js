"use client";
import { useState } from "react";
import JobBottomSheet from "./JobBottomSheet";

// ── 아이콘 에셋 ──────────────────────────────────────────────────────────────
const imgClose24     = "https://www.figma.com/api/mcp/asset/87b20954-8cfa-4ec8-bd10-e22364ee9d0d"; // system-close 24px
const imgRedo16      = "https://www.figma.com/api/mcp/asset/fb2cc397-aa79-4b9e-8530-1c8473eea113"; // system-redo 16px
const imgClose14     = "https://www.figma.com/api/mcp/asset/026ddcd4-3eb5-4729-b408-bf913ef0a4d2"; // system-close 14px (chip)
const imgSelectArrow = "https://www.figma.com/api/mcp/asset/3b7f2dc1-dcd8-45fa-a0ea-c87f84b321e4"; // select arrow down
const imgInfo16      = "https://www.figma.com/api/mcp/asset/7d8d6825-46fb-407c-ae75-0fb7b77a084e"; // tooltip/info

// ── 상수 ─────────────────────────────────────────────────────────────────────
const TABS             = ["하는 일", "일하는 기간", "일하는 요일", "일하는 시간"];
const PERIOD_OPTIONS   = ["하루 (1일)", "1주일 이하", "1주일~1개월", "1주일~3개월", "3개월~6개월", "6개월~1년", "1년 이상"];
const DAYS             = ["월", "화", "수", "목", "금", "토", "일"];
const EMPLOYMENT_OPTIONS = ["아르바이트", "인턴십", "계약직", "정규직", "일일근무(단기)", "재택·원격근무", "파견직"];
const HOURS            = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

// ── 서브 컴포넌트 ─────────────────────────────────────────────────────────────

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

function FilterChip({ label, selected, onToggle }) {
  return (
    <button onClick={onToggle}
      className={`h-[40px] px-[14px] rounded-full border flex items-center text-[14px] whitespace-nowrap ${
        selected
          ? "bg-[#fbf4ef] border-[#ff6d12] text-[#ff6d12] font-semibold"
          : "bg-white border-[#e6e8ea] text-[#1a1a1e] font-medium"
      }`}>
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

function ModeTab({ options, active, onChange }) {
  return (
    <div className="flex items-center bg-[#f6f7f8] rounded-full p-[4px] w-full">
      {options.map((opt, i) => (
        <button key={opt} onClick={() => onChange(i)}
          className={`flex-1 h-[44px] rounded-full flex items-center justify-center text-[15px] transition-all ${
            active === i
              ? "bg-white text-[#1a1a1e] font-medium"
              : "text-[#768091] font-normal"
          }`}
          style={active === i ? { boxShadow: "0px 0px 2px rgba(0,0,0,0.1)" } : {}}>
          {opt}
        </button>
      ))}
    </div>
  );
}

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

// ── 메인 컴포넌트 ─────────────────────────────────────────────────────────────

export default function FilterBottomSheet({ isOpen, onClose, onApply }) {
  const [activeTab, setActiveTab] = useState(0);

  // 하는 일
  const [jobChips, setJobChips] = useState([]);
  const [jobOpen, setJobOpen] = useState(false);

  // 일하는 기간
  const [selectedPeriods, setSelectedPeriods] = useState(new Set());

  // 일하는 요일
  const [dayMode, setDayMode] = useState(1);
  const [selectedDays, setSelectedDays] = useState(new Set());
  const [dayExclude, setDayExclude] = useState(false);

  // 일하는 시간
  const [timeMode, setTimeMode] = useState(1);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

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
    setJobChips([]);
    setSelectedPeriods(new Set());
    setSelectedDays(new Set());
    setDayExclude(false);
    setStartTime("");
    setEndTime("");
    setSelectedEmployment(new Set());
    setIncludeKeywords([]);
    setExcludeKeywords([]);
    setIncludeInput("");
    setExcludeInput("");
  };

  const handleApply = () => {
    const getSet = (set) => {
      const arr = [...set];
      if (arr.length === 0) return null;
      return arr.length === 1 ? arr[0] : `${arr[0]} 외 ${arr.length - 1}`;
    };
    onApply?.({
      job:    jobChips.length === 0 ? null : jobChips.length === 1 ? jobChips[0] : `${jobChips[0]} 외 ${jobChips.length - 1}`,
      period: getSet(selectedPeriods),
      day:    selectedDays.size === 0 ? null : [...selectedDays].join("·"),
      time:   (!startTime && !endTime) ? null : `${startTime || "?"}~${endTime || "?"}`,
    });
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <>
    <div className="fixed inset-0 z-[200] flex flex-col justify-end" style={{ maxWidth: 900, margin: "0 auto", left: 0, right: 0 }}>
      {/* 딤 오버레이 */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* 바텀시트 */}
      <div className="relative bg-white rounded-t-[24px] flex flex-col" style={{ maxHeight: "90vh" }}>

        {/* 헤더 */}
        <div className="flex items-center justify-between px-[16px] pt-[32px] pb-[12px]">
          <div style={{ width: 56 }} />
          <p className="text-[18px] font-bold leading-[26px] text-[#1a1a1e] text-center">알바 매칭 필터</p>
          <div className="flex items-center gap-[8px]">
            <button onClick={handleReset}
              className="w-[32px] h-[32px] bg-white border border-[#d5d8dc] rounded-full flex items-center justify-center">
              <div className="relative w-[16px] h-[16px]">
                <div className="absolute" style={{ inset: "8.33% 5.79% 8.33% 8.33%" }}>
                  <img alt="초기화" className="absolute inset-0 block max-w-none w-full h-full" src={imgRedo16} />
                </div>
              </div>
            </button>
            <button onClick={onClose} className="w-[24px] h-[24px] flex items-center justify-center">
              <div className="relative w-[24px] h-[24px]">
                <div className="absolute" style={{ inset: "13.54% 14.47% 15.39% 14.47%" }}>
                  <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose24} />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* 탭 */}
        <div className="border-b border-[#e6e8ea] px-[16px]">
          <div className="flex gap-[16px] overflow-x-auto no-scrollbar">
            {TABS.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)}
                className={`relative h-[48px] px-[4px] py-[12px] shrink-0 ${
                  activeTab === i ? "border-b-2 border-[#1a1a1e]" : ""
                }`}>
                <span className={`text-[16px] font-bold leading-[24px] whitespace-nowrap ${
                  activeTab === i ? "text-[#1a1a1e]" : "text-[#afb5be]"
                }`}>{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 스크롤 콘텐츠 */}
        <div className="flex-1 overflow-y-auto px-[16px]">

          {/* ─ 하는 일 ─ */}
          <div className="mt-[24px]">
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
            <button onClick={() => setJobOpen(true)} className="w-full h-[40px] border border-[#d5d8dc] rounded-[8px] flex items-center justify-center gap-[4px] text-[14px] font-medium text-[#1a1a1e]">
              수정하기
              <span className="text-[16px] text-[#949ba8]">›</span>
            </button>
          </div>

          {/* ─ 일하는 기간 ─ */}
          <SectionDivider />
          <div className="mt-[24px]">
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
          <div className="mt-[24px]">
            <SectionTitle title="일하는 요일" count={selectedDays.size} total={3} />
            <div className="h-[8px]" />
            <ModeTab options={["일정으로 선택", "직접 선택"]} active={dayMode} onChange={setDayMode} />
            <div className="h-[16px]" />
            <div className="flex gap-[8px] flex-wrap">
              {DAYS.map((d) => (
                <button key={d}
                  onClick={() => toggleSet(selectedDays, setSelectedDays, d)}
                  className={`w-[40px] h-[40px] rounded-full border flex items-center justify-center text-[14px] ${
                    selectedDays.has(d)
                      ? "bg-[#fbf4ef] border-[#ff6d12] text-[#ff6d12] font-semibold"
                      : "bg-white border-[#e6e8ea] text-[#1a1a1e] font-medium"
                  }`}>{d}</button>
              ))}
            </div>
            <div className="h-[16px]" />
            <label className="flex items-center gap-[8px] cursor-pointer">
              <Checkbox checked={dayExclude} onChange={setDayExclude} />
              <span className="text-[14px] text-[#222]">협의 제외</span>
            </label>
          </div>

          {/* ─ 일하는 시간 ─ */}
          <SectionDivider />
          <div className="mt-[24px]">
            <SectionTitle title="일하는 시간" />
            <div className="h-[8px]" />
            <ModeTab options={["시간으로 선택", "직접 선택"]} active={timeMode} onChange={setTimeMode} />
            <div className="h-[20px]" />
            <div className="flex items-center gap-[8px]">
              <TimeSelect placeholder="시작 시간" value={startTime} onChange={setStartTime} />
              <span className="text-[14px] text-[#afb5be] shrink-0">~</span>
              <TimeSelect placeholder="종료 시간" value={endTime} onChange={setEndTime} />
            </div>
            <div className="h-[16px]" />
            <div className="flex items-center gap-[8px] opacity-40">
              <Checkbox checked disabled />
              <span className="text-[14px] text-[#afb5be]">협의 제외</span>
            </div>
          </div>

          {/* ─ 고용형태 ─ */}
          <SectionDivider />
          <div className="mt-[24px]">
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

          {/* ─ 검색 키워드 ─ */}
          <SectionDivider />
          <div className="mt-[24px] pb-[24px]">
            <SectionTitle title="검색 키워드" />

            {/* 포함 키워드 */}
            <div className="mt-[16px] flex flex-col gap-[8px]">
              <div className="flex gap-[8px]">
                <div className="flex-1 h-[52px] bg-white border border-[#d5d8dc] rounded-[16px] flex items-center px-[16px] gap-[8px]">
                  <input
                    value={includeInput}
                    onChange={(e) => setIncludeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && includeInput.trim() && includeKeywords.length < 10) {
                        setIncludeKeywords((p) => [...p, includeInput.trim()]);
                        setIncludeInput("");
                      }
                    }}
                    placeholder="포함 키워드"
                    className="flex-1 text-[15px] bg-transparent border-none outline-none"
                    style={{ "::placeholder": { color: "#949ba8" } }} />
                  <span className="text-[13px] text-[#949ba8] shrink-0">{includeKeywords.length}/10</span>
                </div>
                <button
                  onClick={() => {
                    if (includeInput.trim() && includeKeywords.length < 10) {
                      setIncludeKeywords((p) => [...p, includeInput.trim()]);
                      setIncludeInput("");
                    }
                  }}
                  className="h-[52px] px-[16px] border border-[#d5d8dc] rounded-[16px] text-[14px] font-medium text-[#1a1a1e] whitespace-nowrap shrink-0">
                  추가
                </button>
              </div>
              <div className="flex items-start gap-[4px]">
                <div className="relative w-[16px] h-[16px] shrink-0 mt-[2px]">
                  <div className="absolute" style={{ inset: "8.33%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgInfo16} />
                  </div>
                </div>
                <p className="text-[14px] text-[#768091] leading-[20px]">입력한 키워드가 모두 포함된 공고를 검색해요</p>
              </div>
              {includeKeywords.length > 0 && (
                <div className="flex flex-wrap gap-[8px]">
                  {includeKeywords.map((kw) => (
                    <ChipTag key={kw} label={kw}
                      onRemove={() => setIncludeKeywords((p) => p.filter((k) => k !== kw))} />
                  ))}
                </div>
              )}
            </div>

            {/* 제외 키워드 */}
            <div className="mt-[24px] flex flex-col gap-[8px]">
              <div className="flex gap-[8px]">
                <div className="flex-1 h-[52px] bg-white border border-[#d5d8dc] rounded-[16px] flex items-center px-[16px] gap-[8px]">
                  <input
                    value={excludeInput}
                    onChange={(e) => setExcludeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && excludeInput.trim() && excludeKeywords.length < 10) {
                        setExcludeKeywords((p) => [...p, excludeInput.trim()]);
                        setExcludeInput("");
                      }
                    }}
                    placeholder="제외 키워드"
                    className="flex-1 text-[15px] bg-transparent border-none outline-none" />
                  <span className="text-[13px] text-[#949ba8] shrink-0">{excludeKeywords.length}/10</span>
                </div>
                <button
                  onClick={() => {
                    if (excludeInput.trim() && excludeKeywords.length < 10) {
                      setExcludeKeywords((p) => [...p, excludeInput.trim()]);
                      setExcludeInput("");
                    }
                  }}
                  className="h-[52px] px-[16px] border border-[#d5d8dc] rounded-[16px] text-[14px] font-medium text-[#1a1a1e] whitespace-nowrap shrink-0">
                  추가
                </button>
              </div>
              <div className="flex items-start gap-[4px]">
                <div className="relative w-[16px] h-[16px] shrink-0 mt-[2px]">
                  <div className="absolute" style={{ inset: "8.33%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgInfo16} />
                  </div>
                </div>
                <p className="text-[14px] text-[#768091] leading-[20px]">입력한 키워드 중 하나라도 포함된 공고는 제외돼요</p>
              </div>
              {excludeKeywords.length > 0 && (
                <div className="flex flex-wrap gap-[8px]">
                  {excludeKeywords.map((kw) => (
                    <ChipTag key={kw} label={kw}
                      onRemove={() => setExcludeKeywords((p) => p.filter((k) => k !== kw))} />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* 푸터 */}
        <div className="bg-white px-[16px] py-[16px]" style={{ boxShadow: "0px -2px 6px rgba(0,0,0,0.12)" }}>
          <button onClick={handleApply}
            className="w-full h-[52px] bg-[#ff6d12] rounded-[12px] text-white text-[16px] font-bold leading-[24px]">
            공고보기
          </button>
        </div>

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
