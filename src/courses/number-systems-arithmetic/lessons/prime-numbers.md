---
title: Prime Numbers
summary: The atoms of arithmetic — what primes are, how to spot them, and why there are infinitely many.
minutes: 12
---

:::definition[Prime number]
A natural number greater than $1$ that has **exactly two** factors: $1$ and itself.
:::

:::definition[Composite number]
A natural number greater than $1$ that has **more than two** factors. For example, $12$ has the factors $1, 2, 3, 4, 6, 12$.
:::

The number $1$ is **neither** prime nor composite — it has only one factor.

## The primes below 50

$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47
$$

There are **15** primes below 50.

## Testing whether a number is prime

To test a number $n$, you only need to try dividing by the primes up to $\sqrt{n}$. If none of them divide evenly, $n$ is prime.

:::example[Is 97 prime?]
1. $\sqrt{97} \approx 9.8$, so test the primes $2, 3, 5, 7$.
2. $97$ is odd → not divisible by $2$.
3. Digit sum $9 + 7 = 16$ → not divisible by $3$.
4. It does not end in $0$ or $5$ → not divisible by $5$.
5. $97 \div 7 = 13.86\ldots$ → not divisible by $7$.
6. No prime divides it, so **97 is prime**.
:::

:::example[Is 91 prime?]
1. $\sqrt{91} \approx 9.5$, so test $2, 3, 5, 7$.
2. $91 \div 7 = 13$ exactly.
3. So $91 = 7 \times 13$ — it is **composite**.
:::

## There are infinitely many primes

More than 2,000 years ago, Euclid proved that the primes never run out. Suppose there were only finitely many primes $p_1, p_2, \dots, p_k$. Then the number

$$
N = p_1 \times p_2 \times \cdots \times p_k + 1
$$

leaves remainder $1$ when divided by every one of them, so none of them divides $N$. But every whole number greater than $1$ has at least one prime factor — so $N$ must have a prime factor that is **not** on the list. That contradicts the assumption, so there must be infinitely many primes.

:::tip
$2$ is the only even prime. Every other even number is divisible by $2$, so it has at least three factors.
:::

:::mistake
Calling $1$ a prime. A prime must have **exactly two** different factors, and $1$ has only one.
:::

:::try
1. Is $51$ prime?
2. Is $83$ prime?
3. List all primes between $50$ and $70$.

<details><summary>Show answers</summary>

1. No — $5 + 1 = 6$ is divisible by $3$, and $51 = 3 \times 17$.
2. Yes — $\sqrt{83} \approx 9.1$, and none of $2, 3, 5, 7$ divide it.
3. $53, 59, 61, 67$

</details>
:::

:::takeaways
- Prime = exactly two factors; $1$ is not prime
- $2$ is the only even prime
- Test divisibility only by primes up to $\sqrt{n}$
- There are infinitely many primes (Euclid)
:::
