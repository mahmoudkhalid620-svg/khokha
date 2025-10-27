import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function QuickSale() {
  const { toast } = useToast();

  const handleSale = () => {
    toast({
      title: "تم البيع",
      description: "تمت عملية البيع السريع بنجاح",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">البيع السريع</h1>
          <p className="text-gray-600 mt-1">نظام البيع السريع</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700" onClick={handleSale}>
          <Zap className="ml-2 w-4 h-4" />
          بدء البيع
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-600" />
            البيع السريع
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p>نظام البيع السريع جاهز</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

