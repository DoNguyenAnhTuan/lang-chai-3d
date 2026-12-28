const SVG_NS = "http://www.w3.org/2000/svg";

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, String(value));
  }

  return element;
}

export function createFishChart(container) {
  function render(history) {
    container.replaceChildren();

    const width = 340;
    const height = 180;
    const padding = 28;
    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": "Đồ thị số cá theo ngày",
    });

    const axisX = createSvgElement("line", {
      x1: padding,
      y1: height - padding,
      x2: width - padding,
      y2: height - padding,
      stroke: "#31556c",
    });
    const axisY = createSvgElement("line", {
      x1: padding,
      y1: padding,
      x2: padding,
      y2: height - padding,
      stroke: "#31556c",
    });
    svg.append(axisX, axisY);

    const maxDay = Math.max(10, history.at(-1)?.day ?? 0);
    const points = history.map((entry) => {
      const x =
        padding +
        (entry.day / maxDay) * (width - padding * 2);
      const y =
        height -
        padding -
        (entry.fish / 100) * (height - padding * 2);

      return { x, y, ...entry };
    });

    if (points.length > 1) {
      const polyline = createSvgElement("polyline", {
        points: points.map(({ x, y }) => `${x},${y}`).join(" "),
        fill: "none",
        stroke: "#0d78a8",
        "stroke-width": 3,
      });
      svg.append(polyline);
    }

    for (const point of points) {
      const circle = createSvgElement("circle", {
        cx: point.x,
        cy: point.y,
        r: 5,
        fill: "#e46c24",
        "data-day": point.day,
        "data-fish": point.fish,
      });
      svg.append(circle);
    }

    const dayLabel = createSvgElement("text", {
      x: width - padding,
      y: height - 8,
      "text-anchor": "end",
      fill: "#31556c",
      "font-size": 12,
    });
    dayLabel.textContent = "Ngày";
    svg.append(dayLabel);

    container.append(svg);
  }

  return { render };
}
