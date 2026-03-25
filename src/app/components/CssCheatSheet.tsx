import { useState } from "react";
import {
  Palette,
  Droplet,
  Type,
  Square,
  Maximize2,
  Tag,
  Search,
  Grid3x3,
  Move,
  AlignCenter,
  MousePointer,
  Ruler,
} from "lucide-react";
import { InfoTip } from "./InfoTip";
import { useI18n } from "../i18n";

export function CssCheatSheet() {
  const { t } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");

  const hoverLabel = t("Hover:", "Hover:");

  const examples = [
    {
      title: t("Color", "Värv"),
      icon: Droplet,
      code: `.text {
  color: #3b82f6;
}`,
      result: (
        <div className="space-y-3">
          <div className="text-blue-500 text-lg font-semibold">
            {t("This text is blue", "See tekst on sinine")}
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="color">
              {t("Sets the text color.", "Määrab teksti värvi.")}
            </InfoTip>{" "}
            <InfoTip term="#hex">
              {t(
                "Hex color like #RRGGBB. Example: #3b82f6.",
                "Hex-värv kujul #RRGGBB. Näide: #3b82f6.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Background Color", "Taustavärv"),
      icon: Square,
      code: `.box {
  background-color: #fbbf24;
  padding: 20px;
}`,
      result: (
        <div className="space-y-3">
          <div className="bg-amber-400 p-5 rounded-lg inline-block">
            <span className="text-slate-900 font-semibold">
              {t("Colored Background", "Värviline taust")}
            </span>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="background-color">
              {t(
                "Sets the element’s background color.",
                "Määrab elemendi taustavärvi.",
              )}
            </InfoTip>{" "}
            <InfoTip term="padding">
              {t(
                "Space inside the element, between content and border.",
                "Ruum elemendi sees, sisu ja äärise vahel.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Font Size", "Fondi suurus"),
      icon: Type,
      code: `.small { font-size: 14px; }
.medium { font-size: 18px; }
.large { font-size: 24px; }`,
      result: (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="text-sm text-slate-700">
              {t("Small text (14px)", "Väike tekst (14px)")}
            </div>
            <div className="text-lg text-slate-700">
              {t("Medium text (18px)", "Keskmine tekst (18px)")}
            </div>
            <div className="text-2xl text-slate-700">
              {t("Large text (24px)", "Suur tekst (24px)")}
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="font-size">
              {t("Controls text size.", "Kontrollib teksti suurust.")}
            </InfoTip>{" "}
            <InfoTip term="px">
              {t(
                "Pixels: fixed unit (good for simple examples).",
                "Pikslid: fikseeritud ühik (hea lihtsate näidete jaoks).",
              )}
            </InfoTip>{" "}
            <InfoTip term="rem">
              {t(
                "Relative to root font-size (recommended for scalable UI).",
                "Seotud juur-fondi suurusega (soovitatav skaleeruva UI jaoks).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Border", "Ääris"),
      icon: Square,
      code: `.bordered {
  border: 3px solid #ef4444;
  border-radius: 8px;
}`,
      result: (
        <div className="space-y-3">
          <div className="border-4 border-red-500 rounded-lg p-4 inline-block">
            <span className="text-slate-700">
              {t("Box with border", "Kast äärisega")}
            </span>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="border">
              {t(
                "Shorthand: width + style + color.",
                "Lühivorm: laius + stiil + värv.",
              )}
            </InfoTip>{" "}
            <InfoTip term="solid">
              {t("A solid line border style.", "Ühtlane (solid) äärise stiil.")}
            </InfoTip>{" "}
            <InfoTip term="border-radius">
              {t("Rounds the corners.", "Ümarad nurgad.")}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Margin & Padding", "Margin & Padding"),
      icon: Maximize2,
      code: `.spaced {
  margin: 20px;
  padding: 15px;
}`,
      result: (
        <div className="space-y-3">
          <div className="inline-block">
            <div className="bg-blue-100 p-5">
              <div className="bg-green-100 p-4">
                <div className="bg-white p-3 text-sm text-slate-700">
                  <div className="font-semibold mb-1">
                    {t("Content", "Sisu")}
                  </div>
                  <div className="text-xs">
                    {t("Green = Padding", "Roheline = Padding")}
                  </div>
                  <div className="text-xs">
                    {t("Blue = Margin", "Sinine = Margin")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="margin">
              {t(
                "Space outside the element (pushes away neighbors).",
                "Ruum elemendi välisküljel (lükkab naabreid eemale).",
              )}
            </InfoTip>{" "}
            <InfoTip term="padding">
              {t(
                "Space inside the element (between content and border).",
                "Ruum elemendi sees (sisu ja äärise vahel).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Class vs ID", "Class vs ID"),
      icon: Tag,
      code: `/* Class (reusable) */
.button { color: white; }

/* ID (unique) */
#header { color: black; }`,
      result: (
        <div className="space-y-3">
          <div className="bg-blue-500 text-white px-4 py-2 rounded inline-block text-sm">
            .button (class)
          </div>
          <div className="bg-slate-800 text-white px-4 py-2 rounded inline-block text-sm">
            #header (ID)
          </div>
          <div className="text-xs text-slate-600 mt-2">
            {t("Class: Use many times", "Class: kasuta mitu korda")}
            <br />
            {t("ID: Use once per page", "ID: kasuta lehel üks kord")}
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term=".class">
              {t(
                'Selects elements with class="...".',
                'Valib elemendid, millel on class="...".',
              )}
            </InfoTip>{" "}
            <InfoTip term="#id">
              {t(
                'Selects the single element with id="...".',
                'Valib ühe konkreetse elemendi, millel on id="...".',
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Flexbox", "Flexbox"),
      icon: AlignCenter,
      code: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}`,
      result: (
        <div className="space-y-3">
          <div className="flex justify-center items-center gap-2.5 border-2 border-purple-300 p-4 rounded-lg bg-purple-50">
            <div className="bg-blue-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">
              1
            </div>
            <div className="bg-green-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">
              2
            </div>
            <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">
              3
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="display:flex">
              Turns a container into a flexbox layout.
            </InfoTip>{" "}
            <InfoTip term="justify-content">
              Aligns items on the main axis (horizontal in row).
            </InfoTip>{" "}
            <InfoTip term="align-items">
              Aligns items on the cross axis (vertical in row).
            </InfoTip>{" "}
            <InfoTip term="gap">
              {t("Spacing between items.", "Vahe elementide vahel.")}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Grid Layout", "Grid"),
      icon: Grid3x3,
      code: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}`,
      result: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5 border-2 border-indigo-300 p-4 rounded-lg bg-indigo-50">
            <div className="bg-purple-500 text-white p-3 text-center rounded text-sm font-bold">
              A
            </div>
            <div className="bg-pink-500 text-white p-3 text-center rounded text-sm font-bold">
              B
            </div>
            <div className="bg-red-500 text-white p-3 text-center rounded text-sm font-bold">
              C
            </div>
            <div className="bg-orange-500 text-white p-3 text-center rounded text-sm font-bold">
              D
            </div>
            <div className="bg-amber-500 text-white p-3 text-center rounded text-sm font-bold">
              E
            </div>
            <div className="bg-lime-500 text-white p-3 text-center rounded text-sm font-bold">
              F
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="display:grid">
              {t(
                "Grid layout (rows + columns).",
                "Grid paigutus (read + veerud).",
              )}
            </InfoTip>{" "}
            <InfoTip term="grid-template-columns">
              {t(
                "Defines the columns (e.g. 1fr 1fr 1fr).",
                "Määrab veerud (nt 1fr 1fr 1fr).",
              )}
            </InfoTip>{" "}
            <InfoTip term="fr">
              {t(
                "Fraction unit: shares leftover space.",
                "Fraktsioonühik: jagab ülejääva ruumi ära.",
              )}
            </InfoTip>{" "}
            <InfoTip term="gap">
              {t("Spacing between grid cells.", "Vahe grid’i lahtrite vahel.")}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Display Properties", "Display omadused"),
      icon: Square,
      code: `/* Block - takes full width */
.block { display: block; }

/* Inline - stays in line */
.inline { display: inline; }

/* Hide element */
.hidden { display: none; }`,
      result: (
        <div className="space-y-3 text-sm">
          <div className="bg-blue-200 p-2 rounded font-semibold">
            {t("Block (full width)", "Block (täislaius)")}
          </div>
          <div>
            <span className="bg-green-200 px-2 py-1 rounded font-semibold mr-2">
              Inline 1
            </span>
            <span className="bg-green-200 px-2 py-1 rounded font-semibold">
              Inline 2
            </span>
          </div>
          <div className="text-slate-600 text-xs italic">
            {t(
              "display: none hides element completely",
              "display: none peidab elemendi täielikult",
            )}
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="display:block">
              {t(
                "Element starts on a new line and takes full width.",
                "Element algab uuelt realt ja võtab kogu laiuse.",
              )}
            </InfoTip>{" "}
            <InfoTip term="display:inline">
              {t(
                "Stays in the same line; width/height don’t apply normally.",
                "Jääb samale reale; width/height tavaliselt ei rakendu.",
              )}
            </InfoTip>{" "}
            <InfoTip term="display:none">
              {t(
                "Removes element from layout (not visible, takes no space).",
                "Eemaldab elemendi paigutusest (pole nähtav, ei võta ruumi).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Position: Relative", "Position: Relative"),
      icon: Move,
      code: `.box {
  position: relative;
  top: 20px;
  left: 30px;
}`,
      result: (
        <div className="space-y-3">
          <div className="border-2 border-dashed border-slate-300 p-4 rounded-lg bg-slate-50 relative h-32">
            <div className="absolute top-0 left-0 w-16 h-16 border-2 border-slate-300 rounded bg-slate-200 opacity-50"></div>
            <div className="relative top-5 left-8 w-16 h-16 bg-blue-500 rounded shadow-lg flex items-center justify-center text-white text-xs font-bold">
              {t("Moved", "Liigutatud")}
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="position:relative">
              {t(
                "Keeps space in normal flow, but allows offset with top/left.",
                "Jätab ruumi tavavoolus, aga lubab nihutada top/left abil.",
              )}
            </InfoTip>{" "}
            <InfoTip term="top/left">
              {t(
                "Moves the element relative to its normal position.",
                "Nihutab elementi tema tavapärasest asukohast.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Position: Absolute", "Position: Absolute"),
      icon: Move,
      code: `.parent { position: relative; }
.child {
  position: absolute;
  top: 10px;
  right: 10px;
}`,
      result: (
        <div className="space-y-3">
          <div className="relative border-2 border-purple-300 p-4 rounded-lg bg-purple-50 h-28">
            <div className="text-sm text-slate-700 mb-2">
              {t("Parent (relative)", "Vanem (relative)")}
            </div>
            <div className="absolute top-2.5 right-2.5 bg-orange-500 text-white px-3 py-1.5 rounded text-xs font-bold">
              {t("Child (absolute)", "Laps (absolute)")}
            </div>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="position:absolute">
              {t(
                "Removed from normal flow, positioned relative to nearest positioned ancestor.",
                "Eemaldatakse tavavoolust ja paigutatakse lähima positsioneeritud vanema suhtes.",
              )}
            </InfoTip>{" "}
            <InfoTip term="top/right">
              {t(
                "Offsets from the containing block edges.",
                "Nihutab konteineri servade suhtes.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Position: Fixed & Sticky", "Position: Fixed & Sticky"),
      icon: Move,
      code: `/* Fixed - stays on screen */
.fixed {
  position: fixed;
  top: 0;
}

/* Sticky - sticks when scrolling */
.sticky {
  position: sticky;
  top: 0;
}`,
      result: (
        <div className="space-y-2 text-xs">
          <div className="bg-red-500 text-white px-3 py-2 rounded font-bold text-center">
            {t("Fixed (stays in viewport)", "Fixed (püsib vaatealas)")}
          </div>
          <div className="bg-yellow-500 text-slate-900 px-3 py-2 rounded font-bold text-center">
            {t(
              "Sticky (sticks when scrolled to)",
              "Sticky (kleepub, kui sinna kerida)",
            )}
          </div>
          <div className="text-slate-600 italic mt-2">
            {t(
              "Try scrolling the page to see sticky in action",
              "Proovi lehte kerida, et sticky käitumist näha",
            )}
          </div>
        </div>
      ),
    },
    {
      title: t("Font Family", "Fondi perekond"),
      icon: Type,
      code: `.text {
  font-family: Arial, sans-serif;
}
/* Always add fallback fonts */`,
      result: (
        <div className="space-y-2">
          <div style={{ fontFamily: "serif" }} className="text-slate-700">
            {t("Serif font (Times)", "Serif font (Times)")}
          </div>
          <div style={{ fontFamily: "sans-serif" }} className="text-slate-700">
            {t("Sans-serif font (Arial)", "Sans-serif font (Arial)")}
          </div>
          <div style={{ fontFamily: "monospace" }} className="text-slate-700">
            {t("Monospace font (Courier)", "Monospace font (Courier)")}
          </div>
        </div>
      ),
    },
    {
      title: t("Text Alignment", "Teksti joondus"),
      icon: AlignCenter,
      code: `.left { text-align: left; }
.center { text-align: center; }
.right { text-align: right; }`,
      result: (
        <div className="space-y-2 text-sm border-2 border-slate-200 rounded p-3">
          <div className="text-left text-slate-700">
            {t("Left aligned", "Vasakjoondus")}
          </div>
          <div className="text-center text-slate-700 font-semibold">
            {t("Center aligned", "Keskjoondus")}
          </div>
          <div className="text-right text-slate-700">
            {t("Right aligned", "Paremjoondus")}
          </div>
        </div>
      ),
    },
    {
      title: "Text Decoration",
      icon: Type,
      code: `a { text-decoration: none; }
.underline { text-decoration: underline; }
.line-through { text-decoration: line-through; }`,
      result: (
        <div className="space-y-2 text-sm">
          <div className="no-underline text-blue-600">
            Link without underline
          </div>
          <div className="underline text-slate-700">Underlined text</div>
          <div className="line-through text-slate-700">Strikethrough text</div>
        </div>
      ),
    },
    {
      title: "Line Height",
      icon: Type,
      code: `.tight { line-height: 1.2; }
.normal { line-height: 1.6; }
.spacious { line-height: 2.0; }`,
      result: (
        <div className="space-y-3 text-xs">
          <div style={{ lineHeight: "1.2" }} className="bg-red-50 p-2 rounded">
            Tight line height (1.2) makes text compact and harder to read over
            multiple lines
          </div>
          <div
            style={{ lineHeight: "1.6" }}
            className="bg-green-50 p-2 rounded"
          >
            Normal line height (1.6) is comfortable for reading
          </div>
          <div style={{ lineHeight: "2.0" }} className="bg-blue-50 p-2 rounded">
            Spacious line height (2.0) creates lots of breathing room
          </div>
        </div>
      ),
    },
    {
      title: "Box Sizing",
      icon: Square,
      code: `/* Without border-box */
.box { width: 200px; padding: 20px; }

/* With border-box (recommended!) */
.box-sized {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
}`,
      result: (
        <div className="space-y-3 text-xs">
          <div className="bg-red-100 border-2 border-red-400 p-3 rounded">
            <div className="font-bold mb-1">Without box-sizing</div>
            <div className="text-slate-600">
              width + padding = larger than expected
            </div>
          </div>
          <div className="bg-green-100 border-2 border-green-400 p-3 rounded">
            <div className="font-bold mb-1">With box-sizing: border-box ✓</div>
            <div className="text-slate-600">
              width includes padding & border
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Width & Max-Width",
      icon: Maximize2,
      code: `.image {
  width: 100%;
  max-width: 400px;
}
/* Image won't overflow on mobile */`,
      result: (
        <div className="space-y-2">
          <div
            className="bg-blue-200 h-12 rounded"
            style={{ width: "100%", maxWidth: "200px" }}
          >
            <div className="text-xs p-2 text-slate-700">max-width: 200px</div>
          </div>
          <div className="text-xs text-slate-600 italic">
            Won't exceed max-width, even on large screens
          </div>
        </div>
      ),
    },
    {
      title: t("Hover Effect", "Hover efekt"),
      icon: MousePointer,
      code: `button:hover {
  background-color: #2563eb;
  transform: scale(1.05);
}`,
      result: (
        <div className="space-y-3">
          <button className="bg-blue-500 hover:bg-blue-700 hover:scale-105 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
            {t("Hover over me!", "Hoverda minu peal!")}
          </button>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term=":hover">
              {t(
                "Applies styles while the mouse is over the element.",
                "Rakendab stiile, kuni hiir on elemendi peal.",
              )}
            </InfoTip>{" "}
            <InfoTip term="transform">
              {t(
                "Lets you scale/rotate/translate elements.",
                "Võimaldab elemente suurendada/pöörata/liigutada.",
              )}
            </InfoTip>{" "}
            <InfoTip term="transition">
              {t(
                "Animates changes smoothly.",
                "Animeerib muudatused sujuvalt.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Active & Focus", "Active & Focus"),
      icon: MousePointer,
      code: `button:active {
  transform: scale(0.95);
}
input:focus {
  border-color: #3b82f6;
  outline: 2px solid #3b82f6;
}`,
      result: (
        <div className="space-y-3">
          <button className="bg-purple-500 active:scale-95 text-white px-4 py-2 rounded font-semibold transition-transform">
            {t("Click me (active)", "Klõpsa (active)")}
          </button>
          <input
            type="text"
            placeholder={t("Click to focus", "Klõpsa, et fookus saada")}
            className="border-2 border-slate-300 focus:border-blue-500 focus:outline-blue-500 rounded px-3 py-2 w-full"
          />
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term=":active">
              {t(
                "Applies while the element is being clicked/pressed.",
                "Rakendab stiile, kui elementi hoitakse all/klõpsatakse.",
              )}
            </InfoTip>{" "}
            <InfoTip term=":focus">
              {t(
                "Applies when the element has keyboard focus.",
                "Rakendab stiile, kui elemendil on klaviatuuri fookus.",
              )}
            </InfoTip>{" "}
            <InfoTip term="outline">
              {t(
                "Extra ring around focused elements (important for accessibility).",
                "Lisaring fookuses elemendile (oluline ligipääsetavuse jaoks).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("CSS Units", "CSS ühikud"),
      icon: Ruler,
      code: `px   - Fixed pixels (16px)
rem  - Relative to root font (1.5rem)
%    - Percentage of parent (50%)
vh   - Viewport height (100vh)
vw   - Viewport width (50vw)`,
      result: (
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div
              className="bg-red-500 rounded"
              style={{ width: "32px", height: "32px" }}
            ></div>
            <span className="text-slate-700">
              {t("32px (fixed)", "32px (fikseeritud)")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="bg-blue-500 rounded"
              style={{ width: "2rem", height: "2rem" }}
            ></div>
            <span className="text-slate-700">
              {t("2rem (scales with font)", "2rem (skaleerub fondiga)")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="bg-green-500 rounded h-8"
              style={{ width: "75%" }}
            ></div>
            <span className="text-slate-700">
              {t("75% (of parent)", "75% (vanema järgi)")}
            </span>
          </div>
          <div className="text-slate-600 italic mt-2">
            {t(
              "vh/vw are relative to browser window size",
              "vh/vw on seotud brauseriakna suurusega",
            )}
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="px">
              {t("Fixed pixels.", "Fikseeritud pikslid.")}
            </InfoTip>{" "}
            <InfoTip term="rem">
              {t("Relative to root font-size.", "Seotud juur-fondi suurusega.")}
            </InfoTip>{" "}
            <InfoTip term="%">
              {t(
                "Percentage of the parent/container.",
                "Protsent vanema/konteineri suhtes.",
              )}
            </InfoTip>{" "}
            <InfoTip term="vh/vw">
              {t(
                "Viewport units (relative to browser window).",
                "Vaateala ühikud (seotud brauseri aknaga).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
  ];

  const filteredExamples = examples.filter(
    (example) =>
      example.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      example.code.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="max-w-[210mm] mx-auto bg-white rounded-2xl shadow-xl p-12 print:shadow-none print:rounded-none">
      {/* Header */}
      <div className="text-center mb-10 pb-8 border-b-4 border-blue-300">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-blue-500 p-3 rounded-xl">
            <Palette className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-blue-600">CSS</h1>
        </div>
        <p className="text-slate-600 text-xl">
          {t(
            "Styling Examples & Visual Results",
            "Stiilinäited ja visuaalsed tulemused",
          )}
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6 print:hidden">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
          <input
            type="text"
            placeholder={t("Search CSS properties...", "Otsi CSS omadusi...")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 bg-white shadow-sm"
          />
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-slate-600">
            {t("Found", "Leitud")} {filteredExamples.length}{" "}
            {t(
              `result${filteredExamples.length !== 1 ? "s" : ""}`,
              `tulemus${filteredExamples.length !== 1 ? "t" : ""}`,
            )}
          </p>
        )}
      </div>

      {/* Examples Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredExamples.map((example, index) => {
          const Icon = example.icon;
          return (
            <div
              key={index}
              className="border-2 border-blue-200 rounded-xl overflow-hidden bg-gradient-to-r from-blue-50 to-white"
            >
              {/* Title */}
              <div className="bg-blue-100 px-4 py-3 border-b-2 border-blue-200 flex items-center gap-2">
                <Icon className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-blue-900">
                  {example.title}
                </h3>
              </div>

              {/* Code and Result */}
              <div className="grid grid-cols-2 divide-x-2 divide-blue-200">
                {/* Left: Code */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">
                    {t("CSS Code", "CSS kood")}
                  </div>
                  <pre className="font-mono text-sm text-slate-800 leading-relaxed overflow-x-auto">
                    {example.code}
                  </pre>
                </div>

                {/* Right: Result */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">
                      {t("Visual Result", "Visuaalne tulemus")}
                    </div>
                    {example.result}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t-2 border-blue-200 text-center">
        <p className="text-sm text-slate-500">
          {t(
            "CSS Cheat Sheet • Styling Properties & Selectors",
            "CSS spikker • Stiili omadused ja selektorid",
          )}
        </p>
      </div>
    </div>
  );
}
