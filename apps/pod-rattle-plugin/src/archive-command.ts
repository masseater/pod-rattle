import { run } from "@r_masseater/node-repo/process";
import { Effect, FileSystem, Path, String as Str, pipe } from "effect";
import { Argument, Command } from "effect/cli";

import { CLAP, VST3, bundlesWith } from "#/bundled.ts";

/** @hime5 pod-rattle-plugin.archive-command.output */
const OUTPUT = "release-assets";

const slugOf = (name: string): string => pipe(name, Str.toLowerCase, Str.replaceAll(" ", "-"));

/**
 * @hime5 pod-rattle-plugin.archive-command.command
 * @internal
 */
export const command = Command.make(
  "pod-rattle-archive",
  { platform: Argument.String("platform") },
  ({ platform }) =>
    Effect.gen(function* archive() {
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const output = path.resolve(OUTPUT);
      yield* fileSystem.makeDirectory(output, { recursive: true });
      const bundles = yield* bundlesWith(VST3);
      yield* Effect.forEach(
        bundles,
        (vst3) => {
          const name = path.basename(vst3, VST3);
          const zip = path.join(output, `${slugOf(name)}-${platform}.zip`);
          const cwd = path.dirname(vst3);
          const pair = [`${name}${VST3}`, `${name}${CLAP}`];
          return run("7z", ["a", "-tzip", zip, ...pair], { cwd, show: true });
        },
        { concurrency: 1, discard: true },
      );
    }),
);
