import { escapeXML, measureText } from "../utils";
import { LanguageIcon } from "../icons/icons";

interface miniBadgeOptions {
  color?: string;
}

export function statsMini(label: string, value: string, options: miniBadgeOptions = {}): string {
  const fontSize = 13;
  const hPadding = 8;
  const labelWidth = measureText(label, fontSize) + 2 * hPadding;
  const valueWidth = measureText(value, fontSize) + 2 * hPadding;
  const totalWidth = labelWidth + valueWidth;
  const height = 28;
  const color = options.color ?? "#4c1";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${height}" viewBox="0 0 ${totalWidth} ${height}" role="img" aria-label="${escapeXML(label)}: ${escapeXML(value)}">
  <title>${escapeXML(label)}: ${escapeXML(value)}</title>
  <clipPath id="r"><rect width="${totalWidth}" height="${height}" rx="0"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${labelWidth}" height="${height}" fill="#555"/>
    <rect x="${labelWidth}" width="${valueWidth}" height="${height}" fill="${color}"/>
  </g>
  <g fill="#fff" font-family="Verdana, Geneva, sans-serif" font-size="${fontSize}" text-anchor="middle">
    <text x="${labelWidth / 2}" y="${height / 2}" dominant-baseline="central">${escapeXML(label)}</text>
    <text x="${labelWidth + valueWidth / 2}" y="${height / 2}" dominant-baseline="central">${escapeXML(value)}</text>
  </g>
</svg>`;
}

export function langMini(icon: LanguageIcon, options: miniBadgeOptions = {}): string {
  const fontSize = 11;
  const height = 20;
  const iconBoxWidth = 28;
  const iconSize = 14;
  const rightPadding = 12;

  const nameWidth = measureText(icon.name, fontSize);
  const rightSectionWidth = nameWidth + rightPadding;
  const totalWidth = iconBoxWidth + rightSectionWidth;

  const color = options.color ?? icon.color;

  const iconX = iconBoxWidth / 2 - iconSize / 2;
  const iconY = height / 2 - iconSize / 2;
  const rightTextX = iconBoxWidth + rightSectionWidth / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${height}" viewBox="0 0 ${totalWidth} ${height}" role="img" aria-label="${escapeXML(icon.name)}">
  <title>${escapeXML(icon.name)}</title>
  <clipPath id="r"><rect width="${totalWidth}" height="${height}" rx="0"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${iconBoxWidth}" height="${height}" fill="#555555"/>
    <rect x="${iconBoxWidth}" width="${rightSectionWidth}" height="${height}" fill="${color}"/>
  </g>
  <g transform="translate(${iconX}, ${iconY}) scale(${iconSize / 24})">
    <path d="${icon.path}" fill="#fff"/>
  </g>
  <text x="${rightTextX}" y="${height / 2}" dominant-baseline="central" text-anchor="middle" fill="#fff" font-family="Verdana, Geneva, sans-serif" font-size="${fontSize}" font-weight="bold">${escapeXML(icon.name)}</text>
</svg>`;
}
