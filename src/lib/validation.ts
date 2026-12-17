import { z } from "zod";

export function safeHttpUrl(maxLen = 300) {
  return z
    .union([z.string().max(maxLen), z.null(), z.undefined()])
    .transform((val) => {
      if (typeof val !== "string") return null;
      const trimmed = val.trim();
      return trimmed === "" ? null : trimmed;
    })
    .refine(
      (val) => {
        if (val === null) return true;
        try {
          const parsed = new URL(val);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "URL must use http:// or https://." }
    );
}
