export interface PlanTier {
  id: string;
  name: string;
  monthlyPrice: number;
  emailsPerMonth: number;
  subscribers: number;
  signupScale: number;
  label: string;
}

export const PLANS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 19,
    emailsPerMonth: 20_000,
    subscribers: 10_000,
    signupScale: 1,
    label: "20K",
  },
  {
    id: "growth",
    name: "Growth",
    monthlyPrice: 39,
    emailsPerMonth: 75_000,
    subscribers: 40_000,
    signupScale: 2,
    label: "75K",
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 79,
    emailsPerMonth: 200_000,
    subscribers: 100_000,
    signupScale: 5,
    label: "200K",
  },
  {
    id: "scale",
    name: "Scale",
    monthlyPrice: 149,
    emailsPerMonth: 500_000,
    subscribers: 250_000,
    signupScale: 10,
    label: "500K",
  },
  {
    id: "max",
    name: "Max",
    monthlyPrice: 349,
    emailsPerMonth: 2_000_000,
    subscribers: 1_000_000,
    signupScale: 25,
    label: "2M",
  },
  {
    id: "ultra",
    name: "Ultra",
    monthlyPrice: 799,
    emailsPerMonth: 5_000_000,
    subscribers: 2_500_000,
    signupScale: 50,
    label: "5M",
  },
];

export const PLAN_FEATURES = [
  "Campaigns",
  "Scheduling",
  "Automations",
  "Segments",
  "Website",
  "Your own domain",
  "Signup forms",
  "Welcome emails",
  "Imports",
  "Stats",
  "AI agents and API",
  "Chat support",
];

export function getPlanById(id: string): PlanTier {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}

export function getPlanPrice(plan: PlanTier, billing: "monthly" | "yearly"): number {
  if (billing === "yearly") {
    // 2 months free => 10 months / 12
    return Math.round((plan.monthlyPrice * 10) / 12);
  }
  return plan.monthlyPrice;
}

export function getCostPerThousand(plan: PlanTier, billing: "monthly" | "yearly"): string {
  const effectiveMonthly = billing === "yearly" ? (plan.monthlyPrice * 10) / 12 : plan.monthlyPrice;
  return (effectiveMonthly / (plan.emailsPerMonth / 1000)).toFixed(2);
}

// Competitor monthly pricing at equivalent active subscriber count (4 issues/month)
export function getCompetitorComparison(plan: PlanTier) {
  const map: Record<string, { beehiiv: number; mailchimp: number; ghost: number; kit: number }> = {
    starter: { beehiiv: 109, mailchimp: 75, ghost: 79, kit: 79 },
    growth: { beehiiv: 299, mailchimp: 265, ghost: 199, kit: 279 },
    pro: { beehiiv: 599, mailchimp: 700, ghost: 499, kit: 679 },
    scale: { beehiiv: 1299, mailchimp: 1650, ghost: 999, kit: 1499 },
    max: { beehiiv: 3500, mailchimp: 4200, ghost: 2499, kit: 3200 },
    ultra: { beehiiv: 7500, mailchimp: 8900, ghost: 4999, kit: 6500 },
  };
  const comp = map[plan.id] ?? map.starter;
  return {
    beehiiv: comp.beehiiv,
    beehiivSavings: Math.round(((comp.beehiiv - plan.monthlyPrice) / comp.beehiiv) * 100),
    mailchimp: comp.mailchimp,
    mailchimpSavings: Math.round(((comp.mailchimp - plan.monthlyPrice) / comp.mailchimp) * 100),
    ghost: comp.ghost,
    ghostSavings: Math.round(((comp.ghost - plan.monthlyPrice) / comp.ghost) * 100),
    kit: comp.kit,
    kitSavings: Math.round(((comp.kit - plan.monthlyPrice) / comp.kit) * 100),
  };
}
