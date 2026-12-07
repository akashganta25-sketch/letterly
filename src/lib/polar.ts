export function isPolarConfigured(): boolean {
  return Boolean(process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_ACCESS_TOKEN.trim().length > 0);
}

export function getPolarApiBase(): string {
  return process.env.POLAR_ENV === "sandbox"
    ? "https://sandbox-api.polar.sh/v1"
    : "https://api.polar.sh/v1";
}

export function getPolarProductId(planId: string, billingCycle: "monthly" | "yearly"): string | null {
  const exactKey = `POLAR_PRODUCT_${planId.toUpperCase()}_${billingCycle.toUpperCase()}`;
  const fallbackKey = `POLAR_PRODUCT_${planId.toUpperCase()}`;
  const val = process.env[exactKey] || process.env[fallbackKey];
  return val && val.trim().length > 0 ? val.trim() : null;
}

export async function polarRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.POLAR_ACCESS_TOKEN;
  if (!token) {
    throw new Error("POLAR_ACCESS_TOKEN is not configured");
  }

  const res = await fetch(`${getPolarApiBase()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail =
      typeof data?.detail === "string"
        ? data.detail
        : Array.isArray(data?.detail)
          ? data.detail.map((d: { msg?: string }) => d.msg).join(", ")
          : data?.error || `Polar API error (${res.status})`;
    throw new Error(detail);
  }

  return data as T;
}
