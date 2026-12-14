---
title: Prime Factorisation
summary: Break any number into its prime building blocks using factor trees and repeated division.
minutes: 12
---

:::definition[Prime factorisation]
Writing a number as a product of prime numbers. For example, $60 = 2^2 \times 3 \times 5$.
:::

:::definition[Fundamental Theorem of Arithmetic]
Every whole number greater than $1$ can be written as a product of primes in **exactly one way** (apart from the order of the factors).
:::

This is why primes are called the **atoms** of arithmetic: every number is built from them, and each number has its own unique recipe.

## Method 1: Factor tree

:::example[Prime factorisation of 72]
1. Split $72$ into any two factors: $72 = 8 \times 9$.
2. Split again: $8 = 2 \times 4$ and $9 = 3 \times 3$.
3. Split $4 = 2 \times 2$.
4. Stop when every branch ends in a prime: $2, 2, 2, 3, 3$.
5. So $72 = 2^3 \times 3^2$.
:::

## Method 2: Repeated division

Divide by the smallest prime that works, again and again, until you reach $1$.

:::example[Prime factorisation of 180]
1. $180 \div 2 = 90$
2. $90 \div 2 = 45$
3. $45 \div 3 = 15$
4. $15 \div 3 = 5$
5. $5 \div 5 = 1$
6. So $180 = 2^2 \times 3^2 \times 5$.
:::

## Counting factors

If $n = p^a \times q^b \times r^c$, then $n$ has $(a+1)(b+1)(c+1)$ factors.

:::example[How many factors does 72 have?]
$72 = 2^3 \times 3^2$, so it has $(3+1)(2+1) = 12$ factors: $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$.
:::

:::tip
Different factor trees for the same number always end with the same primes. That is the Fundamental Theorem of Arithmetic in action.
:::

:::mistake
Stopping too early, for example writing $72 = 8 \times 9$. Neither $8$ nor $9$ is prime — keep splitting until every factor is prime.
:::

:::try
1. Find the prime factorisation of $84$.
2. Find the prime factorisation of $250$.
3. How many factors does $100$ have?

<details><summary>Show answers</summary>

1. $84 = 2^2 \times 3 \times 7$
2. $250 = 2 \times 5^3$
3. $100 = 2^2 \times 5^2$, so it has $(2+1)(2+1) = 9$ factors.

</details>
:::

:::takeaways
- Every number $> 1$ has one unique prime factorisation
- Use a factor tree or repeated division
- Write repeated primes with powers: $2 \times 2 \times 2 = 2^3$
- Number of factors of $p^a q^b$ is $(a+1)(b+1)$
:::
