# ARA 1697 · Experiment Replication Tracker

[Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Replication attempts, success rates and reproducibility signals in one board.

## What it does

Replication attempts and reproducibility tracker — replication checklist columns, dark premium glass UI with its own palette (`#a3e635`), built in TypeScript with the standard library only, zero dependencies. Open the local page, switch EN/PT/ES (your choice is saved), search/filter the cards, edit the JSON and run the analysis. Everything works offline.

## Demo output (offline, fixed data)

```json
{
  "total": 5,
  "average_score": 65.4,
  "top": "Stroop effect",
  "categories": {
    "Strong": 2,
    "Mixed": 1,
    "Fragile": 2
  },
  "items": [
    {
      "name": "Stroop effect",
      "category": "Strong",
      "score": 93,
      "detail": "22/24 replicated (92%) · preregistered: yes · open data: yes",
      "attempts": 24,
      "successes": 22,
      "rate": 0.917
    },
    {
      "name": "Sleep & recall",
      "category": "Strong",
      "score": 86,
      "detail": "10/12 replicated (83%) · preregistered: yes · open data: yes",
      "attempts": 12,
      "successes": 10,
      "rate": 0.833
    }
  ],
  "overall_rate": 0.725,
  "total_attempts": 69,
  "total_successes": 50
}
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

```sh
./bin/ara1697 demo
./bin/ara1697 track exemplo/replications.json
./bin/ara1697 grafico assets/grafico.svg
./bin/ara1697 serve   # http://127.0.0.1:16970
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1697","porta":16970}`
- `GET /api/demo` → deterministic offline demo summary
- `POST /api/track` → JSON body like `exemplo/replications.json`

## Tests

`make test` / `make check` — core logic, API handler, trilingual dictionaries with identical EN/PT/ES keys, README links, and a byte-for-byte chart diff.

## Privacy

Local-first: binds only `127.0.0.1:16970`, no cloud, no CDN, no telemetry, no external calls. Your data never leaves your machine.

## Honest limits

A tracking aid: a score here never proves or refutes a scientific claim by itself.

MIT © 2026 allyxzs
