import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

const pageTitles: Record<string, { title: string; subtitle?: string }> = {
  "/": { title: "工作台", subtitle: "生产数据概览与关键指标监控" },
  "/orders": { title: "工单管理", subtitle: "生产工单创建、查询与进度跟踪" },
  "/review": { title: "设计文件审查", subtitle: "Gerber文件审查、DRC检查与工艺评估" },
  "/drilling": { title: "开料钻孔", subtitle: "覆铜板开料、数控钻孔工序管理" },
  "/plating": { title: "图形电镀", subtitle: "孔金属化沉铜、图形电镀加厚" },
  "/solder-mask": { title: "阻焊字符", subtitle: "阻焊油墨印刷、字符丝印" },
  "/surface": { title: "表面处理", subtitle: "沉金、喷锡等表面处理工艺管理" },
  "/testing": { title: "电测成型", subtitle: "飞针电测、外形锣边、阻抗测试" },
  "/final-inspection": { title: "出货检验", subtitle: "AOI检验、成品终检与出货确认" },
  "/settings": { title: "基础配置", subtitle: "客户资料、物料、设备与工艺参数" },
};

export function Layout() {
  const location = useLocation();
  const pageInfo = pageTitles[location.pathname] || { title: "PCB管理系统", subtitle: "" };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Sidebar />
      <div className="ml-60">
        <Header title={pageInfo.title} subtitle={pageInfo.subtitle} />
        <main className="p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
