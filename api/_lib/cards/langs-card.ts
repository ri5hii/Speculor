import { langPercentObj } from "../langUtils";
import { escapeXML } from "../utils";

interface langCardOptions {
  hide: string[];
  hideTitle: boolean;
  hideBorder: boolean;
  borderRadius: number;
  username: string;
}

export function topLangsCard(langPercents: langPercentObj[], options: langCardOptions): string {
  const {
    hideTitle = false,
    hideBorder = false,
    borderRadius = 4.5,
    username
  } = options;

  let currentX = 0;
  const totalBarWidth = 250;

  const progressBars = langPercents.map((lang) => {
    const width = (lang.percentage / 100) * totalBarWidth;
    const x = currentX;
    currentX += width;

    return `<rect mask="url(#rect-mask)" data-testid="lang-progress" x="${x}" y="0" width="${width}" height="8" fill="${lang.color}"/>`;
  }).join("");

  const leftCol = langPercents.slice(0, 3);
  const rightCol = langPercents.slice(3, 6);

  const renderColumn = (columnItems: langPercentObj[], startDelay: number) =>
    columnItems.map((lang, index) => `
      <g transform="translate(0, ${index * 25})">
        <g class="stagger" style="animation-delay: ${startDelay + index * 150}ms">
          <circle cx="5" cy="6" r="5" fill="${lang.color}" />
          <text data-testid="lang-name" x="15" y="10" class="lang-name">${escapeXML(lang.name)} ${lang.percentage}%</text>
        </g>
      </g>
    `).join("");

  const leftColMarkup = renderColumn(leftCol, 450);
  const rightColMarkup = renderColumn(rightCol, 450);

  const width = 300;
  const height = 165;
  const bodyY = hideTitle ? 25 : 55;

  return `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="descId">
  <title id="titleId">${escapeXML(username)}'s Most Used Languages</title>
  <desc id="descId">Most used languages card for ${escapeXML(username)}</desc>
  <style>
    .header {
      font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif;
      fill: #2f80ed;
      animation: fadeInAnimation 0.8s ease-in-out forwards;
    }
    @supports(-moz-appearance: auto) {
      .header { font-size: 15.5px; }
    }
    .stat {
      font: 600 14px 'Segoe UI', Ubuntu, "Helvetica Neue", Sans-Serif;
      fill: #333;
    }
    @supports(-moz-appearance: auto) {
      .stat { font-size: 12px; }
    }
    .bold { font-weight: 700; }
    .lang-name {
      font: 400 11px "Segoe UI", Ubuntu, Sans-Serif;
      fill: #333;
    }
    .stagger {
      opacity: 0;
      animation: fadeInAnimation 0.3s ease-in-out forwards;
    }
    @keyframes fadeInAnimation {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  </style>
  <defs>
    <linearGradient id="gradient" gradientTransform="rotate(45)" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#520806" />
      <stop offset="100%" stop-color="#021D4A" />
    </linearGradient>
    <mask id="rect-mask">
      <rect x="0" y="0" width="${totalBarWidth}" height="8" fill="white" rx="5"/>
    </mask>
  </defs>
  <rect data-testid="card-bg" x="0.5" y="0.5" rx="${borderRadius}" height="99%" stroke="#e4e2e2" width="${width - 1}" fill="#fffefe" stroke-opacity="${hideBorder ? 0 : 1}"/>
  ${!hideTitle ? `
  <g data-testid="card-title" transform="translate(25, 35)">
    <text x="0" y="0" class="header" data-testid="header">Most Used Languages</text>
  </g>` : ""}
  <g data-testid="main-card-body" transform="translate(0, ${bodyY})">
    <svg data-testid="lang-items" x="25">
      ${progressBars}
      <g transform="translate(0, 25)">
        <g transform="translate(0, 0)">
          ${leftColMarkup}
        </g>
        ${rightColMarkup ? `<g transform="translate(150, 0)">${rightColMarkup}</g>` : ""}
      </g>
    </svg>
  </g>
</svg>`;
}

