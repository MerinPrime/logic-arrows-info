---
title: "RAM"
summary: "Main data storage types in Logic Arrows: trigger cell and ring cell."
---

Logic Arrows RAM designs use two main cell types: trigger cells and ring cells.

## Trigger Cell

The earliest type of data storage. Its core component is a **T-Trigger / Flip-flop**.

## Ring Cell

A newer and the most compact type of data storage, based on circulating bits inside **rings**.

The more data stored in a single ring, the higher the density — approaching **1 cell per bit**.

### Write & Erase Methods

There are 2 main implementations:

- **Classic** — writing and erasing are handled via standard arrows, `XOR`, blockers, and `AND`.
- **Using `NOT` inside the ring** — allows a **single wire** for both writing and erasing. The `NOT` gate creates an inverse phase: in one phase the signal writes data, and in the other it erases it.
