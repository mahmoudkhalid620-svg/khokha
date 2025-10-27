import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function WorkingHours() {
  const { toast } = useToast();

  const handleSchedule = () => {
    toast({
      title: "تم الجدولة",
      description: "تم جدولة ساعات العمل بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ساعات العمل والورديات</h1>
          <p className="text-gray-600 mt-1">الجدولة</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleSchedule}>
          <Plus className="ml-2 w-4 h-4" />
          جدولة جديدة
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-teal-600">
            <Clock className="w-5 h-5" />
            الجدولة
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

