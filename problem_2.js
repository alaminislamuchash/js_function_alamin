/* -10 আর -20 এর মধ্যে বড় বের করো। */
function findnumber(num) {
  let number = num[0];
  for (let value of num) {
    if (value > number) {
      number = value;
    }
  }
  return number;
}
const number1 = [-10, -20];
const result = findnumber(number1);
console.log(result);
