import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useI18n } from "../i18n";

type InfoTipProps = {
  term: string;
  children: React.ReactNode;
};

/**
 * Small hover helper for inline terms like `href`, `alt`, `src`.
 * Uses the existing Radix tooltip wrapper from `components/ui/tooltip`.
 */
export function InfoTip({ term, children }: InfoTipProps) {
  const { lang } = useI18n();
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="font-mono text-slate-800 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded cursor-help">
          {term}
        </span>
      </TooltipTrigger>
      <TooltipContent sideOffset={6} className="max-w-[320px]">
        <div className="space-y-1">
          <div className="font-semibold">{term}</div>
          <div className="text-xs leading-relaxed opacity-95">{children}</div>
          <div className="pt-1 text-[10px] opacity-70">
            {lang === "et" ? "Vihje" : "Tip"}
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
