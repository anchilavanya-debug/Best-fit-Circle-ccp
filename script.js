(() => {
  "use strict";
  const N = 20;
  const canvas = document.getElementById("gridCanvas");
  const ctx = canvas.getContext("2d");
  const countEl = document.getElementById("pointCount");
  const centreEl = document.getElementById("centreValue");
  const radiusEl = document.getElementById("radiusValue");
  const statusEl = document.getElementById("status");
  const selected = new Set();
  let fittedCircle = null;

  const logicalSize = 700;
  const margin = 38;
  const step = (logicalSize - margin * 2) / (N - 1);
  canvas.width = logicalSize;
  canvas.height = logicalSize;

  function pointFor(row, col) {
    return { x: margin + col * step, y: margin + row * step };
  }

  function draw() {
    ctx.clearRect(0, 0, logicalSize, logicalSize);
    ctx.fillStyle = "#fbfdff";
    ctx.fillRect(0, 0, logicalSize, logicalSize);

    ctx.strokeStyle = "#e8eef4";
    ctx.lineWidth = 1;
    for (let i = 0; i < N; i++) {
      const p = pointFor(i, 0);
      const q = pointFor(0, i);
      ctx.beginPath(); ctx.moveTo(p.x, margin); ctx.lineTo(p.x, logicalSize - margin); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(margin, q.y); ctx.lineTo(logicalSize - margin, q.y); ctx.stroke();
    }

    if (fittedCircle) {
      const c = {
        x: margin + fittedCircle.cx * step,
        y: margin + fittedCircle.cy * step
      };
      ctx.beginPath();
      ctx.arc(c.x, c.y, fittedCircle.r * step, 0, Math.PI * 2);
      ctx.strokeStyle = "#1268c4";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#172b40";
      ctx.fill();
    }

    for (let row = 0; row < N; row++) {
      for (let col = 0; col < N; col++) {
        const p = pointFor(row, col);
        const key = `${col},${row}`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, selected.has(key) ? 6.1 : 4.3, 0, Math.PI * 2);
        ctx.fillStyle = selected.has(key) ? "#1268c4" : "#aab6c3";
        ctx.fill();
      }
    }
    countEl.textContent = selected.size;
  }

  function solve3(matrix, vector) {
    const a = matrix.map((row, i) => [...row, vector[i]]);
    for (let col = 0; col < 3; col++) {
      let pivot = col;
      for (let row = col + 1; row < 3; row++) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-10) return null;
      [a[pivot], a[col]] = [a[col], a[pivot]];
      const divisor = a[col][col];
      for (let j = col; j < 4; j++) a[col][j] /= divisor;
      for (let row = 0; row < 3; row++) {
        if (row === col) continue;
        const factor = a[row][col];
        for (let j = col; j < 4; j++) a[row][j] -= factor * a[col][j];
      }
    }
    return [a[0][3], a[1][3], a[2][3]];
  }

  function initialFit(points) {
    const n = points.length;
    let sx=0, sy=0, sxx=0, syy=0, sxy=0, sxz=0, syz=0, sz=0;
    for (const p of points) {
      const z = p.x*p.x + p.y*p.y;
      sx += p.x; sy += p.y; sxx += p.x*p.x; syy += p.y*p.y;
      sxy += p.x*p.y; sxz += p.x*z; syz += p.y*z; sz += z;
    }
    const matrix = [[sxx,sxy,sx],[sxy,syy,sy],[sx,sy,n]];
    const solution = solve3(matrix, [-sxz,-syz,-sz]);
    if (!solution) return null;
    const [a,b,c] = solution;
    const cx = -a/2, cy = -b/2;
    const r2 = cx*cx + cy*cy - c;
    if (!(r2 > 0) || !Number.isFinite(r2)) return null;
    return { cx, cy, r: Math.sqrt(r2) };
  }

  function refineFit(points, circle) {
    let {cx, cy, r} = circle;
    for (let iteration = 0; iteration < 40; iteration++) {
      let a00=0,a01=0,a02=0,a11=0,a12=0,a22=0,b0=0,b1=0,b2=0;
      for (const p of points) {
        const dx = cx-p.x, dy = cy-p.y;
        const d = Math.hypot(dx,dy);
        if (d < 1e-10) continue;
        const j0=dx/d, j1=dy/d, j2=-1, residual=d-r;
        a00+=j0*j0; a01+=j0*j1; a02+=j0*j2;
        a11+=j1*j1; a12+=j1*j2; a22+=j2*j2;
        b0+=j0*residual; b1+=j1*residual; b2+=j2*residual;
      }
      const delta = solve3(
        [[a00,a01,a02],[a01,a11,a12],[a02,a12,a22]],
        [-b0,-b1,-b2]
      );
      if (!delta) break;
      cx+=delta[0]; cy+=delta[1]; r+=delta[2];
      if (Math.hypot(...delta) < 1e-7) break;
    }
    return {cx,cy,r};
  }

  function fitCircle() {
    const points = [...selected].map(key => {
      const [x,y] = key.split(",").map(Number);
      return {x,y};
    });
    if (points.length < 3) {
      statusEl.textContent = "Please select at least three points before fitting a circle.";
      return;
    }
    const initial = initialFit(points);
    if (!initial) {
      statusEl.textContent = "These points do not define a stable circle. Try selecting points spread around a curve.";
      return;
    }
    const refined = refineFit(points, initial);
    if (!Number.isFinite(refined.r) || refined.r <= 0) {
      statusEl.textContent = "A valid circle could not be calculated for this selection.";
      return;
    }
    fittedCircle = refined;
    centreEl.textContent = `(${refined.cx.toFixed(2)}, ${refined.cy.toFixed(2)})`;
    radiusEl.textContent = `${refined.r.toFixed(2)} grid units`;
    statusEl.textContent = "Best-fit circle calculated from the selected points using least-squares fitting.";
    draw();
  }

  function clearAll() {
    selected.clear();
    fittedCircle = null;
    centreEl.textContent = "—";
    radiusEl.textContent = "—";
    statusEl.textContent = "Grid reset. All 400 points are gray.";
    draw();
  }

  function canvasPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height
    };
  }

  canvas.addEventListener("click", event => {
    const p = canvasPosition(event);
    const col = Math.round((p.x - margin) / step);
    const row = Math.round((p.y - margin) / step);
    if (col < 0 || col >= N || row < 0 || row >= N) return;
    const gridPoint = pointFor(row,col);
    if (Math.hypot(p.x-gridPoint.x,p.y-gridPoint.y) > 15) return;
    const key = `${col},${row}`;
    if (selected.has(key)) selected.delete(key);
    else selected.add(key);
    fittedCircle = null;
    centreEl.textContent = "—";
    radiusEl.textContent = "—";
    statusEl.textContent = selected.has(key) ? "Point selected." : "Point deselected.";
    draw();
  });

  document.getElementById("fitBtn").addEventListener("click", fitCircle);
  document.getElementById("clearBtn").addEventListener("click", clearAll);
  document.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "g") fitCircle();
    if (event.key.toLowerCase() === "c") clearAll();
  });
  draw();
})();
