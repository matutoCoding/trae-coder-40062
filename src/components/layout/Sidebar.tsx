import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileSearch,
  Drill,
  Zap,
  Layers,
  Sparkles,
  CircuitBoard,
  ClipboardCheck,
  ClipboardList,
  Settings,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "工作台", icon: LayoutDashboard },
  { to: "/orders", label: "工单管理", icon: ClipboardList },
  { to: "/review", label: "设计文件审查", icon: FileSearch },
  { to: "/drilling", label: "开料钻孔", icon: Drill },
  { to: "/plating", label: "图形电镀", icon: Zap },
  { to: "/solder-mask", label: "阻焊字符", icon: Layers },
  { to: "/surface", label: "表面处理", icon: Sparkles },
  { to: "/testing", label: "电测成型", icon: CircuitBoard },
  { to: "/final-inspection", label: "出货检验", icon: ClipboardCheck },
  { to: "/settings", label: "基础配置", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-60 h-screen bg-gradient-to-b from-neutral-900 to-neutral-800 text-white flex flex-col fixed left-0 top-0 z-40 shadow-xl">
      <div className="h-16 flex items-center gap-3 px-5 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
          <Cpu size={22} />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wide">PCB 智能工厂</h1>
          <p className="text-[11px] text-neutral-400">生产管理系统 v2.0</p>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto scrollbar-thin">
        <p className="px-3 mb-2 text-[11px] text-neutral-500 font-medium uppercase tracking-wider">
          导航菜单
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                      isActive
                        ? "bg-primary-600 text-white shadow-lg shadow-primary-900/40"
                        : "text-neutral-300 hover:bg-white/5 hover:text-white"
                    )
                  }
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-sm font-bold">
            管
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">系统管理员</p>
            <p className="text-[11px] text-neutral-400 truncate">admin@pcbfactory.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
