// ### 1. Object keylarni olish  
const obj1 = {name:"Ali", age: 20, city: "Toshkent"}
console.log(Object.keys(obj1));

// ### 2. Object values yig‘indisi  
const obj2 = { a: 2, b: 5, c: 7 };
console.log(Object.values(obj2).reduce((a,b)=> a + b, 0));


// ### 3. String uzunligini topish  
let str3 = "Hello";
console.log(str3.length);


// ### 4. Stringdagi birinchi harfni olish  
const str4 = "World";
console.log(str4[0]);


// ### 5. Destructuring bilan qiymat olish  
const obj5 = { name: "Aziz", age: 22, job: "Developer" }
const {name, age}= obj5;
console.log(`${name} ${age}`);


// ### 6. Rest operator bilan yig‘indi  
function sum(...nums){
    return nums.reduce((a,b)=>a+b, 0);
}
console.log(sum(2,3,4,5));


// ### 7. Spread bilan array birlashtirish  
const arr7a = [1,2,3];
const arr7b = [4,5,6,];
console.log([...arr7a, ...arr7b]);


// ### 8. Math.max topish  
const arr8 = [3, 9, 1,7]
console.log(Math.max(...arr8));


// ### 9. Math.random bilan son  
console.log(Math.floor(Math.random()*10)+1);


// ### 10. Object copy (spread bilan)  
const obj10 = { brand: "BMW", year: 2020 }
const copy10 = {...obj10, color: "black"}
console.log(copy10);


// ### 11. Recursive factorial  
function factorial(n){
  if(n===0) return 1;
  return n * factorial(n-1);
}
console.log(factorial(5));

// ### 12. Recursive countDown  
function countDown(n){
    if(n < 1) return
    console.log(n);
    countDown(n-1);
}
countDown(5)

// ### 13. String teskari qilish  
const str11 = "hello";
console.log(str11.split("").reverse().join(""));


// ### 14. Stringdagi katta harflar soni  
const txt = "HeLLo";
const upperCount = txt.split('').filter(c => c === c.toUpperCase() && /[A-Z]/.test(c)).length;
console.log(upperCount); 



// ### 15. Objectdan faqat qiymatlarni destructuring qilish  
const obj14 = { x: 10, y: 20 };
const {x, y} = obj14;
console.log(`"${x} ${y}"`);


// ### 16. Rest bilan eng katta son topish  
function maxNum(...nums){
    return Math.max(...nums)
}
console.log(maxNum(2, 9, 4, 7));


// ### 17. Spread bilan stringni arrayga aylantirish  
const str17 = "Hi";
console.log([...str17]);


// ### 18. Recursive summation  
function recursiveSum(n){
    return n <= 1 ? 1 : n + recursiveSum(n-1)
}
console.log(recursiveSum(5));


// ### 19. Object keylarni uzunligi  
const obj19 = { a: 1, b: 2, c: 3, d: 4 };
console.log(Object.keys(obj19).length);


// ### 20. Math.pow ishlatish  
console.log(Math.pow(2,3));
