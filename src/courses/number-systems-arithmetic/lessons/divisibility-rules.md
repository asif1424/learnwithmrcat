---
title: Divisibility Rules
summary: Quick tests to see whether a number divides by 2, 3, 4, 5, 6, 8, 9, 10 or 11 — without dividing.
minutes: 12
---

A **divisibility rule** tells you whether one number divides another exactly, just by looking at its digits.

## The rules

| Divisible by | Rule | Example |
| --- | --- | --- |
| $2$ | Last digit is even ($0, 2, 4, 6, 8$) | $3\,478$ ✓ |
| $3$ | Sum of digits is divisible by $3$ | $471$: $4+7+1 = 12$ ✓ |
| $4$ | Last two digits form a number divisible by $4$ | $1\,316$: $16$ ✓ |
| $5$ | Last digit is $0$ or $5$ | $2\,045$ ✓ |
| $6$ | Divisible by **both** $2$ and $3$ | $252$ ✓ |
| $8$ | Last three digits form a number divisible by $8$ | $7\,120$: $120$ ✓ |
| $9$ | Sum of digits is divisible by $9$ | $5\,463$: $5+4+6+3 = 18$ ✓ |
| $10$ | Last digit is $0$ | $930$ ✓ |
| $11$ | Alternating sum of digits is divisible by $11$ | $2\,728$: $2-7+2-8 = -11$ ✓ |

:::example[Is 5 148 divisible by 6?]
1. Divisible by $2$? Last digit is $8$ → yes.
2. Divisible by $3$? $5 + 1 + 4 + 8 = 18$, and $18$ is divisible by $3$ → yes.
3. Both are true, so $5\,148$ **is divisible by 6**. Check: $5\,148 \div 6 = 858$.
:::

:::example[Is 918 082 divisible by 11?]
1. Alternate signs from the left: $9 - 1 + 8 - 0 + 8 - 2 = 22$.
2. $22$ is divisible by $11$, so yes. Check: $918\,082 \div 11 = 83\,462$.
:::

## Why the rule for 3 works

Every power of $10$ is one more than a multiple of $3$: $10 = 9 + 1$, $100 = 99 + 1$, and so on. So a number like $471 = 4 \times 100 + 7 \times 10 + 1$ leaves the same remainder when divided by $3$ as $4 + 7 + 1$. The same idea explains the rule for $9$.

:::tip
For $6$, $12$, $15$ and similar numbers, split them into two numbers with no common factor and test both: $12 = 3 \times 4$, so check the rules for $3$ **and** $4$.
:::

:::mistake
Testing $12$ with the rules for $2$ and $6$. Since $2$ and $6$ share the factor $2$, this does not work: $18$ passes both tests but is not divisible by $12$. Use $3$ and $4$ instead.
:::

:::try
1. Is $7\,284$ divisible by $4$?
2. Is $43\,218$ divisible by $9$?
3. Is $3\,135$ divisible by $15$?

<details><summary>Show answers</summary>

1. Yes — the last two digits are $84$, and $84 \div 4 = 21$.
2. Yes — $4+3+2+1+8 = 18$, which is divisible by $9$.
3. Yes — it ends in $5$ (divisible by $5$) and $3+1+3+5 = 12$ (divisible by $3$).

</details>
:::

:::takeaways
- $2, 5, 10$: look at the last digit
- $4$: last two digits; $8$: last three digits
- $3, 9$: add the digits
- $11$: alternating sum of digits
- Combined numbers: test factors that share no common factor
:::
