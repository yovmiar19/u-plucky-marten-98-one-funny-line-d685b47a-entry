# One Funny Line — make.fun entry

[![Bounty](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/yovmiar19/u-plucky-marten-98-one-funny-line-d685b47a-entry/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/yovmiar19/u-plucky-marten-98-one-funny-line-d685b47a-entry/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on make.fun.

## The line

> The fortune teller said someone would come into money soon, then charged me forty dollars.

Setup + payoff: the reader assumes the prophecy is about the customer — the payoff reveals it was about the fortune teller. The joke lands on its last words.

## Program

`main.ts` (Node 22, no network, deterministic) writes exactly that line — 90 characters, single line, no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), with a validation guard (1–200 characters, non-whitespace, single line, printable ASCII).
