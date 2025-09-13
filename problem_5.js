function findnumber(num) {
  let number = num[0];
  for (let value of num) {
    if (value > number) {
      number = value;
    }
  }
  return number;
}
const number1 = [10, 2];
const result = findnumber(number1);
console.log(result);
