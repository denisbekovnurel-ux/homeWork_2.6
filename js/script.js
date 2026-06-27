const numbers = [3, 8, 15, 22, 7];

numbers.push(12);
numbers.shift();

console.log(numbers);

const eventNumbers = numbers.filter((num) => num % 2 === 0);

console.log(eventNumbers);

const multiplied = numbers.map((num) => num * 5);

console.log(multiplied);

const averageNum =
  numbers.reduce((num1, num2) => {
    return num1 + num2;
  }, 0) / numbers.length;

console.log(averageNum);

const sorting = numbers.sort((a, b) => {
  return a - b;
});

console.log(sorting);

////////////////////////////////////////////////////////////////////////////////////////

const celebrities = [
  { name: "Michael Jackson", age: 50, role: "singer" },
  { name: "Cristiano Ronaldo", age: 39, role: "footballer" },
  { name: "Elon Musk", age: 52, role: "entrepreneur" },
  { name: "Billie Eilish", age: 22, role: "singer" },
  { name: "Leonardo DiCaprio", age: 49, role: "actor" },
  { name: "Lionel Messi", age: 37, role: "footballer" },
  { name: "Taylor Swift", age: 34, role: "singer" },
  { name: "Mark Zuckerberg", age: 40, role: "entrepreneur" },
  { name: "Timothée Chalamet", age: 29, role: "actor" },
  { name: "Jungkook", age: 26, role: "singer" },
];

const names = celebrities.map((cel) => cel.name);

console.log(names);

const description = celebrities.map((user) => user.name + " is a " + user.role);

console.log(description);

const oldest = celebrities.reduce((max, cel) => {
  if (cel.age > max.age) {
    return cel;
  } else {
    return max;
  }
});

console.log(oldest);

const youngest = celebrities.reduce((min, cel) => {
  if (cel.age < min.age) {
    return cel;
  } else {
    return min;
  }
});

console.log(youngest);

console.log(oldest.age - youngest.age);

const minors = celebrities.some((cel) => cel.age < 18);

console.log(minors);

const more20 = celebrities.filter((cel) => cel.age > 20);

console.log(more20);
