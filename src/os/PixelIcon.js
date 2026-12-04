// Hand-drawn pixel icons. Each icon is a grid of characters:
// "#" outline, "w" white, "p" pink, "l" lavender, "m" mint, "y" yellow, "." empty.

const COLORS = {
  "#": "#2e2a4f",
  w: "#ffffff",
  p: "#f4a6c6",
  l: "#b9b4f5",
  m: "#bff3c8",
  y: "#ffd76a",
};

export const ICONS = {
  folder: [
    "............",
    ".#####......",
    "#lllll#####.",
    "#llllllllll#",
    "############",
    "#wwwwwwwwww#",
    "#wllllllllw#",
    "#wllllllllw#",
    "#wllllllllw#",
    "############",
  ],
  heart: [
    "############",
    "#wwwwwwwwww#",
    "#ww##ww##ww#",
    "#w#pp##pp#w#",
    "#w#pppppp#w#",
    "#ww#pppp#ww#",
    "#www#pp#www#",
    "#wwww##wwww#",
    "#####ww#####",
    "....#w#.....",
    "....##......",
  ],
  doc: [
    "..######....",
    "..#wwww##...",
    "..#wwww#w#..",
    "..#wwww####.",
    "..#w####ww#.",
    "..#wwwwwww#.",
    "..#w#####w#.",
    "..#wwwwwww#.",
    "..#w###www#.",
    "..#wwwwwww#.",
    "..#########.",
  ],
  mail: [
    "............",
    "############",
    "##wwwwwwww##",
    "#w##wwww##w#",
    "#www#ww#www#",
    "#wwww##wwww#",
    "#wwwwwwwwww#",
    "#wwwwwwwwww#",
    "############",
  ],
  chart: [
    "############",
    "#wwwwwwwwww#",
    "#wwwwwwwwpw#",
    "#wwwwmwwwpw#",
    "#wwwwmwwwpw#",
    "#wlwwmwwwpw#",
    "#wlwwmwlwpw#",
    "#wlwwmwlwpw#",
    "#wwwwwwwwww#",
    "############",
  ],
  cap: [
    "............",
    ".....##.....",
    "...##ll##...",
    ".##llllll##.",
    "#llllllllll#",
    ".##llllll###",
    "..#######.#y",
    "..#llllll#.y",
    "..########.y",
  ],
  briefcase: [
    "....####....",
    "...#wwww#...",
    "############",
    "#pppppppppp#",
    "#pppppppppp#",
    "#####ww#####",
    "#pppp##pppp#",
    "#pppppppppp#",
    "############",
  ],
  code: [
    "############",
    "#m#m#mmmmmm#",
    "############",
    "#wwwwwwwwww#",
    "#ww#wwww#ww#",
    "#w#ww#ww#w##",
    "##www#wwww##",
    "#w#w#www#w##",
    "#ww#wwww#ww#",
    "#wwwwwwwwww#",
    "############",
  ],
  music: [
    "......####..",
    "....##ppp#..",
    "....#p####..",
    "....#p#.....",
    "....#p#.....",
    "..###p#.....",
    ".#pppp#.....",
    ".#pppp#.....",
    "..####......",
  ],
  lock: [
    "...####.....",
    "..#wwww#....",
    "..#w##w#....",
    "..#w##w#....",
    ".########...",
    ".#yyyyyy#...",
    ".#yyy#yy#...",
    ".#yy###y#...",
    ".#yyyyyy#...",
    ".########...",
  ],
  sparkle: [
    ".....#......",
    "....#m#.....",
    "....#m#.....",
    "..##mmm##...",
    "##mmmmmmm##.",
    "..##mmm##...",
    "....#m#.....",
    "....#m#.....",
    ".....#......",
  ],
  star: [
    ".....##.....",
    "....#yy#....",
    "#####yy#####",
    "#yyyyyyyyyy#",
    ".##yyyyyy##.",
    "..#yyyyyy#..",
    ".#yyy##yyy#.",
    ".##.....##..",
  ],
  bell: [
    ".....##.....",
    "....####....",
    "...#wwww#...",
    "...#wwww#...",
    "..#wwwwww#..",
    "..#wwwwww#..",
    ".#wwwwwwww#.",
    "############",
    ".....##.....",
  ],
  window: [
    "############",
    "#ll#p#m#lll#",
    "############",
    "#wwwwwwwwww#",
    "#w######www#",
    "#wwwwwwwwww#",
    "#w####wwwww#",
    "#wwwwwwwwww#",
    "############",
  ],
};

function PixelIcon({ name, size = 40, className = "" }) {
  const grid = ICONS[name] || ICONS.window;
  const w = Math.max(...grid.map((r) => r.length));
  const h = grid.length;
  const rects = [];
  grid.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (COLORS[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[ch]} />);
    })
  );
  return (
    <svg
      className={`pixel-icon ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={(size * h) / w}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects}
    </svg>
  );
}

export default PixelIcon;
