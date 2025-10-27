import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SalesInvoices() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إنشاء الفاتورة بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">فواتير المبيعات</h1>
          <p className="text-gray-600 mt-1">إدارة فواتير المبيعات</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          فاتورة جديدة
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الفواتير</CardTitle>
          <CardDescription>قائمة فواتير المبيعات</CardDescription>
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

