/* ["cat", "dog", "cat", "fish", "dog", "bird"] → ডুপ্লিকেট বাদ দাও। */

function animelgroup(accessed) {
  let names = [];
  for (let value of accessed) {
    if (!names.includes(value)) {
      names.push(value);
    }
  }
  return names;
}
const animel = ["cat", "dog", "cat", "fish", "dog", "bird"];
const result = animelgroup(animel);
console.log(result);
