import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function HealthInsurance() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة التأمين بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التأمين الصحي</h1>
          <p className="text-gray-600 mt-1">التغطية التأمينية للعملاء</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة تأمين
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-600" />
            التأمينات
          </CardTitle>
          <CardDescription>بيانات التأمين الصحي للعملاء</CardDescription>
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

