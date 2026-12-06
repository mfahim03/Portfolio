"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

const brandIcons = {
  JavaScript: ["javascript", "F7DF1E"], Java: ["openjdk", "ED8B00"], Python: ["python", "3776AB"],
  "C++": ["cplusplus", "00599C"], PHP: ["php", "777BB4"], Dart: ["dart", "0175C2"],
  HTML5: ["html5", "E34F26"], CSS3: ["css", "1572B6"], React: ["react", "61DAFB"], "Vue.js": ["vuedotjs", "4FC08D"],
  "Spring Boot": ["springboot", "6DB33F"], "Node.js": ["nodedotjs", "5FA04E"], Flutter: ["flutter", "02569B"],
  "Android Studio": ["androidstudio", "3DDC84"], MySQL: ["mysql", "4479A1"], "Firebase Firestore": ["firebase", "DD2C00"],
  MongoDB: ["mongodb", "47A248"], Git: ["git", "F05032"], GitHub: ["github", "8054B5"], YouTube: ["youtube", "FF0033"],
  Figma: ["figma", "F24E1E"], Tableau: ["tableau", "E97627"], Jira: ["jira", "0052CC"], Clockify: ["clockify", "03A9F4"],
  Docker: ["docker", "2496ED"],
  // Iconify names (prefix:name) are drawn as inline SVG
  LinkedIn: ["logos:linkedin-icon", "0A66C2"],
  "Microsoft SQL Server": ["devicon-plain:microsoftsqlserver", "CC2927"],
  SQL: ["mdi:database", "5B9BD5"],
};

// Hand-drawn icons: path data for a 24x24 viewBox
const customPaths = {
  "VS Code": {
    color: "#007ACC",
    d: "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z",
  },
};

const letterMarks = {
  "REST APIs": ["API", "#52766A"], "Enterprise Architect": ["EA", "#416C7A"],
  Katalon: ["K", "#00A3A3"], Agile: ["Ag", "#4C856D"], "MVC Architecture": ["MVC", "#8367AF"],
  "Layered Architecture": ["LA", "#5587A8"], "MVVM Architecture": ["MV", "#D46C48"], "NoSQL Database Design": ["NoSQL", "#487F63"],
};

export default function TechIcon({ name, iconSlug }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const imgRef = useRef(null);

  const [brandSlug, brandColor] = brandIcons[name] || [];
  const manualMark = letterMarks[name];
  const inferredSlug = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const typedSlug = iconSlug?.trim();
  const slug = typedSlug || brandSlug || (manualMark ? "" : inferredSlug);
  const color = brandColor || "52766A";
  const [mark, accent] = manualMark || [name.slice(0, 2).toUpperCase(), "#52766A"];

  const isIconify = slug.includes(":") && !slug.startsWith("http");
  const url = !slug || isIconify
    ? ""
    : slug.startsWith("http")
      ? slug
      : `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/${color}`;

  // Catches images that already failed before React attached onError
  useEffect(() => {
    const img = imgRef.current;
    if (url && img && img.complete && img.naturalWidth === 0) setFailedUrl(url);
  }, [url]);

  const monogram = (
    <span className="tech-icon tech-icon--monogram" style={{ "--icon-accent": accent }} aria-hidden="true">
      {mark}
    </span>
  );

  // 1. Hand-drawn SVG
  const custom = customPaths[name];
  if (custom && !typedSlug) {
    return (
      <span className="tech-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill={custom.color}>
          <path d={custom.d} />
        </svg>
      </span>
    );
  }

  // 2. Nothing to show
  if (!slug) return monogram;

  // 3. Iconify name like "mdi:database"
  if (isIconify) {
    return (
      <span className="tech-icon" aria-hidden="true">
        <Icon icon={slug} width={20} height={20} style={{ color: `#${color}` }} />
      </span>
    );
  }

  // 4. Simple Icons name or full URL
  if (failedUrl === url) return monogram;

  return (
    <span className="tech-icon" aria-hidden="true">
      <img ref={imgRef} src={url} alt="" width={20} height={20} onError={() => setFailedUrl(url)} />
    </span>
  );
}