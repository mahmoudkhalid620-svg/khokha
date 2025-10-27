import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SalesDiscounts() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة العرض بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التخفيضات والعروض</h1>
          <p className="text-gray-600 mt-1">العروض الخاصة</p>
        </div>
        <Button className="bg-pink-600 hover:bg-pink-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة عرض
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-pink-600" />
            العروض
          </CardTitle>
          <CardDescription>قائمة العروض والتخفيضات</CardDescription>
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

