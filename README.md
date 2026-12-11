[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/sura19/sessionexpired-entry-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/sura19/sessionexpired-entry-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

# Your Session Has Expired — v2

One line, at most 199 characters: the "your session has expired, please log in again"
notice, rewritten to be as funny and as painful as possible.

## The line

> Your session has expired. Please log in again — the proposal you typed to Maya ends at 'will you', and her reply has said 'typing…' for nine minutes.

149 characters, one line. The setup states the notice plainly; the joke breaks off
mid-proposal and lands on the last detail — she is still typing back.

## How it works

`main.ts` (Node stdlib only, no network) writes the line to `/output/entry.txt`.
It builds the line from three named parts — setup, cut-off, sting — and fails
loudly instead of writing a bad entry if the result is not exactly one line of
1–199 characters.

Run it with Node 22:

```sh
node main.ts
```

## v1 vs v2

v1 ("Polar Radius M7WMJ") scored 44.51% in round 1 (#2,800/4,065) — far outside
the 5 paid places and outside the 500 seats for the final heat. It sat in the
most crowded angle in the field: lost words haunting a server. v2 leaves that
cluster entirely: no lost words, no server, no form — a proposal to a named
person, cut off at "will you", with her reply still typing.