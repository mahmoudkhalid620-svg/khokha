import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function CustomerAccounts() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة الحساب بنجاح",
    });
  };

  const handleExport = () => {
    toast({
      title: "تم التصدير",
      description: "تم تصدير بيانات الحسابات بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">حسابات العملاء</h1>
          <p className="text-gray-600 mt-1">الحسابات المدينة</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="ml-2 w-4 h-4" />
            تصدير
          </Button>
          <Button className="bg-teal-600 hover:bg-teal-700" onClick={handleAdd}>
            <Plus className="ml-2 w-4 h-4" />
            إضافة حساب
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-teal-600" />
            الحسابات
          </CardTitle>
          <CardDescription>قائمة الحسابات المدينة</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="ابحث عن حساب..." 
                  className="pr-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم العميل</TableHead>
                  <TableHead>الرصيد</TableHead>
                  <TableHead>أخر عملية</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>علي محمود</TableCell>
                  <TableCell>500 ر.س</TableCell>
                  <TableCell>2024-01-20</TableCell>
                  <TableCell>
                    <Badge className="bg-red-100 text-red-800">مدين</Badge>
                  </TableCell>
                  <TableCell className="text-center">عرض</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>فاطمة سالم</TableCell>
                  <TableCell>1,200 ر.س</TableCell>
                  <TableCell>2024-01-18</TableCell>
                  <TableCell>
                    <Badge className="bg-yellow-100 text-yellow-800">متأخر</Badge>
                  </TableCell>
                  <TableCell className="text-center">عرض</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

