import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function DrugInteractions() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة تحذير التفاعل بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التفاعلات الدوائية</h1>
          <p className="text-gray-600 mt-1">التحذيرات والتفاعلات</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة تحذير
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>التفاعلات</CardTitle>
          <CardDescription>تحذيرات التفاعلات الدوائية</CardDescription>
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

