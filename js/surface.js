// 장식용 곡면. 같은 수식을 크기 변경 시에만 다시 그린다.
const surface = document.querySelector(".hero-art");
const ctx = surface.getContext("2d");

function drawSurface() {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  surface.width = Math.round(surface.clientWidth * scale);
  surface.height = Math.round(surface.clientHeight * scale);
  ctx.setTransform(surface.width / 800, 0, 0, surface.height / 600, 0, 0);

  function line(x, y, u, v, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  }
  function dot(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // 보조 격자와 십자 눈금
  for (let x = 60; x < 800; x += 64) {
    line(x, 0, x, 600, "#2a6f8a1c");
    for (let y = 44; y < 600; y += 64) {
      if (x === 60) line(0, y, 800, y, "#2a6f8a1c");
      if (x % 128 === 60 && y % 128 === 44) {
        line(x - 3, y, x + 3, y, "#2a7fa055");
        line(x, y - 3, x, y + 3, "#2a7fa055");
      }
    }
  }

  // x는 가로 위치, z는 화면 안쪽에서 앞쪽으로 향하는 깊이
  function height(x, z) {
    const ridge = (a, b) => Math.exp(-a * a - b * b);
    return 226 * ridge((x - 475 + z * 115) / 126, (z - .32) / .32)
         + 102 * ridge((x - 200 - z * 130) / 94, (z - .38) / .22)
         + 156 * ridge((x - 760 + z * 230) / 116, (z - .82) / .33)
         + 32 * Math.sin(x / 54 - z * 6) + 22 * Math.sin(x / 100 + z * 9);
  }
  const yAt = (x, z) => 305 + z * 205 - height(x, z);
  const palette = ctx.createLinearGradient(130, 200, 630, 480);
  palette.addColorStop(0, "#1c7fd0");
  palette.addColorStop(.39, "#10b0a2");
  palette.addColorStop(.7, "#1a92d8");
  palette.addColorStop(1, "#4a63e0");

  for (let row = 0; row <= 90; row++) {
    const z = row / 90;
    const points = [];
    for (let col = -34; col < 195; col++) {
      const x = col * (4.3 + 2 * z) + 96 * z;
      if (x < 0 || x > 810) continue;
      points.push([x, yAt(x, z)]);
    }
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.strokeStyle = palette;
    ctx.globalAlpha = .1 + .1 * z;
    ctx.lineWidth = .7;
    ctx.stroke();
    for (const [x, y] of points) {
      const crest = (305 + z * 205 - y) / 220;
      ctx.globalAlpha = Math.min(1, .25 + .32 * z + .68 * crest);
      dot(x, y, .83 + z * .55 + crest * .34, palette);
    }
  }
  ctx.globalAlpha = .32;
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = "blur(" + Math.round(6 * scale) + "px)";
  ctx.drawImage(surface, 0, 0, 800, 600);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.lineWidth = 1;
  // 곡면 위 기준점
  for (const [x,z,offset] of [[248,.39,59],[463,.31,50],[581,.76,120]]) {
    const y = yAt(x,z);
    ctx.setLineDash([3,4]);
    line(x, y - offset, x, y + 110, "#3f8fa0a0");
    ctx.setLineDash([]);
    dot(x, y - offset, 2, "#0e9c8f");
    if (surface.clientWidth > 510) {
      ctx.fillStyle = "#5b7480";
      ctx.font = "13px Consolas, monospace";
      ctx.fillText("(" + (x / 800).toFixed(2) + ", " + z.toFixed(2) + ")", x + 8, y - offset + 4);
    }
    ctx.shadowBlur = 14 * scale;
    ctx.shadowColor = "#2fd8c8";
    dot(x, y, 5, "#ffffff");
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#0e9c8f";
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, 2 * Math.PI);
    ctx.stroke();
  }
}
if (ctx) new ResizeObserver(drawSurface).observe(surface);
