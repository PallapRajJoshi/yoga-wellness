/** Maps the three class-finder answers to a class slug from data/yoga.ts. */
export function recommendClass(answers: Record<string, string>): string {
  const { experience, goal, pace } = answers;
  if (goal === "balanced") return "women";
  if (experience === "new") return pace === "dynamic" ? "vinyasa" : goal === "flexible" ? "flexibility" : "beginner";
  if (goal === "calm") return pace === "dynamic" ? "vinyasa" : "hatha";
  if (goal === "flexible") return "flexibility";
  if (goal === "strong") return pace === "gentle" ? "hatha" : pace === "steady" ? "vinyasa" : "power";
  return "hatha";
}
