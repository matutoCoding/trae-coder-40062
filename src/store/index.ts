import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  WorkOrder,
  ProcessType,
  ProcessStatus,
  InspectionResult,
  PROCESS_FLOW,
} from "@/types";
import { generateMockOrders, mockCustomers, mockMaterials, mockEquipments, mockDailyStats } from "@/mock";
import type { Customer, Material, Equipment } from "@/types";

interface PCBStore {
  orders: WorkOrder[];
  customers: Customer[];
  materials: Material[];
  equipments: Equipment[];
  dailyStats: typeof mockDailyStats;
  addOrder: (order: Omit<WorkOrder, "id" | "processes" | "createdAt" | "currentProcess" | "status">) => void;
  updateProcess: (orderId: string, processType: ProcessType, updates: Partial<WorkOrder["processes"][0]>) => void;
  startProcess: (orderId: string, processType: ProcessType, operator: string) => void;
  completeProcess: (orderId: string, processType: ProcessType, result: InspectionResult, remark: string, inspector: string) => void;
  getOrdersByProcess: (processType: ProcessType) => WorkOrder[];
  getOrderById: (id: string) => WorkOrder | undefined;
}

export const usePCBStore = create<PCBStore>()(
  persist(
    (set, get) => ({
      orders: generateMockOrders(),
      customers: mockCustomers,
      materials: mockMaterials,
      equipments: mockEquipments,
      dailyStats: mockDailyStats,

      addOrder: (orderData) =>
        set((state) => {
          const newOrder: WorkOrder = {
            ...orderData,
            id: Math.random().toString(36).slice(2, 10),
            status: "pending",
            currentProcess: "review",
            createdAt: new Date().toISOString().slice(0, 16).replace("T", " "),
            processes: PROCESS_FLOW.map((type, idx) => ({
              id: Math.random().toString(36).slice(2, 10),
              type,
              name: state.orders[0]?.processes.find((p) => p.type === type)?.name || type,
              status: "pending" as ProcessStatus,
              operator: "",
              parameters: {},
            })),
          };
          return { orders: [newOrder, ...state.orders] };
        }),

      updateProcess: (orderId, processType, updates) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  processes: o.processes.map((p) =>
                    p.type === processType ? { ...p, ...updates } : p
                  ),
                }
              : o
          ),
        })),

      startProcess: (orderId, processType, operator) =>
        set((state) => ({
          orders: state.orders.map((o) => {
            if (o.id !== orderId) return o;
            return {
              ...o,
              status: "in_production",
              currentProcess: processType,
              processes: o.processes.map((p) =>
                p.type === processType
                  ? {
                      ...p,
                      status: "in_progress" as ProcessStatus,
                      operator,
                      startTime: new Date().toISOString().slice(0, 16).replace("T", " "),
                    }
                  : p
              ),
            };
          }),
        })),

      completeProcess: (orderId, processType, result, remark, inspector) =>
        set((state) => ({
          orders: state.orders.map((o) => {
            if (o.id !== orderId) return o;
            const currentIdx = PROCESS_FLOW.indexOf(processType);
            const nextProcess = PROCESS_FLOW[currentIdx + 1];
            const isLast = currentIdx === PROCESS_FLOW.length - 1;
            return {
              ...o,
              status: isLast ? "completed" : result === "pass" ? "in_production" : o.status,
              currentProcess: isLast
                ? processType
                : result === "pass"
                ? nextProcess
                : processType,
              processes: o.processes.map((p) =>
                p.type === processType
                  ? {
                      ...p,
                      status: (result === "pass" ? "completed" : "failed") as ProcessStatus,
                      endTime: new Date().toISOString().slice(0, 16).replace("T", " "),
                      inspection: {
                        id: Math.random().toString(36).slice(2, 10),
                        inspector,
                        result,
                        defects: [],
                        remark,
                        inspectedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
                      },
                    }
                  : p
              ),
            };
          }),
        })),

      getOrdersByProcess: (processType) =>
        get().orders.filter(
          (o) => o.currentProcess === processType && o.status !== "completed" && o.status !== "shipped"
        ),

      getOrderById: (id) => get().orders.find((o) => o.id === id),
    }),
    {
      name: "pcb-factory-store",
    }
  )
);
