import { usePCBStore } from "@/store";
import { ProcessFlow } from "@/components/ui/ProcessFlow";
import { OrderStatusBadge } from "@/components/ui/StatusBadge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  TrendingUp,
  ClipboardList,
  CheckCircle,
  Target,
  Calendar,
} from "lucide-react";

export default function Dashboard() {
  const { dailyStats, orders } = usePCBStore();

  const recentOrders = orders.slice(0, 8);

  const statCards = [
    {
      title: "今日新增工单",
      value: dailyStats.todayOrders,
      icon: ClipboardList,
      color: "text-primary-600",
      bgColor: "bg-primary-50",
    },
    {
      title: "生产中数量",
      value: dailyStats.inProduction,
      icon: TrendingUp,
      color: "text-warning-600",
      bgColor: "bg-warning-50",
    },
    {
      title: "今日完成数",
      value: dailyStats.completed,
      icon: CheckCircle,
      color: "text-success-600",
      bgColor: "bg-success-50",
    },
    {
      title: "良品率",
      value: `${dailyStats.passRate}%`,
      icon: Target,
      color: "text-primary-600",
      bgColor: "bg-primary-50",
    },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="pcb-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500 mb-1">{card.title}</p>
                  <p className="text-2xl font-bold text-neutral-800">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl ${card.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`w-6 h-6 ${card.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="pcb-card p-5">
          <h3 className="text-base font-semibold text-neutral-800 mb-4">
            本周产量统计
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dailyStats.weeklyOutput}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: "#6B7280" }}
                  axisLine={{ stroke: "#E5E7EB" }}
                  tickLine={{ stroke: "#E5E7EB" }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#6B7280" }}
                  axisLine={{ stroke: "#E5E7EB" }}
                  tickLine={{ stroke: "#E5E7EB" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
                />
                <Bar
                  dataKey="产量"
                  fill="#3B82F6"
                  radius={[4, 4, 0, 0]}
                  barSize={32}
                />
                <Bar
                  dataKey="良品"
                  fill="#10B981"
                  radius={[4, 4, 0, 0]}
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pcb-card p-5">
          <h3 className="text-base font-semibold text-neutral-800 mb-4">
            各工序在制数量
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dailyStats.processStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={{ stroke: "#9CA3AF", strokeWidth: 1 }}
                >
                  {dailyStats.processStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number, name: string) => [value, name]}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="pcb-card overflow-hidden">
        <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
          <h3 className="text-base font-semibold text-neutral-800">
            最近工单
          </h3>
          <div className="flex items-center text-sm text-neutral-500">
            <Calendar className="w-4 h-4 mr-1" />
            共 {orders.length} 条工单
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="pcb-table">
            <thead>
              <tr>
                <th>工单号</th>
                <th>产品</th>
                <th>客户</th>
                <th>当前工序</th>
                <th>进度</th>
                <th>状态</th>
                <th>交期</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="font-mono font-medium text-neutral-800">
                    {order.orderNo}
                  </td>
                  <td className="text-neutral-700">{order.productName}</td>
                  <td className="text-neutral-700">{order.customer}</td>
                  <td className="text-neutral-700">
                    {order.processes.find((p) => p.type === order.currentProcess)?.name || "-"}
                  </td>
                  <td>
                    <ProcessFlow processes={order.processes} compact />
                  </td>
                  <td>
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="text-neutral-700 whitespace-nowrap">
                    {order.deliveryDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
