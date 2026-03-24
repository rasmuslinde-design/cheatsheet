import { Github, Plus, Download, Upload, GitPullRequest, GitCommit } from 'lucide-react';

export function GithubCheatSheet() {
  const workflow = [
    {
      step: 1,
      title: 'Create Repository',
      icon: Plus,
      description: 'Start a new project on GitHub',
      actions: [
        'Go to github.com',
        'Click "New Repository"',
        'Enter name and description',
        'Choose public or private',
        'Click "Create Repository"',
      ],
      diagram: (
        <div className="space-y-2">
          <div className="bg-gradient-to-r from-slate-700 to-slate-600 text-white px-4 py-3 rounded-lg text-center font-semibold">
            github.com
          </div>
          <div className="text-center text-2xl">↓</div>
          <div className="bg-green-500 text-white px-4 py-3 rounded-lg text-center font-semibold flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            New Repository
          </div>
          <div className="text-center text-2xl">↓</div>
          <div className="bg-blue-100 border-2 border-blue-500 px-4 py-3 rounded-lg text-center font-semibold text-blue-900">
            my-project
          </div>
        </div>
      ),
    },
    {
      step: 2,
      title: 'Clone Repository',
      icon: Download,
      description: 'Download repository to your computer',
      actions: [
        'Copy repository URL from GitHub',
        'Open terminal/command prompt',
        'Run: git clone <url>',
        'Navigate into folder: cd my-project',
      ],
      diagram: (
        <div className="space-y-2">
          <div className="bg-purple-100 border-2 border-purple-500 px-4 py-3 rounded-lg text-center">
            <div className="font-semibold text-purple-900">☁️ GitHub Repository</div>
            <div className="text-xs text-purple-700 font-mono mt-1">https://github.com/user/repo</div>
          </div>
          <div className="text-center text-2xl font-bold text-green-600">↓ git clone</div>
          <div className="bg-blue-100 border-2 border-blue-500 px-4 py-3 rounded-lg text-center">
            <div className="font-semibold text-blue-900">💻 Local Computer</div>
            <div className="text-xs text-blue-700 font-mono mt-1">/my-project/</div>
          </div>
        </div>
      ),
    },
    {
      step: 3,
      title: 'Make Changes & Commit',
      icon: GitCommit,
      description: 'Edit files and save changes',
      actions: [
        'Edit your files (HTML, CSS, etc.)',
        'Save your work',
        'Stage changes: git add .',
        'Commit: git commit -m "message"',
      ],
      diagram: (
        <div className="space-y-2">
          <div className="bg-slate-100 border-2 border-slate-300 px-4 py-2 rounded-lg text-sm">
            ✏️ Edit files
          </div>
          <div className="text-center">↓</div>
          <div className="bg-yellow-100 border-2 border-yellow-500 px-4 py-2 rounded-lg text-sm">
            <span className="font-mono text-green-600">git add .</span>
          </div>
          <div className="text-center">↓</div>
          <div className="bg-green-100 border-2 border-green-500 px-4 py-2 rounded-lg text-sm">
            <span className="font-mono text-green-700">git commit -m "..."</span>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded mt-2">
            💾 Changes saved locally
          </div>
        </div>
      ),
    },
    {
      step: 4,
      title: 'Push to GitHub',
      icon: Upload,
      description: 'Upload your commits to GitHub',
      actions: [
        'Run: git push origin main',
        'Enter credentials if needed',
        'Wait for upload to complete',
        'Refresh GitHub page to see changes',
      ],
      diagram: (
        <div className="space-y-2">
          <div className="bg-blue-100 border-2 border-blue-500 px-4 py-3 rounded-lg text-center">
            <div className="font-semibold text-blue-900">💻 Local Commits</div>
            <div className="text-xs text-blue-700 mt-1">Your saved changes</div>
          </div>
          <div className="text-center text-2xl font-bold text-purple-600">↑ git push</div>
          <div className="bg-purple-100 border-2 border-purple-500 px-4 py-3 rounded-lg text-center">
            <div className="font-semibold text-purple-900">☁️ GitHub</div>
            <div className="text-xs text-purple-700 mt-1">Changes now online</div>
          </div>
        </div>
      ),
    },
    {
      step: 5,
      title: 'Pull Request (Optional)',
      icon: GitPullRequest,
      description: 'Propose changes for review (team projects)',
      actions: [
        'Click "Pull Request" on GitHub',
        'Select branches to compare',
        'Add title and description',
        'Request review from teammates',
        'Merge when approved',
      ],
      diagram: (
        <div className="space-y-2">
          <div className="bg-orange-100 border-2 border-orange-500 px-4 py-3 rounded-lg text-center text-sm">
            <div className="font-semibold text-orange-900">Your Branch</div>
            <div className="text-xs text-orange-700">feature-new-design</div>
          </div>
          <div className="text-center text-xl">↓ Pull Request</div>
          <div className="bg-yellow-100 border-2 border-yellow-500 px-3 py-2 rounded-lg text-center text-sm">
            👥 Team Review
          </div>
          <div className="text-center text-xl">↓ Merge</div>
          <div className="bg-green-100 border-2 border-green-500 px-4 py-3 rounded-lg text-center text-sm">
            <div className="font-semibold text-green-900">Main Branch</div>
            <div className="text-xs text-green-700">✓ Changes approved</div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-[210mm] mx-auto bg-white rounded-2xl shadow-xl p-12 print:shadow-none print:rounded-none">
      {/* Header */}
      <div className="text-center mb-10 pb-8 border-b-4 border-slate-300">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-slate-700 p-3 rounded-xl">
            <Github className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-slate-700">GitHub</h1>
        </div>
        <p className="text-slate-600 text-xl">Complete Workflow Guide</p>
      </div>

      {/* Workflow Steps */}
      <div className="grid grid-cols-1 gap-6">
        {workflow.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="border-2 border-slate-300 rounded-xl overflow-hidden bg-gradient-to-r from-slate-50 to-white"
            >
              {/* Title */}
              <div className="bg-slate-100 px-4 py-3 border-b-2 border-slate-300 flex items-center gap-3">
                <div className="bg-slate-700 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  {item.step}
                </div>
                <Icon className="w-5 h-5 text-slate-600" />
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              </div>

              {/* Steps and Diagram */}
              <div className="grid grid-cols-2 divide-x-2 divide-slate-300">
                {/* Left: Actions */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">Steps</div>
                  <p className="text-sm text-slate-700 mb-3 font-semibold">{item.description}</p>
                  <ul className="space-y-2">
                    {item.actions.map((action, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-slate-400 font-bold min-w-[20px]">{idx + 1}.</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Diagram */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">Workflow Diagram</div>
                    {item.diagram}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t-2 border-slate-300 text-center">
        <p className="text-sm text-slate-500">GitHub Cheat Sheet • Complete Project Workflow</p>
      </div>
    </div>
  );
}
