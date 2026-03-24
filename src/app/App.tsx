import { useState } from 'react';
import { HtmlCheatSheet } from './components/HtmlCheatSheet';
import { CssCheatSheet } from './components/CssCheatSheet';
import { GitCheatSheet } from './components/GitCheatSheet';
import { GithubCheatSheet } from './components/GithubCheatSheet';
import { FileCode, Palette, GitBranch, Github } from 'lucide-react';

export default function App() {
  const [activeSheet, setActiveSheet] = useState<'html' | 'css' | 'git' | 'github'>('html');

  const sheets = [
    { id: 'html' as const, label: 'HTML', icon: FileCode, color: 'bg-orange-500' },
    { id: 'css' as const, label: 'CSS', icon: Palette, color: 'bg-blue-500' },
    { id: 'git' as const, label: 'Git', icon: GitBranch, color: 'bg-green-600' },
    { id: 'github' as const, label: 'GitHub', icon: Github, color: 'bg-slate-700' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8 print:p-0 print:bg-white">
      {/* Navigation */}
      <div className="max-w-[210mm] mx-auto mb-6 print:hidden">
        <div className="bg-white rounded-xl shadow-lg p-4 flex gap-3 justify-center">
          {sheets.map((sheet) => {
            const Icon = sheet.icon;
            return (
              <button
                key={sheet.id}
                onClick={() => setActiveSheet(sheet.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeSheet === sheet.id
                    ? `${sheet.color} text-white shadow-md`
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                {sheet.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Print Button */}
      <div className="max-w-[210mm] mx-auto mb-6 text-center print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition-colors"
        >
          Print Current Cheat Sheet
        </button>
      </div>

      {/* Active Cheat Sheet */}
      {activeSheet === 'html' && <HtmlCheatSheet />}
      {activeSheet === 'css' && <CssCheatSheet />}
      {activeSheet === 'git' && <GitCheatSheet />}
      {activeSheet === 'github' && <GithubCheatSheet />}
    </div>
  );
}
