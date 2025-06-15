import { USER_PROGRAMS } from "@/constants";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, AppleIcon, CalendarDays, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import CornerElements from "@/components/CornerElements";

export function generateStaticParams() {
  return USER_PROGRAMS.map((program) => ({ id: String(program.id) }));
}

export default async function ProgramDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program = USER_PROGRAMS.find((item) => String(item.id) === id);

  if (!program) notFound();

  return (
    <section className="relative z-10 pt-12 pb-32 container mx-auto px-4 max-w-5xl">
      <Button asChild variant="outline" className="mb-8">
        <Link href="/">
          <ArrowLeft className="mr-2 size-4" />
          Back to programs
        </Link>
      </Button>

      <div className="relative border border-border p-6 md:p-10">
        <CornerElements />
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center border-b border-border pb-8">
          <img
            src={program.profilePic}
            alt={program.first_name}
            className="size-24 rounded-lg object-cover border border-border"
          />
          <div>
            <p className="text-sm text-primary font-mono">USER.{program.id}</p>
            <h1 className="text-3xl md:text-4xl font-bold">{program.first_name}&apos;s Program</h1>
            <p className="text-muted-foreground mt-2">
              {program.age} years old · {program.fitness_level} · {program.workout_days} days/week
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="border border-border rounded-lg p-5">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="size-5 text-primary" />
              <h2 className="text-xl font-semibold">{program.workout_plan.title}</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5">{program.workout_plan.description}</p>
            <div className="space-y-3">
              {program.workout_plan.weekly_schedule.map((day) => (
                <div key={day.day} className="flex justify-between gap-4 border-t border-border pt-3 text-sm">
                  <span className="text-primary font-mono">{day.day}</span>
                  <span className="text-right">{day.focus} · {day.duration}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border rounded-lg p-5">
            <div className="flex items-center gap-2 mb-4">
              <AppleIcon className="size-5 text-secondary" />
              <h2 className="text-xl font-semibold">{program.diet_plan.title}</h2>
            </div>
            <p className="text-primary font-mono mb-4">{program.diet_plan.daily_calories}</p>
            <p className="text-sm text-muted-foreground mb-5">{program.diet_plan.description}</p>
            <div className="space-y-3">
              {program.diet_plan.meal_examples.map((meal) => (
                <div key={meal.meal} className="border-t border-border pt-3 text-sm">
                  <span className="text-primary font-mono">{meal.meal}: </span>
                  <span className="text-muted-foreground">{meal.example}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-8 text-xs text-muted-foreground font-mono">
          <CalendarDays className="size-4 text-primary" />
          EQUIPMENT: {program.equipment_access} · RESTRICTIONS: {program.dietary_restrictions}
        </div>
      </div>
    </section>
  );
}
