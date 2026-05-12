"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

// ─── Figma 에셋 ────────────────────────────────────────────────────────────────
const imgBack    = "https://www.figma.com/api/mcp/asset/1b9d8129-9ee0-4f37-a78d-89bc431d3b66"; // system_back
const imgVoice   = "https://www.figma.com/api/mcp/asset/75486825-ecbb-4a7b-824c-caa95b7fd358"; // system_voice
const imgClose   = "https://www.figma.com/api/mcp/asset/c82d726d-de8e-41df-ab56-bc259115e59c"; // system_close (12px)
const imgTooltip = "https://www.figma.com/api/mcp/asset/1e15d9fb-7c14-4a4d-ae6e-f30c926ec643"; // system_tooltip1
const imgBanner  = "https://www.figma.com/api/mcp/asset/3f80d79b-8838-45ae-83bf-b1265029e21e"; // 광고 배너

// ─── 샘플 데이터 ────────────────────────────────────────────────────────────────
const INIT_RECENT   = ["문서 수발", "대학 서점", "풀타임", "쿠팡", "바리스타", "물류", "포장"];
const CUSTOM_CHIPS  = ["문서 수발", "대학 서점", "풀타임", "쿠팡", "바리스타", "물류", "포장"];
const POPULAR_CHIPS = ["문서 수발", "대학 서점", "풀타임", "쿠팡", "바리스타", "물류", "포장"];

export default function SearchPage() {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState(INIT_RECENT);

  // 페이지 진입 시 자동 포커스 → 시스템 키보드 올라옴
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, []);

  function handleSearch(kw) {
    const q = kw ?? query;
    if (!q.trim()) return;
    router.push(`/search/results?q=${encodeURIComponent(q.trim())}`);
  }

  function removeRecent(keyword) {
    setRecent((prev) => prev.filter((k) => k !== keyword));
  }

  return (
    <div className="relative min-h-screen max-w-[900px] mx-auto bg-white">

      {/* ─── 헤더 (검색 인풋) ─────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 max-w-[900px] mx-auto bg-white"
        style={{ borderBottom: "1px solid #f4f4f4" }}>
        <div className="flex items-center gap-[8px] px-[12px] py-[8px]">
          {/* 뒤로가기 */}
          <button
            className="flex items-center justify-center p-[8px] shrink-0"
            onClick={() => router.back()}
          >
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "15.63% 12.5% 15.63% 11.46%" }}>
                <img alt="뒤로" className="absolute inset-0 block max-w-none w-full h-full" src={imgBack} />
              </div>
            </div>
          </button>

          {/* 검색 인풋 */}
          <input
            ref={inputRef}
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="어떤 알바를 찾으세요?"
            autoComplete="off"
            style={{
              flex: "1 0 0",
              minWidth: 0,
              fontFamily: "Pretendard, sans-serif",
              fontWeight: 400,
              fontSize: 16,
              lineHeight: "22px",
              letterSpacing: "-0.08px",
              color: "#171717",
              border: "none",
              outline: "none",
              background: "transparent",
            }}
            className="placeholder-[#b8b8b8]"
          />

          {/* 음성 검색 */}
          <button className="flex items-center justify-center p-[8px] shrink-0">
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "16.67% 20.83% 10.42% 19.79%" }}>
                <div className="absolute" style={{ inset: "-11.43% -5.26% -4.29% -5.26%" }}>
                  <img alt="음성검색" className="block max-w-none w-full h-full" src={imgVoice} />
                </div>
              </div>
            </div>
          </button>
        </div>
      </header>

      {/* ─── 스크롤 영역 ──────────────────────────────────────────────────── */}
      <div style={{ paddingTop: 56 }}>

        {/* 최근 검색어 */}
        {recent.length > 0 && (
          <section>
            <div className="px-[20px] py-[16px]">
              <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", letterSpacing: "-0.08px", color: "#171717" }}>
                최근 검색어
              </p>
            </div>
            <div className="flex flex-wrap gap-[8px] px-[20px] pb-[20px] pt-[8px]">
              {recent.map((kw) => (
                <button
                  key={kw}
                  className="flex items-center gap-[4px] h-[32px] pl-[12px] pr-[8px] py-[8px] rounded-[32px] bg-white shrink-0"
                  style={{ border: "1px solid #e8e8e8" }}
                  onClick={() => handleSearch(kw)}
                >
                  <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", letterSpacing: "-0.06px", color: "#6a6a6a", whiteSpace: "nowrap" }}>
                    {kw}
                  </span>
                  <span
                    className="flex items-center justify-center p-[4px]"
                    onClick={(e) => { e.stopPropagation(); removeRecent(kw); }}
                  >
                    <div className="relative w-[12px] h-[12px] overflow-hidden">
                      <div className="absolute" style={{ inset: "16.67%" }}>
                        <img alt="삭제" className="absolute inset-0 block max-w-none w-full h-full" src={imgClose} />
                      </div>
                    </div>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 맞춤 검색어 */}
        <section>
          <div className="flex items-center gap-[4px] px-[20px] py-[16px]">
            <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", letterSpacing: "-0.08px", color: "#171717", whiteSpace: "nowrap" }}>
              맞춤 검색어
            </p>
            <div className="relative w-[20px] h-[20px] shrink-0">
              <div className="absolute" style={{ inset: "16.67%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip} />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-[8px] px-[20px] pb-[20px] pt-[8px]">
            {CUSTOM_CHIPS.map((kw) => (
              <button
                key={kw}
                className="flex items-center justify-center px-[12px] py-[8px] rounded-[32px] shrink-0"
                style={{ border: "1px solid #ffcaba" }}
                onClick={() => handleSearch(kw)}
              >
                <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", letterSpacing: "-0.06px", color: "#ff501b", whiteSpace: "nowrap" }}>
                  {kw}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 광고 배너 */}
        <div className="flex flex-col items-center">
          <div className="h-[16px] w-full" />
          <div className="relative w-[320px] h-[80px] rounded-[4px] overflow-hidden shrink-0">
            <img alt="광고" className="absolute inset-0 object-cover w-full h-full rounded-[4px]" src={imgBanner} />
          </div>
          <div className="h-[16px] w-full" />
        </div>

        {/* 인기검색어 */}
        <section>
          <div className="flex items-center gap-[4px] px-[20px] py-[16px]">
            <p style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500, fontSize: 16, lineHeight: "22px", letterSpacing: "-0.08px", color: "#171717", whiteSpace: "nowrap" }}>
              인기검색어
            </p>
            <div className="relative w-[20px] h-[20px] shrink-0">
              <div className="absolute" style={{ inset: "16.67%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgTooltip} />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-[8px] px-[20px] pb-[20px] pt-[8px]">
            {POPULAR_CHIPS.map((kw) => (
              <button
                key={kw}
                className="flex items-center justify-center px-[12px] py-[8px] rounded-[32px] shrink-0"
                style={{ background: "#f4f4f4" }}
                onClick={() => handleSearch(kw)}
              >
                <span style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: "16px", letterSpacing: "-0.06px", color: "#6a6a6a", whiteSpace: "nowrap" }}>
                  {kw}
                </span>
              </button>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
