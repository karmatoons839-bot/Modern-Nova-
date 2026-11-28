import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    exclude: [
      "src/lib/voice-cast.test.ts",
      "src/lib/maintenance-policy.test.ts",
      "src/lib/pricing-rules.test.ts",
      "src/lib/s2v-plan.test.ts",
      "src/lib/s2v-render-safety.test.ts",
      "src/lib/s2v-studio.test.ts",
      "src/lib/s2v-timing.test.ts",
      "src/lib/studio-policy.test.ts",
      "src/lib/telegram-config.test.ts",
      "src/lib/email-templates.test.ts",
      "src/lib/email-preferences.test.ts",
    ],
  },
});
