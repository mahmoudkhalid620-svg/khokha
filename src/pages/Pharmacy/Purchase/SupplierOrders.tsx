import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FileCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SupplierOrders() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إنشاء طلب الشراء بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">أوامر الشراء من الموردين</h1>
          <p className="text-gray-600 mt-1">طلبات الشراء</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          طلب جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-600" />
            الطلبات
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

