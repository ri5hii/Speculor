import * as simpleIcons from "simple-icons";
import { slugToVariableName } from "simple-icons/sdk";

export interface LanguageIcon {
  slug: string;
  name: string;
  color: string;
  path: string;
}

const aliasMap: Record<string, string> = {
  "c++": "cplusplus",
  "cpp": "cplusplus",
  "c#": "csharp",
  "vue": "vuejs",
  "vuejs": "vuejs",
  "node": "nodedotjs",
  "nodejs": "nodedotjs",
  "bash": "gnubash",
  "shell": "gnubash",
};

export function getLanguageIcon(slug: string): LanguageIcon | null {
  const normalized = slug.toLowerCase().trim();
  const actualSlug = aliasMap[normalized] || normalized;
  const actualVarName = slugToVariableName(actualSlug);

  const icon = (simpleIcons as Record<string, any>)[actualVarName] || (simpleIcons as Record<string, any>)["si" + actualSlug];

  if (!icon) {
    return null;
  }

  return {
    slug: icon.slug || normalized,
    name: icon.title || slug,
    color: `#${icon.hex}`,
    path: icon.path,
  };
}
