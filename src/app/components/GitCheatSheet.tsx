import {
  GitBranch,
  FolderGit2,
  FilePlus,
  Save,
  Upload,
  Download,
} from "lucide-react";
import { useI18n } from "../i18n";

export function GitCheatSheet() {
  const { t } = useI18n();
  const examples = [
    {
      title: "git init",
      icon: FolderGit2,
      command: "git init",
      description: t(
        "Initialize a new Git repository in the current folder",
        "Loo uude kausta Git repository (init)",
      ),
      diagram: (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="bg-slate-200 px-4 py-2 rounded-lg text-sm font-mono">
              my-project/
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-green-100 border-2 border-green-500 px-4 py-2 rounded-lg text-sm font-mono">
              my-project/ <span className="text-green-600">.git/</span>
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
            ✓ {t("Creates .git folder", "Loob .git kausta")}
            <br />✓{" "}
            {t("Starts tracking changes", "Alustab muudatuste jälgimist")}
            <br />✓ {t("Run once per project", "Tee üks kord projekti kohta")}
          </div>
        </div>
      ),
    },
    {
      title: "git add",
      icon: FilePlus,
      command: "git add .\ngit add filename.js",
      description: t(
        "Stage files for commit (prepare files to be saved)",
        "Lisa failid staging alasse (valmis commitiks)",
      ),
      diagram: (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-red-100 border-2 border-red-400 px-3 py-2 rounded text-sm">
              Modified Files
            </div>
            <span className="text-xl">→</span>
            <div className="bg-yellow-100 border-2 border-yellow-500 px-3 py-2 rounded text-sm font-semibold">
              Staging Area
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
            <span className="font-mono text-green-600">git add .</span> ={" "}
            {t("Add all files", "Lisa kõik failid")}
            <br />
            <span className="font-mono text-green-600">
              git add file.js
            </span> = {t("Add specific file", "Lisa konkreetne fail")}
          </div>
        </div>
      ),
    },
    {
      title: "git commit",
      icon: Save,
      command: 'git commit -m "Description of changes"',
      description: t(
        "Save staged changes with a message",
        "Salvesta staged muudatused koos sõnumiga",
      ),
      diagram: (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-100 border-2 border-yellow-500 px-3 py-2 rounded text-sm">
              Staged Files
            </div>
            <span className="text-xl">→</span>
            <div className="bg-green-100 border-2 border-green-500 px-3 py-2 rounded text-sm font-semibold">
              Saved Snapshot
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
            💾 {t("Creates a checkpoint", "Loob kontrollpunkti")}
            <br />
            📝 {t("Requires a message (-m)", "Vajab sõnumit (-m)")}
            <br />⏰{" "}
            {t("Records timestamp & author", "Salvestab aja ja autori")}
          </div>
        </div>
      ),
    },
    {
      title: "git push",
      icon: Upload,
      command: "git push origin main",
      description: t(
        "Upload local commits to remote repository (GitHub)",
        "Laadi commitid remote’i (nt GitHub)",
      ),
      diagram: (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 border-2 border-blue-500 px-3 py-2 rounded text-sm">
              💻 Local Repo
            </div>
            <span className="text-xl">→</span>
            <div className="bg-purple-100 border-2 border-purple-500 px-3 py-2 rounded text-sm font-semibold">
              ☁️ GitHub
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
            ↗️ {t("Uploads your commits", "Laeb commitid üles")}
            <br />
            🌐{" "}
            {t(
              "Makes code available online",
              "Teeb koodi veebis kättesaadavaks",
            )}
            <br />
            👥 {t("Shares with team", "Jagab tiimiga")}
          </div>
        </div>
      ),
    },
    {
      title: "git pull",
      icon: Download,
      command: "git pull origin main",
      description: t(
        "Download latest changes from remote repository",
        "Tõmba viimased muudatused remote’ist",
      ),
      diagram: (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-purple-100 border-2 border-purple-500 px-3 py-2 rounded text-sm">
              ☁️ GitHub
            </div>
            <span className="text-xl">→</span>
            <div className="bg-blue-100 border-2 border-blue-500 px-3 py-2 rounded text-sm font-semibold">
              💻 Local Repo
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
            ↙️ {t("Downloads updates", "Laeb uuendused alla")}
            <br />
            🔄 {t("Syncs with team changes", "Sünkib tiimi muudatustega")}
            <br />⚡{" "}
            {t("Run before starting work", "Käivita enne töö alustamist")}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-[210mm] mx-auto bg-white rounded-2xl shadow-xl p-12 print:shadow-none print:rounded-none">
      {/* Header */}
      <div className="text-center mb-10 pb-8 border-b-4 border-green-300">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-green-600 p-3 rounded-xl">
            <GitBranch className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-green-600">Git</h1>
        </div>
        <p className="text-slate-600 text-xl">
          {t("Essential Commands & Workflow", "Olulised käsud ja töövoog")}
        </p>
      </div>

      {/* Examples Grid */}
      <div className="grid grid-cols-1 gap-6">
        {examples.map((example, index) => {
          const Icon = example.icon;
          return (
            <div
              key={index}
              className="border-2 border-green-200 rounded-xl overflow-hidden bg-gradient-to-r from-green-50 to-white"
            >
              {/* Title */}
              <div className="bg-green-100 px-4 py-3 border-b-2 border-green-200 flex items-center gap-2">
                <Icon className="w-5 h-5 text-green-600" />
                <h3 className="text-lg font-bold text-green-900">
                  {example.title}
                </h3>
              </div>

              {/* Command and Diagram */}
              <div className="grid grid-cols-2 divide-x-2 divide-green-200">
                {/* Left: Command */}
                <div className="p-4 bg-slate-50">
                  <div className="text-xs text-slate-500 mb-2 font-semibold uppercase">
                    {t("Command", "Käsk")}
                  </div>
                  <pre className="font-mono text-sm text-green-700 font-bold leading-relaxed mb-4 bg-white p-3 rounded border border-green-200">
                    {example.command}
                  </pre>
                  <div className="text-sm text-slate-700 leading-relaxed">
                    {example.description}
                  </div>
                </div>

                {/* Right: Diagram */}
                <div className="p-4 bg-white flex items-center">
                  <div className="w-full">
                    <div className="text-xs text-slate-500 mb-3 font-semibold uppercase">
                      {t("Visual Diagram", "Visuaalne skeem")}
                    </div>
                    {example.diagram}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t-2 border-green-200 text-center">
        <p className="text-sm text-slate-500">
          {t(
            "Git Cheat Sheet • Version Control Commands",
            "Git spikker • Versioonihalduse käsud",
          )}
        </p>
      </div>
    </div>
  );
}
