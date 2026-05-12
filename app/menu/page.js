"use client";
import { useRouter } from "next/navigation";

// ─── Figma 에셋 ────────────────────────────────────────────────────────────────
const imgGroup1597881162 = "https://www.figma.com/api/mcp/asset/1ee1be36-7118-4e82-8b54-50c98c70fd6a";
const imgDefault         = "https://www.figma.com/api/mcp/asset/dbcbbb14-904f-4259-a84a-4f0ff821dc52";
const img                = "https://www.figma.com/api/mcp/asset/278a207d-7f0e-4c09-be69-1b9ca316c9ac";
const imgGroup1948757721 = "https://www.figma.com/api/mcp/asset/07d88a1f-07bd-4ad0-a855-d76b07cdf0e5";
const img1               = "https://www.figma.com/api/mcp/asset/abbde2da-50b3-405a-9137-a61eadd5a8cd";
const imgAi              = "https://www.figma.com/api/mcp/asset/f2c1d01b-e334-415e-8cff-2d34d09d5926";
const imgGroup6027037    = "https://www.figma.com/api/mcp/asset/4708e3ef-ed31-4578-8714-e10481e89889";
const imgIcon            = "https://www.figma.com/api/mcp/asset/2af66ee6-f19d-486e-8abc-c1ba9b6c7c4c";
const imgIcon1           = "https://www.figma.com/api/mcp/asset/49b1e6f1-250e-4250-8511-950d9ab2dcc1";
const imgVectorStroke    = "https://www.figma.com/api/mcp/asset/766d135a-85bb-4e9a-8876-a50e4a0806ff";
const imgHead            = "https://www.figma.com/api/mcp/asset/68f81bb1-3d4c-46f3-a4e3-16ab944528fc";
const imgIcon2           = "https://www.figma.com/api/mcp/asset/5fdd71dc-6aad-41f7-8636-8b59cc521f42";
const imgIcon3           = "https://www.figma.com/api/mcp/asset/cbe86fbf-b2fa-4409-b7a8-cb23cdb2e847";

// ─── 서브 컴포넌트 ────────────────────────────────────────────────────────────────
function Group1597881162({ className }) {
  return (
    <div className={className || "h-[24px] relative w-[74px]"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1597881162} />
      <div className="absolute flex inset-[16.67%_10.15%_16.67%_12.85%] items-center">
        <div className="overflow-clip relative shrink-0 size-[16px]">
          <div className="absolute inset-[12.5%_14.58%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDefault} />
          </div>
        </div>
        <div className="h-[10.5px] relative shrink-0 w-[40.98px]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
      </div>
    </div>
  );
}

function EmojiQuickstart2({ className }) {
  return (
    <div className={className || "relative size-[32px]"}>
      <div className="absolute inset-[3.12%_3.12%_3.13%_0]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1948757721} />
      </div>
    </div>
  );
}

function SpecialScrap3({ className }) {
  return (
    <div className={className || "overflow-clip relative size-[48px]"}>
      <div className="absolute inset-[20.83%_12.5%_16.67%_12.5%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
      </div>
    </div>
  );
}

function SpecialAiRecommend({ className }) {
  return (
    <div className={className || "overflow-clip relative size-[48px]"}>
      <div className="absolute inset-[12.31%_12.31%_14.58%_14.58%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
      </div>
    </div>
  );
}

function SpecialHeart({ className }) {
  return (
    <div className={className || "overflow-clip relative size-[48px]"}>
      <div className="absolute inset-[12.5%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup6027037} />
      </div>
    </div>
  );
}

// ─── 스크랩 on/off 아이콘 ─────────────────────────────────────────────────────
function ScrapOn() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <div className="absolute inset-[10.42%_10.42%_14.58%_10.42%]">
        <div className="absolute inset-[-3.53%_-3.33%]">
          <img alt="" className="block max-w-none size-full" src={imgIcon2} />
        </div>
      </div>
    </div>
  );
}

