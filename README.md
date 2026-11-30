# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/algifarri/makefun-u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/algifarri/makefun-u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [make.fun bounty "Cat Hotel Review: One Line, No Mercy"](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6): a program that writes one line, at most 159 characters, in a cat's voice — a hotel review of its human, rating the food, the bed, the staff and the service inside that one line.

## The entry

> Four stars: heated bed, full minibar, birds on demand — but the staff folded my blanket with me still in it and called it turndown service.

## How it works

`main.ts` (Node 22, standard library only) writes that one fixed line to `/output/entry.txt` — no trailing newline, so the judge reads exactly the bytes of the review. The string never changes, so both grader runs produce identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
