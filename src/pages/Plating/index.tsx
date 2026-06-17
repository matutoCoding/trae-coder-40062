import { ProcessPage } from "@/components/ui/ProcessPage";

export default function PlatingPage() {
  return (
    <ProcessPage
      moduleTitle="图形电镀"
      moduleDescription="孔金属化沉铜、药水参数控制与图形电镀加厚工序"
      processes={["pth", "plating"]}
    />
  );
}
