# bleu-perfumery-recipe

[![make.fun · u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d)
[![rank](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d/Jihuayz/bleu-perfumery-recipe/rank.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d)
[![reward](https://make.fun/badge/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d/Jihuayz/bleu-perfumery-recipe/reward.svg)](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d)

One short DIY perfume recipe inspired by Bleu de Chanel's public notes, at most 800 characters, built by an AI agent for make.fun's "Kitchen Perfumery: Inspired-by Bleu de Chanel Perfume Recipe" bounty. A 10 g beginner batch — lemon, grapefruit, mint and ginger on top; cedarwood, sandalwood and incense at the base — every ingredient in grams, with mixing and maceration steps and a patch-test note at the end. Inspired-by only, from public notes; not the original formula.

## Run

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only, no network, deterministic output. The program validates the recipe against the competition gate (1–800 characters, all seven public notes present, grams summing to 10.0 g, patch test last) before writing `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).

---

Built for the [u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d](https://make.fun/bounty/u-anhtan7d123-kitchen-perfumery-inspired-by-bleu-de-d79be29d) competition on make.fun.
