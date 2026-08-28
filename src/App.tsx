import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { MobileShell } from "@/components/layout/MobileShell";
import { ActivityPage } from "@/features/activity/ActivityPage";
import { HomePage } from "@/features/home/HomePage";
import { ProfilePage } from "@/features/profile/ProfilePage";
import { AddWorkoutDialog } from "@/features/workouts/AddWorkoutDialog";
import { AllWorkoutsPage } from "@/features/workouts/AllWorkoutsPage";
import { CardioPage } from "@/features/workouts/CardioPage";
import { WorkoutDetailPage } from "@/features/workouts/WorkoutDetailPage";
import { WorkoutsPage } from "@/features/workouts/WorkoutsPage";

export function App() {
  return (
    <>
      <Routes>
        <Route element={<MobileShell />}>
          <Route index element={<HomePage />} />
          <Route path="activity" element={<ActivityPage />} />
          <Route path="workouts" element={<WorkoutsPage />} />
          <Route path="workouts/all" element={<AllWorkoutsPage />} />
          <Route path="workouts/cardio" element={<CardioPage />} />
          <Route path="workouts/new" element={<AddWorkoutDialog />} />
          <Route path="workouts/:id" element={<WorkoutDetailPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
      <Toaster richColors position="top-center" />
    </>
  );
}
