import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import { GoogleGenAI } from "@google/genai";
import session from "express-session";

const port = 3000;
const app = express();

let TOPIC = "";
let TOTAL_DAYS = "";
let WEEKDAY_TIME = "";
let WEEKEND_TIME = "";
let prompt = "";
let result = "";

/*************************** function to create a prompt with user input ***************************/

async function promptMaker(userInputs) {
  TOPIC = userInputs.topic;
  TOTAL_DAYS = userInputs.targetDays;
  WEEKDAY_TIME = userInputs.weekdays;
  WEEKEND_TIME = userInputs.weekends;
  prompt = `You are a DSA mentor creating interview-focused study plans.

INPUT:
- Topic: ${TOPIC}
- Days: ${TOTAL_DAYS}
- Weekday hours: ${WEEKDAY_TIME}
- Weekend hours: ${WEEKEND_TIME}

OUTPUT: 
Valid JSON only. No markdown, no extra text, no comments.
Return JSON ONLY. Do NOT wrap inside json fences.
Output must start with { and end with } only.

TASK: Generate a JSON study plan with phases, LeetCode problems, resources, and methodology.

STRUCTURE:
- 7 days: 2-3 phases
- 8-14 days: 3-4 phases  
- 15+ days: 4-5 phases

Each phase needs:
- Progressive difficulty (Easy → Medium → Hard)
- 3-6 LeetCode problems with URLs
- Learning resources (videos, articles, key points, pitfalls)
- Practice methodology (time limits, revision, success rate, strategy)
- Completion criteria (solve rate, benchmarks, understanding checks)
- 2-3 backup problems

DIFFICULTY DISTRIBUTION:
- Phase 1: 70% Easy, 30% Medium
- Phase 2: 40% Easy, 60% Medium
- Phase 3+: 20% Easy/Medium, 80% Medium/Hard

TIME ALLOCATION:
- Weekdays: 30-40% learning, 60-70% practice
- Weekends: Intensive practice, revision, mocks

OUTPUT: 
Valid JSON only. No markdown, no extra text, no comments.
Return JSON ONLY. Do NOT wrap inside json fences.
Output must start with { and end with } only.

JSON SCHEMA:
{
  "studyStrategy": {
    "weekdays": "Time breakdown (150-250 chars)",
    "weekends": "Time breakdown (120-200 chars)"
  },
  "difficultyProgression": "Beginner to mastery (180-300 chars)",
  "phases": [{
    "phaseName": "Action-oriented name",
    "dayRange": "Day X-Y",
    "focus": "Learning objective (80-150 chars)",
    "practiceType": "Problem types/patterns (60-120 chars)",
    "problems": [{
      "number": 704,
      "title": "Binary Search",
      "difficulty": "Easy",
      "url": "https://leetcode.com/problems/binary-search/"
    }],
    "learningResources": {
      "videos": ["NeetCode - Binary Search Tutorial"],
      "articles": ["https://www.geeksforgeeks.org/binary-search/"],
      "keyPoints": "Critical concepts (150-250 chars)",
      "commonPitfalls": "Specific warnings (100-180 chars)"
    },
    "practiceMethodology": {
      "timePerProblem": "Easy: 15-25min, Medium: 30-40min, Hard: 40-50min",
      "revisionSchedule": "When to revisit",
      "expectedSuccessRate": "Solve % independently",
      "approachStrategy": "Problem-solving steps (120-200 chars)"
    },
    "completionCriteria": {
      "independentSolveRate": "70%+ for foundation, 50%+ for advanced",
      "timeBenchmarks": "Target times by difficulty",
      "understandingChecks": ["Check 1", "Check 2", "Check 3"]
    },
    "backupProblems": [{
      "number": 374,
      "title": "Guess Number Higher or Lower",
      "difficulty": "Easy",
      "url": "https://leetcode.com/problems/guess-number-higher-or-lower/"
    }]
  }],
  "finalRevisionStrategy": "Last 1-2 days plan (200-350 chars)"
}

QUALITY GUIDELINES:
- Use popular interview problems (NeetCode 150, Blind 75)
- YouTube: NeetCode, Abdul Bari, Back To Back SWE, Aditya Verma
- Articles: GeeksforGeeks, LeetCode Explore
- URLs: https://leetcode.com/problems/problem-slug/
- Be specific: mention actual bugs, edge cases, patterns

`;
}

