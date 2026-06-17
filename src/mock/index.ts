import {
  WorkOrder,
  ProcessRecord,
  Customer,
  Material,
  Equipment,
  PROCESS_FLOW,
  PROCESS_NAMES,
} from "@/types";

const operators = ["张伟", "李强", "王芳", "刘洋", "陈明", "赵静", "孙磊", "周娜"];
const inspectors = ["质检-黄工", "质检-林工", "质检-吴工", "质检-郑工"];
const customers = [
  "深圳创新电子有限公司",
  "上海智联科技股份",
  "北京华芯微电子",
  "广州汇智通信",
  "杭州数联科技",
  "成都芯锐半导体",
];
const productNames = [
  "4层主控板",
  "6层通信板",
  "2层电源板",
  "8层服务器主板",
  "4层射频板",
  "10层背板",
  "2层LED驱动板",
  "6层工控板",
];

const generateId = () => Math.random().toString(36).slice(2, 10);

const randomDate = (daysBack: number, daysForward: number = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack) + Math.floor(Math.random() * daysForward));
  d.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));
  return d.toISOString().slice(0, 16).replace("T", " ");
};

const createProcesses = (startIndex: number): ProcessRecord[] => {
  return PROCESS_FLOW.map((type, idx) => {
    const process: ProcessRecord = {
      id: generateId(),
      type,
      name: PROCESS_NAMES[type],
      status: idx < startIndex ? "completed" : idx === startIndex ? "in_progress" : "pending",
      operator: operators[Math.floor(Math.random() * operators.length)],
      parameters: {},
    };

    if (idx < startIndex || (idx === startIndex && Math.random() > 0.5)) {
      process.startTime = randomDate(14);
    }
    if (idx < startIndex) {
      process.endTime = randomDate(14, 3);
      process.inspection = {
        id: generateId(),
        inspector: inspectors[Math.floor(Math.random() * inspectors.length)],
        result: Math.random() > 0.12 ? "pass" : Math.random() > 0.5 ? "rework" : "fail",
        defects:
          Math.random() > 0.7
            ? [
                {
                  id: generateId(),
                  type: ["孔位偏差", "镀层不均", "短路", "断路", "划伤"][
                    Math.floor(Math.random() * 5)
                  ],
                  count: Math.floor(Math.random() * 5) + 1,
                  description: "检测发现轻微缺陷，已处理",
                },
              ]
            : [],
        remark: Math.random() > 0.5 ? "符合工艺标准" : "品质良好，准予流转",
        inspectedAt: randomDate(14),
      };
    }

    if (type === "drilling") {
      process.parameters = {
        drillSize: `0.${Math.floor(Math.random() * 5) + 3}mm`,
        drillCount: Math.floor(Math.random() * 5000) + 500,
        spindleSpeed: `${Math.floor(Math.random() * 50) + 120}K RPM`,
        feedRate: `${Math.floor(Math.random() * 3) + 1.5}m/min`,
      };
    } else if (type === "plating" || type === "pth") {
      process.parameters = {
        currentDensity: `${(Math.random() * 1.5 + 1.5).toFixed(2)} ASD`,
        temperature: `${Math.floor(Math.random() * 5) + 22}°C`,
        time: `${Math.floor(Math.random() * 40) + 30}min`,
        copperThickness: `${(Math.random() * 10 + 20).toFixed(1)}μm`,
      };
    } else if (type === "solder_mask") {
      process.parameters = {
        inkType: "绿油 LPI-4000",
        exposureEnergy: `${Math.floor(Math.random() * 3) + 8}格`,
        prebakeTemp: `${Math.floor(Math.random() * 10) + 70}°C`,
        developTime: `${Math.floor(Math.random() * 30) + 60}s`,
      };
    } else if (type === "surface") {
      const methods = ["沉金 ENIG", "喷锡 HASL", "沉银 Immersion Ag", "OSP"];
      process.parameters = {
        method: methods[Math.floor(Math.random() * methods.length)],
        thickness: `${(Math.random() * 0.1 + 0.05).toFixed(3)}μm`,
      };
    } else if (type === "testing") {
      process.parameters = {
        testPoints: Math.floor(Math.random() * 2000) + 500,
        passCount: 0,
        failCount: 0,
      };
      if (process.status === "completed") {
        process.parameters.passCount =
          Math.floor(Math.random() * 100) + 900;
        process.parameters.failCount = Math.floor(Math.random() * 20);
      }
    } else if (type === "impedance") {
      process.parameters = {
        targetImpedance: "100Ω ±10%",
        measuredValue: `${(Math.random() * 15 + 92).toFixed(1)}Ω`,
        testStrips: Math.floor(Math.random() * 6) + 4,
      };
    } else if (type === "routing") {
      process.parameters = {
        routingTool: "1.6mm铣刀",
        spindleSpeed: "40K RPM",
        feedRate: "2.5m/min",
        tolerance: "±0.1mm",
      };
    } else if (type === "review") {
      process.parameters = {
        gerberLayers: Math.floor(Math.random() * 6) + 4,
        drcErrors: Math.floor(Math.random() * 5),
        fileFormat: "Gerber RS-274X",
      };
    } else if (type === "cutting") {
      process.parameters = {
        panelSize: `${Math.floor(Math.random() * 100) + 400}×${Math.floor(Math.random() * 100) + 500}mm`,
        piecesPerPanel: Math.floor(Math.random() * 20) + 5,
        materialType: "FR-4 TG150",
      };
    } else if (type === "silk_screen") {
      process.parameters = {
        inkColor: "白色",
        screenMesh: "43T",
        cureTemp: "150°C",
      };
    } else if (type === "aoi") {
      process.parameters = {
        scanRate: "100%",
        defectsFound: Math.floor(Math.random() * 10),
        falseAlarms: Math.floor(Math.random() * 15),
      };
    } else if (type === "final") {
      process.parameters = {
        inspectionLevel: "II级 AQL",
        sampleSize: 125,
        packaging: "真空包装 + 纸箱",
      };
    }

    return process;
  });
};

