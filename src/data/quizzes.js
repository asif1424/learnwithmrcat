// Practice questions, grouped by subject slug.
// `answer` is the index (starting at 0) of the correct option.
export const quizzes = {
  mathematics: [
    { q: "Which of these numbers is prime?", options: ["21", "27", "29", "33"], answer: 2, why: "29 has no factors other than 1 and 29." },
    { q: "What is the only even prime number?", options: ["0", "2", "4", "6"], answer: 1, why: "Every other even number is divisible by 2." },
    { q: "Which of these numbers is irrational?", options: ["0.75", "√9", "√2", "−4"], answer: 2, why: "√2 = 1.41421… never ends or repeats. √9 = 3, which is rational." },
    { q: "What is the binary number 1101 in base 10?", options: ["11", "13", "14", "9"], answer: 1, why: "1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 13." },
    { q: "What is 6 + 4 × 3 − 2?", options: ["28", "16", "20", "14"], answer: 1, why: "Multiply first: 6 + 12 − 2 = 16." },
    { q: "Which number is divisible by 3?", options: ["412", "527", "621", "805"], answer: 2, why: "6 + 2 + 1 = 9, which is divisible by 3. So 621 = 3 × 207." },
    { q: "What is the LCM of 4 and 6?", options: ["24", "12", "2", "10"], answer: 1, why: "4 = 2² and 6 = 2 × 3, so the LCM is 2² × 3 = 12." },
  ],
  statistics: [
    { q: "What is the median of 3, 9, 4, 1, 8?", options: ["4", "5", "8", "3"], answer: 0, why: "Sorted: 1, 3, 4, 8, 9 — the middle value is 4." },
    { q: "Which measure is most affected by an extreme outlier?", options: ["Median", "Mode", "Mean", "Range of the middle 50%"], answer: 2, why: "The mean uses every value, so one extreme value pulls it." },
  ],
  "machine-learning": [
    { q: "Training a model on labelled examples is called…", options: ["Unsupervised learning", "Supervised learning", "Reinforcement learning", "Clustering"], answer: 1, why: "Labels 'supervise' what the model should predict." },
  ],
  "deep-learning": [
    { q: "In a neural network, an activation function adds…", options: ["Memory", "Non-linearity", "More data", "Labels"], answer: 1, why: "Without non-linear activations, stacked layers collapse into one linear map." },
  ],
  "quantitative-finance": [
    { q: "$100 at 10% a year, compounded yearly, after 2 years is…", options: ["$120", "$121", "$110", "$200"], answer: 1, why: "100 × 1.1 × 1.1 = 121." },
    { q: "Spreading money across many assets to reduce risk is called…", options: ["Leverage", "Diversification", "Arbitrage", "Hedging fees"], answer: 1, why: "Diversification lowers the impact of any single asset." },
  ],
  "gre-quant": [
    { q: "What is 15% of 80?", options: ["10", "12", "15", "8"], answer: 1, why: "0.15 × 80 = 12." },
  ],
  "gre-verbal": [
    { q: "'Ephemeral' most nearly means…", options: ["Everlasting", "Short-lived", "Enormous", "Hidden"], answer: 1, why: "Ephemeral describes something that lasts a very short time." },
    { q: "'Laconic' most nearly means…", options: ["Using few words", "Lazy", "Talkative", "Cheerful"], answer: 0, why: "A laconic reply is brief and to the point." },
    { q: "'Obdurate' most nearly means…", options: ["Obedient", "Stubborn", "Obvious", "Tired"], answer: 1, why: "Obdurate means stubbornly refusing to change one's opinion." },
  ],
};
