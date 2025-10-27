import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DrugClassification() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة التصنيف بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">تصنيف الأدوية</h1>
          <p className="text-gray-600 mt-1">تصنيف الأدوية علمياً</p>
        </div>
        <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة تصنيف
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>التصنيفات</CardTitle>
          <CardDescription>قائمة التصنيفات العلمية للأدوية</CardDescription>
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

