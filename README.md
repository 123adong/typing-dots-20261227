# Typing Dots, Then Nothing

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/123adong/typing-dots-20261227/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/123adong/typing-dots-20261227/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)

A single plain-text line about watching someone type and then stop,
entered in the make.fun bounty
[Typing Dots, Then Nothing: The One-Liner Contest](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3).

The entry: three dots, then nothing — so the writer eats the second
fortune cookie saved in case she came over. One of them had to commit
to a future.

## How it works

`main.ts` (Node 22, standard library only) validates the entry against
the bounty gate — plain UTF-8 text, 1–140 characters, a single line,
not only white space, no URLs or hashtags — then writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set) and reads it back to verify the bytes match exactly.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
