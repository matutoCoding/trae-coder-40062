import { ProcessPage } from "@/components/ui/ProcessPage";

export default function FinalInspectionPage() {
  return (
    <ProcessPage
      moduleTitle="出货检验"
      moduleDescription="成品AOI光学检验、外观抽检、数量清点与出货确认"
      processes={["aoi", "final"]}
    />
  );
}
