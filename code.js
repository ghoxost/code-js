function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => {
      if (word.length === 0) return "";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function findMax(arr) {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

function findMin(arr) {
  if (arr.length === 0) return null;
  return Math.min(...arr);
}

function sumOfArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i = i + 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

function fibonacciSequence(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  const sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

console.log("--- String Functions ---");
console.log("reverseString('hello'):", reverseString("hello"));
console.log("countCharacters('programming'):", countCharacters("programming"));
console.log(
  "capitalizeWords('hello world from javascript'):",
  capitalizeWords("hello world from javascript")
);
console.log("---");

console.log("--- Array Functions ---");
const numbers = [5, 12, 3, 45, 8];
console.log("findMax([5, 12, 3, 45, 8]):", findMax(numbers));
console.log("findMin([5, 12, 3, 45, 8]):", findMin(numbers));
console.log("sumOfArray([1, 2, 3, 4]):", sumOfArray([1, 2, 3, 4]));
const filteredArr = filterArray(numbers, (num) => num > 10);
console.log("filterArray([5, 12, 3, 45, 8], num > 10):", filteredArr);
console.log("---");

console.log("--- Mathematical Functions ---");
console.log("factorial(5):", factorial(5));
console.log("isPrime(17):", isPrime(17));
console.log("isPrime(20):", isPrime(20));
console.log("fibonacciSequence(8):", fibonacciSequence(8));
console.log("---");
