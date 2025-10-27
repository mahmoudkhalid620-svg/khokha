import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, Scan } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function BarcodeScanning() {
  const { toast } = useToast();
  const [barcode, setBarcode] = useState("");

  const handleScan = () => {
    toast({
      title: "تم المسح",
      description: "تم مسح الباركود بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مسح الباركود</h1>
          <p className="text-gray-600 mt-1">المسح السريع</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scan className="w-5 h-5 text-cyan-600" />
            المسح الضوئي
          </CardTitle>
          <CardDescription>استخدم قارئ الباركود أو أدخل الرمز يدوياً</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Smartphone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="أدخل الباركود..." 
                className="pr-10"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
              />
            </div>
            <Button className="bg-cyan-600 hover:bg-cyan-700" onClick={handleScan}>
              <Scan className="ml-2 w-4 h-4" />
              مسح
            </Button>
          </div>
          <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
            <Scan className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>استخدم قارئ الباركود أو أدخل الرمز</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

