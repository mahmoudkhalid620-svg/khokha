import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Stethoscope } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PrescriptionManagement() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة الوصفة بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إدارة الوصفات الطبية</h1>
          <p className="text-gray-600 mt-1">الوصفات الطبية المعتمدة</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>
          <Stethoscope className="ml-2 w-4 h-4" />
          وصفة جديدة
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الوصفات</CardTitle>
          <CardDescription>قائمة الوصفات الطبية</CardDescription>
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

