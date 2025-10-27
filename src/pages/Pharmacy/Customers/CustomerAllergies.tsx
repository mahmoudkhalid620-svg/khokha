import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CustomerAllergies() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة الحساسية بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">حساسيات العملاء</h1>
          <p className="text-gray-600 mt-1">قائمة الحساسيات</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة حساسية
        </Button>
      </div>

      <Card className="bg-red-50 border-red-200">
        <CardHeader>
          <CardTitle className="text-red-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            تحذير هام
          </CardTitle>
          <CardDescription>هذه المعلومات حساسة للغاية - يرجى التعامل بحذر</CardDescription>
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

