"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ── 헤더 아이콘 ───────────────────────────────────────────────────────────────
const imgHeaderClose  = "https://www.figma.com/api/mcp/asset/5ef39e49-ef8a-4b11-b824-d2a2c75e8d7a"; // system-close 24px
const imgHeaderSearch = "https://www.figma.com/api/mcp/asset/f36b59ad-746e-4d9a-a060-93c3faaff868"; // system-search 24px
const imgHeaderMy     = "https://www.figma.com/api/mcp/asset/4d7fd2ac-2795-4a26-a4d3-e725714cf41b"; // system-my 24px

// ── 카테고리 탭 아이콘 ────────────────────────────────────────────────────────
const imgTabFun        = "https://www.figma.com/api/mcp/asset/236f9643-c89b-4b76-91c5-aa71e40b7239"; // 자유
const imgTabDelivery   = "https://www.figma.com/api/mcp/asset/778e7c86-56f6-4e68-aab4-918f5c0a62f3"; // 물류
const imgTabShop       = "https://www.figma.com/api/mcp/asset/39ddf608-6381-404c-8f57-19c70f0cbff0"; // 편의점
const imgTabCoffee     = "https://www.figma.com/api/mcp/asset/8dc426b5-ae92-4148-82ee-2eec2852682b"; // 카페
const imgTabCallCenter = "https://www.figma.com/api/mcp/asset/1607672e-c928-46af-a305-d3cccd3993f6"; // 콜센터

// ── 인기글 카드 아이콘 ────────────────────────────────────────────────────────
const imgFire          = "https://www.figma.com/api/mcp/asset/e2260721-f3b0-4183-84f7-8136d446f34b"; // 불꽃 이모지
const imgHeartFilled   = "https://www.figma.com/api/mcp/asset/5c8e37e2-e280-4f9d-85fd-4261cfdda51f"; // heart_on (인기글)
const imgCommentHot    = "https://www.figma.com/api/mcp/asset/74144a42-8d87-4df4-953f-404ef14dfb2a"; // comment_filled (인기글)

// ── 리스트 아이콘 ─────────────────────────────────────────────────────────────
const imgNewBadge     = "https://www.figma.com/api/mcp/asset/683a185b-08f5-40c7-98ea-79f75a152137"; // system_new 18px
const imgKebab        = "https://www.figma.com/api/mcp/asset/8625feae-0e05-4c74-a1d2-9a469fd6e5eb"; // system_kebab 20px
const imgHeartList    = "https://www.figma.com/api/mcp/asset/bb58ff4e-bc8e-45bd-a650-d1029cf0f023"; // heart_on (리스트 버튼)
const imgCommentList  = "https://www.figma.com/api/mcp/asset/b65ef412-0218-4552-8556-bce96e2093c5"; // comment_filled (리스트 버튼)


// ── 데이터 ────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "all",        label: "전체",  type: "all" },
  { id: "free",       label: "자유",  type: "fun" },
  { id: "delivery",   label: "물류",  type: "delivery" },
  { id: "mart",       label: "편의점", type: "shop" },
  { id: "cafe",       label: "카페",  type: "coffee" },
  { id: "callcenter", label: "콜센터", type: "callcenter" },
];

const HOT_POSTS = [
  {
    id: 1,
    text: "전 직장 9개월 다니다가 퇴사했고 퇴사한지 3개월정도 되었습니다. 슬슬 돈 떨어져서 실업급여를 타볼까 하다가 세줄까지 노출해보자아앙...",
    likes: 305, comments: 192,
  },
  {
    id: 2,
    text: "오늘 처음 알바 면접 갔는데 사장님이 너무 친절하셔서 감동받았어요. 합격 발표는 내일인데 제발 붙었으면 좋겠습니다. 다들 응원해주세요!",
    likes: 248, comments: 87,
  },
];

