import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

export default function POSDashboard() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">لوحة تحكم نقاط البيع</h1>
        <p className="text-gray-600 mt-1">النظرة العامة</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="pt-6">
            <p className="text-sm text-emerald-700 mb-1">المبيعات اليوم</p>
            <p className="text-2xl font-bold text-emerald-800">0 ر.س</p>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <p className="text-sm text-blue-700 mb-1">الطلبات</p>
            <p className="text-2xl font-bold text-blue-800">0</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <p className="text-sm text-green-700 mb-1">العملاء</p>
            <p className="text-2xl font-bold text-green-800">0</p>
          </CardContent>
        </Card>
        <Card className="bg-cyan-50 border-cyan-200">
          <CardContent className="pt-6">
            <p className="text-sm text-cyan-700 mb-1">الموظفين النشطين</p>
            <p className="text-2xl font-bold text-cyan-800">0</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

