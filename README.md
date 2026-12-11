# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/KarinAryani/session-expired-oneliner/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/KarinAryani/session-expired-oneliner/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

One line for
[make.fun's "Your Session Has Expired: The One-Line Version That Hurts" bounty](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e):
the "your session has expired, please log in again" notice, rewritten as
funny and as painful as possible, in at most 199 characters.

## The line

> Your session has expired, please log in again. Your unsaved work packed a bag, took the dog, and left you for someone who saves.

128 characters, one line. The notice stays up front, then the lost work
becomes the one who walks out — bag packed, dog taken, gone for someone
who saves. The joke is a breakup, and the sting is the part everyone
who has ever lost work to a login screen recognises.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`:

```sh
node main.ts --output out
cat out/entry.txt
```

The program refuses to write anything outside the gate: it checks the
line is one non-blank line of 1–199 characters before writing.
