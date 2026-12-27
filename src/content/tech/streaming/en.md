---
title: "Stream Processing"
summary: "Processing data bit by bit on a single compact circuit instead of wide static blocks and temporary T-triggers."
---

**Stream processing** is an approach where data is processed **sequentially, bit by bit**, instead of all at once on a wide static circuit.

Rather than duplicating a circuit for every bit width and storing intermediate bits in temporary T-triggers, the entire data stream passes through **one compact unit**.

## Streaming adder

In a classic (static) design, adding two N-bit numbers requires N separate adders. As bit width grows, the circuit footprint grows with it.

A **streaming adder** uses a single adder that receives the bits of both numbers one after another (starting from the least significant bit):

- handles **any amount of data** with the exact same circuit;
- does not require temporary T-triggers to hold intermediate bits;
- is **often faster** in practice than the static approach.
