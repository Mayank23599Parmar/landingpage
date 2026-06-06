import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import { getAuthUser } from "@/lib/apiAuth";
import type { OnboardingData } from "@/lib/types";

const NESTED_KEYS = ["social", "about", "location"] as const;

function toPlainObject(value: unknown): OnboardingData {
  if (!value || typeof value !== "object") return { services: [] };
  return JSON.parse(JSON.stringify(value)) as OnboardingData;
}

function stripUndefined(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null) continue;
    if (typeof value === "object" && !Array.isArray(value)) {
      const nested = stripUndefined(value as Record<string, unknown>);
      if (Object.keys(nested).length > 0) result[key] = nested;
    } else if (Array.isArray(value)) {
      result[key] = value;
    } else if (typeof value === "number" && Number.isNaN(value)) {
      continue;
    } else {
      result[key] = value;
    }
  }
  return result;
}

function mergeOnboardingData(
  existing: OnboardingData,
  incoming: Partial<OnboardingData>
): OnboardingData {
  const merged: Record<string, unknown> = {
    ...toPlainObject(existing),
    services: existing.services ?? [],
  };

  for (const [key, value] of Object.entries(incoming)) {
    if (value === undefined || value === null) continue;

    if (NESTED_KEYS.includes(key as (typeof NESTED_KEYS)[number]) && typeof value === "object") {
      const nestedKey = key as (typeof NESTED_KEYS)[number];
      const current = (merged[nestedKey] as Record<string, unknown>) ?? {};
      const cleaned = stripUndefined(value as Record<string, unknown>);
      merged[nestedKey] = { ...current, ...cleaned };
    } else if (key === "services" && Array.isArray(value)) {
      merged.services = value;
    } else {
      merged[key] = value;
    }
  }

  return stripUndefined(merged) as OnboardingData;
}

export async function GET() {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const dbUser = await User.findById(user.id).select(
    "onboardingData onboardingComplete onboardingStep"
  );
  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    onboardingData: dbUser.onboardingData ?? {},
    onboardingComplete: dbUser.onboardingComplete ?? false,
    onboardingStep: dbUser.onboardingStep ?? 1,
  });
}

export async function PUT(request: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { step, data, complete } = body as {
      step: number;
      data: Partial<OnboardingData>;
      complete?: boolean;
    };

    if (!step || !data) {
      return NextResponse.json({ error: "step and data are required" }, { status: 400 });
    }

    await connectDB();
    const dbUser = await User.findById(user.id);
    if (!dbUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const merged = mergeOnboardingData(
      toPlainObject(dbUser.onboardingData),
      data
    );

    dbUser.set("onboardingData", merged);
    dbUser.markModified("onboardingData");

    const currentSaved = dbUser.onboardingStep ?? 1;
    if (step > currentSaved) {
      dbUser.onboardingStep = step;
    }

    if (data.fullName) dbUser.name = data.fullName;
    if (data.whatsapp) dbUser.whatsapp = data.whatsapp;

    if (complete === true) {
      dbUser.onboardingComplete = true;
      dbUser.onboardingStep = 6;
    }

    await dbUser.save();

    return NextResponse.json({
      success: true,
      onboardingData: dbUser.onboardingData,
      onboardingComplete: dbUser.onboardingComplete,
      onboardingStep: dbUser.onboardingStep,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Onboarding save error:", error);
    return NextResponse.json({ error: "Failed to save", details: message }, { status: 500 });
  }
}
