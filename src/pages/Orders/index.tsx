import { useState, useMemo } from "react";
import { Plus, Filter, Search, Eye, X } from "lucide-react";
import { usePCBStore } from "@/store";
import { ProcessFlow } from "@/components/ui/ProcessFlow";
import { OrderStatusBadge, PriorityBadge, ProcessStatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import type { OrderStatus, Priority, WorkOrder } from "@/types";
import { ORDER_STATUS_LABELS, PRIORITY_LABELS, PROCESS_NAMES, PROCESS_FLOW } from "@/types";

export default function OrdersPage() {
  const { orders, customers, addOrder } = usePCBStore();

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);

  const [formData, setFormData] = useState({
    customer: "",
    productName: "",
    layerCount: 4,
    boardThickness: 1.6,
    quantity: 1000,
    priority: "normal" as Priority,
    deliveryDate: "",
  });

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchSearch =
        searchText === "" ||
        order.orderNo.toLowerCase().includes(searchText.toLowerCase()) ||
        order.productName.toLowerCase().includes(searchText.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchText.toLowerCase());
      const matchStatus = statusFilter === "all" || order.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, searchText, statusFilter]);

  const getProgress = (order: WorkOrder) => {
    const completed = order.processes.filter((p) => p.status === "completed").length;
    return Math.round((completed / PROCESS_FLOW.length) * 100);
  };

  const handleCreate = () => {
    if (!formData.customer || !formData.productName || !formData.deliveryDate) {
      return;
    }
    const orderNo = `PCB${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
    addOrder({
      orderNo,
      customer: formData.customer,
      productName: formData.productName,
      layerCount: formData.layerCount,
      boardThickness: formData.boardThickness,
      quantity: formData.quantity,
      priority: formData.priority,
      deliveryDate: formData.deliveryDate.replace("T", " "),
    });
    setCreateModalOpen(false);
    setFormData({
      customer: "",
      productName: "",
      layerCount: 4,
      boardThickness: 1.6,
      quantity: 1000,
      priority: "normal",
      deliveryDate: "",
    });
  };

  const handleViewDetail = (order: WorkOrder) => {
    setSelectedOrder(order);
    setDetailModalOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-800">工单管理</h1>
          <p className="text-sm text-neutral-500 mt-1">管理所有PCB生产工单</p>
        </div>
        <button
          onClick={() => setCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm"
        >
          <Plus size={18} />
          新建工单
        </button>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 p-4 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="搜索工单号、产品名称、客户..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-neutral-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "all")}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
          >
            <option value="all">全部状态</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="ml-auto text-sm text-neutral-500">
          共 <span className="font-semibold text-neutral-700">{filteredOrders.length}</span> 条工单
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  工单号
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  产品名称
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  客户
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  层数/板厚
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  数量
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  优先级
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  当前工序
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  状态
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  进度
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  交期
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredOrders.map((order) => {
                const progress = getProgress(order);
                return (
                  <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm font-medium text-neutral-800">
                        {order.orderNo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-700">{order.productName}</td>
                    <td className="px-4 py-3 text-sm text-neutral-700">{order.customer}</td>
                    <td className="px-4 py-3 text-sm text-neutral-700">
                      {order.layerCount}层 / {order.boardThickness}mm
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-700">
                      {order.quantity.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={order.priority} />
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-700">
                      {PROCESS_NAMES[order.currentProcess]}
                    </td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 w-40">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-neutral-500 font-medium w-8">{progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-700">{order.deliveryDate}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleViewDetail(order)}
                        className="flex items-center gap-1 px-2.5 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Eye size={14} />
                        详情
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={11} className="px-4 py-16 text-center text-neutral-500">
                    暂无工单数据
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="新建工单"
        size="md"
        footer={
          <>
            <button
              onClick={() => setCreateModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-neutral-600 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleCreate}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              创建
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">客户名称 *</label>
            <select
              value={formData.customer}
              onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
            >
              <option value="">请选择客户</option>
              {customers.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">产品名称 *</label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              placeholder="如：4层主控板"
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">层数</label>
              <select
                value={formData.layerCount}
                onChange={(e) => setFormData({ ...formData, layerCount: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
              >
                {[2, 4, 6, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>
                    {n}层
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">板厚(mm)</label>
              <select
                value={formData.boardThickness}
                onChange={(e) => setFormData({ ...formData, boardThickness: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
              >
                {[0.6, 0.8, 1.0, 1.2, 1.6, 2.0, 2.4].map((t) => (
                  <option key={t} value={t}>
                    {t}mm
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">数量</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                min={1}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">优先级</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
              >
                {Object.entries(PRIORITY_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1.5">交期日期 *</label>
            <input
              type="datetime-local"
              value={formData.deliveryDate}
              onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </Modal>

      <Modal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        title="工单详情"
        size="xl"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500 mb-1">工单号</div>
                <div className="font-mono font-semibold text-neutral-800">{selectedOrder.orderNo}</div>
              </div>
              <div className="p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500 mb-1">状态</div>
                <OrderStatusBadge status={selectedOrder.status} />
              </div>
              <div className="p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500 mb-1">优先级</div>
                <PriorityBadge priority={selectedOrder.priority} />
              </div>
              <div className="p-3 bg-neutral-50 rounded-lg">
                <div className="text-xs text-neutral-500 mb-1">创建时间</div>
                <div className="font-medium text-neutral-800 text-sm">{selectedOrder.createdAt}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-neutral-500">客户：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.customer}</span>
              </div>
              <div>
                <span className="text-neutral-500">产品名称：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.productName}</span>
              </div>
              <div>
                <span className="text-neutral-500">层数：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.layerCount}层</span>
              </div>
              <div>
                <span className="text-neutral-500">板厚：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.boardThickness}mm</span>
              </div>
              <div>
                <span className="text-neutral-500">数量：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.quantity.toLocaleString()} PCS</span>
              </div>
              <div>
                <span className="text-neutral-500">交期：</span>
                <span className="font-medium text-neutral-800">{selectedOrder.deliveryDate}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-neutral-700 mb-3">生产流程</h4>
              <div className="p-4 bg-neutral-50 rounded-lg overflow-x-auto">
                <ProcessFlow processes={selectedOrder.processes} />
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-neutral-700 mb-3">工序详情</h4>
              <div className="space-y-2">
                {selectedOrder.processes.map((process) => (
                  <div
                    key={process.id}
                    className="p-4 border border-neutral-200 rounded-lg hover:border-primary-200 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-neutral-800">{process.name}</span>
                        <ProcessStatusBadge status={process.status} />
                      </div>
                      {process.operator && (
                        <Badge variant="default">操作员：{process.operator}</Badge>
                      )}
                    </div>
                    {(process.startTime || process.endTime) && (
                      <div className="flex gap-4 text-xs text-neutral-500 mb-2">
                        {process.startTime && <span>开始：{process.startTime}</span>}
                        {process.endTime && <span>结束：{process.endTime}</span>}
                      </div>
                    )}
                    {Object.keys(process.parameters).length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {Object.entries(process.parameters).map(([key, value]) => (
                          <Badge key={key} variant="info">
                            {key}: {String(value)}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {process.inspection && (
                      <div className="mt-2 pt-2 border-t border-neutral-100">
                        <div className="flex items-center gap-3 text-xs">
                          <Badge variant={process.inspection.result === "pass" ? "success" : process.inspection.result === "rework" ? "warning" : "danger"}>
                            检验结果：{process.inspection.result === "pass" ? "合格" : process.inspection.result === "rework" ? "返工" : "不合格"}
                          </Badge>
                          <span className="text-neutral-500">检验员：{process.inspection.inspector}</span>
                          <span className="text-neutral-500">时间：{process.inspection.inspectedAt}</span>
                        </div>
                        {process.inspection.remark && (
                          <div className="text-xs text-neutral-600 mt-1">备注：{process.inspection.remark}</div>
                        )}
                        {process.inspection.defects.length > 0 && (
                          <div className="mt-2 text-xs text-danger-600">
                            缺陷：
                            {process.inspection.defects.map((d) => (
                              <span key={d.id} className="ml-1">
                                [{d.type} × {d.count}]
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
