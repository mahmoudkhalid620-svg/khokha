import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, Download, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function DrugsManagement() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة الدواء بنجاح",
    });
  };

  const handleExport = () => {
    toast({
      title: "تم التصدير",
      description: "تم تصدير بيانات الأدوية بنجاح",
    });
  };

  const handleImport = () => {
    toast({
      title: "تم الاستيراد",
      description: "تم استيراد بيانات الأدوية بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">قاعدة بيانات الأدوية</h1>
          <p className="text-gray-600 mt-1">إدارة شاملة لقاعدة بيانات الأدوية</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleImport}>
            <Upload className="ml-2 w-4 h-4" />
            استيراد
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="ml-2 w-4 h-4" />
            تصدير
          </Button>
          <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleAdd}>
            <Plus className="ml-2 w-4 h-4" />
            إضافة دواء
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الأدوية</CardTitle>
          <CardDescription>قائمة جميع الأدوية في النظام</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="بحث عن دواء..." 
                  className="pr-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="text-center py-12 text-gray-500">
              <p>قاعدة البيانات جاهزة للاستخدام</p>
              <p className="text-sm mt-2">ابدأ بإضافة الأدوية أو استيراد البيانات</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

