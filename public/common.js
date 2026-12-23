// 도트 그림 도구와 밤하늘 배경. 모든 페이지에서 쓴다.

// rows: 문자열 배열, palette: { 문자: 색 }. '.'은 빈칸.
window.pixelSVG = function (rows, palette, className = "") {
  const h = rows.length;
  const w = rows[0].length;
  let rects = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = palette[row[x]];
      if (c) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`;
    }
  });
  return `<svg class="${className}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
};

(function sky() {
  const sky = document.createElement("div");
  sky.className = "sky";
  const n = Math.round((innerWidth * innerHeight) / 9000);
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i");
    s.className = Math.random() < 0.12 ? "star big" : "star";
    // 4px 격자에 맞춘다
    s.style.left = Math.round((Math.random() * innerWidth) / 4) * 4 + "px";
    s.style.top = Math.round((Math.random() * innerHeight * 0.85) / 4) * 4 + "px";
    s.style.animationDelay = (Math.random() * 2.4).toFixed(1) + "s";
    sky.appendChild(s);
  }
  const ground = document.createElement("div");
  ground.className = "ground";
  document.body.prepend(sky, ground);
})();
