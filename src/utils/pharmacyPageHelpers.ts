import { useToast } from "@/hooks/use-toast";

export const usePharmacyPageActions = () => {
  const { toast } = useToast();

  const handleAdd = () => {
    toast({
      title: "تم الإضافة",
      description: "تمت العملية بنجاح",
    });
  };

  const handleDelete = () => {
    toast({
      title: "تم الحذف",
      description: "تم الحذف بنجاح",
    });
  };

  const handleEdit = () => {
    toast({
      title: "تم التعديل",
      description: "تم التعديل بنجاح",
    });
  };

  const handleExport = () => {
    toast({
      title: "تم التصدير",
      description: "تم التصدير بنجاح",
    });
  };

  const handleImport = () => {
    toast({
      title: "تم الاستيراد",
      description: "تم الاستيراد بنجاح",
    });
  };

  return {
    handleAdd,
    handleDelete,
    handleEdit,
    handleExport,
    handleImport,
  };
};

