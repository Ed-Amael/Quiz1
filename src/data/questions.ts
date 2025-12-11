export interface Question {
  id: string;
  code: string;
  language: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export const questions: Question[] = [
  {
    id: "q1",
    language: "JavaScript",
    code: `function getTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
    question: "What's the bug in this code?",
    options: [
      "The loop condition uses <= instead of <, causing an out-of-bounds error",
      "The variable 'total' should be declared with const",
      "The function should use forEach instead of a for loop",
      "The 'items' parameter is not validated"
    ],
    correctIndex: 0
  },
  {
    id: "q2",
    language: "Python",
    code: `def find_average(numbers):
    total = sum(numbers)
    average = total / len(numbers)
    return average

result = find_average([])`,
    question: "What's the bug in this code?",
    options: [
      "The sum() function is used incorrectly",
      "Division by zero when the list is empty",
      "The return statement is indented incorrectly",
      "The variable 'average' should be an integer"
    ],
    correctIndex: 1
  },
  {
    id: "q3",
    language: "TypeScript",
    code: `interface User {
  name: string;
  age: number;
}

function greetUser(user: User) {
  console.log("Hello, " + user.Name + "!");
}`,
    question: "What's the bug in this code?",
    options: [
      "The interface should use 'type' instead",
      "console.log should use template literals",
      "Property 'Name' should be 'name' (case-sensitive)",
      "The function should return a string"
    ],
    correctIndex: 2
  },
  {
    id: "q4",
    language: "JavaScript",
    code: `async function fetchData(url) {
  const response = fetch(url);
  const data = response.json();
  return data;
}`,
    question: "What's the bug in this code?",
    options: [
      "The function should not be async",
      "Missing 'await' keywords before fetch() and json()",
      "The url parameter should be validated",
      "Should use XMLHttpRequest instead"
    ],
    correctIndex: 1
  },
  {
    id: "q5",
    language: "Python",
    code: `def modify_list(lst=[]):
    lst.append(1)
    return lst

print(modify_list())
print(modify_list())`,
    question: "What's the bug in this code?",
    options: [
      "append() method doesn't exist for lists",
      "The function should return a copy of the list",
      "Mutable default argument causes shared state between calls",
      "print() should use f-strings"
    ],
    correctIndex: 2
  },
  {
    id: "q6",
    language: "JavaScript",
    code: `const user = {
  name: "Alice",
  greet: () => {
    console.log("Hello, " + this.name);
  }
};

user.greet();`,
    question: "What's the bug in this code?",
    options: [
      "Arrow functions don't have their own 'this' context",
      "The object should use class syntax",
      "console.log should use template literals",
      "The method should be defined with 'function'"
    ],
    correctIndex: 0
  },
  {
    id: "q7",
    language: "TypeScript",
    code: `function processArray(arr: number[]): number {
  let result = 0;
  arr.forEach((num) => {
    if (num > 10) {
      return num;
    }
    result += num;
  });
  return result;
}`,
    question: "What's the bug in this code?",
    options: [
      "forEach should be replaced with map",
      "The return inside forEach doesn't return from processArray",
      "The type annotation is incorrect",
      "result should be declared with const"
    ],
    correctIndex: 1
  },
  {
    id: "q8",
    language: "Python",
    code: `class Counter:
    count = 0
    
    def __init__(self):
        self.count += 1

c1 = Counter()
c2 = Counter()
print(c1.count)`,
    question: "What's the bug in this code?",
    options: [
      "__init__ should be __init__",
      "Class variable 'count' is shared, but instance assignment shadows it",
      "The print statement has incorrect syntax",
      "Counter class needs a __str__ method"
    ],
    correctIndex: 1
  },
  {
    id: "q9",
    language: "JavaScript",
    code: `function checkAge(age) {
  if (age = 18) {
    return "You are 18";
  }
  return "You are not 18";
}

console.log(checkAge(25));`,
    question: "What's the bug in this code?",
    options: [
      "The function should use arrow syntax",
      "Using assignment (=) instead of comparison (===)",
      "The return statements are incorrect",
      "age parameter should have a type"
    ],
    correctIndex: 1
  },
  {
    id: "q10",
    language: "TypeScript",
    code: `interface Config {
  timeout?: number;
  retries?: number;
}

function fetchWithConfig(config: Config) {
  const timeout = config.timeout || 5000;
  const retries = config.retries || 3;
  // Using 0 as timeout or retries would use defaults
}

fetchWithConfig({ timeout: 0, retries: 0 });`,
    question: "What's the bug in this code?",
    options: [
      "The interface properties shouldn't be optional",
      "Using || treats 0 as falsy, nullish coalescing (??) should be used",
      "The function should return a value",
      "config parameter should be destructured"
    ],
    correctIndex: 1
  }
];

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getShuffledQuestions(): Question[] {
  return shuffleArray(questions).map(q => ({
    ...q,
    options: shuffleArray(q.options.map((opt, idx) => ({ opt, isCorrect: idx === q.correctIndex })))
      .map(item => item.opt),
    correctIndex: shuffleArray(q.options.map((opt, idx) => ({ opt, isCorrect: idx === q.correctIndex })))
      .findIndex(item => item.isCorrect)
  }));
}

export function getShuffledQuestionsWithMapping(): { questions: Question[]; correctAnswers: Map<string, number> } {
  const shuffledQuestions = shuffleArray(questions);
  const correctAnswers = new Map<string, number>();
  
  const processedQuestions = shuffledQuestions.map(q => {
    const optionsWithIndex = q.options.map((opt, idx) => ({ 
      opt, 
      isCorrect: idx === q.correctIndex 
    }));
    const shuffledOptions = shuffleArray(optionsWithIndex);
    const newCorrectIndex = shuffledOptions.findIndex(item => item.isCorrect);
    
    correctAnswers.set(q.id, newCorrectIndex);
    
    return {
      ...q,
      options: shuffledOptions.map(item => item.opt),
      correctIndex: newCorrectIndex
    };
  });
  
  return { questions: processedQuestions, correctAnswers };
}
