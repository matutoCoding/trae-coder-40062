import { ProcessPage } from "@/components/ui/ProcessPage";

export default function DrillingPage() {
  return (
    <ProcessPage
      moduleTitle="开料钻孔"
      moduleDescription="覆铜板开料、尺寸计算、余料管理与数控钻孔工序"
      processes={["cutting", "drilling"]}
    />
  );
}
