import Svg, { Circle, Path, Rect } from "react-native-svg";

import { colors } from "@/theme";

export type IconName =
  | "home" | "papers" | "book" | "download" | "user" | "bell" | "menu" | "search" | "arrowUpRight"
  | "chevronLeft" | "chevronRight" | "chevronsRight" | "clock" | "check" | "share" | "trash" | "filter"
  | "globe" | "sparkle" | "layers" | "logout" | "close" | "cloudOff" | "external" | "folder" | "eye"
  | "mail" | "lock" | "shield" | "info" | "star" | "calendar" | "flask" | "calculator" | "leaf" | "pen" | "trophy"
  | "palette" | "chart" | "cpu" | "heart" | "compass" | "briefcase" | "grad" | "chevronDown" | "grid" | "list"
  | "crown" | "flame" | "trendUp";

interface Props { name: IconName; size?: number; color?: string; strokeWidth?: number; filled?: boolean }

/** Thin line icon set drawn for Luma, so every glyph shares one stroke weight. */
export function Icon({ name, size = 22, color = colors.ink, strokeWidth = 1.8, filled = false }: Props) {
  const stroke = { stroke: color, strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const fill = filled ? color : "none";
  const body = (() => {
    switch (name) {
      case "crown":
        return <Path {...stroke} fill={fill} d="M4 8.5 8 12l4-6.5L16 12l4-3.5-1.6 9.5H5.6zM5.8 20.5h12.4" />;
      case "flame":
        return <Path {...stroke} fill={fill} d="M12 21c-3.9 0-6.5-2.6-6.5-6.1 0-3.2 2.3-5 3.6-7.4.4 1.6 1.2 2.6 2.2 3.2C11.6 7.3 13 5 15.2 3c.2 3 3.3 5.6 3.3 10.4 0 4.6-2.8 7.6-6.5 7.6Z" />;
      case "trendUp":
        return <Path {...stroke} d="M3.5 17 9.5 11l4 4 7-7.5M15 7.5h5.5V13" />;
      case "home":
        return <Path {...stroke} fill={fill} d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5h-6v5.5H5.5A1.5 1.5 0 0 1 4 19z" />;
      case "papers":
        return <>
          <Path {...stroke} fill={fill} d="M7 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z" />
          <Path {...stroke} stroke={filled ? "#fff" : color} d="M13.5 3.5V8h4.5M9 12.5h6M9 16h4" />
        </>;
      case "book":
        return <>
          <Path {...stroke} fill={fill} d="M4.5 5.5c2.5-1.2 5-1.2 7.5 0v14c-2.5-1.2-5-1.2-7.5 0z" />
          <Path {...stroke} fill={fill} d="M12 5.5c2.5-1.2 5-1.2 7.5 0v14c-2.5-1.2-5-1.2-7.5 0z" />
        </>;
      case "download":
        return <Path {...stroke} d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />;
      case "user":
        return <>
          <Circle {...stroke} fill={fill} cx={12} cy={8.5} r={3.8} />
          <Path {...stroke} fill={fill} d="M4.8 20c.9-3.6 3.7-5.5 7.2-5.5s6.3 1.9 7.2 5.5" />
        </>;
      case "bell":
        return <Path {...stroke} d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2H5zM10 20.5a2.2 2.2 0 0 0 4 0" />;
      case "grid":
        return <><Rect {...stroke} x={4.5} y={4.5} width={6} height={6} rx={1.6} /><Rect {...stroke} x={13.5} y={4.5} width={6} height={6} rx={1.6} /><Rect {...stroke} x={4.5} y={13.5} width={6} height={6} rx={1.6} /><Rect {...stroke} x={13.5} y={13.5} width={6} height={6} rx={1.6} /></>;
      case "list":
        return <Path {...stroke} d="M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01" />;
      case "menu":
        return <Path {...stroke} d="M5 7.5h14M5 12h14M5 16.5h14" />;
      case "search":
        return <><Circle {...stroke} cx={11} cy={11} r={6} /><Path {...stroke} d="m15.5 15.5 4 4" /></>;
      case "arrowUpRight":
        return <Path {...stroke} d="M7.5 16.5 16.5 7.5M9 7.5h7.5V15" />;
      case "chevronLeft":
        return <Path {...stroke} d="M14.5 6 8.5 12l6 6" />;
      case "chevronRight":
        return <Path {...stroke} d="m9.5 6 6 6-6 6" />;
      case "chevronsRight":
        return <Path {...stroke} d="m6.5 7 5 5-5 5M12.5 7l5 5-5 5" />;
      case "clock":
        return <><Circle {...stroke} cx={12} cy={12} r={8} /><Path {...stroke} d="M12 8v4.2l2.8 1.8" /></>;
      case "check":
        return <Path {...stroke} d="m5.5 12.5 4 4 9-9" />;
      case "share":
        return <Path {...stroke} d="M12 15V4m0 0L8 8m4-4 4 4M6.5 12H6a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 18 12h-.5" />;
      case "trash":
        return <Path {...stroke} d="M5 7h14M10 4h4M7 7l.8 11.6A1.5 1.5 0 0 0 9.3 20h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7M10.5 11v5M13.5 11v5" />;
      case "filter":
        return <Path {...stroke} d="M4.5 6.5h15M7.5 12h9M10.5 17.5h3" />;
      case "globe":
        return <><Circle {...stroke} cx={12} cy={12} r={8} /><Path {...stroke} d="M4 12h16M12 4c2.3 2.3 3.3 5 3.3 8s-1 5.7-3.3 8c-2.3-2.3-3.3-5-3.3-8s1-5.7 3.3-8Z" /></>;
      case "sparkle":
        return <Path {...stroke} fill={fill} d="M12 3.5c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7ZM18.5 16.5c.2 1.4.8 2 2.2 2.2-1.4.2-2 .8-2.2 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2Z" />;
      case "layers":
        return <Path {...stroke} fill={fill} d="m12 4 8 4.2-8 4.3-8-4.3zM4 12.3l8 4.2 8-4.2M4 16.3l8 4.2 8-4.2" />;
      case "logout":
        return <Path {...stroke} d="M14 4.5H7A1.5 1.5 0 0 0 5.5 6v12A1.5 1.5 0 0 0 7 19.5h7M10.5 12H20m0 0-3.5-3.5M20 12l-3.5 3.5" />;
      case "close":
        return <Path {...stroke} d="m6.5 6.5 11 11m0-11-11 11" />;
      case "cloudOff":
        return <Path {...stroke} d="M8 18.5H6.8a4 4 0 0 1-.6-7.9A6 6 0 0 1 12 6.5M15.2 7.4A6 6 0 0 1 17.8 11a3.8 3.8 0 0 1-.3 7.5H12M4 4l16 16" />;
      case "external":
        return <Path {...stroke} d="M13.5 4.5h6v6M19.5 4.5 11 13M17.5 14v4A1.5 1.5 0 0 1 16 19.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4" />;
      case "folder":
        return <Path {...stroke} fill={fill} d="M4 7.5A1.5 1.5 0 0 1 5.5 6h4l2 2h7A1.5 1.5 0 0 1 20 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" />;
      case "eye":
        return <><Path {...stroke} d="M3.5 12S6.5 6 12 6s8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6Z" /><Circle {...stroke} cx={12} cy={12} r={2.5} /></>;
      case "mail":
        return <><Rect {...stroke} x={4} y={6} width={16} height={12} rx={2} /><Path {...stroke} d="m4.5 7 7.5 6 7.5-6" /></>;
      case "lock":
        return <><Rect {...stroke} x={5.5} y={10.5} width={13} height={9.5} rx={2} /><Path {...stroke} d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>;
      case "shield":
        return <Path {...stroke} d="M12 4 5.5 6.5V12c0 4 2.8 6.8 6.5 8 3.7-1.2 6.5-4 6.5-8V6.5zM9.2 12.2l2 2 3.8-4" />;
      case "info":
        return <><Circle {...stroke} cx={12} cy={12} r={8} /><Path {...stroke} d="M12 11v5M12 8h.01" /></>;
      case "star":
        return <Path {...stroke} fill={fill} d="m12 4.5 2.3 4.7 5.2.7-3.8 3.6.9 5.1L12 16.2l-4.6 2.4.9-5.1-3.8-3.6 5.2-.7z" />;
      case "calendar":
        return <><Rect {...stroke} x={4.5} y={5.5} width={15} height={14} rx={2} /><Path {...stroke} d="M4.5 10h15M8.5 3.5v4M15.5 3.5v4" /></>;
      case "flask":
        return <Path {...stroke} fill={fill} d="M9.5 3.5h5M10.5 3.5v5.2L5.4 17.6A2 2 0 0 0 7.1 20.5h9.8a2 2 0 0 0 1.7-2.9l-5.1-8.9V3.5M7.8 14h8.4" />;
      case "calculator":
        return <><Rect {...stroke} fill={fill} x={5.5} y={3.5} width={13} height={17} rx={2.5} /><Path {...stroke} stroke={filled ? "#fff" : color} d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" /></>;
      case "leaf":
        return <Path {...stroke} fill={fill} d="M5 19c0-8 5-13.5 14.5-14.5C19 14 13.5 19 5.5 19M5 19l7-7" />;
      case "pen":
        return <Path {...stroke} fill={fill} d="M15.5 5 19 8.5 9 18.5l-4.5 1 1-4.5zM13.5 7l3.5 3.5" />;
      case "trophy":
        return <Path {...stroke} fill={fill} d="M8 4.5h8V10a4 4 0 0 1-8 0zM8 6.5H5.5a2.5 2.5 0 0 0 2.6 3.4M16 6.5h2.5a2.5 2.5 0 0 1-2.6 3.4M12 14v3M8.5 20h7M9.5 20l.5-3h4l.5 3" />;
      case "palette":
        return <><Path {...stroke} fill={fill} d="M12 4a8 8 0 1 0 0 16c1.3 0 1.8-.9 1.4-1.9-.5-1.2.3-2.3 1.6-2.3H17a3 3 0 0 0 3-3c0-4.9-3.6-8.8-8-8.8Z" /><Path {...stroke} stroke={filled ? "#fff" : color} d="M8 11h.01M10.5 7.8h.01M14.5 8h.01" /></>;
      case "chart":
        return <Path {...stroke} d="M4.5 19.5h15M7.5 16v-4M12 16V8M16.5 16v-6.5" />;
      case "cpu":
        return <><Rect {...stroke} fill={fill} x={6.5} y={6.5} width={11} height={11} rx={2} /><Path {...stroke} d="M10 3.5v3M14 3.5v3M10 17.5v3M14 17.5v3M3.5 10h3M3.5 14h3M17.5 10h3M17.5 14h3" /></>;
      case "heart":
        return <Path {...stroke} fill={fill} d="M12 19.5s-7.5-4.4-7.5-9.7A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6c0 5.3-7.5 9.7-7.5 9.7Z" />;
      case "compass":
        return <><Circle {...stroke} cx={12} cy={12} r={8} /><Path {...stroke} fill={fill} d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6z" /></>;
      case "briefcase":
        return <><Rect {...stroke} fill={fill} x={4} y={7.5} width={16} height={11.5} rx={2} /><Path {...stroke} d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M4 12.5h16" /></>;
      case "grad":
        return <Path {...stroke} fill={fill} d="M12 5 2.5 9.5 12 14l9.5-4.5zM6.5 11.5v4c1.6 1.6 3.4 2.4 5.5 2.4s3.9-.8 5.5-2.4v-4M21.5 9.5v5" />;
      case "chevronDown":
        return <Path {...stroke} d="m6 9.5 6 6 6-6" />;
    }
  })();
  return <Svg width={size} height={size} viewBox="0 0 24 24">{body}</Svg>;
}
