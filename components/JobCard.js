"use client";

// ─── 에셋 ──────────────────────────────────────────────────────────────────────
// PICK 배지 이미지 (M 급구 variant)
const imgPickBadge = "https://www.figma.com/api/mcp/asset/72412ed9-db20-4c0e-8cf3-7a58d561ab71";

// ─── 내부 서브컴포넌트 ─────────────────────────────────────────────────────────

function Dot({ color = "#9e9e9e" }) {
  return (
    <div
      className="shrink-0 rounded-full"
      style={{ width: 2, height: 2, background: color }}
    />
  );
}

function ScrapArea({ date }) {
  return (
    <div className="flex items-center gap-[4px]">
      {date && (
        <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
          {date}
        </span>
      )}
      {/* 스크랩 아이콘 (별) */}
      <div className="relative w-[24px] h-[24px] shrink-0">
        <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 20 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 1L12.5 7H19L13.8 11L15.8 17.5L10 13.8L4.2 17.5L6.2 11L1 7H7.5L10 1Z"
              stroke="#d2d2d2"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ReviewBadge({ count }) {
  return (
    <div className="flex items-center gap-[4px] shrink-0">
      <Dot />
      <div className="flex items-center gap-[2px]">
        {/* 별 아이콘 */}
        <svg width="12" height="12" viewBox="0 0 20 19" fill="none">
          <path
            d="M10 1L12.5 7H19L13.8 11L15.8 17.5L10 13.8L4.2 17.5L6.2 11L1 7H7.5L10 1Z"
            fill="#3a3d5a"
            stroke="#3a3d5a"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[12px] leading-[16px] text-[#3a3d5a] whitespace-nowrap">
          후기
        </span>
        <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
          {count}
        </span>
      </div>
    </div>
  );
}

function Chip({ text, blue = false, outlined = false }) {
  if (outlined) {
    return (
      <div
        className="flex items-center justify-center px-[8px] py-[4px] rounded-[4px] shrink-0"
        style={{ border: "0.5px solid #e8e8e8" }}
      >
        <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
          {text}
        </span>
      </div>
    );
  }
  return (
    <div
      className="flex items-center justify-center px-[8px] py-[4px] rounded-[4px] shrink-0"
      style={{ background: blue ? "#f4fcff" : "#f8f8f8" }}
    >
      <span
        className="text-[12px] leading-[16px] whitespace-nowrap"
        style={{ color: blue ? "#00a1ef" : "#6a6a6a" }}
      >
        {text}
      </span>
    </div>
  );
}

function ChipsRow({ chips }) {
  if (!chips || chips.length === 0) return null;
  return (
    <div className="flex gap-[4px] items-start flex-wrap">
      {chips.map((chip, i) => (
        <Chip key={i} text={chip.text} blue={chip.blue} />
      ))}
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-[#f4f4f4]" />;
}

function BottomInfo({ location, payType, pay }) {
  return (
    <div className="flex gap-[20px] items-center px-[16px] py-[8px] w-full">
      <div className="flex flex-1 gap-[4px] items-center min-w-0">
        <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap truncate">
          {location}
        </span>
        <Dot />
        <span className="text-[12px] leading-[16px] whitespace-nowrap shrink-0">
          <span style={{ color: "#00a1ef" }}>{payType}</span>
          <span style={{ color: "#171717" }}> {pay}</span>
        </span>
      </div>
      <div
        className="shrink-0 flex items-center justify-center px-[10px] py-[4px] rounded-[50px] bg-white"
        style={{ border: "1px solid #d2d2d2" }}
      >
        <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">
          지원하기
        </span>
      </div>
    </div>
  );
}

function LogoBox({ logo, borderColor = "#f4f4f4" }) {
  return (
    <div
      className="shrink-0 w-[80px] h-[80px] relative flex items-center justify-center"
      style={{ border: `1px solid ${borderColor}` }}
    >
      {logo ? (
        <img alt="로고" className="w-[64px] object-contain" src={logo} />
      ) : (
        <div className="w-[64px] h-[12px] bg-[#f4f4f4] rounded" />
      )}
    </div>
  );
}

// ─── 메인 컴포넌트 ─────────────────────────────────────────────────────────────
/**
 * JobCard — 채용관 공통 공고 카드 컴포넌트
 *
 * variant:
 *   'default'   - M TOP: 기본 공고 카드 (로고/배지 없음)
 *   'urgent'    - M 급구: 로고 + 급구 배지 + 선택적 PICK 배지
 *   'shortTerm' - M 단기: 로고 + #단기 텍스트 태그
 *   'keyword'   - 키워드: 볼드 회사명 + 2줄 키워드 칩
 *
 * Props:
 *   company     string
 *   title       string
 *   time        string           (keyword variant에서는 생략 가능)
 *   period      string           (keyword variant에서는 생략 가능)
 *   chips       {text, blue}[]   (optional — 혜택 칩 목록)
 *   keywords    { matched: string[], searched: string[] }  (keyword variant 전용)
 *   location    string
 *   payType     string           ('시'|'일'|'월'|'연')
 *   pay         string
 *   date        string           (optional — 카드 우상단 등록일)
 *   reviews     string           (optional — '28건' 형식, default variant)
 *   logo        string           (optional — 로고 이미지 URL, urgent/shortTerm)
 *   topChip     string           (optional — 상단 보라색 프리미엄 배너 텍스트)
 *   pickBadge   boolean          (optional — PICK 배지 표시, urgent variant)
 */
export function JobCard({
  variant = "default",
  company,
  title,
  time,
  period,
  chips,
  keywords,
  location,
  payType,
  pay,
  date,
  reviews,
  logo,
  topChip,
  pickBadge = false,
  onClick,
}) {
  const hasTopChip = !!topChip;
  const scrapTop = hasTopChip ? 58 : 18;
  const clickProps = onClick ? { onClick, style: { cursor: "pointer" } } : {};

  // ── default (M TOP) ──────────────────────────────────────────────────────
  if (variant === "default") {
    return (
      <div className="bg-white relative w-full" {...clickProps}>
        {/* 우상단: 날짜 + 스크랩 */}
        <div className="absolute right-[12px]" style={{ top: 14 }}>
          <ScrapArea date={date} />
        </div>

        <div className="flex flex-col gap-[16px] pt-[20px] pb-[16px] px-[16px]">
          {/* 회사명 + 공고명 + 시간/기간 */}
          <div className="flex flex-col gap-[8px]">
            <div className="flex flex-col gap-[2px]">
              <p className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap"
                style={{ paddingRight: date ? 88 : 36 }}>
                {company}
              </p>
              <p className="text-[16px] font-medium leading-[22px] text-[#171717]">
                {title}
              </p>
            </div>
            {(time || period) && (
              <div className="flex gap-[4px] items-center">
                {time && (
                  <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                    {time}
                  </span>
                )}
                {time && period && <Dot />}
                {period && (
                  <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                    {period}
                  </span>
                )}
                {reviews && <ReviewBadge count={reviews} />}
              </div>
            )}
          </div>

          {/* 칩 목록 (optional) */}
          <ChipsRow chips={chips} />
        </div>

        <Divider />
        <BottomInfo location={location} payType={payType} pay={pay} />
      </div>
    );
  }

  // ── urgent (M 급구) ──────────────────────────────────────────────────────
  if (variant === "urgent") {
    return (
      <div className="bg-white relative w-full" {...clickProps}>
        {/* 우상단 스크랩 */}
        <div className="absolute right-[12px]" style={{ top: scrapTop }}>
          <ScrapArea date={date} />
        </div>

        <div className="flex flex-col gap-[16px] pt-[20px] pb-[16px] px-[16px]">
          {/* 상단 프리미엄 칩 (optional) */}
          {hasTopChip && (
            <div
              className="flex items-center px-[8px] py-[4px] rounded-[4px] self-start"
              style={{
                background: "#fbf8ff",
                border: "0.5px solid rgba(94,43,184,0.5)",
              }}
            >
              <span className="text-[12px] leading-[16px] text-[#5e2bb8] whitespace-nowrap">
                {topChip}
              </span>
            </div>
          )}

          {/* 본문: 로고 + 텍스트 */}
          <div className="flex flex-col gap-[10px]">
            <div className="flex gap-[16px] items-start">
              <LogoBox logo={logo} borderColor="#f4f4f4" />

              <div className="flex-1 min-w-0 flex flex-col gap-[8px]">
                {/* 회사명 */}
                <div className="flex flex-col gap-[2px]">
                  <div className="flex gap-[6px] items-center">
                    {pickBadge && (
                      <div className="relative shrink-0 w-[37px] h-[16px]">
                        <img
                          alt="PICK"
                          className="absolute inset-0 block w-full h-full"
                          src={imgPickBadge}
                        />
                      </div>
                    )}
                    <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap truncate">
                      {company}
                    </span>
                  </div>

                  {/* 공고명 (급구 배지 포함) */}
                  <div className="flex gap-[4px] items-center">
                    <div
                      className="shrink-0 flex items-center px-[4px] py-[2px] rounded-[4px]"
                      style={{ background: "#fa5252" }}
                    >
                      <span className="text-[12px] font-medium leading-[16px] text-white whitespace-nowrap">
                        급구
                      </span>
                    </div>
                    <p className="text-[16px] font-medium leading-[22px] text-[#171717] flex-1 min-w-0">
                      {title}
                    </p>
                  </div>
                </div>

                {/* 시간/기간 */}
                {(time || period) && (
                  <div className="flex gap-[4px] items-center">
                    {time && (
                      <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                        {time}
                      </span>
                    )}
                    {time && period && <Dot />}
                    {period && (
                      <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                        {period}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 칩 목록 (optional) */}
            <ChipsRow chips={chips} />
          </div>
        </div>

        <Divider />
        <BottomInfo location={location} payType={payType} pay={pay} />
      </div>
    );
  }

  // ── shortTerm (M 단기) ───────────────────────────────────────────────────
  if (variant === "shortTerm") {
    return (
      <div className="bg-white relative w-full" {...clickProps}>
        {/* 우상단 스크랩 */}
        <div className="absolute right-[12px]" style={{ top: hasTopChip ? 58 : 18 }}>
          <ScrapArea date={date} />
        </div>

        <div className="flex flex-col gap-[16px] pt-[20px] pb-[16px] px-[16px]">
          {/* 상단 프리미엄 칩 (optional) */}
          {hasTopChip && (
            <div
              className="flex items-center px-[8px] py-[4px] rounded-[4px] self-start"
              style={{
                background: "#fbf8ff",
                border: "0.5px solid rgba(94,43,184,0.5)",
              }}
            >
              <span className="text-[12px] leading-[16px] text-[#5e2bb8] whitespace-nowrap">
                {topChip}
              </span>
            </div>
          )}

          {/* 본문: 로고 + 텍스트 */}
          <div className="flex flex-col gap-[10px]">
            <div className="flex gap-[16px] items-start">
              <LogoBox logo={logo} borderColor="#f8f8f8" />

              <div className="flex-1 min-w-0 flex flex-col gap-[8px]">
                <div className="flex flex-col gap-[2px]">
                  {/* 회사명 */}
                  <span className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap truncate">
                    {company}
                  </span>

                  {/* 공고명 (#단기 태그 포함) */}
                  <div className="flex gap-[4px] items-center">
                    <span className="text-[14px] leading-[20px] text-[#00a1ef] whitespace-nowrap shrink-0">
                      #단기
                    </span>
                    <p className="text-[16px] font-medium leading-[22px] text-[#171717] flex-1 min-w-0">
                      {title}
                    </p>
                  </div>
                </div>

                {/* 시간/기간 */}
                {(time || period) && (
                  <div className="flex gap-[4px] items-center">
                    {time && (
                      <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                        {time}
                      </span>
                    )}
                    {time && period && <Dot />}
                    {period && (
                      <span className="text-[12px] leading-[16px] text-[#9e9e9e] whitespace-nowrap">
                        {period}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 칩 목록 (optional) */}
            <ChipsRow chips={chips} />
          </div>
        </div>

        <Divider />
        <BottomInfo location={location} payType={payType} pay={pay} />
      </div>
    );
  }

  // ── keyword (키워드) ─────────────────────────────────────────────────────
  if (variant === "keyword") {
    const matched = keywords?.matched ?? [];
    const searched = keywords?.searched ?? [];

    return (
      <div className="bg-white relative w-full" {...clickProps}>
        {/* 우상단 스크랩 */}
        <div className="absolute right-[12px]" style={{ top: 18 }}>
          <ScrapArea date={date} />
        </div>

        <div className="flex flex-col gap-[12px] pt-[20px] pb-[16px] px-[16px]">
          {/* 회사명 (bold) + 공고명 */}
          <div className="flex flex-col gap-[4px]">
            <p
              className="text-[14px] leading-[20px] text-[#171717] whitespace-nowrap"
              style={{ fontWeight: 700, paddingRight: 36 }}
            >
              {company}
            </p>
            <p className="text-[16px] font-medium leading-[22px] text-[#171717]">
              {title}
            </p>
          </div>

          {/* 키워드 칩 2줄 */}
          <div className="flex flex-col gap-[4px]">
            {matched.length > 0 && (
              <div className="flex gap-[4px] items-start flex-wrap">
                {matched.map((kw, i) => (
                  <Chip key={i} text={kw} />
                ))}
              </div>
            )}
            {searched.length > 0 && (
              <div className="flex gap-[4px] items-start flex-wrap">
                {searched.map((kw, i) => (
                  <Chip key={i} text={kw} outlined />
                ))}
              </div>
            )}
          </div>
        </div>

        <Divider />
        <BottomInfo location={location} payType={payType} pay={pay} />
      </div>
    );
  }

  return null;
}
