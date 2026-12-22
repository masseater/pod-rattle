# Pod Rattle

![Pod Rattle logo](.github/logo.svg)

Pod Rattle is a [VST3](https://www.steinberg.net/vst3/) and [CLAP](https://cleveraudio.org/) instrument that sounds a rattle of seed pods hanging on strings, with no samples: the pods collide in a 3D rigid-body simulation, and each collision rings a bank of resonant modes tuned to the material. Download the plugins from the Releases page of this repository, or play the same instrument in the browser on [masseater.dev](https://masseater.dev/pod-rattle/).

The plugins are written in Rust with [nice-plug](https://codeberg.org/RustAudio/nice-plug).

![The Pod Rattle editor](.github/screenshot.png)

## Install

Each zip on the Releases page of this repository holds `Pod Rattle.vst3` and `Pod Rattle.clap` for Windows, macOS (universal) and Linux. Copy them to the plugin folders of your system, then rescan plugins in your DAW.

- Windows: `C:\Program Files\Common Files\VST3` and `C:\Program Files\Common Files\CLAP`
- macOS: `~/Library/Audio/Plug-Ins/VST3` and `~/Library/Audio/Plug-Ins/CLAP`
- Linux: `~/.vst3` and `~/.clap`

The macOS build is ad-hoc signed and not notarized, so remove the quarantine attribute once after copying.

```sh
xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/*/Pod\ Rattle.*
```

## Play

Each MIDI note shakes the rattle to the other side and back, and the velocity sets the strength. With `Auto shake` on, the rattle shakes by itself at the speed of `Shake rate` and ignores notes. The four material buttons load the same presets as the browser version, and every parameter can be automated from the host.

`Hand X` (left and right), `Hand Y` (up and down) and `Hand Z` (depth) set where the hand that holds the rattle is, and both notes and Auto shake swing around that position. Automate the three from the host and the pods swing and sound as the hand moves. Dragging the rattle in the editor changes Hand X and Hand Y, and the mouse wheel changes Hand Z, so a host in write mode records the movement of your hand as it is.

## Load

Measured on a 2.1 GHz Intel Xeon with `cargo bench`, rendering one second at 48 kHz with the fastest and largest shake takes 20 to 25 ms with 28 pods (2 to 2.5 % of one core) and 40 to 50 ms with 48 pods. The editor also shows the DSP load and the number of collisions per second. The sound matches the engine of the browser version sample for sample (within 1e-9) for the first 0.45 to 1.3 seconds, and afterwards the loudness of every 100 ms stays within 0.93 to 1.04 times.

nice-plug and its VST3 bindings are licensed under ISC and MIT/Apache-2.0, so they can be distributed together with this AGPL repository.
