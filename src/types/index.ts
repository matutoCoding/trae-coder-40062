export type OrderStatus =
  | "pending"
  | "reviewing"
  | "in_production"
  | "completed"
  | "shipped"
  | "rejected";

export type ProcessType =
  | "review"
  | "cutting"
  | "drilling"
  | "pth"
  | "plating"
  | "solder_mask"
  | "silk_screen"
  | "surface"
  | "testing"
  | "routing"
  | "impedance"
  | "aoi"
  | "final";

export type ProcessStatus = "pending" | "in_progress" | "completed" | "failed";

export type Priority = "normal" | "urgent" | "rush";

export type InspectionResult = "pass" | "fail" | "rework";

export interface DefectItem {
  id: string;
  type: string;
  count: number;
  description: string;
}

export interface InspectionRecord {
  id: string;
  inspector: string;
  result: InspectionResult;
  defects: DefectItem[];
  remark: string;
  inspectedAt: string;
}

export interface ProcessRecord {
  id: string;
  type: ProcessType;
  name: string;
  status: ProcessStatus;
  operator: string;
  startTime?: string;
  endTime?: string;
  parameters: Record<string, any>;
  inspection?: InspectionRecord;
}

export interface WorkOrder {
  id: string;
  orderNo: string;
  customer: string;
  productName: string;
  layerCount: number;
  boardThickness: number;
  quantity: number;
  priority: Priority;
  status: OrderStatus;
  currentProcess: ProcessType;
  createdAt: string;
  deliveryDate: string;
  processes: ProcessRecord[];
}

export interface Customer {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
}

export interface Material {
  id: string;
  name: string;
  spec: string;
  stock: number;
  unit: string;
}

export interface Equipment {
  id: string;
  name: string;
  model: string;
  status: "running" | "idle" | "maintenance";
}

export const PROCESS_FLOW: ProcessType[] = [
  "review",
  "cutting",
  "drilling",
  "pth",
  "plating",
  "solder_mask",
  "silk_screen",
  "surface",
  "testing",
  "routing",
  "impedance",
  "aoi",
  "final",
];

export const PROCESS_NAMES: Record<ProcessType, string> = {
  review: "设计文件审查",
  cutting: "覆铜板开料",
  drilling: "数控钻孔",
  pth: "孔金属化沉铜",
  plating: "图形电镀加厚",
  solder_mask: "阻焊油墨印刷",
  silk_screen: "字符丝印",
  surface: "表面处理(沉金/喷锡)",
  testing: "飞针电测",
  routing: "外形锣边",
  impedance: "阻抗测试",
  aoi: "成品AOI检验",
  final: "终检出库",
};

export const MODULE_GROUPS: { name: string; processes: ProcessType[]; icon: string }[] = [
  { name: "设计文件审查", processes: ["review"], icon: "FileSearch" },
  { name: "开料钻孔", processes: ["cutting", "drilling"], icon: "Drill" },
  { name: "图形电镀", processes: ["pth", "plating"], icon: "Zap" },
  { name: "阻焊字符", processes: ["solder_mask", "silk_screen"], icon: "Layers" },
  { name: "表面处理", processes: ["surface"], icon: "Sparkles" },
  { name: "电测成型", processes: ["testing", "routing", "impedance"], icon: "CircuitBoard" },
  { name: "出货检验", processes: ["aoi", "final"], icon: "ClipboardCheck" },
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "待处理",
  reviewing: "审查中",
  in_production: "生产中",
  completed: "已完成",
  shipped: "已出货",
  rejected: "已驳回",
};

export const PROCESS_STATUS_LABELS: Record<ProcessStatus, string> = {
  pending: "待处理",
  in_progress: "进行中",
  completed: "已完成",
  failed: "异常",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  normal: "普通",
  urgent: "加急",
  rush: "特急",
};
