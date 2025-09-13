/* 30 আর 50 এর মধ্যে বড় সংখ্যা বের করো। */
function findnumber(num) {
  let number = num[0];
  for (let value of num) {
    if (value > number) {
      number = value;
    }
  }
  return number;
}
const number1 = [30, 50];
const result = findnumber(number1);
console.log(result);
