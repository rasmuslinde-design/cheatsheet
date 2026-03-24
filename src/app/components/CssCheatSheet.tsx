import { useState } from 'react';
import { Palette, Droplet, Type, Square, Maximize2, Tag, Search, Grid3x3, Move, AlignCenter, MousePointer, Ruler } from 'lucide-react';

export function CssCheatSheet() {
  const [searchTerm, setSearchTerm] = useState('');

  const examples = [
    {
      title: 'Color',
      icon: Droplet,
      code: `.text {
  color: #3b82f6;
}`,
      result: (
        <div className="text-blue-500 text-lg font-semibold">
          This text is blue
        </div>
      ),
    },
    {
      title: 'Background Color',
      icon: Square,
      code: `.box {
  background-color: #fbbf24;
  padding: 20px;
}`,
      result: (
        <div className="bg-amber-400 p-5 rounded-lg inline-block">
          <span className="text-slate-900 font-semibold">Colored Background</span>
        </div>
      ),
    },
    {
      title: 'Font Size',
      icon: Type,
      code: `.small { font-size: 14px; }
.medium { font-size: 18px; }
.large { font-size: 24px; }`,
      result: (
        <div className="space-y-2">
          <div className="text-sm text-slate-700">Small text (14px)</div>
          <div className="text-lg text-slate-700">Medium text (18px)</div>
          <div className="text-2xl text-slate-700">Large text (24px)</div>
        </div>
      ),
    },
    {
      title: 'Border',
      icon: Square,
      code: `.bordered {
  border: 3px solid #ef4444;
  border-radius: 8px;
}`,
      result: (
        <div className="border-4 border-red-500 rounded-lg p-4 inline-block">
          <span className="text-slate-700">Box with border</span>
        </div>
      ),
    },
    {
      title: 'Margin & Padding',
      icon: Maximize2,
      code: `.spaced {
  margin: 20px;
  padding: 15px;
}`,
      result: (
        <div className="inline-block">
          <div className="bg-blue-100 p-5">
            <div className="bg-green-100 p-4">
              <div className="bg-white p-3 text-sm text-slate-700">
                <div className="font-semibold mb-1">Content</div>
                <div className="text-xs">Green = Padding</div>
                <div className="text-xs">Blue = Margin</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Class vs ID',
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
            Class: Use many times<br />
            ID: Use once per page
          </div>
        </div>
      ),
    },
    {
      title: 'Flexbox',
      icon: AlignCenter,
      code: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}`,
      result: (
        <div className="flex justify-center items-center gap-2.5 border-2 border-purple-300 p-4 rounded-lg bg-purple-50">
          <div className="bg-blue-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">1</div>
          <div className="bg-green-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">2</div>
          <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded font-bold">3</div>
        </div>
      ),
    },
    {
      title: 'Grid Layout',
      icon: Grid3x3,
      code: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}`,
      result: (
        <div className="grid grid-cols-3 gap-2.5 border-2 border-indigo-300 p-4 rounded-lg bg-indigo-50">
          <div className="bg-purple-500 text-white p-3 text-center rounded text-sm font-bold">A</div>
          <div className="bg-pink-500 text-white p-3 text-center rounded text-sm font-bold">B</div>
          <div className="bg-red-500 text-white p-3 text-center rounded text-sm font-bold">C</div>
          <div className="bg-orange-500 text-white p-3 text-center rounded text-sm font-bold">D</div>
          <div className="bg-amber-500 text-white p-3 text-center rounded text-sm font-bold">E</div>
          <div className="bg-lime-500 text-white p-3 text-center rounded text-sm font-bold">F</div>
        </div>
      ),
    },
    {
      title: 'Display Properties',
      icon: Square,
      code: `/* Block - takes full width */
.block { display: block; }

/* Inline - stays in line */
.inline { display: inline; }

/* Hide element */
.hidden { display: none; }`,
      result: (
        <div className="space-y-3 text-sm">
          <div className="bg-blue-200 p-2 rounded font-semibold">Block (full width)</div>
          <div>
            <span className="bg-green-200 px-2 py-1 rounded font-semibold mr-2">Inline 1</span>
            <span className="bg-green-200 px-2 py-1 rounded font-semibold">Inline 2</span>
          </div>
          <div className="text-slate-600 text-xs italic">display: none hides element completely</div>
        </div>
      ),
    },
    {
      title: 'Position: Relative',
      icon: Move,
      code: `.box {
  position: relative;
  top: 20px;
  left: 30px;
}`,
      result: (
        <div className="border-2 border-dashed border-slate-300 p-4 rounded-lg bg-slate-50 relative h-32">
          <div className="absolute top-0 left-0 w-16 h-16 border-2 border-slate-300 rounded bg-slate-200 opacity-50"></div>
          <div className="relative top-5 left-8 w-16 h-16 bg-blue-500 rounded shadow-lg flex items-center justify-center text-white text-xs font-bold">
            Moved
          </div>
        </div>
      ),
    },
    {
      title: 'Position: Absolute',
      icon: Move,
      code: `.parent { position: relative; }
.child {
  position: absolute;
  top: 10px;
  right: 10px;
}`,
      result: (
        <div className="relative border-2 border-purple-300 p-4 rounded-lg bg-purple-50 h-28">
          <div className="text-sm text-slate-700 mb-2">Parent (relative)</div>
          <div className="absolute top-2.5 right-2.5 bg-orange-500 text-white px-3 py-1.5 rounded text-xs font-bold">
            Child (absolute)
          </div>
        </div>
      ),
    },
    {
      title: 'Position: Fixed & Sticky',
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
            Fixed (stays in viewport)
          </div>
          <div className="bg-yellow-500 text-slate-900 px-3 py-2 rounded font-bold text-center">
            Sticky (sticks when scrolled to)
          </div>
          <div className="text-slate-600 italic mt-2">Try scrolling the page to see sticky in action</div>
        </div>
      ),
    },
    {
      title: 'Font Family',
      icon: Type,
      code: `.text {
  font-family: Arial, sans-serif;
}
/* Always add fallback fonts */`,
      result: (
        <div className="space-y-2">
          <div style={{ fontFamily: 'serif' }} className="text-slate-700">Serif font (Times)</div>
          <div style={{ fontFamily: 'sans-serif' }} className="text-slate-700">Sans-serif font (Arial)</div>
          <div style={{ fontFamily: 'monospace' }} className="text-slate-700">Monospace font (Courier)</div>
        </div>
      ),
    },
    {
      title: 'Text Alignment',
      icon: AlignCenter,
      code: `.left { text-align: left; }
.center { text-align: center; }
.right { text-align: right; }`,
      result: (
        <div className="space-y-2 text-sm border-2 border-slate-200 rounded p-3">
          <div className="text-left text-slate-700">Left aligned</div>
          <div className="text-center text-slate-700 font-semibold">Center aligned</div>
          <div className="text-right text-slate-700">Right aligned</div>
        </div>
      ),
    },
    {
      title: 'Text Decoration',
      icon: Type,
      code: `a { text-decoration: none; }
.underline { text-decoration: underline; }
.line-through { text-decoration: line-through; }`,
      result: (
        <div className="space-y-2 text-sm">
          <div className="no-underline text-blue-600">Link without underline</div>
          <div className="underline text-slate-700">Underlined text</div>
          <div className="line-through text-slate-700">Strikethrough text</div>
        </div>
      ),
    },
    {
      title: 'Line Height',
      icon: Type,
      code: `.tight { line-height: 1.2; }
.normal { line-height: 1.6; }
.spacious { line-height: 2.0; }`,
      result: (
        <div className="space-y-3 text-xs">
          <div style={{ lineHeight: '1.2' }} className="bg-red-50 p-2 rounded">
            Tight line height (1.2) makes text compact and harder to read over multiple lines
          </div>
          <div style={{ lineHeight: '1.6' }} className="bg-green-50 p-2 rounded">
            Normal line height (1.6) is comfortable for reading
          </div>
          <div style={{ lineHeight: '2.0' }} className="bg-blue-50 p-2 rounded">
            Spacious line height (2.0) creates lots of breathing room
          </div>
        </div>
      ),
    },
    {
      title: 'Box Sizing',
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
            <div className="text-slate-600">width + padding = larger than expected</div>
          </div>
          <div className="bg-green-100 border-2 border-green-400 p-3 rounded">
            <div className="font-bold mb-1">With box-sizing: border-box ✓</div>
            <div className="text-slate-600">width includes padding & border</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Width & Max-Width',
      icon: Maximize2,
      code: `.image {
  width: 100%;
  max-width: 400px;
}
/* Image won't overflow on mobile */`,
      result: (
        <div className="space-y-2">
          <div className="bg-blue-200 h-12 rounded" style={{ width: '100%', maxWidth: '200px' }}>
            <div className="text-xs p-2 text-slate-700">max-width: 200px</div>
          </div>
          <div className="text-xs text-slate-600 italic">Won't exceed max-width, even on large screens</div>
        </div>
      ),
    },
    {
      title: 'Hover Effect',
      icon: MousePointer,
      code: `button:hover {
  background-color: #2563eb;
  transform: scale(1.05);
}`,
      result: (
        <button className="bg-blue-500 hover:bg-blue-700 hover:scale-105 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
          Hover over me!
        </button>
      ),
    },
    {
      title: 'Active & Focus',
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
            Click me (active)
          </button>
          <input
            type="text"
            placeholder="Click to focus"
            className="border-2 border-slate-300 focus:border-blue-500 focus:outline-blue-500 rounded px-3 py-2 w-full"
          />
        </div>
      ),
    },
    {
      title: 'CSS Units',
      icon: Ruler,
      code: `px   - Fixed pixels (16px)
rem  - Relative to root font (1.5rem)
%    - Percentage of parent (50%)
vh   - Viewport height (100vh)
vw   - Viewport width (50vw)`,
      result: (
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="bg-red-500 rounded" style={{ width: '32px', height: '32px' }}></div>
            <span className="text-slate-700">32px (fixed)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 rounded" style={{ width: '2rem', height: '2rem' }}></div>
            <span className="text-slate-700">2rem (scales with font)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-green-500 rounded h-8" style={{ width: '75%' }}></div>
            <span className="text-slate-700">75% (of parent)</span>
          </div>
          <div className="text-slate-600 italic mt-2">vh/vw are relative to browser window size</div>
        </div>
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
      <div className="text-center mb-10 pb-8 border-b-4 border-blue-300">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-blue-500 p-3 rounded-xl">
            <Palette className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-blue-600">CSS</h1>
        </div>
        <p className="text-slate-600 text-xl">Styling Examples & Visual Results</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6 print:hidden">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
          <input
            type="text"
            placeholder="Search CSS properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 bg-white shadow-sm"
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
              className="border-2 border-blue-200 rounded-xl overflow-hidden bg-gradient-to-r from-blue-50 to-white"
            >
              {/* Title */}
              <div className="bg-blue-100 px-4 py-3 border-b-2 border-blue-200 flex items-center gap-2">
                <Icon className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-blue-900">{example.title}</h3>
              </div>

              {/* Code and Result */}
              <div className="grid grid-cols-2 divide-x-2 divide-blue-200">
                {/* Left: Code */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">CSS Code</div>
                  <pre className="font-mono text-sm text-slate-800 leading-relaxed overflow-x-auto">
                    {example.code}
                  </pre>
                </div>

                {/* Right: Result */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">Visual Result</div>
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
        <p className="text-sm text-slate-500">CSS Cheat Sheet • Styling Properties & Selectors</p>
      </div>
    </div>
  );
}