export const generateMockOrders = (): WorkOrder[] => {
  const orders: WorkOrder[] = [];
  for (let i = 0; i < 25; i++) {
    const processIdx = Math.min(Math.floor(Math.random() * 14), 13);
    const statusMap: Record<number, WorkOrder["status"]> = {
      0: "pending",
      1: "reviewing",
      13: "completed",
    };
    const order: WorkOrder = {
      id: generateId(),
      orderNo: `PCB${new Date().getFullYear()}${String(i + 1000 + Math.floor(Math.random() * 9000)).padStart(6, "0")}`,
      customer: customers[Math.floor(Math.random() * customers.length)],
      productName: productNames[Math.floor(Math.random() * productNames.length)],
      layerCount: [2, 4, 6, 8, 10][Math.floor(Math.random() * 5)],
      boardThickness: [0.6, 0.8, 1.0, 1.2, 1.6, 2.0][Math.floor(Math.random() * 6)],
      quantity: Math.floor(Math.random() * 4500) + 500,
      priority: (["normal", "urgent", "rush"] as const)[Math.floor(Math.random() * 3)],
      status: statusMap[processIdx] ?? "in_production",
      currentProcess: PROCESS_FLOW[Math.min(processIdx, 12)],
      createdAt: randomDate(30),
      deliveryDate: randomDate(-5, 15),
      processes: createProcesses(processIdx),
    };
    orders.push(order);
  }
  return orders;
};

export const mockCustomers: Customer[] = customers.map((c, i) => ({
  id: generateId(),
  name: c,
  contact: ["王经理", "李工", "张主管", "陈主任", "刘工"][i % 5],
  phone: `13${Math.floor(Math.random() * 900000000) + 100000000}`,
  email: `contact${i + 1}@example.com`,
}));

export const mockMaterials: Material[] = [
  { id: generateId(), name: "覆铜板 FR-4", spec: "1.6mm 1oz", stock: 2800, unit: "张" },
  { id: generateId(), name: "覆铜板 FR-4", spec: "0.8mm 1oz", stock: 1560, unit: "张" },
  { id: generateId(), name: "覆铜板 FR-4 TG150", spec: "1.2mm H/H", stock: 980, unit: "张" },
  { id: generateId(), name: "钻针", spec: "0.3mm", stock: 1200, unit: "支" },
  { id: generateId(), name: "钻针", spec: "0.5mm", stock: 3500, unit: "支" },
  { id: generateId(), name: "阻焊油墨", spec: "LPI-4000 绿色", stock: 85, unit: "kg" },
  { id: generateId(), name: "字符油墨", spec: "PSR-4000 白色", stock: 42, unit: "kg" },
  { id: generateId(), name: "电镀铜球", spec: "磷铜球 Φ25mm", stock: 650, unit: "kg" },
];

export const mockEquipments: Equipment[] = [
  { id: generateId(), name: "数控钻床", model: "Schmoll S60", status: "running" },
  { id: generateId(), name: "数控钻床", model: " Excellon 2000", status: "running" },
  { id: generateId(), name: "电镀线", model: "Atotech 垂直连续镀", status: "running" },
  { id: generateId(), name: "曝光机", model: "Orbotech 8008", status: "idle" },
  { id: generateId(), name: "AOI检测仪", model: "Orbotech Discovery", status: "running" },
  { id: generateId(), name: "飞针测试机", model: "MicroCraft EMMA", status: "maintenance" },
  { id: generateId(), name: "成型机", model: "Lenz LP-600", status: "running" },
  { id: generateId(), name: "沉金线", model: "MacDermid ENIG", status: "running" },
];

export const mockDailyStats = {
  todayOrders: 18,
  inProduction: 86,
  completed: 142,
  passRate: 96.8,
  processStats: [
    { name: "设计审查", value: 12, color: "#3B82F6" },
    { name: "开料钻孔", value: 18, color: "#8B5CF6" },
    { name: "图形电镀", value: 15, color: "#EC4899" },
    { name: "阻焊字符", value: 14, color: "#F59E0B" },
    { name: "表面处理", value: 9, color: "#10B981" },
    { name: "电测成型", value: 12, color: "#6366F1" },
    { name: "出货检验", value: 6, color: "#EF4444" },
  ],
  weeklyOutput: [
    { day: "周一", 产量: 145, 良品: 139 },
    { day: "周二", 产量: 162, 良品: 158 },
    { day: "周三", 产量: 156, 良品: 149 },
    { day: "周四", 产量: 178, 良品: 174 },
    { day: "周五", 产量: 165, 良品: 161 },
    { day: "周六", 产量: 98, 良品: 95 },
    { day: "周日", 产量: 65, 良品: 64 },
  ],
};
