"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const MapLeaflet = dynamic(() => import("@/components/MapLeaflet"), { ssr: false });
import BottomNav from "@/components/BottomNav";
// ─── Figma 에셋 ─────────────────────────────────────────────────────────────
// top_bar (542-42390)
const imgMenuIcon    = "https://www.figma.com/api/mcp/asset/ad0822ef-df57-4209-904b-5ae96f22edaf";
const imgSearchIcon  = "https://www.figma.com/api/mcp/asset/828dcebb-6d45-4c5a-9dd7-01605b39cbcf";

// 바텀 스위치 (542-41854)
const imgListIcon       = "https://www.figma.com/api/mcp/asset/15cd5f9e-5fa3-4152-a33b-986612c02878";
const imgCrosshairIcon  = "https://www.figma.com/api/mcp/asset/57813c3b-d951-4a26-a9fd-52159436096f";
const imgRedoBtn        = "https://www.figma.com/api/mcp/asset/5690d428-0280-4d08-97bd-e0d3d260bb5b";

// 필터 칩 아이콘 (542-41859 피그마 에셋)
const imgFilterIcon     = "https://www.figma.com/api/mcp/asset/44ad439a-7a31-4d05-a154-94762a63dfd6"; // system_filter
const imgArrowDown      = "https://www.figma.com/api/mcp/asset/a7a94dc9-9b36-43d5-8355-7495b0ead7e4"; // system_arrowDown
const imgStarter        = "https://www.figma.com/api/mcp/asset/07ab6a4e-5f2b-4115-bbcd-7abc37e1deb3"; // special_starter_v2
const imgDynBase        = "https://www.figma.com/api/mcp/asset/22606602-1aeb-4639-a991-ae1931279fe7"; // icon_dynamicfilter (base)
const imgFriendInner    = "https://www.figma.com/api/mcp/asset/63794540-6970-47ed-8ec4-14800b127c69"; // 그룹6755 친구와함께
const imgLunchInner     = "https://www.figma.com/api/mcp/asset/f59b8289-d156-49d2-9cd4-27aa24e73f3e"; // 그룹6757 점심제공
const imgHotspotIcon    = "https://www.figma.com/api/mcp/asset/ad8435a6-b54e-4d56-97ed-c8ec38f04ef5"; // special_hotspot_v2
const imgNightInner     = "https://www.figma.com/api/mcp/asset/b95e829f-001a-4c96-83be-90bbbd3224e0"; // 그룹6774 야간근무

// 지도뷰-업종/스위치 (542-42391)
const imgPinIcon        = "https://www.figma.com/api/mcp/asset/fe78f131-3214-46a9-b92b-d362d1f11f43"; // system_pin
const imgCoinBase       = "https://www.figma.com/api/mcp/asset/bfa4cd8e-8e22-4087-a78d-45aefddc71c5"; // Ellipse3370
const imgCoinInner      = "https://www.figma.com/api/mcp/asset/cdbe965f-8158-4985-b577-4ec7af3b0163"; // Group6027128

// 정렬 (542-41860)
const imgDotActive      = "https://www.figma.com/api/mcp/asset/76120e66-e6f2-49a5-a202-92a8127d764d"; // 선택(검정)
const imgDotInactive    = "https://www.figma.com/api/mcp/asset/22955fdc-aa59-47c6-b5df-08f1b119816f"; // 미선택(회색)


