import { Match, pipe } from "effect";
import { Command } from "effect/cli";

import { cargo } from "#/bundled.ts";

/** @hime5 pod-rattle-plugin.bundle-command.task */
const task = pipe(
  Match.value(process.platform),
  Match.when("darwin", () => "bundle-universal-all"),
  Match.orElse(() => "bundle-all"),
);

/**
 * @hime5 pod-rattle-plugin.bundle-command.command
 * @internal
 */
export const command = Command.make("pod-rattle-bundle", {}, () =>
  cargo(["--package", "xtask", "--release", "--", task, "--release"]),
);
