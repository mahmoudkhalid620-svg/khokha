import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function CustomerMedicalHistory() {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تم إضافة السجل الطبي بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التاريخ المرضي</h1>
          <p className="text-gray-600 mt-1">السجل الطبي للعملاء</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>
          <Plus className="ml-2 w-4 h-4" />
          إضافة سجل طبي
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            السجلات
          </CardTitle>
          <CardDescription>السجل الطبي للعملاء</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>التشخيص</TableHead>
                <TableHead>التاريخ</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>محمد أحمد</TableCell>
                <TableCell>ضغط الدم</TableCell>
                <TableCell>2024-01-15</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800">نشط</Badge>
                </TableCell>
                <TableCell className="text-center">عرض</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

