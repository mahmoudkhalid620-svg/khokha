import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function CashRegister() {
  const { toast } = useToast();

  const handleTransaction = () => {
    toast({
      title: "تمت العملية",
      description: "تمت العملية النقدية بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">الإيداع والصرف</h1>
          <p className="text-gray-600 mt-1">الحسابات النقدية</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={handleTransaction}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة معاملة
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-indigo-600">
            <CreditCard className="w-5 h-5" />
            النقد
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