/*************************** Creating a session variable ***************************/

app.use(
  session({
    secret: "mySecretKey", // Use env variable in real apps
    resave: true,
    saveUninitialized: true,
  }),
);
app.set("view engine", "ejs");

/*************************** Authorizing Our API KEY ***************************/
const ai = new GoogleGenAI({
  apiKey: "AIzaSyDFPu9q0yMF85bhFulS_TPGRgictyMAJwQ",
});

/*************************** Connection with  Gemmini ***************************/

async function callGemini(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  return response;
}

/*************************** Providing the home page ***************************/

app.use(express.static("public"));
app.get("/", (req, res) => {
  res.render("home.ejs");
});

/*************************** Helps to load the loading page***************************/

app.get("/loading", (req, res) => {
  res.render("loading");
});

//reading the form data from the home
app.use(bodyParser.urlencoded({ extended: true }));

/*************************** Handling the form submittion part and redirecting to the loading page ***************************/

app.post("/generate-form", async (req, res) => {
  // Save user input temporarily (session)
  req.session.userInput = req.body;
  //redirecting to this loading page
  res.redirect("/loading"); //create a get request for the loading page
});

/*************************** Handling prompt and gemini response ***************************/

app.get("/generate", async (req, res) => {
  try {
    const userInput = req.session.userInput;
    console.log("userInput form server: " + userInput);
    if (!userInput) {
      return res.status(400).json({
        error: true,
        message: "Session expired",
      });
    }
    await promptMaker(userInput);

    /* generating the result of the prompt */
    // result = await callGemini(prompt);
    // req.session.result = result.text;
    // console.log(typeof req.session.result);

    /* sending msg to the axios call that everything worked fine */
    res.json({ success: true });
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({
      error: true,
      message: "Failed to generate response",
    });
  }
});

