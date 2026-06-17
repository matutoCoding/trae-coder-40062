import { Bell, Search, RefreshCw, Menu } from "lucide-react";
import { usePCBStore } from "@/store";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const orders = usePCBStore((s) => s.orders);
  const pendingCount = orders.filter(
    (o) => o.status !== "completed" && o.status !== "shipped"
  ).length;

  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-neutral-100 lg:hidden">
          <Menu size={20} />
        </button>
        <div>
          <h2 className="text-lg font-semibold text-neutral-800">{title}</h2>
          {subtitle && <p className="text-xs text-neutral-500">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            placeholder="搜索工单号、客户..."
            className="pl-9 pr-4 py-2 w-72 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
          />
        </div>

        <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors">
          <RefreshCw size={18} />
        </button>

        <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors">
          <Bell size={18} />
          {pendingCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-danger-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
              {pendingCount > 9 ? "9+" : pendingCount}
            </span>
          )}
        </button>

        <div className="h-8 w-px bg-neutral-200 mx-1" />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-sm font-bold">
            管
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-neutral-700">管理员</p>
            <p className="text-[10px] text-neutral-400">在线</p>
          </div>
        </div>
      </div>
    </header>
  );
}
