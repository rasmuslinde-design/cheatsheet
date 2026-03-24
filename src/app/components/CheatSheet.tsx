import { Code, Palette, GitBranch, Github, FileCode, Link } from 'lucide-react';

export function CheatSheet() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8 print:p-0 print:bg-white">
      <div className="max-w-[210mm] mx-auto bg-white rounded-2xl shadow-xl p-12 print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="text-center mb-10 pb-8 border-b-2 border-blue-200">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Web Development Cheat Sheet
          </h1>
          <p className="text-slate-600 text-lg">HTML • CSS • Git • GitHub</p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* HTML Basics */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-500 p-2 rounded-lg">
                <FileCode className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-orange-900">HTML Basics</h2>
            </div>
            
            <h3 className="font-semibold text-orange-800 mb-2 text-sm">Basic Structure</h3>
            <div className="bg-white rounded-lg p-3 mb-4 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`<!DOCTYPE html>
<html>
  <head>
    <title>Page Title</title>
  </head>
  <body>
    <!-- Content here -->
  </body>
</html>`}</pre>
            </div>

            <h3 className="font-semibold text-orange-800 mb-2 text-sm">Common Tags</h3>
            <div className="bg-white rounded-lg p-3 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`<h1>Heading</h1>
<p>Paragraph</p>
<a href="url">Link</a>
<img src="image.jpg" alt="desc">
<div>Container</div>
<span>Inline text</span>`}</pre>
            </div>
          </div>

          {/* CSS Basics */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-blue-900">CSS Basics</h2>
            </div>
            
            <h3 className="font-semibold text-blue-800 mb-2 text-sm">Common Properties</h3>
            <div className="bg-white rounded-lg p-3 mb-4 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`color: #333;
background-color: #fff;
font-size: 16px;
margin: 10px;
padding: 20px;
border: 1px solid #ddd;`}</pre>
            </div>

            <h3 className="font-semibold text-blue-800 mb-2 text-sm">Selectors</h3>
            <div className="bg-white rounded-lg p-3 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`.class { }    /* Class */
#id { }       /* ID */
element { }   /* Element */
div p { }     /* Descendant */`}</pre>
            </div>
          </div>

          {/* HTML + CSS Connection */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-500 p-2 rounded-lg">
                <Link className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-purple-900">Connect HTML + CSS</h2>
            </div>
            
            <h3 className="font-semibold text-purple-800 mb-2 text-sm">Link Stylesheet</h3>
            <div className="bg-white rounded-lg p-3 mb-4 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`<head>
  <link rel="stylesheet" 
        href="style.css">
</head>`}</pre>
            </div>

            <h3 className="font-semibold text-purple-800 mb-2 text-sm">Inline Style</h3>
            <div className="bg-white rounded-lg p-3 font-mono text-xs leading-relaxed shadow-sm">
              <pre className="text-slate-800">{`<div style="color: blue;">
  Text
</div>`}</pre>
            </div>
          </div>

          {/* Git Commands */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-600 p-2 rounded-lg">
                <GitBranch className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-green-900">Git Commands</h2>
            </div>
            
            <div className="bg-white rounded-lg p-3 font-mono text-xs leading-relaxed shadow-sm space-y-2">
              <div className="border-b border-green-100 pb-2">
                <code className="text-green-700 font-semibold">git init</code>
                <p className="text-slate-600 text-[10px] mt-1">Initialize repository</p>
              </div>
              <div className="border-b border-green-100 pb-2">
                <code className="text-green-700 font-semibold">git add .</code>
                <p className="text-slate-600 text-[10px] mt-1">Stage all changes</p>
              </div>
              <div className="border-b border-green-100 pb-2">
                <code className="text-green-700 font-semibold">git commit -m "message"</code>
                <p className="text-slate-600 text-[10px] mt-1">Save changes</p>
              </div>
              <div className="border-b border-green-100 pb-2">
                <code className="text-green-700 font-semibold">git push</code>
                <p className="text-slate-600 text-[10px] mt-1">Upload to remote</p>
              </div>
              <div>
                <code className="text-green-700 font-semibold">git pull</code>
                <p className="text-slate-600 text-[10px] mt-1">Download updates</p>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Workflow - Full Width */}
        <div className="mt-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-slate-700 p-2 rounded-lg">
              <Github className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">GitHub Workflow</h2>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-slate-200">
              <div className="bg-slate-100 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">
                <span className="font-bold text-slate-700">1</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2 text-sm">Create Repo</h3>
              <p className="text-[10px] text-slate-600 mb-2">On GitHub.com</p>
              <code className="text-[10px] bg-slate-50 px-2 py-1 rounded block font-mono text-slate-700">New Repository</code>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-slate-200">
              <div className="bg-slate-100 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">
                <span className="font-bold text-slate-700">2</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2 text-sm">Clone</h3>
              <p className="text-[10px] text-slate-600 mb-2">Copy to computer</p>
              <code className="text-[10px] bg-slate-50 px-2 py-1 rounded block font-mono text-slate-700 break-all">git clone url</code>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-slate-200">
              <div className="bg-slate-100 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">
                <span className="font-bold text-slate-700">3</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2 text-sm">Commit</h3>
              <p className="text-[10px] text-slate-600 mb-2">Save changes</p>
              <code className="text-[10px] bg-slate-50 px-2 py-1 rounded block font-mono text-slate-700">git commit</code>
            </div>

            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-slate-200">
              <div className="bg-slate-100 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">
                <span className="font-bold text-slate-700">4</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2 text-sm">Push</h3>
              <p className="text-[10px] text-slate-600 mb-2">Upload to GitHub</p>
              <code className="text-[10px] bg-slate-50 px-2 py-1 rounded block font-mono text-slate-700">git push</code>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-500">Quick Reference Guide for Web Development Beginners • Keep this handy while coding!</p>
        </div>
      </div>

      {/* Print instruction */}
      <div className="text-center mt-6 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-colors"
        >
          Print Cheat Sheet
        </button>
      </div>
    </div>
  );
}
