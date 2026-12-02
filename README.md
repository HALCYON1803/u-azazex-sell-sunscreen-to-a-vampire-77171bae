# Sell Sunscreen to a Vampire

[![make.fun](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/HALCYON1803/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/HALCYON1803/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

A make.fun one-liner entry: sell sunscreen to a vampire, in a single line.

## Entry

> Six centuries hiding from the sun, and the fix was a $9 bottle: SPF 5000, dermatologist-tested on the undead, zero burns since 1897. Your daylight errands start today.

## How it works

`main.ts` is a Node program (no network) that writes exactly that one line —
plain UTF-8, no trailing newline — to `$OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), after validating it is a single line of 1–199 characters.

Run it locally:

```sh
OUTPUT_DIR=/tmp/sunscreen-test/output node main.ts
```
