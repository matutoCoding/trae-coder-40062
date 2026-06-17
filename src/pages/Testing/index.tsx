import { ProcessPage } from "@/components/ui/ProcessPage";

export default function TestingPage() {
  return (
    <ProcessPage
      moduleTitle="电测成型"
      moduleDescription="飞针电测、外形锣边成型、阻抗测试与尺寸检查"
      processes={["testing", "routing", "impedance"]}
    />
  );
}
