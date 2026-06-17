import { CheckCircle2, Circle, Clock, AlertCircle } from "lucide-react";
import { ProcessRecord, PROCESS_FLOW, PROCESS_NAMES } from "@/types";
import { cn } from "@/lib/utils";

interface ProcessFlowProps {
  processes: ProcessRecord[];
  compact?: boolean;
}

export function ProcessFlow({ processes, compact = false }: ProcessFlowProps) {
  return (
    <div className={cn("flex items-center", compact ? "gap-1" : "gap-0 flex-wrap")}>
      {PROCESS_FLOW.map((type, idx) => {
        const proc = processes.find((p) => p.type === type);
        const status = proc?.status || "pending";
        const isLast = idx === PROCESS_FLOW.length - 1;

        const statusStyles = {
          pending: "bg-neutral-200 text-neutral-400",
          in_progress: "bg-primary-600 text-white ring-4 ring-primary-100 animate-pulse",
          completed: "bg-success-600 text-white",
          failed: "bg-danger-600 text-white",
        };

        const Icon =
          status === "completed"
            ? CheckCircle2
            : status === "in_progress"
            ? Clock
            : status === "failed"
            ? AlertCircle
            : Circle;

        return (
          <div key={type} className={cn("flex items-center", compact ? "" : "flex-1 min-w-[100px]")}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex items-center justify-center rounded-full transition-all duration-300",
                  compact ? "w-5 h-5" : "w-8 h-8",
                  statusStyles[status]
                )}
              >
                <Icon size={compact ? 12 : 16} />
              </div>
              {!compact && (
                <span className="text-[11px] text-neutral-600 text-center leading-tight max-w-[90px]">
                  {PROCESS_NAMES[type].replace(/[\(（].*[\)）]/g, "").slice(0, 6)}
                </span>
              )}
            </div>
            {!isLast && (
              <div
                className={cn(
                  compact ? "w-3 h-0.5" : "flex-1 h-0.5 mx-1",
                  status === "completed" ? "bg-success-400" : "bg-neutral-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
