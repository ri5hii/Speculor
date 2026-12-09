import { LanguageMap } from "./github";
import { getLanguageIcon } from "./icons/icons";

export interface langPercentObj {
  name: string;
  color: string;
  size: number;
  percentage: number;
}

export function filterTopLang(langMap: LanguageMap): langPercentObj[] {
  const descendingLangMap = new Map([...langMap.entries()].sort(([, a], [, b]) => b - a));
  const slicedMap = new Map(Array.from(descendingLangMap).slice(0, 6));

  const totalSize = Array.from(slicedMap.values()).reduce((sum, size) => sum + size, 0);
  const result: langPercentObj[] = [];

  for (const [name, size] of slicedMap.entries()) {
    const icon = getLanguageIcon(name);
    const color = icon?.color ?? "#333333";

    const percentage = totalSize > 0 ? Number(((size / totalSize) * 100).toFixed(2)) : 0;
    result.push({
      name: icon?.name ?? name,
      color,
      size,
      percentage,
    });
  }

  return result;
}
