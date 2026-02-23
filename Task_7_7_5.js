const arr = [5, 2, 8, 2, 3, 5, 1, 9, 3, 7];

const uniqyeSorted = (arr) => {return [... new Set(arr)].sort((a, b) => a - b)};

console.log(uniqyeSorted(arr));