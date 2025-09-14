/* ইউজারের নামের লিস্টে (যেমন ["Rakib", "Sakib", "Rakib", "Nusrat"]) ডুপ্লিকেট নাম বাদ দাও  */
function mynames(nam) {
  let named = [];
  for (let value of nam) {
    if (!named.includes(value)) {
      named.push(value);
    }
  }
  return named;
}
const names = ["Rakib", "Sakib", "Rakib", "Nusrat"];
const result = mynames(names);
console.log(result);
