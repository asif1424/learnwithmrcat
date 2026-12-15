---
title: What Is a Neural Network?
subject: deep-learning
summary: The core idea behind modern AI, explained without heavy maths.
minutes: 4
order: 1
---

A **neural network** is a function that learns from examples. It takes numbers in, passes them through layers, and produces a prediction out.

## The three parts

1. **Input layer** — the data, such as the pixels of an image.
2. **Hidden layers** — each neuron computes a weighted sum of its inputs, adds a bias, and applies an **activation function**.
3. **Output layer** — the prediction, such as "cat" or "dog".

## How it learns

- The network makes a prediction.
- A **loss function** measures how wrong it was.
- **Backpropagation** computes how each weight affected the error.
- **Gradient descent** nudges every weight to reduce the error.

Repeat this over thousands of examples and the network gets better.

## Why activation functions matter

Without a non-linear activation (like ReLU), stacking layers would still give a single linear function. Non-linearity is what lets networks learn curves, shapes and language.

> **Mr Cat's tip:** A neural network does not "understand" — it finds patterns that reduce its error.
