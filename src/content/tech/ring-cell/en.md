---
title: "Ring Cell"
summary: "A compact memory cell that stores data inside a loop of arrows."
---

The second type of memory cell and one of the most compact designs.
The main idea is to store data not in T-triggers/flip-flops, but in a simple ring of arrows.

There are 2 common implementations:

- **2 rings**: one ring for timing and one ring for data.
- **1 ring**: stores both the data and a start/end marker signal.

## RAM example using this cell type

### 256 Bytes | 1 Ring of 8 Bits + Byte Start Bit | By yndash

The example blueprint (`schematic.txt`, ~26.4 KB) is available to copy and download below.

<figure>
  <img src="/content-assets/tech/ring-cell/cell.png" alt="Cell" loading="lazy" />
  <figcaption>Cell</figcaption>
</figure>

<figure>
  <img src="/content-assets/tech/ring-cell/full.png" alt="Full memory" loading="lazy" />
  <figcaption>Full memory</figcaption>
</figure>
