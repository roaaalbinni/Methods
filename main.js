// let firstName = ["bilal","Alia","Yahea","Masa","Ahmad","Roaa","Taha","Nour ","Esraa","Yazan",
//     "mahmoud ","Emad ","Rawan ","nasrallah ","Khoder ","Ibrahim ","Khoudr ","Mahmoud ","Sidra"];

// let lastName =["daadaa","Al-Gazawi","Zedan","Alshamali","Adi","Dada","alkam","Issa","Hindauoi","Kassar",
//     "Al Zenbarakji","hammoud","Albinni","Alhalabi","abo sfeir","Al-Hamwi","Haji","Ibrahim","ataya"]
//  let pairs = [[5,12]];
//  pairs.forEach (([i,j]) => { console.log([firstName[i], lastName[j]]  .join (" "));
//  });

// let sentences = ["I love JS", "JS is fun"];
// let res = sentences.flatMap(part => part.split(" "));
//  console.log(res)

// let words = ["Hello", "World", "JS"];
// words.forEach(word => console.log([word, word.slice(-1)].join(" ")));
// console.log(words .join("-"))

// let nums = [10, 20, 30, 40, 50, 60];
// let res = nums.reverse();
// console.log(res);
// let result = res.slice(0, 4);
// console.log(result);

// let fruits = ["Apple", "Banana", "Orange", "Mango"]
// fruits.splice(1, 1, "strawbery", "cherry")
// console.log(fruits)
// fruits.push("kiwi")
// console.log(fruits)
// fruits.pop()
// console.log(fruits)

// let colors = ["red", "green", "blue"];
// colors.unshift("pink")
// console.log(colors)
// colors.shift()
// console.log(colors)
// console.log(colors.includes("blue"))

// let cities = ["Damascus", "Aleppo", "Homs", "Latakia"];
// cities.sort();
// console.log(cities)
// console.log(cities[2])


let text = "javaScript is fun but challenging when you want to master it quickly";
let words = text.split(" ");
console.log(words);
words= words.filter(word => word.length > 2);
console.log(words);
words = words.slice(0, 4);
console.log(words);
words.reverse();
console.log(words);
words.push("js")
words.unshift("learning")
console.log(words);
console.log(words.includes("fun"));
words.forEach(word => console.log(word));
let final = words.join("_")
console.log(final)
words.sort();
console.log(words);
let i = words.indexOf("learning");
console.log(i);