const POSTS = [
  {
    id: 1, name: "김알바", category: "물류", time: "방금 전", isNew: true,
    title: "오늘 쿠팡 물류 알바 첫 출근했는데 진짜 힘드네요",
    content: "전 직장 9개월 다니다가 퇴사했고 퇴사한지 3개월정도 되었습니다. 슬슬 돈 떨어져서 실업급여를 타야해서어...",
    likes: 999, comments: 999, avatarColor: "#FF6D12",
  },
  {
    id: 2, name: "이알바", category: "자유", time: "5분 전", isNew: true,
    title: "알바비 입금 안 되면 어떻게 해야 하나요?",
    content: "사장님이 이번 달 알바비를 아직도 안 보내줬어요. 연락하면 내일 준다고만 하는데 벌써 3일째입니다.",
    likes: 89, comments: 31, avatarColor: "#5C6BC0",
  },
  {
    id: 3, name: "박알바", category: "카페", time: "1시간 전", isNew: false,
    title: "카페 알바생이 알아야 할 꿀팁 모음 (1년 6개월 경험)",
    content: "바쁜 시간대 효율적으로 일하는 방법이에요. 오픈 준비부터 마감까지 노하우 다 알려드립니다.",
    likes: 156, comments: 74, avatarColor: "#26A69A",
  },
  {
    id: 4, name: "최알바", category: "편의점", time: "2시간 전", isNew: false,
    title: "편의점 야간 알바 솔직 후기 (새벽 2시~6시)",
    content: "한 달째 편의점 야간 알바 중입니다. 장단점 솔직하게 얘기해 볼게요. 생각보다 힘든 점이 있어요.",
    likes: 203, comments: 95, avatarColor: "#EF5350",
  },
  {
    id: 5, name: "정알바", category: "콜센터", time: "3시간 전", isNew: false,
    title: "콜센터 알바 시작했는데 진짜 멘탈 나가겠어요",
    content: "욕하는 고객, 매달 달라지는 스크립트... 그래도 시급이 높아서 버티는 중입니다. 다들 어떻게 견디세요?",
    likes: 178, comments: 62, avatarColor: "#7E57C2",
  },
  {
    id: 6, name: "한알바", category: "자유", time: "4시간 전", isNew: false,
    title: "알바 면접에서 자주 나오는 질문 정리해봤어요",
    content: "20번 넘게 면접 다니면서 정리한 자주 나오는 질문들입니다. 미리 준비해두면 도움 됩니다.",
    likes: 412, comments: 128, avatarColor: "#FF7043",
  },
  {
    id: 7, name: "강알바", category: "물류", time: "5시간 전", isNew: false,
    title: "물류 알바 단기 vs 장기, 뭐가 더 나을까요?",
    content: "단기는 자유롭지만 단가가 낮고, 장기는 안정적이지만 계속 다녀야 하는 부담이 있어요.",
    likes: 67, comments: 23, avatarColor: "#42A5F5",
  },
  {
    id: 8, name: "윤알바", category: "자유", time: "어제", isNew: false,
    title: "최저임금 내년에 얼마 올라요?",
    content: "내년 최저시급이 확정됐는데 생각보다 많이 안 올랐네요. 다들 어떻게 생각하세요?",
    likes: 534, comments: 201, avatarColor: "#66BB6A",
  },
];

// ── 탭 아이콘 컴포넌트 ────────────────────────────────────────────────────────
function CategoryTabIcon({ type }) {
  if (type === "all") {
    return (
      <div className="relative shrink-0 w-[32px] h-[32px]">
        <div className="absolute" style={{ inset: "19.44%" }}>
          <div className="absolute bg-[#c8c8c8]" style={{ inset: "0 54.17% 54.17% 0" }} />
          <div className="absolute bg-[#ff6000]" style={{ inset: "0 0 54.17% 54.17%" }} />
          <div className="absolute bg-[#ff6000]" style={{ inset: "54.17% 54.17% 0 0" }} />
          <div className="absolute bg-[#c8c8c8]" style={{ inset: "54.17% 0 0 54.17%" }} />
        </div>
      </div>
    );
  }
  const src = {
    fun:        imgTabFun,
    delivery:   imgTabDelivery,
    shop:       imgTabShop,
    coffee:     imgTabCoffee,
    callcenter: imgTabCallCenter,
  }[type];
  const inset = {
    fun:        "12.5%",
    delivery:   "20.83% 12.5% 16.67% 12.5%",
    shop:       "16.67% 12.5% 12.5% 12.5%",
    coffee:     "16.67% 8.33% 12.5% 16.67%",
    callcenter: "22.92% 12.5% 16.67% 12.5%",
  }[type];
  return (
    <div className="relative shrink-0 w-[32px] h-[32px] overflow-clip">
      <div className="absolute" style={{ inset }}>
        <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={src} />
      </div>
    </div>
  );
}

