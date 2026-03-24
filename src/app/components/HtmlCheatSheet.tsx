import { useState } from 'react';
import { FileCode, Heading, Type, Link as LinkIcon, Image as ImageIcon, Box, List, Search, SquareCheck, AlignJustify, Table, Navigation, Layout, PanelTop, PanelBottom, LayoutGrid } from 'lucide-react';

export function HtmlCheatSheet() {
  const [searchTerm, setSearchTerm] = useState('');

  const examples = [
    {
      title: 'Headings',
      icon: Heading,
      code: `<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Section Title</h3>`,
      result: (
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Main Heading</h1>
          <h2 className="text-2xl font-bold text-slate-800">Subheading</h2>
          <h3 className="text-xl font-bold text-slate-700">Section Title</h3>
        </div>
      ),
    },
    {
      title: 'Paragraph',
      icon: Type,
      code: `<p>This is a paragraph of text.
It can contain multiple lines
and will wrap automatically.</p>`,
      result: (
        <p className="text-slate-700 leading-relaxed">
          This is a paragraph of text. It can contain multiple lines and will wrap automatically.
        </p>
      ),
    },
    {
      title: 'Link',
      icon: LinkIcon,
      code: `<a href="https://example.com">
  Click here to visit
</a>`,
      result: (
        <a href="https://example.com" className="text-blue-600 underline hover:text-blue-800">
          Click here to visit
        </a>
      ),
    },
    {
      title: 'Image',
      icon: ImageIcon,
      code: `<img 
  src="photo.jpg" 
  alt="Description"
  width="200"
/>`,
      result: (
        <div className="bg-gradient-to-br from-purple-200 to-pink-200 w-48 h-32 rounded-lg flex items-center justify-center shadow-md">
          <span className="text-slate-700 font-semibold">Image Preview</span>
        </div>
      ),
    },
    {
      title: 'Container (Div)',
      icon: Box,
      code: `<div>
  <p>Content inside a div</p>
  <p>Groups elements together</p>
</div>`,
      result: (
        <div className="border-2 border-orange-300 rounded-lg p-4 bg-orange-50">
          <p className="text-slate-700 mb-2">Content inside a div</p>
          <p className="text-slate-700">Groups elements together</p>
        </div>
      ),
    },
    {
      title: 'List',
      icon: List,
      code: `<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>`,
      result: (
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>First item</li>
          <li>Second item</li>
          <li>Third item</li>
        </ul>
      ),
    },
    {
      title: 'Form',
      icon: SquareCheck,
      code: `<form>
  <label>Name:</label>
  <input type="text">
  <button>Submit</button>
</form>`,
      result: (
        <div className="border-2 border-slate-200 rounded-lg p-4 bg-white space-y-3">
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-slate-700">Name:</label>
            <input type="text" className="border border-slate-300 rounded px-3 py-1.5 w-full" placeholder="Enter your name" />
          </div>
          <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 font-semibold">Submit</button>
        </div>
      ),
    },
    {
      title: 'Label & Button',
      icon: SquareCheck,
      code: `<label for="email">Email:</label>
<input type="email" id="email">
<button type="submit">Send</button>`,
      result: (
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-slate-700">Email:</label>
            <input type="email" className="border border-slate-300 rounded px-3 py-1.5 w-full" placeholder="you@example.com" />
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded font-semibold">Send</button>
        </div>
      ),
    },
    {
      title: 'Table',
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
        <table className="border-collapse border border-slate-300 text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-4 py-2 font-bold text-slate-900">Name</th>
              <th className="border border-slate-300 px-4 py-2 font-bold text-slate-900">Age</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-300 px-4 py-2 text-slate-700">Anna</td>
              <td className="border border-slate-300 px-4 py-2 text-slate-700">14</td>
            </tr>
            <tr className="bg-slate-50">
              <td className="border border-slate-300 px-4 py-2 text-slate-700">Mark</td>
              <td className="border border-slate-300 px-4 py-2 text-slate-700">15</td>
            </tr>
          </tbody>
        </table>
      ),
    },
    {
      title: 'Navigation',
      icon: Navigation,
      code: `<nav>
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
</nav>`,
      result: (
        <nav className="flex gap-4 bg-slate-700 px-4 py-3 rounded-lg">
          <a href="#home" className="text-white hover:text-orange-300 font-semibold">Home</a>
          <a href="#about" className="text-white hover:text-orange-300 font-semibold">About</a>
          <a href="#contact" className="text-white hover:text-orange-300 font-semibold">Contact</a>
        </nav>
      ),
    },
    {
      title: 'Section',
      icon: Layout,
      code: `<section>
  <h2>About Us</h2>
  <p>Welcome to our website.</p>
</section>`,
      result: (
        <section className="border-2 border-purple-200 bg-purple-50 rounded-lg p-4">
          <h2 className="text-xl font-bold text-purple-900 mb-2">About Us</h2>
          <p className="text-slate-700">Welcome to our website.</p>
        </section>
      ),
    },
    {
      title: 'Header',
      icon: PanelTop,
      code: `<header>
  <h1>My Website</h1>
  <nav>Links here</nav>
</header>`,
      result: (
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">My Website</h1>
          <nav className="text-sm opacity-90">Links here</nav>
        </header>
      ),
    },
    {
      title: 'Footer',
      icon: PanelBottom,
      code: `<footer>
  <p>&copy; 2026 My Website</p>
  <p>All rights reserved</p>
</footer>`,
      result: (
        <footer className="bg-slate-800 text-white p-4 rounded-lg text-center text-sm">
          <p className="mb-1">© 2026 My Website</p>
          <p className="text-slate-400">All rights reserved</p>
        </footer>
      ),
    },
    {
      title: 'Main',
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
            <h2 className="text-lg font-bold text-green-900 mb-2">Article Title</h2>
            <p className="text-slate-700">Main content goes here</p>
          </article>
        </main>
      ),
    },
  ];

  const filteredExamples = examples.filter(example =>
    example.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    example.code.toLowerCase().includes(searchTerm.toLowerCase())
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
        <p className="text-slate-600 text-xl">Code Examples & Visual Results</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6 print:hidden">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400" />
          <input
            type="text"
            placeholder="Search HTML elements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-400 bg-white shadow-sm"
          />
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-slate-600">
            Found {filteredExamples.length} result{filteredExamples.length !== 1 ? 's' : ''}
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
                <h3 className="text-lg font-bold text-orange-900">{example.title}</h3>
              </div>

              {/* Code and Result */}
              <div className="grid grid-cols-2 divide-x-2 divide-orange-200">
                {/* Left: Code */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">Code</div>
                  <pre className="font-mono text-sm text-slate-800 leading-relaxed overflow-x-auto">
                    {example.code}
                  </pre>
                </div>

                {/* Right: Result */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">Result</div>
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
        <p className="text-sm text-slate-500">HTML Cheat Sheet • Basic Tags & Elements</p>
      </div>
    </div>
  );
}
