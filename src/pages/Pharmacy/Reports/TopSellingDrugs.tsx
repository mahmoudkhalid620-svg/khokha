import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function TopSellingDrugs() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">أكثر الأدوية مبيعاً</h1>
        <p className="text-gray-600 mt-1">الأكثر مبيعاً</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-600">
            <Star className="w-5 h-5" />
            الأكثر مبيعاً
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

