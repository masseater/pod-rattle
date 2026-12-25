import { cargoInputs } from "@r_masseater/msch/cargo-inputs";
import { defineConfig } from "vite-plus";

/** @hime5 pod-rattle-plugin.vite.config.cache */
const cache = {
  input: [...(await cargoInputs({ directory: import.meta.dirname }))],
  output: [],
};

export default defineConfig({
  run: {
    tasks: {
      "cargo-test": {
        command: "cargo nextest run -p pod_rattle --no-tests=pass",
        cache,
      },
      bundle: {
        command: "cargo run --package xtask --release -- bundle pod_rattle --release",
        cache: false,
      },
      "release:linux": {
        command:
          "node bin/bundle.ts && node bin/pluginval.ts && node bin/host.ts && node bin/clap-validator.ts && node bin/archive.ts linux-x86_64",
        dependsOn: ["cargo-tools#build"],
        cache: false,
      },
      "release:windows": {
        command:
          "node bin/bundle.ts && node bin/pluginval.ts && node bin/host.ts && node bin/archive.ts windows-x86_64",
        cache: false,
      },
      "release:macos": {
        command:
          "node bin/bundle.ts && node bin/codesign.ts && node bin/pluginval.ts && node bin/host.ts && node bin/clap-validator.ts && node bin/archive.ts macos-universal",
        dependsOn: ["cargo-tools#build"],
        cache: false,
      },
    },
  },
});
