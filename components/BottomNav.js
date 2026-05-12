"use client";
import Link from "next/link";

// ─── off 아이콘 ───────────────────────────────────────────────────────────────
const imgHomeOff      = "https://www.figma.com/api/mcp/asset/08992f93-3a79-4ea4-aefe-9bc8666fa20e";
const imgCommunityOff = "https://www.figma.com/api/mcp/asset/7dc94c7d-3eca-4009-8e03-d4d4181b5d95";
const imgMapOff       = "https://www.figma.com/api/mcp/asset/5f846156-281a-45d1-a010-f9d376fa0f4c";
const imgChatOff      = "https://www.figma.com/api/mcp/asset/67603ccb-ab3b-46ec-9664-9d6ef8fc8bd8";
const imgMyOff        = "https://www.figma.com/api/mcp/asset/090b394e-7823-4943-99cd-d7e247f17c5c";

// ─── on 아이콘 ────────────────────────────────────────────────────────────────
const imgHomeOn       = "https://www.figma.com/api/mcp/asset/3a4fc1b3-dcd5-4d3a-a8b0-bba01180b545";
const imgCommunityOn  = "https://www.figma.com/api/mcp/asset/f3b9c071-1ac6-4de7-9144-267c680904ac";
const imgMapOnDot     = "https://www.figma.com/api/mcp/asset/8446abe0-651f-46ca-b300-6b5c6417fc78";
const imgMapOnIcon    = "https://www.figma.com/api/mcp/asset/408abdaf-929c-4283-b6c8-e2621e58a3ba";
const imgChatOn       = "https://www.figma.com/api/mcp/asset/74879bb3-838e-4f6b-90cb-6157da65c52b";
const imgMyOn         = "https://www.figma.com/api/mcp/asset/6a228d3b-2d1f-4f4d-9f14-bbd5fa57b8af";

/**
 * @param {{ active: "home"|"community"|"map"|"chat"|"my" }} props
 */
export default function BottomNav({ active }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white flex flex-col items-center">
      <div className="w-full h-px bg-[#e6e8ea]" />
      <div className="flex items-start w-full h-[60px]">

        <TabLink href="/home" label="홈" isActive={active === "home"}>
          <div className="relative w-[24px] h-[24px]">
            <div className="absolute" style={{ inset: "18.1%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full"
                src={active === "home" ? imgHomeOn : imgHomeOff} />
            </div>
          </div>
        </TabLink>

        <TabLink href="/community" label="커뮤니티" isActive={active === "community"}>
          <div className="relative w-[24px] h-[24px]">
            <div className="absolute" style={{ inset: "13.54% 9.38%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full"
                src={active === "community" ? imgCommunityOn : imgCommunityOff} />
            </div>
          </div>
        </TabLink>

        <TabLink href="/map" label="지도" isActive={active === "map"}>
          {active === "map" ? (
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ top: "68.13%", right: "13.22%", bottom: "14.59%", left: "14.24%" }}>
                <div className="absolute" style={{ inset: "-16.88% -4.03%" }}>
                  <img className="block max-w-none w-full h-full" src={imgMapOnDot} alt="" />
                </div>
              </div>
              <div className="absolute" style={{ top: "11.66%", right: "22.81%", bottom: "24.62%", left: "23.84%" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMapOnIcon} />
              </div>
            </div>
          ) : (
            <div className="relative w-[24px] h-[24px]">
              <div className="absolute" style={{ left: "11.32%", right: "10.29%", top: "50%", transform: "translateY(-50%)", aspectRatio: "18.81251335144043/18.398235321044922" }}>
                <img alt="" className="absolute inset-0 block max-w-none w-full h-full" src={imgMapOff} />
              </div>
            </div>
          )}
        </TabLink>

        <TabLink href="/chat" label="채팅" isActive={active === "chat"}>
          <div className="relative w-[24px] h-[24px]">
            <div className="absolute" style={{ inset: "13.54%" }}>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full"
                src={active === "chat" ? imgChatOn : imgChatOff} />
            </div>
          </div>
        </TabLink>

        <TabLink href="/my" label="MY" isActive={active === "my"}>
          <div className="overflow-clip relative w-[24px] h-[24px]">
            <div className="absolute" style={
              active === "my"
                ? { top: "14.58%", right: "16.81%", bottom: "10.42%", left: "13.54%" }
                : { top: "14.58%", right: "16.82%", bottom: "14.62%", left: "13.54%" }
            }>
              <img alt="" className="absolute inset-0 block max-w-none w-full h-full"
                src={active === "my" ? imgMyOn : imgMyOff} />
            </div>
          </div>
        </TabLink>

      </div>
      <div style={{ height: "env(safe-area-inset-bottom)" }} />
    </nav>
  );
}

function TabLink({ href, label, isActive, children }) {
  return (
    <Link
      href={href}
      prefetch={true}
      className="flex flex-[1_0_0] flex-col gap-[4px] h-[60px] items-center justify-center min-w-[40px] overflow-clip"
    >
      <div className="flex items-center justify-center shrink-0">
        {children}
      </div>
      <span className="text-[11px] font-semibold leading-[15px] text-[#1a1a1e] whitespace-nowrap">
        {label}
      </span>
    </Link>
  );
}
