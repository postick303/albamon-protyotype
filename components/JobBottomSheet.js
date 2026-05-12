"use client";
import { useState, useMemo, useEffect } from "react";

// ── 아이콘 에셋 ───────────────────────────────────────────────────────────────
const imgClose24    = "https://www.figma.com/api/mcp/asset/5e0661d4-31aa-460c-aad1-df198f66a88c"; // system-close 24px
const imgSearch22   = "https://www.figma.com/api/mcp/asset/6e91a330-36a6-4c7d-ac04-4f84c625f6c0"; // system-search 22px
const imgCheckOff   = "https://www.figma.com/api/mcp/asset/3d43389f-a27f-483b-84df-7987ea567181"; // line-check (미선택)
const imgCheckOn    = "https://www.figma.com/api/mcp/asset/bc8bbb2a-d303-46c0-929e-7ba780ddcd5f"; // line-check (선택, 주황)
const imgRedo16     = "https://www.figma.com/api/mcp/asset/a46a90a9-178a-487e-bb12-321812e35bc8"; // system-redo 16px
const imgClose14    = "https://www.figma.com/api/mcp/asset/1a8f0ee1-e318-4418-88ce-334587993249"; // system-close 14px

const MAX_SELECT = 10;

// ── 업직종 데이터 (1depth → 2depth) ──────────────────────────────────────────
const JOB_TREE = [
  { label: "외식·음료",           subs: ["홀서빙", "주방·조리", "카페·커피전문점", "바리스타", "패스트푸드", "제과·제빵", "주점·유흥주점"] },
  { label: "매장관리·판매",       subs: ["매장관리·판매", "캐셔·카운터", "판촉도우미", "MD·쇼핑몰 운영", "백화점·쇼핑몰", "도소매·전통시장"] },
  { label: "서비스",              subs: ["미용·헤어", "피부·마사지·네일", "세탁·청소·돌봄", "이벤트·행사", "웨딩·장례", "펫·동물케어"] },
  { label: "사무직",              subs: ["사무보조·데이터입력", "회계·경리", "비서·리셉션", "인사·총무", "법률·특허"] },
  { label: "고객상담·리서치·영업", subs: ["콜센터·ARS", "고객상담·CS", "시장조사·리서치", "텔레마케팅", "방문판매·영업"] },
  { label: "생산·건설·노무",      subs: ["생산·제조", "건설·토목", "용접·도장", "포장·조립", "물류·창고", "농림·어업"] },
  { label: "IT·기술",             subs: ["개발·프로그래밍", "시스템·네트워크", "데이터분석", "앱개발", "기술지원"] },
  { label: "디자인",              subs: ["그래픽·편집디자인", "UI·UX디자인", "영상·사진", "인테리어디자인"] },
  { label: "미디어",              subs: ["영상제작·편집", "작가·작사", "마케팅·홍보", "SNS·콘텐츠", "방송·공연"] },
  { label: "운전·배달",           subs: ["퀵서비스", "음식배달", "택배·물류배송", "대리운전", "화물운전"] },
  { label: "교육·강사",           subs: ["학원강사", "과외·튜터", "방과후강사", "어린이집·유치원", "예체능강사"] },
  { label: "의료·바이오",         subs: ["간호·간병", "약국·의원보조", "임상·연구보조", "요양보호사", "사회복지"] },
];

// 전체 선택된 항목 수 계산
function countAllSelected(sel2d) {
  return Object.values(sel2d).reduce((sum, set) => sum + set.size, 0);
}

// 전체 선택 항목 배열화
function flattenSelected(sel2d) {
  return Object.values(sel2d).flatMap((set) => [...set]);
}

// ── 서브컴포넌트 ──────────────────────────────────────────────────────────────

function CheckIcon({ checked }) {
  return (
    <div className="flex items-center justify-center shrink-0 w-[20px] h-[20px]">
      <div className="relative w-[20px] h-[20px]">
        <div className="absolute" style={{ inset: "29.17% 20.83%" }}>
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full"
            src={checked ? imgCheckOn : imgCheckOff} />
        </div>
      </div>
    </div>
  );
}