function ScrapOff() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <div className="absolute inset-[9.38%_9.37%_13.54%_9.37%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
      </div>
    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function MenuPage() {
  const router = useRouter();

  return (
    <div className="bg-white relative min-h-screen max-w-[900px] mx-auto overflow-x-hidden">
      <div className="flex flex-col items-start w-full">

        {/* ── 상단 영역 (헤더 + 공지 + 즐겨찾기) ─────────────────────────── */}
        <div className="flex flex-col items-start relative shrink-0 w-full">
          <div className="flex flex-col gap-px items-start relative shrink-0 w-full">

            {/* 헤더 */}
            <div className="bg-white border-[#f4f4f4] border-b border-solid flex items-center justify-between px-[12px] py-[8px] relative shrink-0 w-full">
              <div className="flex items-start relative shrink-0">
                <button
                  className="flex items-start overflow-clip p-[8px] relative shrink-0"
                  onClick={() => router.push("/home")}
                >
                  <div className="overflow-clip relative shrink-0 size-[24px]">
                    <div className="absolute inset-[11.46%_13.54%]">
                      <img alt="홈" className="absolute block inset-0 max-w-none size-full" src={imgVectorStroke} />
                    </div>
                  </div>
                </button>
                <button className="flex items-start overflow-clip p-[8px] relative shrink-0">
                  <div className="overflow-clip relative shrink-0 size-[24px]">
                    <div className="absolute inset-[10.92%_9.37%_10.91%_9.38%]">
                      <img alt="설정" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                    </div>
                  </div>
                </button>
              </div>
              <button
                className="overflow-clip relative shrink-0 size-[40px]"
                onClick={() => router.back()}
              >
                <div className="absolute inset-[20%] overflow-clip">
                  <div className="overflow-clip relative size-[24px]">
                    <div className="absolute inset-[16.67%]">
                      <img alt="닫기" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* 공지 */}
            <div className="flex gap-[10px] items-center overflow-clip px-[20px] py-[10px] relative shrink-0 w-full">
              <div className="bg-white border border-[#ff501b] border-solid flex items-center justify-center px-[8px] py-[4px] relative rounded-[28px] shrink-0">
                <p className="leading-[16px] relative shrink-0 text-[#ff501b] text-[12px] whitespace-nowrap"
                  style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                  공지
                </p>
              </div>
              <p className="h-[19px] leading-[19px] relative shrink-0 text-[#6a6a6a] text-[13px] w-[272px]"
                style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                2022년 최저임금은 시급 9,169원입니다
              </p>
            </div>

            {/* 즐겨찾는 메뉴 */}
            <div className="flex flex-col items-center relative shrink-0 w-full">
              {/* 타이틀 */}
              <div className="flex items-center justify-between p-[20px] relative shrink-0 w-full whitespace-nowrap">
                <p className="leading-[20px] relative shrink-0 text-[#171717] text-[14px]"
                  style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 500 }}>
                  즐겨찾는 메뉴
                </p>
                <p className="leading-[19px] relative shrink-0 text-[#9e9e9e] text-[13px]"
                  style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                  편집
                </p>
              </div>
              {/* 아이콘 4개 */}
              <div className="flex items-center justify-between px-[8px] relative shrink-0 w-full">
                {/* 맞춤알바 */}
                <div className="flex flex-col gap-[2px] items-center overflow-clip px-[12px] py-[8px] relative shrink-0 w-[80px]">
                  <SpecialHeart className="overflow-clip relative shrink-0 size-[36px]" />
                  <p className="leading-[16px] relative shrink-0 text-[#6a6a6a] text-[12px] text-center whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    맞춤알바
                  </p>
                </div>
                {/* AI추천알바 */}
                <div className="flex flex-col gap-[2px] items-center overflow-clip px-[12px] py-[8px] relative shrink-0 w-[80px]">
                  <SpecialAiRecommend className="overflow-clip relative shrink-0 size-[36px]" />
                  <p className="leading-[16px] relative shrink-0 text-[#6a6a6a] text-[12px] text-center whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    AI추천알바
                  </p>
                </div>
                {/* 스크랩알바 */}
                <div className="flex flex-col gap-[2px] items-center overflow-clip px-[12px] py-[8px] relative shrink-0 w-[80px]">
                  <SpecialScrap3 className="overflow-clip relative shrink-0 size-[36px]" />
                  <p className="leading-[16px] relative shrink-0 text-[#6a6a6a] text-[12px] text-center whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    스크랩알바
                  </p>
                </div>
                {/* 바로출근 */}
                <div className="flex flex-col gap-[2px] items-center overflow-clip px-[12px] py-[8px] relative shrink-0 w-[80px]">
                  <div className="flex items-center justify-center relative shrink-0 size-[36px]">
                    <EmojiQuickstart2 className="relative shrink-0 size-[32px]" />
                  </div>
                  <p className="leading-[16px] relative shrink-0 text-[#6a6a6a] text-[12px] text-center whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    바로출근
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── 배너 + 메뉴 영역 ────────────────────────────────────────────── */}
        <div className="flex flex-col items-start relative shrink-0 w-full mt-[20px]">

          {/* 비즈몬 배너 */}
          <div className="bg-[#006eff] flex items-center justify-between px-[20px] relative shrink-0 w-full overflow-hidden" style={{ height: 50 }}>
            <p className="leading-[20px] relative shrink-0 text-[15px] text-white tracking-[-0.15px] whitespace-nowrap"
              style={{ fontFamily: "'Gmarket Sans', GmarketSans, sans-serif", fontWeight: 700 }}>
              사장님이 찾는 비즈니스 비즈몬
            </p>
            <div className="relative shrink-0 w-[72px] h-[50px]">
              <img alt="" className="absolute inset-0 w-full h-full object-contain object-bottom"
                src="/bizmon-character.png" />
            </div>
          </div>

          {/* 2단 메뉴 */}
          <div className="flex items-start relative shrink-0 w-full">

            {/* 좌측 카테고리 */}
            <div className="bg-[#f8f8f8] flex flex-col gap-[40px] items-start relative self-stretch shrink-0 w-[110px]">
              {/* 메인 5개 */}
              <div className="flex flex-col items-start relative shrink-0 w-[110px]">
                <div className="bg-white h-[56px] overflow-clip relative shrink-0 w-full">
                  <p className="absolute leading-[20px] left-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                    style={{ top: "calc(50% - 10px)", fontFamily: "Pretendard, sans-serif", fontWeight: 700 }}>
                    채용정보
                  </p>
                  <div className="-translate-x-1/2 absolute bg-[#e8e8e8] bottom-0 h-px left-1/2 w-[110px]" />
                </div>
                {["회원서비스", "인재정보", "알바토크", "고객센터"].map((cat) => (
                  <div key={cat} className="bg-[#f8f8f8] h-[56px] overflow-clip relative shrink-0 w-full">
                    <p className="absolute leading-[20px] left-[20px] text-[#9e9e9e] text-[14px] whitespace-nowrap"
                      style={{ top: "calc(50% - 10px)", fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      {cat}
                    </p>
                  </div>
                ))}
              </div>
              {/* 서브 3개 */}
              <div className="flex flex-col items-start relative shrink-0 w-[110px]">
                {["취업피해검색", "알바의상식", "이벤트"].map((cat) => (
                  <div key={cat} className="bg-[#f8f8f8] h-[44px] overflow-clip relative shrink-0 w-full">
                    <p className="absolute leading-[19px] left-[20px] text-[#9e9e9e] text-[13px] whitespace-nowrap"
                      style={{ top: "calc(50% - 10px)", fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      {cat}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 구분선 */}
            <div className="bg-[#e8e8e8] h-[956px] relative shrink-0 w-px" />

            {/* 우측 메뉴 목록 */}
            <div className="flex flex-col gap-[40px] items-start pt-[5px] relative flex-1">

              {/* 채용정보 목록 */}
              <div className="flex flex-col items-start relative shrink-0 w-full">
                {[
                  { label: "스크랩알바",  on: true },
                  { label: "최근본알바",  on: false },
                  { label: "맞춤알바",    on: true },
                  { label: "AI 추천알바", on: true },
                  { label: "바로출근",    on: true },
                  { label: "알바몬 제트", on: false },
                  { label: "전체알바",    on: false },
                  { label: "급구알바",    on: false },
                  { label: "관공서알바",  on: false },
                  { label: "겨울알바",    on: false },
                ].map(({ label, on }) => (
                  <div key={label} className="bg-white flex items-center justify-between px-[28px] py-[16px] shrink-0 w-full">
                    <p className="leading-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                      style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      {label}
                    </p>
                    {on ? <ScrapOn /> : <ScrapOff />}
                  </div>
                ))}
              </div>

              {/* 지역별 그룹 */}
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <div className="bg-white flex flex-col gap-[8px] h-[40px] items-start justify-end pl-[32px] pr-[20px] relative shrink-0 w-full">
                  <p className="leading-[19px] relative shrink-0 text-[#9e9e9e] text-[13px] whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    지역별
                  </p>
                  <div className="bg-[#e8e8e8] h-px relative shrink-0 w-full" />
                </div>
                <div className="bg-white flex items-center justify-between px-[28px] py-[16px] shrink-0 w-full">
                  <p className="leading-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    지역별
                  </p>
                  <ScrapOff />
                </div>
                <div className="bg-white flex items-center justify-between px-[28px] py-[16px] shrink-0 w-full">
                  <div className="flex gap-[5px] items-center">
                    <p className="leading-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                      style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      알바지도
                    </p>
                    <Group1597881162 className="h-[24px] relative shrink-0 w-[74px]" />
                  </div>
                  <ScrapOff />
                </div>
                {["핫스팟알바", "동네간편알바", "역세권", "대학가알바"].map((label) => (
                  <div key={label} className="bg-white flex items-center justify-between px-[28px] py-[16px] shrink-0 w-full">
                    <p className="leading-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                      style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      {label}
                    </p>
                    <ScrapOff />
                  </div>
                ))}
              </div>

              {/* 기간별 그룹 */}
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <div className="bg-white flex flex-col gap-[8px] h-[40px] items-start justify-end pl-[32px] pr-[20px] relative shrink-0 w-full">
                  <p className="leading-[19px] relative shrink-0 text-[#9e9e9e] text-[13px] whitespace-nowrap"
                    style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                    기간별
                  </p>
                  <div className="bg-[#e8e8e8] h-px relative shrink-0 w-full" />
                </div>
                {["기간요일시간별", "단기알바", "미니잡", "동네간편알바"].map((label) => (
                  <div key={label} className="bg-white flex items-center justify-between px-[28px] py-[16px] shrink-0 w-full">
                    <p className="leading-[20px] text-[#171717] text-[14px] whitespace-nowrap"
                      style={{ fontFamily: "Pretendard, sans-serif", fontWeight: 400 }}>
                      {label}
                    </p>
                    <ScrapOff />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
