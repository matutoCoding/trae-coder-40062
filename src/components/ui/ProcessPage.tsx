import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  Play,
  CheckCircle2,
  Filter,
  Download,
  Plus,
  User,
  Clock,
  FileText,
} from "lucide-react";
import { ProcessType, WorkOrder, PROCESS_NAMES, InspectionResult } from "@/types";
import { usePCBStore } from "@/store";
import { OrderStatusBadge, PriorityBadge, ProcessStatusBadge } from "./StatusBadge";
import { Modal } from "./Modal";
import { Badge } from "./Badge";

interface ProcessPageProps {
  moduleTitle: string;
  moduleDescription: string;
  processes: ProcessType[];
}

export function ProcessPage({ moduleTitle, moduleDescription, processes }: ProcessPageProps) {
  const navigate = useNavigate();
  const [selectedProcess, setSelectedProcess] = useState<ProcessType>(processes[0]);
  const [viewingOrder, setViewingOrder] = useState<WorkOrder | null>(null);
  const [actionOrder, setActionOrder] = useState<WorkOrder | null>(null);
  const [actionMode, setActionMode] = useState<"start" | "complete">("start");
  const [operator, setOperator] = useState("");
  const [inspector, setInspector] = useState("");
  const [inspectionResult, setInspectionResult] = useState<InspectionResult>("pass");
  const [remark, setRemark] = useState("");
  const startProcess = usePCBStore((s) => s.startProcess);
  const completeProcess = usePCBStore((s) => s.completeProcess);

  const allOrders = usePCBStore((s) => s.orders);
  const filteredOrders = allOrders.filter((o) =>
    processes.includes(o.currentProcess) && o.status !== "completed" && o.status !== "shipped"
  );

  const handleStartProcess = () => {
    if (actionOrder && operator) {
      startProcess(actionOrder.id, selectedProcess, operator);
      setActionOrder(null);
      setOperator("");
    }
  };

  const handleCompleteProcess = () => {
    if (actionOrder && inspector) {
      completeProcess(actionOrder.id, selectedProcess, inspectionResult, remark, inspector);
      setActionOrder(null);
      setInspector("");
      setRemark("");
      setInspectionResult("pass");
    }
  };

  return (
    <div className="space-y-5">
      <div className="pcb-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-neutral-800">{moduleTitle}</h3>
            <p className="text-sm text-neutral-500 mt-1">{moduleDescription}</p>
          </div>
          <div className="flex gap-2">
            <button className="pcb-btn-secondary">
              <Filter size={16} /> 筛选
            </button>
            <button className="pcb-btn-secondary">
              <Download size={16} /> 导出
            </button>
            <button
              className="pcb-btn-primary"
              onClick={() => navigate("/orders")}
            >
              <Plus size={16} /> 新建工单
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {processes.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedProcess(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedProcess === p
                  ? "bg-primary-700 text-white shadow-md"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {PROCESS_NAMES[p]}
              <Badge
                variant={selectedProcess === p ? "success" : "default"}
                className="ml-2"
              >
                {allOrders.filter((o) => o.currentProcess === p && o.status !== "completed" && o.status !== "shipped").length}
              </Badge>
            </button>
          ))}
        </div>

        <div className="overflow-x-auto scrollbar-thin">
          <table className="pcb-table">
            <thead>
              <tr>
                <th>工单号</th>
                <th>产品名称</th>
                <th>客户</th>
                <th>层数/板厚</th>
                <th>数量</th>
                <th>优先级</th>
                <th>当前工序</th>
                <th>操作员</th>
                <th>状态</th>
                <th>交期</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-12 text-neutral-400">
                    <FileText size={40} className="mx-auto mb-2 opacity-40" />
                    <p>暂无待处理工单</p>
                  </td>
                </tr>
              ) : (
                filteredOrders
                  .filter((o) => o.currentProcess === selectedProcess)
                  .map((order) => {
                    const currentProc = order.processes.find(
                      (p) => p.type === selectedProcess
                    );
                    return (
                      <tr key={order.id}>
                        <td className="font-mono font-medium text-primary-700">
                          {order.orderNo}
                        </td>
                        <td>{order.productName}</td>
                        <td className="text-neutral-600">{order.customer}</td>
                        <td>
                          {order.layerCount}层 / {order.boardThickness}mm
                        </td>
                        <td className="font-mono">
                          {order.quantity.toLocaleString()}
                        </td>
                        <td>
                          <PriorityBadge priority={order.priority} />
                        </td>
                        <td className="text-neutral-600">
                          {PROCESS_NAMES[selectedProcess]}
                        </td>
                        <td className="flex items-center gap-1 text-neutral-600">
                          <User size={14} />
                          {currentProc?.operator || "-"}
                        </td>
                        <td>
                          {currentProc ? (
                            <ProcessStatusBadge status={currentProc.status} />
                          ) : (
                            <OrderStatusBadge status={order.status} />
                          )}
                        </td>
                        <td className="text-neutral-500 font-mono text-xs">
                          {order.deliveryDate}
                        </td>
                        <td>
                          <div className="flex gap-1.5">
                            <button
                              className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-primary-600 transition-colors"
                              title="查看详情"
                              onClick={() => setViewingOrder(order)}
                            >
                              <Eye size={16} />
                            </button>
                            {currentProc?.status === "pending" && (
                              <button
                                className="p-1.5 rounded-lg hover:bg-primary-50 text-neutral-500 hover:text-primary-600 transition-colors"
                                title="开始工序"
                                onClick={() => {
                                  setActionOrder(order);
                                  setActionMode("start");
                                }}
                              >
                                <Play size={16} />
                              </button>
                            )}
                            {currentProc?.status === "in_progress" && (
                              <button
                                className="p-1.5 rounded-lg hover:bg-success-50 text-neutral-500 hover:text-success-600 transition-colors"
                                title="完成并检验"
                                onClick={() => {
                                  setActionOrder(order);
                                  setActionMode("complete");
                                }}
                              >
                                <CheckCircle2 size={16} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!viewingOrder}
        onClose={() => setViewingOrder(null)}
        title={`工单详情 - ${viewingOrder?.orderNo}`}
        size="lg"
      >
        {viewingOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-neutral-500 mb-1">产品名称</p>
                <p className="font-medium">{viewingOrder.productName}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">客户</p>
                <p className="font-medium">{viewingOrder.customer}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">层数/板厚</p>
                <p className="font-medium">
                  {viewingOrder.layerCount}层 / {viewingOrder.boardThickness}mm
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">数量</p>
                <p className="font-medium font-mono">
                  {viewingOrder.quantity.toLocaleString()} PCS
                </p>
              </div>
            </div>

            <div className="pcb-card p-4 bg-neutral-50/50">
              <h4 className="font-semibold text-neutral-700 mb-3 flex items-center gap-2">
                <Clock size={16} /> {PROCESS_NAMES[selectedProcess]} - 工艺参数
              </h4>
              {(() => {
                const proc = viewingOrder.processes.find(
                  (p) => p.type === selectedProcess
                );
                if (!proc || Object.keys(proc.parameters).length === 0) {
                  return <p className="text-sm text-neutral-400">暂无参数记录</p>;
                }
                return (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Object.entries(proc.parameters).map(([k, v]) => (
                      <div key={k}>
                        <p className="text-xs text-neutral-500">
                          {k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                        </p>
                        <p className="font-mono text-sm font-medium">{String(v)}</p>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {viewingOrder.processes.find((p) => p.type === selectedProcess)?.inspection && (
              <div className="pcb-card p-4">
                <h4 className="font-semibold text-neutral-700 mb-3">检验记录</h4>
                {(() => {
                  const ins = viewingOrder.processes.find(
                    (p) => p.type === selectedProcess
                  )!.inspection!;
                  return (
                    <div className="space-y-2 text-sm">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <span className="text-neutral-500">检验员：</span>
                          <span className="font-medium">{ins.inspector}</span>
                        </div>
                        <div>
                          <span className="text-neutral-500">结果：</span>
                          <Badge
                            variant={
                              ins.result === "pass"
                                ? "success"
                                : ins.result === "rework"
                                ? "warning"
                                : "danger"
                            }
                          >
                            {ins.result === "pass"
                              ? "合格"
                              : ins.result === "rework"
                              ? "返工"
                              : "不合格"}
                          </Badge>
                        </div>
                        <div>
                          <span className="text-neutral-500">时间：</span>
                          <span className="font-mono">{ins.inspectedAt}</span>
                        </div>
                      </div>
                      {ins.defects.length > 0 && (
                        <div>
                          <p className="text-neutral-500 mb-1">不良记录：</p>
                          <ul className="space-y-1 pl-4 list-disc">
                            {ins.defects.map((d) => (
                              <li key={d.id}>
                                <span className="font-medium text-danger-600">{d.type}</span>
                                ：{d.count}处 - {d.description}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div>
                        <span className="text-neutral-500">备注：</span>
                        <span>{ins.remark}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={!!actionOrder}
        onClose={() => setActionOrder(null)}
        title={
          actionMode === "start"
            ? `开始工序 - ${PROCESS_NAMES[selectedProcess]}`
            : `完成工序并检验 - ${PROCESS_NAMES[selectedProcess]}`
        }
        size="sm"
        footer={
          <>
            <button className="pcb-btn-secondary" onClick={() => setActionOrder(null)}>
              取消
            </button>
            <button
              className={actionMode === "start" ? "pcb-btn-primary" : "pcb-btn-success"}
              onClick={actionMode === "start" ? handleStartProcess : handleCompleteProcess}
              disabled={actionMode === "start" ? !operator : !inspector}
            >
              {actionMode === "start" ? "确认开始" : "确认完成"}
            </button>
          </>
        }
      >
        {actionOrder && (
          <div className="space-y-4">
            <div className="pcb-card p-3 bg-neutral-50/70">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">工单号</span>
                <span className="font-mono font-semibold text-primary-700">
                  {actionOrder.orderNo}
                </span>
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-sm text-neutral-500">产品</span>
                <span className="font-medium">{actionOrder.productName}</span>
              </div>
            </div>

            {actionMode === "start" ? (
              <div>
                <label className="pcb-label">操作员</label>
                <input
                  className="pcb-input"
                  placeholder="请输入操作员姓名"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="pcb-label">检验员</label>
                  <input
                    className="pcb-input"
                    placeholder="请输入检验员姓名"
                    value={inspector}
                    onChange={(e) => setInspector(e.target.value)}
                  />
                </div>
                <div>
                  <label className="pcb-label">检验结果</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["pass", "rework", "fail"] as const).map((r) => (
                      <button
                        key={r}
                        onClick={() => setInspectionResult(r)}
                        className={`py-2 rounded-lg text-sm font-medium transition-all border-2 ${
                          inspectionResult === r
                            ? r === "pass"
                              ? "bg-success-50 border-success-500 text-success-700"
                              : r === "rework"
                              ? "bg-warning-50 border-warning-500 text-warning-700"
                              : "bg-danger-50 border-danger-500 text-danger-700"
                            : "bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-50"
                        }`}
                      >
                        {r === "pass" ? "合格" : r === "rework" ? "返工" : "不合格"}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="pcb-label">备注</label>
                  <textarea
                    className="pcb-input min-h-[80px] resize-none"
                    placeholder="请输入检验备注..."
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
