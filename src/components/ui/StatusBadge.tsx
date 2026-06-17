import { Badge } from "./Badge";
import { OrderStatus, ProcessStatus, Priority, ORDER_STATUS_LABELS, PROCESS_STATUS_LABELS, PRIORITY_LABELS } from "@/types";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const variantMap: Record<OrderStatus, "default" | "primary" | "info" | "success" | "warning" | "danger"> = {
    pending: "default",
    reviewing: "info",
    in_production: "primary",
    completed: "success",
    shipped: "success",
    rejected: "danger",
  };
  return <Badge variant={variantMap[status]}>{ORDER_STATUS_LABELS[status]}</Badge>;
}

interface ProcessStatusBadgeProps {
  status: ProcessStatus;
}

export function ProcessStatusBadge({ status }: ProcessStatusBadgeProps) {
  const variantMap: Record<ProcessStatus, "default" | "primary" | "success" | "danger"> = {
    pending: "default",
    in_progress: "primary",
    completed: "success",
    failed: "danger",
  };
  return <Badge variant={variantMap[status]}>{PROCESS_STATUS_LABELS[status]}</Badge>;
}

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const variantMap: Record<Priority, "default" | "warning" | "danger"> = {
    normal: "default",
    urgent: "warning",
    rush: "danger",
  };
  return <Badge variant={variantMap[priority]}>{PRIORITY_LABELS[priority]}</Badge>;
}
