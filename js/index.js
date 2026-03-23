// -=-+-=-+-=- Завданнячко № (# (номер)) 1 -=-+-=-+-=-


const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

const countItems = function(array, condition) {
  let count = 0;

  for (const element of array) {
    if (condition(element)) {
      count++;
    }
  }

  return count;
};

const isEven = function(num) {
  return num % 2 === 0;
};

const isLarge = function(num) {
  return num > 10;
};

const isShort = function(word) {
  return word.length <= 3;
};

console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));



// -=-+-=-+-=- Завданнячко № (# (номер)) 2 -=-+-=-+-=-


const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

const divide = (a, b) => {
  if (b === 0) {
    return 'Помилка: ділення на нуль!';
  }
  return a / b;
};

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));
console.log(calculate(10, 5, multiply));
console.log(calculate(10, 5, divide));
console.log(calculate(10, 0, divide));



// -=-+-=-+-=- Завданнячко № (# (номер)) 3 -=-+-=-+-=-


function repeatMessage(times, messageCreator) {
  for (let i = 0; i < times; i++) {
    console.log(messageCreator(i));
  }
}

repeatMessage(3, i => `Повідомлення №${i + 1}`);
repeatMessage(2, i => `Індекс: ${i}`);



// -=-+-=-+-=- Завданнячко № (# (номер)) 4 -=-+-=-+-=-


const movies = ['Інтерстеллар', 'Матриця', 'Титанік', 'Аватар'];

function processMovies(movies, action) {
  for (let i = 0; i < movies.length; i++) {
    action(movies[i], i);
  }
}

const showMovie = (movie, index) => {
  console.log(`${index + 1}. ${movie}`);
};

const shoutMovie = (movie) => {
  console.log(movie.toUpperCase());
};

const movieLength = (movie) => {
  console.log(`"${movie}" має ${movie.length} символів`);
};

processMovies(movies, showMovie);
processMovies(movies, shoutMovie);
processMovies(movies, movieLength);