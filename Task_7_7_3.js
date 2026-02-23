const users = [
    { name: 'Иван', age: 25 },
    { name: 'Мария', age: 30 },
    { name: 'Петр', age: 17 },
    { name: 'Анна', age: 15 },
    { name: 'Алексей', age: 18 },
    { name: 'Елена', age: 22 }
];

const adults = users.filter(user => user.age >= 18);

console.log(adults);

const userNames = users.map(user => user.name);

console.log(userNames);
