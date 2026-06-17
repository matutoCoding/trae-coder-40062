## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层 (Frontend)"
        A["React 18 SPA应用"]
        B["路由管理 (React Router)"]
        C["状态管理 (Zustand)"]
        D["UI组件库"]
        E["图表可视化 (Recharts)"]
    end
    subgraph "数据层 (Data Layer)"
        F["Mock数据服务"]
        G["本地存储 (LocalStorage)"]
        H["API接口封装"]
    end
    subgraph "外部资源"
        I["Google Fonts"]
        J["Phosphor Icons"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    C --> H
    H --> F
    H --> G
    D --> I
    D --> J
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript@5
- **构建工具**: Vite@5
- **样式方案**: TailwindCSS@3 + CSS Variables
- **路由管理**: React Router DOM@6
- **状态管理**: Zustand@4
- **UI组件**: 自定义组件库 + Headless UI
- **图表库**: Recharts@2
- **图标库**: Phosphor React
- **后端**: 无后端服务，使用Mock数据 + LocalStorage持久化
- **数据库**: LocalStorage模拟，JSON格式数据

## 3. 路由定义

| 路由 | 页面 | 用途 |
|------|------|------|
| / | Dashboard | 工作台仪表盘，生产数据概览 |
| /orders | OrderList | 生产工单管理列表 |
| /orders/:id | OrderDetail | 工单详情与工序流转 |
| /review | DesignReview | 设计文件审查模块 |
| /drilling | Drilling | 开料钻孔模块 |
| /plating | Plating | 图形电镀模块 |
| /solder-mask | SolderMask | 阻焊字符模块 |
| /surface | SurfaceTreatment | 表面处理模块 |
| /testing | ElectricalTesting | 电测成型模块 |
| /final-inspection | FinalInspection | 出货检验模块 |
| /settings | Settings | 基础数据与系统配置 |

## 4. API定义（Mock接口）

```typescript
// 工单接口类型
interface WorkOrder {
  id: string;
  orderNo: string;
  customer: string;
  productName: string;
  layerCount: number;
  boardThickness: number;
  quantity: number;
  priority: 'normal' | 'urgent' | 'rush';
  status: OrderStatus;
  currentProcess: ProcessType;
  createdAt: string;
  deliveryDate: string;
  processes: ProcessRecord[];
}

type OrderStatus = 'pending' | 'reviewing' | 'in_production' | 'completed' | 'shipped' | 'rejected';
type ProcessType = 'review' | 'cutting' | 'drilling' | 'pth' | 'plating' | 'solder_mask' | 'silk_screen' | 'surface' | 'testing' | 'routing' | 'impedance' | 'aoi' | 'final';

interface ProcessRecord {
  id: string;
  type: ProcessType;
  name: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  operator: string;
  startTime?: string;
  endTime?: string;
  parameters: Record<string, any>;
  inspection?: InspectionRecord;
}

interface InspectionRecord {
  id: string;
  inspector: string;
  result: 'pass' | 'fail' | 'rework';
  defects: DefectItem[];
  remark: string;
  inspectedAt: string;
}

interface DefectItem {
  type: string;
  count: number;
  description: string;
}
```

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    WORK_ORDER ||--o{ PROCESS_RECORD : contains
    PROCESS_RECORD ||--o| INSPECTION_RECORD : has
    INSPECTION_RECORD ||--o{ DEFECT_ITEM : has
    WORK_ORDER {
        string id PK
        string orderNo
        string customer
        string productName
        number layerCount
        number boardThickness
        number quantity
        string priority
        string status
        string currentProcess
        datetime createdAt
        datetime deliveryDate
    }
    PROCESS_RECORD {
        string id PK
        string workOrderId FK
        string type
        string name
        string status
        string operator
        datetime startTime
        datetime endTime
        json parameters
    }
    INSPECTION_RECORD {
        string id PK
        string processRecordId FK
        string inspector
        string result
        string remark
        datetime inspectedAt
    }
    DEFECT_ITEM {
        string id PK
        string inspectionId FK
        string type
        number count
        string description
    }
```

### 5.2 项目目录结构

```
src/
├── assets/              # 静态资源
├── components/          # 通用组件
│   ├── layout/          # 布局组件
│   ├── ui/              # 基础UI组件
│   └── charts/          # 图表组件
├── pages/               # 页面组件
│   ├── Dashboard/
│   ├── Orders/
│   ├── Review/
│   ├── Drilling/
│   ├── Plating/
│   ├── SolderMask/
│   ├── Surface/
│   ├── Testing/
│   ├── FinalInspection/
│   └── Settings/
├── store/               # 状态管理
├── types/               # TypeScript类型定义
├── mock/                # Mock数据
├── utils/               # 工具函数
├── hooks/               # 自定义Hooks
├── App.tsx
├── main.tsx
└── index.css
```
