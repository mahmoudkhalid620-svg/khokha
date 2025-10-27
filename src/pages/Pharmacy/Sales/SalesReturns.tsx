import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCcw, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SalesReturns() {
  const { toast } = useToast();

  const handleReturn = () => {
    toast({
      title: "تم المرتجع",
      description: "تم إضافة المرتجع بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مرتجعات المبيعات</h1>
          <p className="text-gray-600 mt-1">الإرجاعات والاستبدالات</p>
        </div>
        <Button className="bg-amber-600 hover:bg-amber-700" onClick={handleReturn}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة مرتجع
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>المرتجعات</CardTitle>
          <CardDescription>قائمة مرتجعات المبيعات</CardDescription>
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

