import { ProcessPage } from "@/components/ui/ProcessPage";

export default function SurfacePage() {
  return (
    <ProcessPage
      moduleTitle="表面处理"
      moduleDescription="沉金(ENIG)、喷锡(HASL)、沉银、OSP等表面处理工艺"
      processes={["surface"]}
    />
  );
}
