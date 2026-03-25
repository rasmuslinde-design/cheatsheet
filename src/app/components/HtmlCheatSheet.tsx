import { useState } from "react";
import {
  FileCode,
  Heading,
  Type,
  Link as LinkIcon,
  Image as ImageIcon,
  Box,
  List,
  Search,
  SquareCheck,
  AlignJustify,
  Table,
  Navigation,
  Layout,
  PanelTop,
  PanelBottom,
  LayoutGrid,
} from "lucide-react";
import { InfoTip } from "./InfoTip";
import { useI18n } from "../i18n";

export function HtmlCheatSheet() {
  const { t } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");

  const hoverLabel = t("Hover:", "Hover:");
  const hoverOverLabel = t("Hover over:", "Hoverda nende peal:");

  const examples = [
    {
      title: t("Headings", "Pealkirjad"),
      icon: Heading,
      code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,
      result: (
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">
            {t("Heading 1", "Pealkiri 1")}
          </h1>
          <h2 className="text-2xl font-bold text-slate-800">
            {t("Heading 2", "Pealkiri 2")}
          </h2>
          <h3 className="text-xl font-bold text-slate-700">
            {t("Heading 3", "Pealkiri 3")}
          </h3>
          <h4 className="text-lg font-bold text-slate-700">
            {t("Heading 4", "Pealkiri 4")}
          </h4>
          <h5 className="text-base font-bold text-slate-700">
            {t("Heading 5", "Pealkiri 5")}
          </h5>
          <h6 className="text-sm font-bold text-slate-700">
            {t("Heading 6", "Pealkiri 6")}
          </h6>
        </div>
      ),
    },
    {
      title: t("Paragraph", "Lõik"),
      icon: Type,
      code: `<p>This is a paragraph of text.
It can contain multiple lines
and will wrap automatically.</p>`,
      result: (
        <div className="space-y-3">
          <p className="text-slate-700 leading-relaxed">
            {t(
              "This is a paragraph of text. It can contain multiple lines and will wrap automatically.",
              "See on lõik teksti. See võib olla mitmel real ja reavahetus tekib automaatselt.",
            )}
          </p>
          <div className="text-xs text-slate-600 leading-relaxed">
            {t("Tip:", "Vihje:")}{" "}
            <InfoTip term="p">
              {t(
                "Paragraph element. Browsers add default spacing above/below.",
                "Lõigu (paragraph) element. Brauserid lisavad tavaliselt automaatse vahe enne/pärast.",
              )}
            </InfoTip>{" "}
            <InfoTip term="br">
              {t(
                "Line break (new line). Use sparingly; usually prefer separate paragraphs.",
                "Reavahetus (uus rida). Kasuta harva; enamasti on parem teha eraldi lõigud.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Link", "Link"),
      icon: LinkIcon,
      code: `<a href="https://example.com">
  Click here to visit
</a>`,
      result: (
        <div className="space-y-3">
          <a
            href="https://example.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            {t("Click here to visit", "Klõpsa siia, et avada")}
          </a>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverOverLabel}{" "}
            <InfoTip term="href">
              {t(
                "The destination URL for the link. It can be an absolute URL (https://...) or a relative path (/about) or an anchor (#section).",
                "Linki siht-aadress (URL). See võib olla täielik (https://...), suhteline (/about) või ankur (#section).",
              )}
            </InfoTip>{" "}
            <InfoTip term="target">
              {t(
                'Where to open the link. Common: _blank (new tab). When using _blank, add rel="noopener noreferrer" for security.',
                'Kus link avaneb. Tavaline: _blank (uus tab). Kui kasutad _blank, lisa turvalisuse jaoks rel="noopener noreferrer".',
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Image", "Pilt"),
      icon: ImageIcon,
      code: `<img 
  src="photo.jpg" 
  alt="Description"
  width="200"
/>`,
      result: (
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-purple-200 to-pink-200 w-48 h-32 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-slate-700 font-semibold">
              {t("Image Preview", "Pildi eelvaade")}
            </span>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverOverLabel}{" "}
            <InfoTip term="src">
              {t(
                "Path/URL to the image file.",
                "Pildi faili asukoht (tee või URL).",
              )}
            </InfoTip>{" "}
            <InfoTip term="alt">
              {t(
                'Short description of the image for accessibility. Screen readers read it out, and it shows if the image fails to load. Decorative images should use empty alt: alt="".',
                'Lühikirjeldus pildist ligipääsetavuse jaoks. Ekraanilugeja loeb selle ette ja see kuvatakse, kui pilt ei lae. Dekoratiivse pildi korral kasuta tühja alt: alt="".',
              )}
            </InfoTip>{" "}
            <InfoTip term="width">
              {t(
                "Display width (in CSS pixels). If you set width/height, the browser can reserve space and reduce layout shift.",
                "Kuvatud laius (CSS pikslites). Kui määrad width/height, saab brauser ruumi ette broneerida ja lehe hüplemine on väiksem.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Container (Div)", "Konteiner (Div)"),
      icon: Box,
      code: `<div>
  <p>Content inside a div</p>
  <p>Groups elements together</p>
</div>`,
      result: (
        <div className="space-y-3">
          <div className="border-2 border-orange-300 rounded-lg p-4 bg-orange-50">
            <p className="text-slate-700 mb-2">
              {t("Content inside a div", "Sisu div-i sees")}
            </p>
            <p className="text-slate-700">
              {t("Groups elements together", "Grupeerib elemendid kokku")}
            </p>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="div">
              {t(
                "Generic block container with no semantic meaning.",
                "Üldine plokk-konteiner ilma semantilise tähenduseta.",
              )}
            </InfoTip>{" "}
            <InfoTip term="class">
              {t(
                "Reusable hook for CSS/JS. You’ll use classes a lot.",
                "Korduvkasutatav hook CSS/JS jaoks. Klasse kasutatakse väga tihti.",
              )}
            </InfoTip>{" "}
            <InfoTip term="id">
              {t(
                "Unique identifier (should be unique per page).",
                "Unikaalne identifikaator (peaks olema lehel kordumatu).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("List", "Nimekiri"),
      icon: List,
      code: `<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>`,
      result: (
        <div className="space-y-3">
          <ul className="list-disc list-inside text-slate-700 space-y-1">
            <li>{t("First item", "Esimene asi")}</li>
            <li>{t("Second item", "Teine asi")}</li>
            <li>{t("Third item", "Kolmas asi")}</li>
          </ul>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="ul">
              {t(
                "Unordered (bulleted) list.",
                "Järjestamata (täppidega) nimekiri.",
              )}
            </InfoTip>{" "}
            <InfoTip term="ol">
              {t(
                "Ordered (numbered) list.",
                "Järjestatud (numbritega) nimekiri.",
              )}
            </InfoTip>{" "}
            <InfoTip term="li">
              {t("A single list item.", "Üks nimekirja element (item).")}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Form", "Vorm"),
      icon: SquareCheck,
      code: `<form>
  <label>Name:</label>
  <input type="text">
  <button>Submit</button>
</form>`,
      result: (
        <div className="space-y-3">
          <div className="border-2 border-slate-200 rounded-lg p-4 bg-white space-y-3">
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-slate-700">
                {t("Name:", "Nimi:")}
              </label>
              <input
                type="text"
                className="border border-slate-300 rounded px-3 py-1.5 w-full"
                placeholder={t("Enter your name", "Sisesta oma nimi")}
              />
            </div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 font-semibold">
              {t("Submit", "Saada")}
            </button>
          </div>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverOverLabel}{" "}
            <InfoTip term="label">
              {t(
                "Adds a text label for a form control.",
                "Lisab vormivälja jaoks tekstilise sildi.",
              )}
            </InfoTip>{" "}
            <InfoTip term="for">
              {t(
                "Connects a label to an input by matching the input’s id. Clicking the label focuses the input.",
                "Seob label’i inputiga, kui inputi id kattub. Label’i klõps toob fookuse inputile.",
              )}
            </InfoTip>{" "}
            <InfoTip term="type">
              {t(
                "Input type controls keyboard + validation: text, email, password, etc.",
                "Inputi type mõjutab klaviatuuri + valideerimist: text, email, password jne.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Label & Button", "Label & Nupp"),
      icon: SquareCheck,
      code: `<label for="email">Email:</label>
<input type="email" id="email">
<button type="submit">Send</button>`,
      result: (
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-slate-700">
              {t("Email:", "E-post:")}
            </label>
            <input
              type="email"
              className="border border-slate-300 rounded px-3 py-1.5 w-full"
              placeholder={t("you@example.com", "sina@naide.com")}
            />
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded font-semibold">
            {t("Send", "Saada")}
          </button>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="id">
              {t(
                "Identifier used by label’s for and CSS (#id).",
                "Identifikaator, mida kasutab label’i for ja CSS (#id).",
              )}
            </InfoTip>{" "}
            <InfoTip term="type=email">
              {t(
                "Enables email keyboard on mobile + basic validation.",
                "Lülitab mobiilis sisse e-posti klaviatuuri + lisab lihtsa valideerimise.",
              )}
            </InfoTip>{" "}
            <InfoTip term="button">
              {t(
                "Clickable control. Use type=submit inside forms.",
                "Klikitav kontroll. Vormis kasuta type=submit.",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Table", "Tabel"),
      icon: Table,
      code: `<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Anna</td>
    <td>14</td>
  </tr>
  <tr>
    <td>Mark</td>
    <td>15</td>
  </tr>
</table>`,
      result: (
        <div className="space-y-3">
          <table className="border-collapse border border-slate-300 text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-300 px-4 py-2 font-bold text-slate-900">
                  {t("Name", "Nimi")}
                </th>
                <th className="border border-slate-300 px-4 py-2 font-bold text-slate-900">
                  {t("Age", "Vanus")}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-300 px-4 py-2 text-slate-700">
                  Anna
                </td>
                <td className="border border-slate-300 px-4 py-2 text-slate-700">
                  14
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border border-slate-300 px-4 py-2 text-slate-700">
                  Mark
                </td>
                <td className="border border-slate-300 px-4 py-2 text-slate-700">
                  15
                </td>
              </tr>
            </tbody>
          </table>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="thead">
              {t(
                "Header rows group (titles).",
                "Tabeli päiseridade grupp (pealkirjad).",
              )}
            </InfoTip>{" "}
            <InfoTip term="tbody">
              {t("Main data rows.", "Põhilised andmeread.")}
            </InfoTip>{" "}
            <InfoTip term="th">
              {t(
                "Header cell (bold, semantic).",
                "Päise lahter (semantiline, tavaliselt paks).",
              )}
            </InfoTip>{" "}
            <InfoTip term="td">{t("Data cell.", "Andmelahter.")}</InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Navigation", "Navigeerimine"),
      icon: Navigation,
      code: `<nav>
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
</nav>`,
      result: (
        <div className="space-y-3">
          <nav className="flex gap-4 bg-slate-700 px-4 py-3 rounded-lg">
            <a
              href="#home"
              className="text-white hover:text-orange-300 font-semibold"
            >
              {t("Home", "Avaleht")}
            </a>
            <a
              href="#about"
              className="text-white hover:text-orange-300 font-semibold"
            >
              {t("About", "Meist")}
            </a>
            <a
              href="#contact"
              className="text-white hover:text-orange-300 font-semibold"
            >
              {t("Contact", "Kontakt")}
            </a>
          </nav>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="nav">
              {t(
                "Semantic container for site navigation links.",
                "Semantiline konteiner saidi navigatsioonilinkide jaoks.",
              )}
            </InfoTip>{" "}
            <InfoTip term="#anchor">
              {t(
                'Scrolls to an element with matching id (e.g. id="home").',
                'Kerib elemendini, mille id kattub (nt id="home").',
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Section", "Sektsioon"),
      icon: Layout,
      code: `<section>
  <h2>About Us</h2>
  <p>Welcome to our website.</p>
</section>`,
      result: (
        <div className="space-y-3">
          <section className="border-2 border-purple-200 bg-purple-50 rounded-lg p-4">
            <h2 className="text-xl font-bold text-purple-900 mb-2">
              {t("About Us", "Meist")}
            </h2>
            <p className="text-slate-700">
              {t("Welcome to our website.", "Tere tulemast meie veebilehele.")}
            </p>
          </section>
          <div className="text-xs text-slate-600 leading-relaxed">
            {hoverLabel}{" "}
            <InfoTip term="section">
              {t(
                "Semantic section with a theme/topic (usually has a heading).",
                "Semantiline sektsioon teema/ala jaoks (tavaliselt on pealkiri).",
              )}
            </InfoTip>{" "}
            <InfoTip term="article">
              {t(
                "Self-contained content (blog post, card, etc.).",
                "Iseseisev sisuplokk (blogipostitus, kaart jne).",
              )}
            </InfoTip>
          </div>
        </div>
      ),
    },
    {
      title: t("Header", "Päis (Header)"),
      icon: PanelTop,
      code: `<header>
  <h1>My Website</h1>
  <nav>Links here</nav>
</header>`,
      result: (
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">
            {t("My Website", "Minu veebileht")}
          </h1>
          <nav className="text-sm opacity-90">
            {t("Links here", "Lingid siin")}
          </nav>
        </header>
      ),
    },
    {
      title: t("Footer", "Jalus (Footer)"),
      icon: PanelBottom,
      code: `<footer>
  <p>&copy; 2026 My Website</p>
  <p>All rights reserved</p>
</footer>`,
      result: (
        <footer className="bg-slate-800 text-white p-4 rounded-lg text-center text-sm">
          <p className="mb-1">© 2026 {t("My Website", "Minu veebileht")}</p>
          <p className="text-slate-400">
            {t("All rights reserved", "Kõik õigused kaitstud")}
          </p>
        </footer>
      ),
    },
    {
      title: t("Main", "Põhisisu (Main)"),
      icon: LayoutGrid,
      code: `<main>
  <article>
    <h2>Article Title</h2>
    <p>Main content goes here</p>
  </article>
</main>`,
      result: (
        <main className="border-2 border-green-300 bg-green-50 rounded-lg p-4">
          <article>
            <h2 className="text-lg font-bold text-green-900 mb-2">
              {t("Article Title", "Artikli pealkiri")}
            </h2>
            <p className="text-slate-700">
              {t("Main content goes here", "Põhisisu tuleb siia")}
            </p>
          </article>
        </main>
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
      <div className="text-center mb-10 pb-8 border-b-4 border-orange-300">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-orange-500 p-3 rounded-xl">
            <FileCode className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-orange-600">HTML</h1>
        </div>
        <p className="text-slate-600 text-xl">
          {t(
            "Code Examples & Visual Results",
            "Koodinäited ja visuaalsed tulemused",
          )}
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6 print:hidden">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400" />
          <input
            type="text"
            placeholder={t("Search HTML elements...", "Otsi HTML elemente...")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-400 bg-white shadow-sm"
          />
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-slate-600">
            {t(
              `Found ${filteredExamples.length} result${filteredExamples.length !== 1 ? "s" : ""}`,
              `Leitud ${filteredExamples.length} tulemus${filteredExamples.length !== 1 ? "t" : ""}`,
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
              className="border-2 border-orange-200 rounded-xl overflow-hidden bg-gradient-to-r from-orange-50 to-white"
            >
              {/* Title */}
              <div className="bg-orange-100 px-4 py-3 border-b-2 border-orange-200 flex items-center gap-2">
                <Icon className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-bold text-orange-900">
                  {example.title}
                </h3>
              </div>

              {/* Code and Result */}
              <div className="grid grid-cols-2 divide-x-2 divide-orange-200">
                {/* Left: Code */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">
                    {t("Code", "Kood")}
                  </div>
                  <pre className="font-mono text-sm text-slate-800 leading-relaxed overflow-x-auto">
                    {example.code}
                  </pre>
                </div>

                {/* Right: Result */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">
                      {t("Result", "Tulemus")}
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
      <div className="mt-10 pt-6 border-t-2 border-orange-200 text-center">
        <p className="text-sm text-slate-500">
          HTML Cheat Sheet • Basic Tags & Elements
        </p>
      </div>
    </div>
  );
}