// ─── 공고 카드 에셋 (542-41849) ────────────────────────────────────────────
const imgScrapIcon  = "https://www.figma.com/api/mcp/asset/d8399f34-5d79-437d-84aa-5b33097037e1"; // 스크랩
const imgHotBadge   = "https://www.figma.com/api/mcp/asset/0a6b37ef-6384-45e6-8b7a-41e2c8dbbaf6"; // HOT 뱃지
const imgZjet       = "https://www.figma.com/api/mcp/asset/02885922-5cc1-4e3d-83fb-136bb46780a3"; // 알바몬Z 아이콘
const imgDailyPay   = "https://www.figma.com/api/mcp/asset/b9087b77-8686-46f1-a92a-f31584e6a8eb"; // 당일지급 아이콘+텍스트
const imgZcash      = "https://www.figma.com/api/mcp/asset/beb72859-7df6-40a6-8e89-f2a62ea2cf3f"; // Z캐시 텍스트
const imgCalendar   = "https://www.figma.com/api/mcp/asset/b48578c9-e701-40e4-b2df-658b9c29f3a1"; // 캘린더 아이콘
const imgPinZ       = "https://www.figma.com/api/mcp/asset/f041c35d-5598-4d11-a1bc-5033d6fadfca"; // 위치 핀
const imgReviewStar = "https://www.figma.com/api/mcp/asset/39ef6f7e-00d1-4006-90ec-1f42b66e3b50"; // 후기 별

// ─── 더미 공고 데이터 (lat/lng: 실제 주소 기반 좌표) ─────────────────────────
const MAP_JOBS = [
  {
    id: 1, detailId: "korean-air-001", lat: 37.4996, lng: 127.0285,
    highlight: "대기업 / 4대보험 / 항공할인혜택",
    company: "대한항공", isHot: true, reviews: 28,
    isUrgent: false, isShort: false, isZjet: true,
    title: "항공 국제선 예약/발권센터 전문상담 업무 지원 담당",
    period: "1년 이상", workTime: "09:00~18:00",
    address: "서울시 강서구 하늘길 260",
    payType: "월급", payTypeColor: "#ff501b", pay: "3,200,000원",
    distance: "150m", badge: "daily", postedAt: "20분전",
  },
  {
    id: 2, detailId: "duree-001", lat: 37.5145, lng: 127.0572,
    company: "뚜레쥬르", reviews: 18,
    isUrgent: false, isShort: true, isZjet: true,
    title: "뚜레쥬르 함께 할 스텝분들을 모집합니다.",
    period: "1개월 이상", workTime: "06:00~14:00",
    address: "서울 서초구 서초대로 356",
    payType: "일급", payTypeColor: "#ff501b", pay: "148,000원",
    distance: "280m", badge: "zcash", postedAt: "20분전",
  },
  {
    id: 3, detailId: "olive-001", lat: 37.4979, lng: 127.0276,
    company: "CJ올리브영",
    isUrgent: false, isShort: false, isZjet: false,
    title: "올리브영 역삼점 주말 오픈 MATE 구인 (시간, 주휴 협의 가능)",
    period: "3개월 이상", workTime: "09:00~14:00",
    address: "서울 강남구 역삼동 820-10",
    payType: "시급", payTypeColor: "#00b0a6", pay: "10,200원",
    distance: "350m", badge: null, postedAt: "20분전",
  },
  {
    id: 4, detailId: "emart-001", lat: 37.5115, lng: 127.0261,
    company: "이마트24",
    isUrgent: false, isShort: false, isZjet: false,
    title: "[야간]이마트 편의점에서 주말 근무자 구합니다.",
    period: "3개월 이상", workTime: "22:00~06:00",
    address: "서울 서초구 서초동 1650-15",
    payType: "시급", payTypeColor: "#00b0a6", pay: "12,000원",
    distance: "420m", badge: null, postedAt: "20분전",
  },
  {
    id: 5, detailId: "albamon-001", lat: 37.4983, lng: 127.0282,
    highlight: "설립20년차 / 4대보험 / 우량기업",
    company: "잡코리아 알바몬", isHot: true, reviews: 28,
    isUrgent: true, isShort: true, isZjet: true,
    title: "알바몬에서 사무보조 직원을 구합니다!",
    period: "3개월 이상", workTime: "09:00~18:00",
    address: "서울 강남구 테헤란로 15",
    payType: "시급", payTypeColor: "#00b0a6", pay: "12,000원",
    distance: "510m", badge: "daily", postedAt: "20분전",
  },
  {
    id: 6, detailId: "coupang-001", lat: 37.5099, lng: 127.0258,
    company: "쿠팡풀필먼트서비스", reviews: 18,
    isUrgent: false, isShort: true, isZjet: true,
    title: "기간한정 쿠팡알바 30만원 인센티브 선착순 지급!",
    period: "하루(1일) 이상", workTime: "시간협의",
    address: "서울 송파구 송파대로 55",
    payType: "일급", payTypeColor: "#ff501b", pay: "166,995원",
    distance: "620m", badge: "zcash", postedAt: "20분전",
  },
];

