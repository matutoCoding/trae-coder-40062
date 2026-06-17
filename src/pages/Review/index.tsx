import { ProcessPage } from "@/components/ui/ProcessPage";

export default function ReviewPage() {
  return (
    <ProcessPage
      moduleTitle="设计文件审查"
      moduleDescription="Gerber文件审查、DRC检查、工艺可行性评估与工程确认"
      processes={["review"]}
    />
  );
}
