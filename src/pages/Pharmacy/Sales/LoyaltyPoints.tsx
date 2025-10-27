import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoyaltyPoints() {
  const { toast } = useToast();

  const handleSettings = () => {
    toast({
      title: "الإعدادات",
      description: "فتح إعدادات نقاط الولاء",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">نظام نقاط الولاء</h1>
          <p className="text-gray-600 mt-1">برنامج الولاء للعملاء</p>
        </div>
        <Button className="bg-yellow-600 hover:bg-yellow-700" onClick={handleSettings}>
          <Award className="ml-2 w-4 h-4" />
          إعدادات النقاط
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200">
          <CardHeader>
            <CardTitle className="text-yellow-800 flex items-center gap-2">
              <Award className="w-5 h-5" />
              النقاط المجمعة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">0</p>
            <p className="text-sm text-gray-600">نقطة</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">العملاء المسجلين</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">0</p>
            <p className="text-sm text-gray-600">عميل</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">الاستردادات</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">0</p>
            <p className="text-sm text-gray-600">شهر</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>برنامج الولاء</CardTitle>
          <CardDescription>تفاصيل نقاط الولاء</CardDescription>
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

