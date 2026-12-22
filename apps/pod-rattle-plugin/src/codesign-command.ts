import { run } from "@r_masseater/node-repo/process";
import { Array as Arr, Effect } from "effect";
import { Command } from "effect/cli";

import { CLAP, VST3, bundlesWith } from "#/bundled.ts";

const sign = (bundle: string): ReturnType<typeof run> =>
  run("codesign", ["--force", "--deep", "--sign", "-", bundle], { show: true });

/**
 * @hime5 pod-rattle.codesign-command.command
 * @internal
 */
export const command = Command.make("pod-rattle-codesign", {}, () =>
  Effect.gen(function* codesign() {
    const vst3 = yield* bundlesWith(VST3);
    const clap = yield* bundlesWith(CLAP);
    yield* Effect.forEach(Arr.appendAll(vst3, clap), sign, { concurrency: 1, discard: true });
  }),
);
