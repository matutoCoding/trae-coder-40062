import { ProcessPage } from "@/components/ui/ProcessPage";

export default function SolderMaskPage() {
  return (
    <ProcessPage
      moduleTitle="阻焊字符"
      moduleDescription="阻焊油墨印刷、曝光显影、字符丝印与外观检查"
      processes={["solder_mask", "silk_screen"]}
    />
  );
}
