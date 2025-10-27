import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function WithoutPrescriptionSales() {
  const { toast } = useToast();

  const handleSale = () => {
    toast({
      title: "تم البيع",
      description: "تمت عملية البيع بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">المبيعات بدون وصفة</h1>
          <p className="text-gray-600 mt-1">المبيعات المباشرة</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleSale}>
          <Store className="ml-2 w-4 h-4" />
          بيع مباشر
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>المبيعات</CardTitle>
          <CardDescription>الأدوية المباعة بدون وصفة</CardDescription>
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

