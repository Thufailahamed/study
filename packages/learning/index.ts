export const permissions = {
  student: [],
  guardian: [],
  teacher: ["lesson:author"],
  content_author: ["lesson:author"],
  academic_reviewer: ["lesson:review"],
  translator: ["lesson:translate"],
  marker: ["assessment:mark"],
  institution_admin: ["institution:manage"],
  support: ["support:manage"],
  finance_admin: ["billing:manage"],
  marketing_admin: ["marketing:manage"],
  platform_admin: ["catalogue:manage", "audit:read"],
  super_admin: ["catalogue:manage", "audit:read", "role:manage"],
} as const satisfies Record<string, readonly string[]>;

export function can(roles: string[], permission: string): boolean {
  return roles.some((role) =>
    Object.hasOwn(permissions, role) &&
    (permissions[role as keyof typeof permissions] as readonly string[]).includes(permission)
  );
}

export function scoreChoice(options: string[], answer: number, selected: number): boolean {
  if (!Number.isInteger(selected) || selected < 0 || selected >= options.length) {
    throw new RangeError("Select a valid answer.");
  }
  return answer === selected;
}

export function nextReview(days: number, rating: "again" | "good" | "easy", now: Date) {
  const interval = rating === "again" ? 0 : Math.min(180, Math.max(1, days * (rating === "easy" ? 3 : 2) || (rating === "easy" ? 3 : 1)));
  const delayMinutes = interval ? interval * 24 * 60 : 10;
  return { interval, due: new Date(now.getTime() + delayMinutes * 60_000).toISOString() };
}

export interface PlanCandidate { id:string; title:string; subject:string; subjectId:string; minutes:number }
export function suggestWeek(candidates: PlanCandidate[], start: string, days: number[], dailyMinutes: number, deadline?:string|null) {
  const queue = [...candidates];
  const plan: {date:string; lessons:PlanCandidate[]; minutes:number}[] = [];
  const cursor = new Date(`${start}T00:00:00Z`);
  for (let day = 0; day < 7 && queue.length; day += 1, cursor.setUTCDate(cursor.getUTCDate()+1)) {
    const date = cursor.toISOString().slice(0,10);
    if (deadline && date >= deadline) break;
    if (!days.includes(cursor.getUTCDay())) continue;
    const lessons:PlanCandidate[] = [];
    let minutes = 0;
    // Preserve syllabus order. A longer lesson may be spread over later sessions.
    while (queue[0] && minutes + queue[0].minutes <= dailyMinutes) {
      const lesson = queue.shift();
      if (!lesson) break;
      lessons.push(lesson);
      minutes += lesson.minutes;
    }
    const first = queue[0];
    if (!lessons.length && first && first.minutes > dailyMinutes) {
      lessons.push({...first,minutes:dailyMinutes});
      queue[0] = {...first,minutes:first.minutes-dailyMinutes};
      minutes = dailyMinutes;
    }
    if (lessons.length) plan.push({date,lessons,minutes});
  }
  return plan;
}