// ── 게시글 하트/댓글 버튼 ────────────────────────────────────────────────────
function LikeBtn({ count }) {
  return (
    <div className="flex items-center gap-[2px] h-[28px] pl-[8px] pr-[10px] rounded-full shrink-0"
      style={{ background: "#fff1ed", border: "1px solid #ffddd2" }}>
      <div className="relative w-[14px] h-[14px] shrink-0">
        <div className="absolute" style={{ inset: "0 -4.17% 0 0" }}>
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgHeartList} />
        </div>
      </div>
      <span className="text-[13px] font-semibold text-[#ff501b] whitespace-nowrap">{count}</span>
    </div>
  );
}
function CommentBtn({ count }) {
  return (
    <div className="flex items-center gap-[2px] h-[28px] pl-[8px] pr-[10px] rounded-full bg-[#f7f7f7] shrink-0">
      <div className="relative w-[14px] h-[14px] shrink-0 overflow-clip">
        <div className="absolute" style={{ inset: "12.5% 8.33%" }}>
          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCommentList} />
        </div>
      </div>
      <span className="text-[13px] font-semibold text-[#9e9e9e] whitespace-nowrap">{count}</span>
    </div>
  );
}

// ── 게시글 카드 ───────────────────────────────────────────────────────────────
function PostItem({ post }) {
  return (
    <>
      <div className="h-px w-full bg-[#f4f4f4]" />
      <div className="flex flex-col gap-[12px] py-[20px] px-[20px] w-full">
        {/* 작성자 정보 */}
        <div className="flex items-center gap-[8px] w-full">
          {/* 아바타 */}
          <div className="shrink-0 w-[40px] h-[40px] rounded-full flex items-center justify-center overflow-clip"
            style={{ background: post.avatarColor }}>
            <span className="text-white text-[14px] font-bold">{post.name[0]}</span>
          </div>
          {/* 이름 + 카테고리 + 시간 */}
          <div className="flex flex-col items-start justify-center flex-1 min-w-0">
            <span className="text-[14px] font-semibold text-[#222] leading-[22px]">{post.name}</span>
            <div className="flex items-center gap-[4px]">
              <span className="text-[12px] text-[#6a6a6a] leading-[18px]">{post.category}</span>
              <div className="w-[3px] h-[3px] rounded-full bg-[#d4d4d4] shrink-0" />
              <span className="text-[12px] text-[#9e9e9e] leading-[18px]">{post.time}</span>
              {post.isNew && (
                <div className="relative shrink-0 w-[18px] h-[18px]">
                  <img alt="NEW" className="absolute inset-0 block w-full h-full" src={imgNewBadge} />
                </div>
              )}
            </div>
          </div>
          {/* 케밥 메뉴 */}
          <div className="relative shrink-0 w-[20px] h-[20px] overflow-clip">
            <div className="absolute" style={{ inset: "18.75% 43.75%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgKebab} />
            </div>
          </div>
        </div>
        {/* 본문 */}
        <div className="flex flex-col gap-[2px]">
          <p className="text-[15px] text-[#222] leading-[22px]"
            style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {post.title}
          </p>
          <p className="text-[14px] text-[#9e9e9e] leading-[22px]">더보기</p>
        </div>
        {/* 반응 버튼 */}
        <div className="flex items-center gap-[6px]">
          <LikeBtn count={post.likes} />
          <CommentBtn count={post.comments} />
        </div>
      </div>
    </>
  );
}

// ── 메인 페이지 ───────────────────────────────────────────────────────────────
export default function CommunityPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="bg-white min-h-screen max-w-[900px] mx-auto" style={{ paddingBottom: "calc(56px + env(safe-area-inset-bottom))" }}>

      {/* ── GNB 헤더 ── */}
      <div className="bg-white flex items-center justify-between px-[12px] py-[8px] h-[56px] sticky top-0 z-10"
        style={{ borderBottom: "1px solid #f4f4f4" }}>
        <div className="flex items-center gap-[8px]">
          <button className="flex items-center justify-center w-[40px] h-[40px]" onClick={() => router.push('/home')}>
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ inset: "13.54% 14.47% 15.39% 14.47%" }}>
                <img alt="닫기" className="absolute inset-0 block max-w-none w-full h-full" src={imgHeaderClose} />
              </div>
            </div>
          </button>
          <span className="text-[16px] font-bold text-[#222] leading-[24px]">커뮤니티</span>
        </div>
        <div className="flex items-center">
          <button className="flex items-center justify-center w-[40px] h-[40px]">
            <div className="relative w-[24px] h-[24px] overflow-clip">
              <div className="absolute" style={{ inset: "12.5% 13.75% 13.75% 12.5%" }}>
                <img alt="검색" className="absolute inset-0 block max-w-none w-full h-full" src={imgHeaderSearch} />
              </div>
            </div>
          </button>
          <button className="flex items-center justify-center w-[40px] h-[40px]">
            <div className="relative w-[24px] h-[24px] overflow-clip">
              <div className="absolute" style={{ inset: "4.17% 0" }}>
                <div className="absolute" style={{ inset: "4.55% 9.02% 7.95% 8.33%" }}>
                  <img alt="MY" className="absolute inset-0 block max-w-none w-full h-full" src={imgHeaderMy} />
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* ── 카테고리 탭 ── */}
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-[16px] items-start px-[20px] pt-[16px] pb-[20px]" style={{ minWidth: "max-content" }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className="flex flex-col gap-[4px] items-center shrink-0">
                <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center"
                  style={isActive
                    ? { background: "white", border: "1px solid #ff6d12", boxShadow: "0px 4px 6px rgba(0,0,0,0.06)" }
                    : { background: "#f7f7f7" }}>
                  <CategoryTabIcon type={cat.type} />
                </div>
                <span className={`text-[14px] leading-[22px] whitespace-nowrap ${
                  isActive ? "font-bold text-[#ff6d12]" : "font-normal text-[#6a6a6a]"
                }`}>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 실시간 인기글 카드 ── */}
      <div className="px-[20px] pb-[24px]">
        <div className="relative rounded-[16px] overflow-hidden"
          style={{ boxShadow: "0px 4px 10px rgba(0,0,0,0.1)", border: "1px solid #ffddd2" }}>
          <div className="bg-white px-[16px] pt-[20px] pb-[16px] flex flex-col gap-[8px]">
            {/* 타이틀 */}
            <div className="flex items-center h-[24px] gap-0">
              <span className="text-[16px] font-bold text-[#222] leading-[24px]">실시간</span>
              <div className="relative w-[24px] h-[24px] shrink-0">
                <div className="absolute" style={{ inset: "12.5% 16.67%" }}>
                  <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgFire} />
                </div>
              </div>
              <span className="text-[16px] font-bold text-[#222] leading-[24px]">인기글</span>
            </div>
            {/* 가로 스크롤 카드 */}
            <div className="flex gap-[6px] overflow-x-auto no-scrollbar">
              {HOT_POSTS.map((post) => (
                <div key={post.id} className="shrink-0 w-[288px] h-[126px] rounded-[16px] bg-[#f7f7f7] p-[16px] flex flex-col gap-[8px]">
                  <p className="text-[14px] text-[#222] leading-[22px] flex-1 overflow-hidden"
                    style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" }}>
                    {post.text}
                  </p>
                  <div className="flex items-center gap-[8px]">
                    <div className="flex items-center gap-[2px]">
                      <div className="relative w-[14px] h-[14px] shrink-0">
                        <div className="absolute" style={{ inset: "0 -4.17% 0 0" }}>
                          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgHeartFilled} />
                        </div>
                      </div>
                      <span className="text-[13px] font-semibold text-[#9e9e9e]">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-[2px]">
                      <div className="relative w-[14px] h-[14px] shrink-0 overflow-clip">
                        <div className="absolute" style={{ inset: "12.5% 8.33%" }}>
                          <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgCommentHot} />
                        </div>
                      </div>
                      <span className="text-[13px] font-semibold text-[#9e9e9e]">{post.comments}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 게시글 목록 ── */}
      <div className="flex flex-col">
        {POSTS.map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
        <div className="h-px w-full bg-[#f4f4f4]" />
      </div>

    </div>
  );
}
