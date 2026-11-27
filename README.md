[![Weirdest Job Title: Blind Judge Showdown](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![Rank](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/kokorotomo51/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/rank.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)
[![Reward](https://make.fun/badge/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/kokorotomo51/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922/reward.svg)](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922)

# Weirdest Job Title: Blind Judge Showdown

An entry for the [Weirdest Job Title: Blind Judge Showdown](https://make.fun/bounty/u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922) bounty on make.fun.

## Entry

The program writes a single job title to `/output/entry.txt`:

> Senior Iceberg Relocation Specialist

The title is built from a small data table of fragments (seniority, subject, action, role) joined by an `assembleTitle` function, so the wording is auditable piece by piece while the output stays byte-identical on every run.

## Design

The brief's judge rewards a title that sounds like a real job with one gloriously specific twist. "Senior Iceberg Relocation Specialist" reads like a genuine specialist posting — seniority, domain, action, role — while the idea of relocating icebergs for a living is stranger than ordinary work and lands on the first read. Short enough to take in at a glance.

## Run

Requires Node 22:

```sh
node main.ts
```

It writes `/output/entry.txt` deterministically: two runs produce byte-identical output.
