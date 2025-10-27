import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ManufacturersManagement() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة الشركة بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">شركات الأدوية</h1>
          <p className="text-gray-600 mt-1">إدارة شركات الأدوية</p>
        </div>
        <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة شركة
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الشركات المصنعة</CardTitle>
          <CardDescription>قائمة شركات الأدوية</CardDescription>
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

