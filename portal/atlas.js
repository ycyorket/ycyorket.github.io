function atlas() {
  const land = coastlines;
  const pi = Math.PI,
    rad = pi / 180,
    { cos, sin, atan2 } = Math;
  const s = document.querySelector("#atlas"),
    R = 165,
    b = 31 * rad;
  function project(lon, lat) {
    const a = (lon - 61) * rad,
      c = lat * rad;
    return [
      R * cos(c) * sin(a),
      R * (sin(b) * cos(c) * cos(a) - cos(b) * sin(c)),
      cos(b) * cos(c) * cos(a) + sin(b) * sin(c),
    ];
  }
  function polar(a, r) {
    return [r * cos(a), r * sin(a)];
  }
  function xy(p) {
    return p
      .slice(0, 2)
      .map((n) => n.toFixed(2))
      .join(" ");
  }
  function edge([x, y]) {
    return atan2(y, x);
  }
  function shape(points, closed) {
    let d = "",
      last = null,
      visible = false,
      first = null;
    for (let p of points) {
      if (p[2] < 0) {
        visible = false;
        continue;
      }
      if (!visible && last && closed) {
        let a = edge(last),
          delta = ((edge(p) - a + pi * 3) % (2 * pi)) - pi;
        for (let i = 1, n = Math.ceil(Math.abs(delta) * 48); i < n; i++)
          d += "L" + xy(polar(a + (i * delta) / n, R));
      }
      d += (visible || (closed && last) ? "L" : "M") + xy(p);
      last = p;
      visible = true;
      if (!first) first = p;
    }
    if (closed && first) {
      let a = edge(last),
        delta = ((edge(first) - a + pi * 3) % (2 * pi)) - pi;
      for (let i = 1, n = Math.ceil(Math.abs(delta) * 48); i < n; i++)
        d += "L" + xy(polar(a + (i * delta) / n, R));
      d += "Z";
    }
    return d;
  }
  const series = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  function ring(r, attrs = "") {
    return '<circle r="' + r + '" ' + attrs + "/>";
  }
  function star(x, y, size) {
    return (
      '<path transform="translate(' +
      x +
      " " +
      y +
      ") scale(" +
      size / 10 +
      ')" stroke="none" fill="currentColor" d="M0 -12Q1 0 10 0Q1 0 0 12Q-1 0 -10 0Q-1 0 0 -12"/>'
    );
  }
  const grid =
    series(24, (i) => shape(Array.from({ length: 181 }, (_, j) => project(i * 15, j - 90)))) +
    series(11, (i) => shape(Array.from({ length: 361 }, (_, j) => project(j - 119, i * 15 - 75))));
  const map = land
    .map((poly) =>
      shape(
        poly.map((p) => project(...p)),
        true,
      ),
    )
    .join("");
  let art =
    '<defs><pattern id="ink" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="3" height="3" fill="currentColor" opacity=".12"/><path d="M0 0V3" stroke="currentColor" stroke-width="2.3"/></pattern><clipPath id="sphere">' +
    ring(R) +
    "</clipPath></defs>";
  art +=
    '<g fill="none" stroke="currentColor" stroke-width=".7"><path d="M-283 0H283M0 -213V213" stroke-dasharray="2 4" opacity=".38"/>' +
    ring(197, 'stroke-dasharray="1 4" opacity=".6"') +
    ring(180) +
    ring(175) +
    ring(168) +
    series(
      180,
      (i) =>
        '<path transform="rotate(' +
        2 * i +
        ')" d="M0 -175V-' +
        (i % 15 ? (i % 5 ? 178 : 180) : 185) +
        '"/>',
    );
  art +=
    '<g transform="rotate(-19)"><ellipse rx="284" ry="95" stroke-width="1"/><ellipse rx="300" ry="109" stroke-dasharray="3 5" opacity=".55"/><circle cx="-284" r="4" fill="currentColor"/><circle cx="284" r="4" fill="currentColor"/></g>';
  art +=
    ring(R, 'fill="var(--bg)" stroke-width="1.3"') +
    '<g clip-path="url(#sphere)"><path d="' +
    map +
    '" fill="url(#ink)" fill-rule="evenodd" stroke-width=".95"/><path d="' +
    grid +
    '" opacity=".52" stroke-width=".65"/></g>';
  art +=
    '<path d="M-269 65 C-220 174 157 29 263 -127" stroke-width=".95" opacity=".8"/><g transform="translate(-225 -118)">' +
    ring(23) +
    ring(19) +
    series(
      8,
      (i) =>
        '<path transform="rotate(' +
        i * 45 +
        ") scale(" +
        (i % 2 ? 0.5 : 1) +
        ')" d="M0 -33L5 0H-5Z" fill="var(--bg)"/><path transform="rotate(' +
        i * 45 +
        ") scale(" +
        (i % 2 ? 0.5 : 1) +
        ')" d="M0 -33L5 0H0Z" fill="currentColor"/>',
    ) +
    '<text y="-39" text-anchor="middle" font-family="Georgia" font-size="14" fill="currentColor" stroke="none">N</text></g></g>';
  art += [
    [-273, -57, 5],
    [-196, 74, 6],
    [-150, 152, 10],
    [163, -126, 10],
    [247, 48, 5],
    [195, 108, 9],
    [108, 170, 4],
    [-85, -193, 6],
    [228, -152, 4],
    [-120, -157, 3],
  ]
    .map((p) => star(...p))
    .join("");
  let seed = 389;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  art += series(150, () => {
    let x = random() * 560 - 280,
      y = random() * 370 - 185;
    return x * x + y * y < 184 * 184
      ? ""
      : '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="' +
          (0.35 + random()) +
          '" fill="currentColor" opacity=".58"/>';
  });
  // Keep the map and the accessible city list in sync. Coordinates are longitude, latitude.
  s.innerHTML = art;
  const svg = (tag, attrs) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  };
  for (const place of document.querySelectorAll(".places a")) {
    const [lon, lat] = place.dataset.coords.split(",").map(Number);
    const [x, y] = place.dataset.label.split(",").map(Number);
    const [a, c, visible] = project(lon, lat);
    if (visible < 0) continue;
    const k = Math.sign(x);
    const mark = svg("a", { href: place.hash, "aria-label": place.textContent, class: place.className });
    const label = svg("g", { class: "map-label" });
    const text = svg("text", {
      x, y: y + 6, "text-anchor": k < 0 ? "end" : "start",
      "font-weight": 600, fill: "currentColor", stroke: "var(--bg)",
      "stroke-width": 5, "paint-order": "stroke"
    });
    text.textContent = place.textContent;
    const path = "M" + xy([a, c]) + "L" + xy([x - k * 30, y]) + "H" + (x - k * 5);
    label.append(
      svg("path", { d: path, fill: "none", stroke: "var(--bg)", "stroke-width": 3 }),
      svg("path", { d: path, fill: "none", stroke: "currentColor", "stroke-width": 1.25 }),
      text,
      svg("rect", { x: k < 0 ? x - 76 : x - 8, y: y - 20, width: 84, height: 40, fill: "transparent" })
    );
    mark.append(label,
      svg("circle", { cx: a, cy: c, r: 5, fill: "var(--hot)", stroke: "var(--bg)", "stroke-width": 2 }),
      svg("title", {})
    );
    mark.lastChild.textContent = place.textContent;
    s.append(mark);
  }
}
atlas();