function Checkbox({ checked, onChange }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      className={`w-[20px] h-[20px] rounded-[4px] border flex items-center justify-center shrink-0 cursor-pointer ${
        checked ? "bg-[#ff6d12] border-[#ff6d12]" : "bg-white border-[#d5d8dc]"
      }`}>
      {checked && (
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
          <path d="M1 4.5L4.5 8L11 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

// ── 메인 컴포넌트 ─────────────────────────────────────────────────────────────

export default function JobBottomSheet({ isOpen, onClose, selected, onApply }) {
  const [search, setSearch]         = useState("");
  const [activeCat, setActiveCat]   = useState(null);   // 포커스된 1depth 카테고리명
  // sel2d: { [catLabel]: Set<subLabel> }
  const [sel2d, setSel2d]           = useState({});
  const [excludeBar, setExcludeBar] = useState(false);

  // 열릴 때 초기화 — selected (string[])를 sel2d로 복원
  useEffect(() => {
    if (!isOpen) return;
    setSearch("");

    // selected 배열을 JOB_TREE 기반으로 역매핑
    const init = {};
    if (selected && selected.length > 0) {
      for (const cat of JOB_TREE) {
        const matched = selected.filter((s) => cat.subs.includes(s));
        if (matched.length > 0) init[cat.label] = new Set(matched);
      }
    }
    setSel2d(init);

    // 첫 카테고리 (또는 선택된 첫 카테고리) 포커스
    if (selected && selected.length > 0) {
      const firstMatchedCat = JOB_TREE.find((c) => c.subs.some((s) => selected.includes(s)));
      setActiveCat(firstMatchedCat?.label ?? JOB_TREE[0].label);
    } else {
      setActiveCat(JOB_TREE[0].label);
    }
  }, [isOpen]);

  const totalSelected = countAllSelected(sel2d);
  const allSelectedItems = flattenSelected(sel2d);

  // 1depth 필터링
  const filtered1d = useMemo(() => {
    const q = search.trim();
    if (!q) return JOB_TREE;
    return JOB_TREE.filter(
      (c) => c.label.includes(q) || c.subs.some((s) => s.includes(q))
    );
  }, [search]);

  // 현재 active 카테고리의 subs
  const activeCatData = JOB_TREE.find((c) => c.label === activeCat);
  const activeSubs = activeCatData ? activeCatData.subs : [];
  const activeSelSet = sel2d[activeCat] ?? new Set();

  const toggle2d = (sub) => {
    setSel2d((prev) => {
      const curSet = new Set(prev[activeCat] ?? []);
      const alreadySelected = curSet.has(sub);
      const currentTotal = countAllSelected(prev);

      if (alreadySelected) {
        curSet.delete(sub);
      } else {
        if (currentTotal >= MAX_SELECT) return prev; // 최대 초과 방지
        curSet.add(sub);
      }

      if (curSet.size === 0) {
        const next = { ...prev };
        delete next[activeCat];
        return next;
      }
      return { ...prev, [activeCat]: curSet };
    });
  };

  const toggleAll = () => {
    setSel2d((prev) => {
      const curSet = new Set(prev[activeCat] ?? []);
      const allChecked = activeSubs.every((s) => curSet.has(s));

      if (allChecked) {
        // 전체 해제
        const next = { ...prev };
        delete next[activeCat];
        return next;
      }

      // 전체 선택 (MAX_SELECT 제한 적용)
      const currentTotal = countAllSelected(prev) - curSet.size;
      const remaining = MAX_SELECT - currentTotal;
      const toAdd = activeSubs.slice(0, remaining);
      return { ...prev, [activeCat]: new Set(toAdd) };
    });
  };

  const removeChip = (sub) => {
    setSel2d((prev) => {
      for (const cat of JOB_TREE) {
        if (prev[cat.label]?.has(sub)) {
          const next = new Set(prev[cat.label]);
          next.delete(sub);
          if (next.size === 0) {
            const updated = { ...prev };
            delete updated[cat.label];
            return updated;
          }
          return { ...prev, [cat.label]: next };
        }
      }
      return prev;
    });
  };

  const handleReset = () => setSel2d({});

  const handleApply = () => {
    onApply(allSelectedItems);
    onClose();
  };

  if (!isOpen) return null;

  const isAllActive = activeSubs.length > 0 && activeSubs.every((s) => activeSelSet.has(s));

  return (
    <div className="fixed inset-0 z-[300] flex flex-col justify-end" style={{ maxWidth: 900, margin: "0 auto", left: 0, right: 0 }}>
      {/* 딤 오버레이 */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* 바텀시트 */}
      <div className="relative bg-white rounded-t-[24px] flex flex-col" style={{ maxHeight: "90vh" }}>

        {/* 헤더 */}
        <div className="flex items-center justify-between px-[16px] pt-[32px] pb-[12px]">
          <div style={{ width: 24 }} />
          <p className="text-[18px] font-bold leading-[26px] text-[#1a1a1e] text-center">하는 일 추가</p>
          <button onClick={onClose} className="w-[24px] h-[24px] flex items-center justify-center">
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "13.54% 14.47% 15.39% 14.47%" }}>
                <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose24} />
              </div>
            </div>
          </button>
        </div>

        {/* 검색 */}
        <div className="px-[16px] pb-[16px]">
          <div className="bg-[#f6f7f8] h-[48px] rounded-full flex items-center px-[20px] gap-[12px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="하고 싶은 일 입력"
              className="flex-1 text-[15px] bg-transparent border-none outline-none text-[#1a1a1e] placeholder-[#afb5be]"
            />
            <div className="relative shrink-0 w-[22px] h-[22px]">
              <div className="absolute" style={{ inset: "12.5% 13.75% 13.75% 12.5%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgSearch22} />
              </div>
            </div>
          </div>
        </div>

        {/* 구분선 */}
        <div className="h-px w-full bg-[#e6e8ea]" />

        {/* 바 알바 제외 */}
        <div className="h-[16px]" />
        <div className="flex items-center justify-end gap-[8px] px-[16px] pb-[8px]">
          <Checkbox checked={excludeBar} onChange={setExcludeBar} />
          <span className="text-[14px] font-medium text-[#768091]">바 알바 제외</span>
        </div>

        {/* 2컬럼 목록 */}
        <div className="flex items-start overflow-y-auto gap-[8px] px-[16px] pb-[16px] flex-1" style={{ minHeight: 0 }}>

          {/* ─ 1depth ─ */}
          <div className="flex flex-col gap-[8px] flex-1 min-w-0">
            {filtered1d.map((cat) => {
              const catSelCount = sel2d[cat.label]?.size ?? 0;
              const isActive = activeCat === cat.label;
              return (
                <button
                  key={cat.label}
                  onClick={() => setActiveCat(cat.label)}
                  className={`w-full h-[48px] flex items-center gap-[2px] px-[16px] rounded-[16px] text-[16px] font-medium whitespace-nowrap text-left transition-colors ${
                    isActive || catSelCount > 0
                      ? "bg-[#f6f7f8] text-[#3e434b]"
                      : "text-[#768091]"
                  }`}>
                  <span className="flex-1 truncate">{cat.label}</span>
                  {catSelCount > 0 && (
                    <span className="text-[#ff6d12] shrink-0">{catSelCount}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ─ 2depth ─ */}
          <div className="flex flex-col gap-[8px] flex-1 min-w-0">
            {/* 전체 */}
            <button
              onClick={toggleAll}
              className="w-full h-[48px] flex items-center gap-[6px] px-[16px] py-[12px] rounded-[16px] bg-white text-[16px] font-medium whitespace-nowrap">
              <CheckIcon checked={isAllActive} />
              <span className={isAllActive ? "text-[#3e434b]" : "text-[#768091]"}>전체</span>
            </button>
            {activeSubs.map((sub) => {
              const checked = activeSelSet.has(sub);
              return (
                <button
                  key={sub}
                  onClick={() => toggle2d(sub)}
                  className="w-full h-[48px] flex items-center gap-[6px] px-[16px] py-[12px] rounded-[16px] bg-white text-[16px] font-medium whitespace-nowrap">
                  <CheckIcon checked={checked} />
                  <span className={`truncate ${checked ? "text-[#3e434b]" : "text-[#768091]"}`}>{sub}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* 푸터: 선택한 곳 + 칩 + 버튼 */}
        <div className="bg-white" style={{ boxShadow: "0px -2px 6px rgba(0,0,0,0.12)" }}>

          {/* 선택한 곳 헤더 */}
          <div className="flex items-center gap-[6px] px-[16px] pt-[16px]">
            <span className="flex-1 text-[14px] font-medium text-[#1a1a1e]">선택한 곳</span>
            <span className="text-[13px] font-medium text-[#1a1a1e]">{totalSelected}</span>
            <span className="text-[13px] text-[#768091]">/{MAX_SELECT}</span>
            {totalSelected > 0 && (
              <button onClick={handleReset} className="flex items-center gap-[4px] px-[8px] rounded-[8px]">
                <div className="relative w-[16px] h-[16px] shrink-0">
                  <div className="absolute" style={{ inset: "8.33% 5.78% 8.33% 8.33%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgRedo16} />
                  </div>
                </div>
                <span className="text-[14px] text-[#768091]">초기화</span>
              </button>
            )}
          </div>

          {/* 선택 칩 목록 */}
          {allSelectedItems.length > 0 && (
            <div className="flex items-center gap-[8px] px-[16px] pt-[16px] overflow-x-auto no-scrollbar">
              {allSelectedItems.map((item) => (
                <div key={item} className="bg-[#f6f7f8] h-[32px] px-[8px] rounded-[4px] flex items-center gap-[4px] shrink-0">
                  <span className="text-[14px] font-medium text-[#575f6c] whitespace-nowrap">{item}</span>
                  <button onClick={() => removeChip(item)} className="shrink-0 flex items-center justify-center">
                    <div className="relative w-[14px] h-[14px]">
                      <div className="absolute" style={{ inset: "13.54% 14.46% 15.39% 14.47%" }}>
                        <img alt="삭제" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose14} />
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 적용 버튼 */}
          <div className="px-[16px] py-[16px]">
            <button
              onClick={handleApply}
              className="w-full h-[52px] bg-[#ff6d12] rounded-[12px] text-white text-[16px] font-bold leading-[24px]">
              적용하기
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
