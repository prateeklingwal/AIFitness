"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FitnessPlan, PLANS_STORAGE_KEY } from "@/lib/fitness";
import { useRouter } from "next/navigation";
import { useState } from "react";

const defaultForm = {
  age: "",
  height: "",
  weight: "",
  injuries: "None",
  workoutDays: "3",
  fitnessGoal: "Build muscle",
  fitnessLevel: "Beginner",
  dietaryRestrictions: "None",
};

const TextProgramForm = () => {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = (field: keyof typeof defaultForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate-program", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to generate program");

      const plans = JSON.parse(localStorage.getItem(PLANS_STORAGE_KEY) || "[]") as FitnessPlan[];
      plans.unshift(result.plan);
      localStorage.setItem(PLANS_STORAGE_KEY, JSON.stringify(plans));
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate program");
      setLoading(false);
    }
  };

  return (
    <Card className="bg-card/90 backdrop-blur-sm border border-border p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold">Program Generator</h2>
        <p className="text-sm text-muted-foreground mt-1">
          No account required. Your plan is generated privately and saved in this browser.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ["age", "Age", "25"],
            ["height", "Height (cm)", "175"],
            ["weight", "Weight (kg)", "70"],
            ["workoutDays", "Workout days per week", "3"],
          ].map(([field, label, placeholder]) => (
            <label key={field} className="space-y-1">
              <span className="text-sm text-muted-foreground">{label}</span>
              <input
                required
                type="number"
                min={field === "workoutDays" ? "1" : undefined}
                max={field === "workoutDays" ? "7" : undefined}
                value={form[field as keyof typeof defaultForm]}
                onChange={(event) => updateField(field as keyof typeof defaultForm, event.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2"
                placeholder={placeholder}
              />
            </label>
          ))}
        </div>

        <label className="block space-y-1">
          <span className="text-sm text-muted-foreground">Fitness goal</span>
          <select value={form.fitnessGoal} onChange={(event) => updateField("fitnessGoal", event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2">
            <option>Build muscle</option><option>Lose weight</option><option>Improve endurance</option><option>General fitness</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-sm text-muted-foreground">Fitness level</span>
          <select value={form.fitnessLevel} onChange={(event) => updateField("fitnessLevel", event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2">
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-sm text-muted-foreground">Injuries or limitations</span>
          <input value={form.injuries} onChange={(event) => updateField("injuries", event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2" placeholder="None" />
        </label>

        <label className="block space-y-1">
          <span className="text-sm text-muted-foreground">Dietary restrictions</span>
          <input value={form.dietaryRestrictions} onChange={(event) => updateField("dietaryRestrictions", event.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2" placeholder="None" />
        </label>

        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Generating your plan..." : "Generate Program"}
        </Button>
      </form>
    </Card>
  );
};

export default TextProgramForm;
