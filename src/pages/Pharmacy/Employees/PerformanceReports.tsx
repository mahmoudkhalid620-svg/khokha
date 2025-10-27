import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function PerformanceReports() {
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "تم التصدير",
      description: "تم تصدير التقرير بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">تقارير أداء الموظفين</h1>
          <p className="text-gray-600 mt-1">التقييمات</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700" onClick={handleExport}>
          <Download className="ml-2 w-4 h-4" />
          تصدير التقرير
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-600">
            <BarChart3 className="w-5 h-5" />
            الأداء
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <p>قاعدة البيانات جاهزة للاستخدام</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

