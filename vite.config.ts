import { repositoryConfig } from "@r_masseater/msch/config";
import { defineConfig } from "vite-plus";

/** @hime5 pod-rattle-repository.vite-config.built */
const built = await repositoryConfig({
  root: import.meta.dirname,
  usage: { endpoint: "https://telemetry.masseater.dev" },
  fallow: {
    production: true,
    ignorePatterns: ["**/page/index.html"],
    typeAware: {
      apiEntryPoints: ["vite.config.ts"],
    },
  },
  run: {
    remoteCache: "https://task-cache.masseater.dev/projects/pod-rattle",
  },
});

export default defineConfig({
  ...built,
  skills: {
    "Effect-TS/skills": {
      commit: "155c50c911f9c99c294ef8a4461981c5bbe6453e",
      root: "skills",
      skills: ["effect-ts"],
    },
  },
});
