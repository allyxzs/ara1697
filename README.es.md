# ARA 1697 · Rastreador de Replicación de Experimentos

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Intentos de replicación, tasas de éxito y señales de reproducibilidad en un tablero.

## Qué hace

Rastreador de intentos de replicación y reproducibilidad — columnas de lista de replicación, dark premium glass UI with its own palette (`#a3e635`), built in TypeScript with the standard library only, zero dependencies. Abre la página local, cambia EN/PT/ES (la elección se guarda), busca/filtra las tarjetas, edita el JSON y ejecuta el análisis. Todo funciona sin conexión.

## Salida de la demo (sin conexión, datos fijos)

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

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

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

## Pruebas

`make test` / `make check` — core logic, API handler, trilingual dictionaries with identical EN/PT/ES keys, README links, and a byte-for-byte chart diff.

## Privacidad

Local-first: binds only `127.0.0.1:16970`, no cloud, no CDN, no telemetry, no external calls. Your data never leaves your machine.

## Límites honestos

Una ayuda de seguimiento: la puntuación aquí nunca prueba ni refuta una afirmación científica por sí sola.

MIT © 2026 allyxzs
