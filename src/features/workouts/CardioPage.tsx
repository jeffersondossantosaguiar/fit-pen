import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { BackHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { CardioForm } from "./CardioForm";

export function CardioPage() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-full flex-col gap-5 p-5 pb-8">
      <BackHeader title="Add Cardio" subtitle="Create a cardio session" />
      <CardioForm
        onSubmit={() => {
          toast("Cardio logged");
          navigate(-1);
        }}
      />
      <Button
        className="h-12 w-full rounded-2xl text-base"
        onClick={() => {
          toast("Cardio logged");
          navigate(-1);
        }}
      >
        Log activity
      </Button>
    </div>
  );
}
