import { run } from "@r_masseater/node-repo/process";
import { Effect, Path } from "effect";
import { Command } from "effect/cli";

import { CLAP, bundlesWith, repositoryRoot } from "#/bundled.ts";

/**
 * @hime5 pod-rattle.clap-validator-command.command
 * @internal
 */
export const command = Command.make("pod-rattle-clap-validator", {}, () =>
  Effect.gen(function* clapValidator() {
    const path = yield* Path.Path;
    const root = yield* repositoryRoot;
    const validator = path.join(
      root,
      "tools",
      "cargo-tools",
      "target",
      "release",
      "clap-validator",
    );
    const bundles = yield* bundlesWith(CLAP);
    yield* Effect.forEach(
      bundles,
      (bundle) => run(validator, ["validate", bundle], { show: true }),
      { concurrency: 1, discard: true },
    );
  }),
);
