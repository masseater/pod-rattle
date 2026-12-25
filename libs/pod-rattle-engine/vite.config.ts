import { cargoInputs } from "@r_masseater/msch/cargo-inputs";
import { defineConfig } from "vite-plus";

/** @hime5 pod-rattle-engine.vite.config.cache */
const cache = {
  input: [...(await cargoInputs({ directory: import.meta.dirname, extras: ["reference/**"] }))],
  output: [],
};

export default defineConfig({
  run: {
    tasks: {
      render: {
        command: "node bin/extract.ts && node bin/render.ts",
        cache: {
          input: ["bin/extract.ts", "bin/render.ts", "scenarios.json", "page/index.html"],
          output: ["generated/**", "reference/**"],
        },
      },
      "cargo-test": {
        command:
          'cargo nextest run -p pod-rattle-engine --no-tests=pass && GUNGRAUN_RUNNER="$PWD/../../tools/cargo-tools/target/release/gungraun-runner" cargo bench -p pod-rattle-engine --bench instructions',
        dependsOn: ["render", "cargo-tools#build"],
        cache,
      },
    },
  },
});
