---
title: HCF and LCM
summary: Find the highest common factor and lowest common multiple — and know when to use each.
minutes: 14
---

:::definition[HCF (Highest Common Factor)]
The **largest** number that divides two or more numbers exactly. Also called the GCD (Greatest Common Divisor).
:::

:::definition[LCM (Lowest Common Multiple)]
The **smallest** positive number that is a multiple of two or more numbers.
:::

## Method: use prime factorisation

1. Write each number as a product of primes.
2. **HCF:** multiply the primes they share, using the **lowest** power of each.
3. **LCM:** multiply every prime that appears, using the **highest** power of each.

:::example[HCF and LCM of 24 and 36]
1. $24 = 2^3 \times 3$ and $36 = 2^2 \times 3^2$.
2. HCF: lowest powers of shared primes $= 2^2 \times 3 = 12$.
3. LCM: highest powers of all primes $= 2^3 \times 3^2 = 72$.
:::

## A useful shortcut

:::formula
For any two positive integers $a$ and $b$:
$$
\text{HCF}(a, b) \times \text{LCM}(a, b) = a \times b
$$
:::

Check with the example: $12 \times 72 = 864$ and $24 \times 36 = 864$. ✓

## When to use which

| Situation | Use | Why |
| --- | --- | --- |
| Splitting things into the **largest equal groups** | HCF | You want the biggest number that fits into each amount |
| Finding when events **happen together again** | LCM | You want the first time both cycles line up |

:::example[Two buses leave together. One returns every 12 minutes, the other every 18 minutes. When do they next leave together?]
1. We need the first time that is a multiple of both $12$ and $18$ → LCM.
2. $12 = 2^2 \times 3$ and $18 = 2 \times 3^2$.
3. LCM $= 2^2 \times 3^2 = 36$.
4. They next leave together after **36 minutes**.
:::

:::example[A teacher has 48 pencils and 60 erasers to share into identical packs with nothing left over. What is the largest number of packs?]
1. We need the largest number dividing both $48$ and $60$ → HCF.
2. $48 = 2^4 \times 3$ and $60 = 2^2 \times 3 \times 5$.
3. HCF $= 2^2 \times 3 = 12$.
4. **12 packs**, each with $4$ pencils and $5$ erasers.
:::

:::tip
The HCF is never bigger than the smallest number, and the LCM is never smaller than the biggest number. Use this to sanity-check your answers.
:::

:::mistake
Mixing up the powers: the HCF uses the **lowest** powers of shared primes, and the LCM uses the **highest** powers of all primes.
:::

:::try
1. Find the HCF and LCM of $18$ and $30$.
2. If $\text{HCF}(a, b) = 6$, $\text{LCM}(a, b) = 120$ and $a = 24$, find $b$.
3. Two lights flash every $8$ and $14$ seconds. They flash together now. When will they flash together again?

<details><summary>Show answers</summary>

1. $18 = 2 \times 3^2$ and $30 = 2 \times 3 \times 5$: HCF $= 6$, LCM $= 2 \times 3^2 \times 5 = 90$.
2. $6 \times 120 = 24 \times b$, so $b = 720 \div 24 = 30$.
3. LCM of $8$ and $14$ $= 2^3 \times 7 = 56$ seconds.

</details>
:::

:::takeaways
- HCF: shared primes, lowest powers
- LCM: all primes, highest powers
- $\text{HCF} \times \text{LCM} = a \times b$
- Equal groups → HCF; events lining up → LCM
:::
