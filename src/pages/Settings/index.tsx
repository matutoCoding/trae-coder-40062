import { useState } from "react";
import { usePCBStore } from "@/store";
import { Badge } from "@/components/ui/Badge";
import { Users, Package, Cpu } from "lucide-react";

type TabType = "customer" | "material" | "equipment";

const getStockStatus = (stock: number, unit: string) => {
  if (unit === "kg") {
    if (stock < 50) return { variant: "danger" as const, label: "库存预警" };
    if (stock < 100) return { variant: "warning" as const, label: "库存偏低" };
    return { variant: "success" as const, label: "库存充足" };
  }
  if (stock < 500) return { variant: "danger" as const, label: "库存预警" };
  if (stock < 1000) return { variant: "warning" as const, label: "库存偏低" };
  return { variant: "success" as const, label: "库存充足" };
};

const getEquipmentStatus = (status: "running" | "idle" | "maintenance") => {
  const map = {
    running: { variant: "success" as const, label: "运行中" },
    idle: { variant: "info" as const, label: "待机" },
    maintenance: { variant: "warning" as const, label: "维护中" },
  };
  return map[status];
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("customer");
  const { customers, materials, equipments } = usePCBStore();

  const tabs: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: "customer", label: "客户管理", icon: <Users size={18} /> },
    { key: "material", label: "物料管理", icon: <Package size={18} /> },
    { key: "equipment", label: "设备管理", icon: <Cpu size={18} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">基础配置</h1>
      </div>

      <div className="pcb-card p-1.5 inline-flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.key
                ? "bg-primary-700 text-white shadow-sm"
                : "text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pcb-card">
        {activeTab === "customer" && (
          <div className="overflow-x-auto">
            <table className="pcb-table">
              <thead>
                <tr>
                  <th>客户名称</th>
                  <th>联系人</th>
                  <th>电话</th>
                  <th>邮箱</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="font-medium text-neutral-900">{customer.name}</td>
                    <td>{customer.contact}</td>
                    <td>{customer.phone}</td>
                    <td className="text-neutral-500">{customer.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "material" && (
          <div className="overflow-x-auto">
            <table className="pcb-table">
              <thead>
                <tr>
                  <th>物料名称</th>
                  <th>规格</th>
                  <th>库存数量</th>
                  <th>单位</th>
                  <th>库存状态</th>
                </tr>
              </thead>
              <tbody>
                {materials.map((material) => {
                  const status = getStockStatus(material.stock, material.unit);
                  return (
                    <tr key={material.id}>
                      <td className="font-medium text-neutral-900">{material.name}</td>
                      <td>{material.spec}</td>
                      <td>{material.stock.toLocaleString()}</td>
                      <td>{material.unit}</td>
                      <td>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "equipment" && (
          <div className="overflow-x-auto">
            <table className="pcb-table">
              <thead>
                <tr>
                  <th>设备名称</th>
                  <th>型号</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {equipments.map((equipment) => {
                  const status = getEquipmentStatus(equipment.status);
                  return (
                    <tr key={equipment.id}>
                      <td className="font-medium text-neutral-900">{equipment.name}</td>
                      <td>{equipment.model}</td>
                      <td>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
