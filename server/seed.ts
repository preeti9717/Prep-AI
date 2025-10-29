import { storage } from "./storage";

const sampleQuestions = [
  // DSA Questions
  {
    title: "Two Sum",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
    difficulty: "Easy",
    topic: "Arrays",
    type: "dsa",
    hints: [
      "Think about using a hash map to store values you've seen",
      "For each number, check if (target - number) exists in your hash map"
    ],
    solution: "Use a hash map to store each number and its index as you iterate through the array. For each number, check if the complement (target - current number) exists in the map.",
    examples: JSON.stringify([
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
    ]),
    constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9",
    starterCode: "function twoSum(nums, target) {\n  // Your code here\n}",
    testCases: JSON.stringify([
      { input: [[2,7,11,15], 9], output: [0,1] },
      { input: [[3,2,4], 6], output: [1,2] }
    ])
  },
  {
    title: "Valid Parentheses",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
    difficulty: "Easy",
    topic: "Strings",
    type: "dsa",
    hints: [
      "Use a stack data structure to keep track of opening brackets",
      "When you encounter a closing bracket, check if it matches the most recent opening bracket"
    ],
    solution: "Use a stack to push opening brackets. When encountering a closing bracket, pop from stack and check if they match.",
    examples: JSON.stringify([
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" }
    ]),
    constraints: "1 <= s.length <= 10^4\ns consists of parentheses only '()[]{}'",
    starterCode: "function isValid(s) {\n  // Your code here\n}",
    testCases: JSON.stringify([
      { input: ["()"], output: true },
      { input: ["()[]{}"], output: true },
      { input: ["(]"], output: false }
    ])
  },
  {
    title: "Merge Intervals",
    description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    difficulty: "Medium",
    topic: "Arrays",
    type: "dsa",
    hints: [
      "Sort the intervals by their start time first",
      "Keep track of the current interval being merged",
      "Compare each interval's start with the previous interval's end"
    ],
    solution: "Sort intervals by start time, then iterate and merge overlapping intervals by comparing start/end times.",
    examples: JSON.stringify([
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "Since intervals [1,3] and [2,6] overlap, merge them into [1,6]." },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]" }
    ]),
    constraints: "1 <= intervals.length <= 10^4\nintervals[i].length == 2",
    starterCode: "function merge(intervals) {\n  // Your code here\n}",
    testCases: JSON.stringify([
      { input: [[[1,3],[2,6],[8,10],[15,18]]], output: [[1,6],[8,10],[15,18]] }
    ])
  },
  {
    title: "Longest Palindromic Substring",
    description: "Given a string s, return the longest palindromic substring in s.",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    type: "dsa",
    hints: [
      "A palindrome mirrors around its center",
      "Expand around possible centers (both single characters and pairs)",
      "There are 2n-1 such centers (n single chars + n-1 pairs)"
    ],
    solution: "Expand around center approach: for each possible center, expand outward while characters match.",
    examples: JSON.stringify([
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' },
      { input: 's = "cbbd"', output: '"bb"' }
    ]),
    constraints: "1 <= s.length <= 1000\ns consist of only digits and English letters",
    starterCode: "function longestPalindrome(s) {\n  // Your code here\n}",
    testCases: JSON.stringify([
      { input: ["babad"], output: "bab" },
      { input: ["cbbd"], output: "bb" }
    ])
  },
  {
    title: "Word Break",
    description: "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.\n\nNote that the same word in the dictionary may be reused multiple times in the segmentation.",
    difficulty: "Hard",
    topic: "Dynamic Programming",
    type: "dsa",
    hints: [
      "Use dynamic programming with a boolean array",
      "dp[i] represents whether s[0...i-1] can be segmented",
      "For each position, check all possible words that could end at that position"
    ],
    solution: "Use DP where dp[i] = true if substring s[0...i-1] can be segmented. Check all dictionary words at each position.",
    examples: JSON.stringify([
      { input: 's = "leetcode", wordDict = ["leet","code"]', output: "true", explanation: 'Return true because "leetcode" can be segmented as "leet code".' },
      { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: "true" }
    ]),
    constraints: "1 <= s.length <= 300\n1 <= wordDict.length <= 1000",
    starterCode: "function wordBreak(s, wordDict) {\n  // Your code here\n}",
    testCases: JSON.stringify([
      { input: ["leetcode", ["leet","code"]], output: true }
    ])
  },
  
  // Aptitude Questions
  {
    title: "Simple Interest Calculation",
    description: "Calculate the simple interest earned on a principal amount.\n\nGiven:\n- Principal (P) = $5000\n- Rate of interest (R) = 8% per annum\n- Time period (T) = 3 years\n\nFormula: Simple Interest = (P × R × T) / 100\n\nWhat is the simple interest earned?",
    difficulty: "Easy",
    topic: "Aptitude",
    type: "aptitude",
    hints: [
      "Use the formula SI = (P × R × T) / 100",
      "Substitute the given values: P=5000, R=8, T=3"
    ],
    solution: "SI = (5000 × 8 × 3) / 100 = 120000 / 100 = $1200",
    examples: JSON.stringify([
      { input: "P=5000, R=8%, T=3 years", output: "$1200" }
    ]),
    constraints: "Use the standard simple interest formula",
    starterCode: null,
    testCases: null
  },
  {
    title: "Train Speed Problem",
    description: "A train travels at a speed of 60 km/hr for the first 2 hours, then increases its speed to 80 km/hr for the next 3 hours.\n\nWhat is the average speed of the train for the entire journey?",
    difficulty: "Medium",
    topic: "Aptitude",
    type: "aptitude",
    hints: [
      "Calculate total distance covered in both parts",
      "Total time = 2 + 3 = 5 hours",
      "Average speed = Total distance / Total time"
    ],
    solution: "Distance1 = 60 × 2 = 120 km\nDistance2 = 80 × 3 = 240 km\nTotal distance = 360 km\nTotal time = 5 hours\nAverage speed = 360/5 = 72 km/hr",
    examples: JSON.stringify([
      { input: "Speed1=60km/hr for 2hrs, Speed2=80km/hr for 3hrs", output: "72 km/hr" }
    ]),
    constraints: "Consider both segments of the journey",
    starterCode: null,
    testCases: null
  },
  {
    title: "Probability: Dice Roll",
    description: "Two fair six-sided dice are rolled simultaneously.\n\nWhat is the probability that the sum of the numbers on the two dice equals 7?",
    difficulty: "Medium",
    topic: "Aptitude",
    type: "aptitude",
    hints: [
      "List all possible outcomes that sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1)",
      "Total possible outcomes when rolling two dice = 6 × 6 = 36",
      "Probability = Favorable outcomes / Total outcomes"
    ],
    solution: "Favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 outcomes\nTotal outcomes = 36\nProbability = 6/36 = 1/6",
    examples: JSON.stringify([
      { input: "Two fair dice", output: "1/6 or approximately 16.67%" }
    ]),
    constraints: "Both dice are fair and independent",
    starterCode: null,
    testCases: null
  },
  {
    title: "Work and Time",
    description: "Person A can complete a task in 12 days, and Person B can complete the same task in 15 days.\n\nIf they work together, how many days will it take them to complete the task?",
    difficulty: "Medium",
    topic: "Aptitude",
    type: "aptitude",
    hints: [
      "Calculate work done by each person per day: A does 1/12, B does 1/15",
      "Combined work per day = 1/12 + 1/15",
      "Find the reciprocal to get total days"
    ],
    solution: "A's work per day = 1/12\nB's work per day = 1/15\nCombined = 1/12 + 1/15 = 5/60 + 4/60 = 9/60 = 3/20\nDays needed = 20/3 = 6.67 days or 6 days 16 hours",
    examples: JSON.stringify([
      { input: "A: 12 days, B: 15 days", output: "6.67 days (or 6 days 16 hours)" }
    ]),
    constraints: "Both work at constant rates",
    starterCode: null,
    testCases: null
  },
  {
    title: "Percentage Increase",
    description: "The price of a product increased from $80 to $96.\n\nWhat is the percentage increase in the price?",
    difficulty: "Easy",
    topic: "Aptitude",
    type: "aptitude",
    hints: [
      "Calculate the increase: New price - Old price",
      "Percentage increase = (Increase / Original price) × 100"
    ],
    solution: "Increase = 96 - 80 = $16\nPercentage = (16/80) × 100 = 20%",
    examples: JSON.stringify([
      { input: "Old price: $80, New price: $96", output: "20%" }
    ]),
    constraints: "Use percentage formula",
    starterCode: null,
    testCases: null
  }
];

export async function seedDatabase() {
  console.log("Seeding database with sample questions...");
  
  try {
    for (const questionData of sampleQuestions) {
      await storage.createQuestion(questionData as any);
    }
    console.log(`Successfully seeded ${sampleQuestions.length} questions`);
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
