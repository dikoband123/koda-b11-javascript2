// Soal 1
const we = {
  are: {
    the: {
      best: "Koda",
    },
  },
};

console.log(we.are.the.best);

// Soal 2
const hello = {
  world: "Hello World",
};
console.log(hello.world);

// Soal 3
const obj = {
  str: [
    null,
    null,
    null,
    [
      null,
      [
        null,
        null,
        {
          man: [{ tech: { academy: "Tech Academy" } }],
        },
      ],
    ],
  ],
};
console.log(obj.str[3][1][2].man[0].tech.academy);

// Soal 4 Belum
const my = [
  {
    favourite: [null, null, null, {fruit: { is: "Apple" }}],
  },
];
console.log(my[0].favourite[3].fruit.is);

// Soal 5
const num = {
  first: [null, 17],
  second: [null, null, 15],
};
console.log(num.first[1] + num.second[2]);