// ─── 스냅 지점 ───────────────────────────────────────────────────────────────
// 피그마(542-41851) 기준: 800px 프레임에서 바텀시트 상단 y=485 (60.6%)
// SNAP_FULL: 89px (피그마 expanded 상태)
const SNAP_FULL = 89;

export default function MapPage() {
  const router = useRouter();
  const [sortActive, setSortActive] = useState("추천순");
  // 뷰포트 높이의 60.6%를 초기값으로, 마운트 후 실제 높이로 계산
  const [snapPartial, setSnapPartial] = useState(485);
  const [sheetY, setSheetY] = useState(485);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(null);
  const dragStartSheetY = useRef(null);
  const sheetRef = useRef(null);
  const listRef = useRef(null);
  const isExpandedRef = useRef(false);
  const snapPartialRef = useRef(485);
  const listTouchStartY = useRef(0);

  useEffect(() => {
    const h = window.innerHeight;
    const p = Math.round(h * 0.606);
    setSnapPartial(p);
    snapPartialRef.current = p;
    setSheetY(p);
  }, []);

  const isExpanded = sheetY < (snapPartial + SNAP_FULL) / 2;

  // ref를 항상 최신값으로 동기화
  useEffect(() => { isExpandedRef.current = isExpanded; }, [isExpanded]);
  useEffect(() => { snapPartialRef.current = snapPartial; }, [snapPartial]);

  // 공고 목록 스크롤 인터셉트 (touch + wheel 모두 처리)
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // ── 터치 (모바일) ──────────────────────────────────────────────────────────
    const onTouchStart = (e) => {
      listTouchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      const dy = listTouchStartY.current - e.touches[0].clientY; // 양수 = 위로 스와이프

      if (!isExpandedRef.current) {
        e.preventDefault();
        if (dy > 8) setSheetY(SNAP_FULL);
      } else if (dy < -8 && list.scrollTop === 0) {
        e.preventDefault();
        setSheetY(snapPartialRef.current);
      }
    };

    // ── 휠 (데스크탑/트랙패드) ─────────────────────────────────────────────────
    const onWheel = (e) => {
      if (!isExpandedRef.current) {
        // partial 상태: 아래로 스크롤(deltaY > 0) → 시트 펼침
        e.preventDefault();
        if (e.deltaY > 0) setSheetY(SNAP_FULL);
      } else if (e.deltaY < 0 && list.scrollTop === 0) {
        // expanded 상태: 최상단에서 위로 스크롤 → 시트 닫힘
        e.preventDefault();
        setSheetY(snapPartialRef.current);
      }
    };

    list.addEventListener("touchstart", onTouchStart, { passive: true });
    list.addEventListener("touchmove", onTouchMove, { passive: false });
    list.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      list.removeEventListener("touchstart", onTouchStart);
      list.removeEventListener("touchmove", onTouchMove);
      list.removeEventListener("wheel", onWheel);
    };
  }, []);

  // ── 드래그 핸들러 ──────────────────────────────────────────────────────────
  const onHandlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartY.current = e.clientY ?? e.touches?.[0]?.clientY;
    dragStartSheetY.current = sheetY;
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const onPointerMove = (e) => {
    const currentY = e.clientY ?? e.touches?.[0]?.clientY;
    const delta = currentY - dragStartY.current;
    const nextY = Math.max(SNAP_FULL, Math.min(snapPartial, dragStartSheetY.current + delta));
    setSheetY(nextY);
  };

  const onPointerUp = (e) => {
    setIsDragging(false);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    const currentY = e.clientY ?? e.changedTouches?.[0]?.clientY;
    const delta = currentY - dragStartY.current;
    // 위로 60px 이상 드래그 → expand, 아래로 60px 이상 드래그 → collapse
    if (delta < -60) setSheetY(SNAP_FULL);
    else if (delta > 60) setSheetY(snapPartial);
    else setSheetY(dragStartSheetY.current < (snapPartial + SNAP_FULL) / 2 ? SNAP_FULL : snapPartial);
  };

  useEffect(() => {
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  // ── 공고 카드 ──────────────────────────────────────────────────────────────
  const JobCard = ({ job }) => (
    <div className="flex flex-col gap-[8px] px-[20px] py-[16px] bg-white border-b border-[#e8e8e8]" style={{ cursor: "pointer" }} onClick={() => router.push(`/job-detail?id=${job.id || "albamon-001"}`)}>

      {/* 강조문구 (있을 때만) */}
      {job.highlight && (
        <div className="flex items-center justify-between">
          <div className="px-[8px] py-[4px] rounded-[4px] bg-[#fbf8ff] border border-[rgba(94,43,184,0.5)]">
            <span className="text-[12px] leading-[16px] text-[#5e2bb8] whitespace-nowrap">{job.highlight}</span>
          </div>
          <div className="flex items-center gap-[2px]">
            <span className="text-[12px] leading-[16px] text-[#00a1ef]">{job.postedAt}</span>
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapIcon} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 업체명 + 후기 + 등록시간 + 스크랩 */}
      <div className="flex items-center gap-[4px] w-full">
        {job.isHot && (
          <div className="relative shrink-0 w-[34px] h-[16px]">
            <img alt="HOT" className="absolute inset-0 block max-w-none w-full h-full" src={imgHotBadge} />
          </div>
        )}
        <span className={`text-[14px] font-medium leading-[20px] shrink-0 ${job.isHot ? "text-[#ff501b]" : "text-[#171717]"}`}>
          {job.company}
        </span>
        {job.reviews > 0 && (
          <div className="flex items-center gap-[4px] shrink-0">
            <div className="w-[2px] h-[2px] rounded-full bg-[#b8b8b8]" />
            <div className="flex items-center gap-[2px]">
              <div className="relative w-[12px] h-[12px]">
                <div className="absolute" style={{ inset: "10.42% 10.42% 14.58% 10.42%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgReviewStar} />
                </div>
              </div>
              <span className="text-[12px] leading-[16px] text-[#3a3d5a]">후기</span>
              <span className="text-[12px] leading-[16px] text-[#9e9e9e]">{job.reviews}건</span>
            </div>
          </div>
        )}
        {!job.highlight && (
          <div className="flex flex-1 items-center justify-end gap-[2px] min-w-0">
            <span className="text-[12px] leading-[16px] text-[#00a1ef]">{job.postedAt}</span>
            <div className="relative shrink-0 w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "9.38% 9.37% 13.54% 9.37%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgScrapIcon} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 태그 + 공고 제목 */}
      <div className="flex items-center gap-[4px] w-full">
        {job.isUrgent && (
          <span className="shrink-0 px-[4px] py-[2px] rounded-[4px] bg-[#fa5252] text-[12px] leading-[16px] text-white font-medium">급구</span>
        )}
        {job.isShort && (
          <span className="shrink-0 text-[14px] leading-[20px] text-[#00a1ef]">#단기</span>
        )}
        {job.isZjet && (
          <div className="overflow-clip relative shrink-0 w-[20px] h-[20px]">
            <div className="absolute" style={{ inset: "15.63% 4.17%" }}>
              <img alt="Z" className="absolute inset-0 block max-w-none w-full h-full" src={imgZjet} />
            </div>
          </div>
        )}
        <span className="flex-1 min-w-0 text-[16px] font-semibold leading-[22px] text-[#171717] overflow-hidden text-ellipsis whitespace-nowrap">
          {job.title}
        </span>
      </div>

      {/* 근무기간 · 근무시간 */}
      <div className="flex items-center gap-[4px]">
        <div className="overflow-clip relative shrink-0 w-[16px] h-[16px]">
          <div className="absolute" style={{ inset: "9.38% 8.33% 14.58% 8.33%" }}>
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCalendar} />
          </div>
        </div>
        <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.period}</span>
        <span className="text-[12px] font-bold leading-[16px] text-[#b8b8b8]">·</span>
        <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.workTime}</span>
      </div>

      {/* 근무지 주소 */}
      <div className="flex items-center gap-[4px]">
        <div className="relative shrink-0 w-[16px] h-[16px]">
          <div className="absolute" style={{ inset: "8.33% 12.97% 8.33% 12.96%" }}>
            <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinZ} />
          </div>
        </div>
        <span className="text-[13px] leading-[19px] text-[#6a6a6a]">{job.address}</span>
      </div>

      {/* 급여 · 거리 · 뱃지 */}
      <div className="flex items-center gap-[4px] h-[28px]">
        <span className="text-[14px] font-semibold leading-[20px] text-[#171717] whitespace-nowrap">
          <span style={{ color: job.payTypeColor }}>{job.payType} </span>
          {job.pay}
        </span>
        <div className="w-[2px] h-[2px] rounded-full bg-[#b8b8b8] shrink-0" />
        <span className="text-[12px] leading-[16px] text-[#6a6a6a] whitespace-nowrap">
          내 위치에서 <span className="text-[#ff501b]">{job.distance}</span>
        </span>
        {job.badge === "daily" && (
          <>
            <div className="w-[2px] h-[2px] rounded-full bg-[#b8b8b8] shrink-0" />
            <div className="flex items-center gap-[2px]">
              <div className="relative w-[14px] h-[14px] overflow-clip">
                <div className="absolute" style={{ top: "1px", left: 0, width: "13.25px", height: "11.357px" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDailyPay} />
                </div>
              </div>
              <span className="text-[12px] font-semibold leading-[16px] text-[#e9a70d]">당일지급</span>
            </div>
          </>
        )}
        {job.badge === "zcash" && (
          <>
            <div className="w-[2px] h-[2px] rounded-full bg-[#b8b8b8] shrink-0" />
            <div className="px-[6px] py-0 h-[20px] flex items-center justify-center rounded-full bg-[#fff6f4] border border-[rgba(255,80,27,0.2)]">
              <div className="relative w-[36px] h-[10.286px]">
                <img alt="Z캐시" className="absolute inset-0 block max-w-none w-full h-full" src={imgZcash} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-white max-w-[900px] mx-auto">

      {/* ── 실제 지도 (Leaflet + OpenStreetMap) ─────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <MapLeaflet jobs={MAP_JOBS} />
      </div>

      {/* ── 딤 오버레이 (expanded 시) ─────────────────────────────────────── */}
      {isExpanded && (
        <div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(0,0,0,0.4)" }}
          onClick={() => setSheetY(snapPartial)}
        />
      )}

      {/* ── 상단 검색바 ─────────────────────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 z-20 px-[16px] py-[20px] flex items-center gap-[8px]">
        <div className="flex-1 flex items-center gap-[8px] bg-white rounded-[8px] px-[14px] h-[48px]"
          style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.1)" }}>
          <img src={imgSearchIcon} alt="검색" className="w-[18px] h-[18px] shrink-0" />
          <span className="flex-1 text-[14px] leading-[20px] text-[#c8c8c8]">지역, 지하철, 대학교명 검색</span>
        </div>
        <button className="w-[48px] h-[48px] rounded-[8px] bg-white flex items-center justify-center shrink-0"
          style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.1)" }}>
          <img src={imgMenuIcon} alt="메뉴" className="w-[20px] h-[20px]" />
        </button>
      </div>

      {/* ── 업종/급여 스위치 ─────────────────────────────────────────────────── */}
      {!isExpanded && (
        <div className="absolute z-20 flex flex-col items-center rounded-[8px] bg-white overflow-hidden"
          style={{ right: "16px", top: "88px", width: "48px", boxShadow: "0px 1px 8px rgba(0,0,0,0.1)" }}>
          {/* 업종 */}
          <button className="flex flex-col items-center justify-center w-full h-[54px] gap-[2px]">
            <div className="relative w-[22px] h-[22px]">
              <div className="absolute" style={{ inset: "12.5% 16.67%" }}>
                <img alt="업종" className="absolute inset-0 block max-w-none w-full h-full" src={imgPinIcon} />
              </div>
            </div>
            <span className="text-[13px] font-medium leading-[19px] text-[#171717]">업종</span>
          </button>
          {/* 구분선 */}
          <div className="w-full h-px bg-[#f4f4f4]" />
          {/* 급여 */}
          <button className="flex flex-col items-center justify-center w-full h-[54px] gap-[2px]">
            <div className="overflow-clip relative w-[22px] h-[22px]">
              <div className="absolute" style={{ inset: "12.5%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCoinBase} />
              </div>
              <div className="absolute" style={{ inset: "25%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCoinInner} />
              </div>
            </div>
            <span className="text-[13px] font-medium leading-[19px] text-[#9e9e9e]">급여</span>
          </button>
        </div>
      )}

      {/* ── 바텀 스위치 (지도 FAB 버튼) ─────────────────────────────────────── */}
      {!isExpanded && (
        <div className="absolute z-20 flex items-end justify-between px-[20px]"
          style={{ left: 0, right: 0, bottom: `calc(100dvh - ${sheetY}px + 16px)` }}>
          {/* 좌측: 목록 버튼 */}
          <button className="w-[40px] h-[40px] rounded-full bg-white border border-[#e8e8e8] flex items-center justify-center"
            style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.1)" }}>
            <img src={imgListIcon} alt="목록" className="w-[20px] h-[20px]" />
          </button>
          {/* 우측: 새로고침 + 내위치 */}
          <div className="flex flex-col gap-[6px]">
            <button className="w-[40px] h-[40px] rounded-full bg-white border border-[#e8e8e8] flex items-center justify-center"
              style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.1)" }}>
              <img src={imgRedoBtn} alt="새로고침" className="w-[20px] h-[20px]" />
            </button>
            <button className="w-[40px] h-[40px] rounded-full bg-white border border-[#e8e8e8] flex items-center justify-center"
              style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.1)" }}>
              <img src={imgCrosshairIcon} alt="내위치" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>
      )}

      {/* ── 바텀 시트 ────────────────────────────────────────────────────────── */}
      <div
        ref={sheetRef}
        className="absolute left-0 right-0 z-30 bg-white rounded-t-[16px] flex flex-col"
        style={{
          top: `${sheetY}px`,
          bottom: "60px",
          transition: isDragging ? "none" : "top 0.3s cubic-bezier(0.32,0.72,0,1)",
          boxShadow: "0px -2px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* 핸들바 */}
        <div
          className="flex items-center justify-center pt-[12px] pb-[8px] cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={onHandlePointerDown}
        >
          <div className="w-[36px] h-[4px] rounded-full bg-[#e0e0e0]" />
        </div>

        {/* 필터 칩 영역 (542-41859 피그마 기준) */}
        <div className="flex flex-col gap-[10px] px-[20px] py-[10px] overflow-x-auto no-scrollbar">
          {/* Row 1: 드롭다운 필터 */}
          <div className="flex items-center gap-[6px]">
            {/* 필터 아이콘 버튼 */}
            <button onClick={() => router.push("/map-filter")}
              className="shrink-0 w-[34px] h-[34px] bg-white border border-[#e8e8e8] rounded-full flex items-center justify-center">
              <div className="relative shrink-0 w-[20px] h-[20px]">
                <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
                  <img alt="필터" className="absolute inset-0 block max-w-none w-full h-full" src={imgFilterIcon} />
                </div>
              </div>
            </button>
            {/* 드롭다운 칩 */}
            {["업직종", "근무기간", "근무요일", "근무시간"].map((label) => (
              <button key={label} onClick={() => router.push("/map-filter")}
                className="shrink-0 h-[34px] pl-[12px] pr-[6px] py-[8px] bg-white border border-[#e8e8e8] rounded-[40px] flex items-center">
                <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">{label}</span>
                <div className="overflow-clip relative shrink-0 w-[20px] h-[20px]">
                  <div className="absolute" style={{ inset: "36.46% 23.96% 32.29% 23.96%" }}>
                    <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgArrowDown} />
                  </div>
                </div>
              </button>
            ))}
          </div>
          {/* Row 2: 토글 필터 */}
          <div className="flex items-center gap-[6px]">
            {/* 초보가능 */}
            <button className="shrink-0 h-[34px] pl-[10px] pr-[12px] py-[8px] bg-[#f8f8f8] rounded-[40px] flex items-center gap-[2px]">
              <div className="relative shrink-0 w-[16px] h-[16px]">
                <div className="absolute" style={{ inset: "12.5% 10.42% 8.33% 10.42%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgStarter} />
                </div>
              </div>
              <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">초보가능</span>
            </button>
            {/* 친구와 함께 */}
            <button className="shrink-0 h-[34px] pl-[10px] pr-[12px] py-[8px] bg-[#f8f8f8] rounded-[40px] flex items-center gap-[2px]">
              <div className="overflow-clip relative shrink-0 w-[16px] h-[16px]">
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDynBase} />
                <div className="absolute" style={{ inset: "8.2% 8.2% 8.19% 8.19%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFriendInner} />
                </div>
              </div>
              <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">친구와 함께</span>
            </button>
            {/* 점심제공 */}
            <button className="shrink-0 h-[34px] pl-[10px] pr-[12px] py-[8px] bg-[#f8f8f8] rounded-[40px] flex items-center gap-[2px]">
              <div className="overflow-clip relative shrink-0 w-[16px] h-[16px]">
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDynBase} />
                <div className="absolute" style={{ inset: "11.79% 8.44% 11.78% 8.44%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgLunchInner} />
                </div>
              </div>
              <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">점심제공</span>
            </button>
            {/* 인근지역우대 */}
            <button className="shrink-0 h-[34px] pl-[10px] pr-[12px] py-[8px] bg-[#f8f8f8] rounded-[40px] flex items-center gap-[2px]">
              <div className="relative shrink-0 w-[16px] h-[16px]">
                <div className="absolute" style={{ inset: "16.67% 12.5% 12.5% 12.5%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgHotspotIcon} />
                </div>
              </div>
              <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">인근지역우대</span>
            </button>
            {/* 야간근무 */}
            <button className="shrink-0 h-[34px] pl-[10px] pr-[12px] py-[8px] bg-[#f8f8f8] rounded-[40px] flex items-center gap-[2px]">
              <div className="overflow-clip relative shrink-0 w-[16px] h-[16px]">
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgDynBase} />
                <div className="absolute" style={{ inset: "8.96% 8.9% 8.96% 8.92%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgNightInner} />
                </div>
              </div>
              <span className="text-[13px] font-medium leading-[19px] text-[#6a6a6a] whitespace-nowrap">야간근무</span>
            </button>
          </div>
        </div>

        {/* 정렬 행 */}
        <div className="flex items-center gap-[12px] px-[20px] pt-[16px] pb-[12px] border-b border-[#eee] shrink-0">
          <div className="flex flex-1 min-w-0 gap-px items-start text-[13px] leading-[19px] text-[#9e9e9e] whitespace-nowrap">
            <span>총</span><span className="font-medium">1,000</span><span>건</span>
          </div>
          {["추천순", "거리순", "최신순"].map((sort) => (
            <button key={sort} onClick={() => setSortActive(sort)}
              className="flex items-center gap-[4px] shrink-0">
              <div className="relative w-[4px] h-[4px] shrink-0">
                <img src={sort === sortActive ? imgDotActive : imgDotInactive} alt="" className="absolute inset-0 block max-w-none w-full h-full" />
              </div>
              <span className={`text-[13px] leading-[19px] ${sort === sortActive ? "text-[#171717]" : "text-[#6a6a6a]"}`}>{sort}</span>
            </button>
          ))}
        </div>

        {/* 공고 목록 */}
        <div
          ref={listRef}
          className={`flex-1 ${isExpanded ? "overflow-y-auto" : "overflow-y-hidden"}`}
        >
          {MAP_JOBS.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
          <div className="h-[20px]" />
        </div>
      </div>

      <BottomNav active="map" />

    </div>
  );
}
