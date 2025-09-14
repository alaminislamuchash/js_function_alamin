function removeduplicateitem(accessed) {
  const names = [];
  for (let value of accessed) {
    if (!names.includes(value)) {
      names.push(value);
    }
  }
  return names;
}
const access = ["Rahim", "Karim", "Jabbar", "Alamin", "Alamin"];
const result = removeduplicateitem(access);
console.log(result);
