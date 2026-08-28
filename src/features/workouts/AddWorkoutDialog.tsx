import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CardioForm } from "./CardioForm";
import { StrengthForm } from "./StrengthForm";

export function AddWorkoutDialog() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("strength");
  const close = () => navigate("/workouts");

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent
        className="max-w-sm rounded-3xl p-0 sm:max-w-sm"
        onEscapeKeyDown={close}
        onPointerDownOutside={close}
      >
        <DialogHeader className="gap-1.5 px-5 pt-5 text-left">
          <DialogTitle className="text-lg">New Workout</DialogTitle>
          <DialogDescription>Pick a type to build your session.</DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab} className="flex min-h-0 flex-col">
          <TabsList className="mx-5 grid h-11 grid-cols-2 rounded-2xl bg-secondary">
            <TabsTrigger value="strength" className="rounded-xl">
              Strength
            </TabsTrigger>
            <TabsTrigger value="cardio" className="rounded-xl">
              Cardio
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="max-h-[52vh] px-5 py-4">
            <TabsContent value="strength" className="mt-0">
              <StrengthForm />
            </TabsContent>
            <TabsContent value="cardio" className="mt-0">
              <CardioForm />
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="p-5 pt-1">
          <Button
            className="h-12 w-full rounded-2xl text-base"
            onClick={() => {
              toast(
                tab === "strength" ? "Strength workout added to today's plan" : "Cardio logged",
              );
              close();
            }}
          >
            Add workout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