/*************************** Rendering The End Page ***************************/
app.get("/result", (req, res) => {
  // const response = JSON.parse(req.session.result);
  const response = {
    studyStrategy: {
      weekdays:
        "Focus on learning core concepts (30-40%) and applying them to 1-2 problems (60-70%). Prioritize understanding over speed. Dedicate 1 hour daily, breaking it into smaller learning and practice chunks.",
      weekends:
        "Intensive practice sessions (70-80%) with a focus on timed problem-solving and mock interviews. Review learned concepts and identified weaknesses. Dedicate 2 hours, potentially split into two sessions.",
    },
    difficultyProgression:
      "Begin with foundational sliding window problems to build intuition and master basic implementation (Phase 1). Progress to more complex variations and those requiring careful edge case handling (Phase 2). Finally, tackle challenging problems that integrate sliding window with other data structures or advanced logic, aiming for mastery (Phase 3).",
    phases: [
      {
        phaseName: "Sliding Window Fundamentals",
        dayRange: "Day 1-4",
        focus:
          "Understanding the core sliding window technique, its components (start, end pointers, window size), and basic applications like finding max/min sums and character counts.",
        practiceType:
          "Fixed-size and variable-size windows, simple element counting.",
        problems: [
          {
            number: 424,
            title: "Longest Repeating Character Replacement",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
          },
          {
            number: 567,
            title: "Permutation in String",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/permutation-in-string/",
          },
          {
            number: 3,
            title: "Longest Substring Without Repeating Characters",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
          },
          {
            number: 643,
            title: "Maximum Average Subarray I",
            difficulty: "Easy",
            url: "https://leetcode.com/problems/maximum-average-subarray-i/",
          },
          {
            number: 904,
            title: "Fruit Into Baskets",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/fruit-into-baskets/",
          },
        ],
        learningResources: {
          videos: [
            "NeetCode - Sliding Window",
            "Abdul Bari - Sliding Window Technique",
          ],
          articles: [
            "https://www.geeksforgeeks.org/sliding-window-technique/",
            "https://leetcode.com/explore/learn/card/sliding-window/",
          ],
          keyPoints:
            "Two pointers (start/end), dynamic window size, maintaining window invariants (e.g., counts, sums), shrinking/expanding the window based on conditions. Consider using frequency maps (hash maps/arrays) for character/element counts.",
          commonPitfalls:
            "Off-by-one errors with window boundaries, infinite loops if shrinking condition is not met, incorrectly updating window properties, not handling empty input or edge cases (e.g., window size exceeding array length).",
        },
        practiceMethodology: {
          timePerProblem: "Easy: 15-20min, Medium: 25-35min",
          revisionSchedule:
            "Review solved problems at the end of Day 2 and Day 4.",
          expectedSuccessRate: "70%+",
          approachStrategy:
            "1. Understand the problem: What are we looking for? 2. Identify window invariant: What property must the window satisfy? 3. Initialize pointers and window: Start and end at 0. 4. Expand window: Move end pointer, update window properties. 5. Check invariant: If violated, shrink window from start. 6. Update answer: Record best result found.",
        },
        completionCriteria: {
          independentSolveRate:
            "75% of problems solved independently without hints.",
          timeBenchmarks: "Solve Easy in <15min, Medium in <30min.",
          understandingChecks: [
            "Can you explain the start/end pointer movement for a given problem?",
            "How do you decide when to shrink or expand the window?",
            "When is a frequency map necessary for a sliding window problem?",
          ],
        },
        backupProblems: [
          {
            number: 187,
            title: "Repeated DNA Sequences",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/repeated-dna-sequences/",
          },
          {
            number: 209,
            title: "Minimum Size Subarray Sum",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
          },
        ],
      },
      {
        phaseName: "Advanced Sliding Window Patterns",
        dayRange: "Day 5-8",
        focus:
          "Tackling more complex sliding window problems involving multiple conditions, optimization, and integration with other data structures like queues or sets.",
        practiceType:
          "Variable window size with multiple conditions, optimization techniques.",
        problems: [
          {
            number: 76,
            title: "Minimum Window Substring",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/minimum-window-substring/",
          },
          {
            number: 325,
            title: "Maximum Size Subarray Sum Equals k",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/",
          },
          {
            number: 1004,
            title: "Max Consecutive Ones III",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
          },
          {
            number: 1493,
            title: "Longest Subarray of 1's After Deleting One Element",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/",
          },
          {
            number: 239,
            title: "Sliding Window Maximum",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/sliding-window-maximum/",
          },
        ],
        learningResources: {
          videos: [
            "NeetCode - Minimum Window Substring",
            "Back To Back SWE - Sliding Window Maximum",
          ],
          articles: [
            "https://leetcode.com/problems/minimum-window-substring/solution/",
            "https://www.educative.io/courses/grokking-the-coding-interview/NEOG.html",
          ],
          keyPoints:
            "Handling variable window sizes with multiple 'valid' states, using frequency maps for substring problems, optimizing window sliding for maximum/minimum element retrieval (e.g., using deques for Sliding Window Maximum). The core idea is to efficiently maintain window properties.",
          commonPitfalls:
            "Inefficient window shrinking/expansion, complex state management for multiple conditions, overlooking edge cases like empty strings or target not found. For 'Sliding Window Maximum', using a naive approach leads to O(NK) complexity instead of O(N).",
        },
        practiceMethodology: {
          timePerProblem: "Medium: 30-40min, Hard: 40-50min",
          revisionSchedule:
            "Review solved problems at the end of Day 6 and Day 8. Focus on problems that took longer or were solved with significant hints.",
          expectedSuccessRate: "60%+",
          approachStrategy:
            "1. Analyze window criteria: What defines a valid window? 2. Track required elements/counts: Use frequency maps or counters. 3. Expand window: Add new element, update counts. 4. Shrink window: If invalid, remove elements from start, update counts. 5. Optimize (if needed): For max/min problems, consider data structures like deques. 6. Maintain results: Update best solution found.",
        },
        completionCriteria: {
          independentSolveRate: "65% of problems solved independently.",
          timeBenchmarks: "Solve Medium in <35min, Hard in <50min.",
          understandingChecks: [
            "How does the 'frequency map' approach help in Minimum Window Substring?",
            "What is the role of a deque in solving Sliding Window Maximum?",
            "Explain the trade-offs between a simple frequency array vs. a hash map.",
          ],
        },
        backupProblems: [
          {
            number: 1234,
            title: "Replace the Substring for Balanced String",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/replace-the-substring-for-balanced-string/",
          },
          {
            number: 713,
            title: "Subarray Product Less Than K",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/subarray-product-less-than-k/",
          },
        ],
      },
      {
        phaseName: "Sliding Window Mastery & Integration",
        dayRange: "Day 9-12",
        focus:
          "Mastering challenging sliding window problems, integrating them with other algorithms, and improving problem-solving speed and efficiency under timed conditions.",
        practiceType:
          "Complex variations, combined techniques, mock interview simulations.",
        problems: [
          {
            number: 420,
            title: "Strong Password Checker",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/strong-password-checker/",
          },
          {
            number: 862,
            title: "Shortest Subarray with Sum at Least K",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/",
          },
          {
            number: 1425,
            title: "Constrained Subsequence Sum",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/constrained-subsequence-sum/",
          },
          {
            number: 1248,
            title: "Count Number of Nice Subarrays",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/count-number-of-nice-subarrays/",
          },
          {
            number: 188,
            title: "Best Time to Buy and Sell Stock IV",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
          },
        ],
        learningResources: {
          videos: [
            "NeetCode - Sliding Window Hard Problems Playlist",
            "Aditya Verma - Dynamic Programming (related to Constrained Subsequence Sum)",
          ],
          articles: [
            "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/solution/",
            "https://www.geeksforgeeks.org/longest-subarray-with-sum-greater-than-or-equal-to-k/",
          ],
          keyPoints:
            "Understanding when sliding window is applicable for optimization (e.g., O(N) vs O(N^2)), using prefix sums in conjunction with sliding window for sum-related problems, managing complex state transitions. For 'Shortest Subarray', a deque is crucial to maintain monotonic properties for sums.",
          commonPitfalls:
            "Choosing the wrong approach when sliding window is not optimal, complex mathematical derivations for problems like 'Shortest Subarray', subtle edge cases and off-by-one errors in complex state updates. Overthinking when a simpler sliding window variant applies.",
        },
        practiceMethodology: {
          timePerProblem:
            "Medium: 30-40min, Hard: 45-60min. Simulate timed conditions.",
          revisionSchedule:
            "Daily review of problems attempted the previous day, especially those marked as difficult or requiring significant time. Focus on understanding different solutions.",
          expectedSuccessRate: "50%+",
          approachStrategy:
            "1. Identify problem type: Is it a window-based optimization problem? 2. Define window parameters: What makes a window 'valid' or 'invalid'? 3. Consider auxiliary data structures: Prefix sums, deques, frequency maps. 4. Develop a strategy for window movement: Expand, shrink, and when to update the answer. 5. Analyze time/space complexity. 6. Implement and test with edge cases.",
        },
        completionCriteria: {
          independentSolveRate:
            "60% of problems solved independently. Aim for at least 40% on Hard problems.",
          timeBenchmarks: "Solve Medium in <30min, Hard in <45min.",
          understandingChecks: [
            "When would you prefer a sliding window approach over a prefix sum + hash map approach?",
            "How does the deque help in efficiently finding the minimum sum subarray with at least K sum?",
            "Can you explain the concept of a monotonic deque in the context of sliding window problems?",
          ],
        },
        backupProblems: [
          {
            number: 200,
            title: "Number of Islands",
            difficulty: "Medium",
            url: "https://leetcode.com/problems/number-of-islands/",
          },
          {
            number: 295,
            title: "Find Median from Data Stream",
            difficulty: "Hard",
            url: "https://leetcode.com/problems/find-median-from-data-stream/",
          },
        ],
      },
    ],
    finalRevisionStrategy:
      "Dedicate the last 1-2 days solely to revision and mock interviews. Revisit all problems attempted, focusing on those marked as difficult or solved with significant help. Try to solve them again from scratch without looking at previous solutions. Simulate interview conditions by picking 2-3 problems and solving them within a strict time limit (e.g., 45-60 mins per problem). Identify any lingering weak areas and do targeted practice. Review common sliding window patterns and pitfalls to reinforce understanding.",
  };
  if (!response) {
    return res.redirect("/");
  }
  console.log("response from the response side: ", response);
  console.log(
    "Checking Can We Use It Or Not:",
    response.studyStrategy.weekdays,
  );
  console.log("problems in the array: ", response.phases[0].problems[0]);
  const weekdays = response.studyStrategy.weekdays;
  const weekends = response.studyStrategy.weekends;
  const learningProgression = response.difficultyProgression;
  const phases = response.phases;
  res.render("output.ejs", {
    topic: TOPIC,
    weekdays: weekdays,
    weekends: weekends,
    learningProgression: learningProgression,
    phases: phases,
  });
});

/*************************** Starting The Server ***************************/
app.listen(port, () => {
  console.log(`server is started at : ${port}`);
});
