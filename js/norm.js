// let numm = 1;

// let test =[
//     {n:moh, age:25, available:true, skills: ['js', 'html', 'css']},
//     {n:ali, age:30, available:true, skills: ['js', 'html', 'css']},
//     {n:ahmed, age:22, available:false, skills: ['js', 'html','css']},
// // ]
// let obj = {
//     a:1,
//     b:2,
//     c:3,
//     d:4,
//     e:5
//     }
//     let objc = {
//     a1:1,
//     bq:2,
//     cw:3,}
//     console.log(obj);
//     //console.log([...obj]);
//     console.log({...obj,...objc});

//     console.log([Array.from(Object.values(obj))]);
// let ar1 = [10, 20, 30,10];
// let ar2 = [10, 20, 30];

// console.log([...ar1, ...ar2].length* Math.max(...ar1));

// let url1 ='moha.org';
// let url2 ='http://moha.org';
// let url3 ='https://moha.org';
// let url4 ='https://www.moha.org';
// let url5 ='https://www.moha.org:8000/articlesphp?id=100&cat=3&author=moha#title';

// let re =/(https?:\/\/)?.+/ig    
// console.log(url1.match(re));
// console.log(url2.match(re));
// console.log(url3.match(re));
// console.log(url4.match(re));
// console.log(url5.match(re));

// function extractNumbers(str){
//     let re =/\d+/g;
//     return str.match(re).map(Number);
// }
// let arry = [];

// countTrue(arry);
// Test.assertEquals(countTrue([true, false, false, true, false]), 2)


                           // -----------------------------------------
   
   

    

// function memoize(a = 0, b = 0) {
//     const entries = sessionStorage.length / 2;

//     for (let i = 0; i < entries; i++) {
       
//          +sessionStorage.getItem(`bvalue ${i}`);

//         if (a ===  +sessionStorage.getItem(`avalue ${i}`)
//          && b === +sessionStorage.getItem(`bvalue ${i}`)) {

//             return "already exists in session storage";
//         }
//     }

//     // not found → store new entry
//     const index = entries;
//     sessionStorage.setItem(`avalue ${index}`, a);
//     sessionStorage.setItem(`bvalue ${index}`, b);

//     return a + b;
// }



// console.log(memoize(10, 10));
//     console.log(memoize(10, 10));
    
//     console.log(memoize(5, 5));
//     console.log(memoize(5, 10));

// console.log(memoize(10, 10));










/*
class LookupTree {
  map = new Map();

  hasValue = false;

  value = null;

  getValueHelper(path, i) {
    const key = path[i];
    if (i >= path.length) {
      if (this.hasValue) {
        return { value: this.value, success: true };
      } else {
        return { value: undefined, success: false };
      }
    } else {
      if (this.map.has(key)) {
        return this.map.get(key).getValueHelper(path, i + 1);
      } else {
        return { value: undefined, success: false };
      }
    }
  }

  getValue(path) {
    return this.getValueHelper(path, 0);
  }

  setValueHelper(path, i, value) {
    const key = path[i];
    if (i >= path.length) {
      this.value = value;
      this.hasValue = true;
    } else {
      if (!this.map.has(key)) {
        this.map.set(key, new LookupTree());
      }
      return this.map.get(key).setValueHelper(path, i + 1, value);
    }
  }

  setValue(path, value) {
    return this.setValueHelper(path, 0, value);
  }
}

function memoize(func) {
  const tree = new LookupTree();
  const newFunction = (...params) => {
    const cache = tree.getValue(params);
    if (cache.success) {
      return cache.value;
    }
    const result = func(...params);
    tree.setValue(params, result);
    return result;
  };
  return newFunction;
}
console.log(memoize([[10, 10], [5, 5], [10, 10]]));
*/





// function memoize(fn) {
//     const cache = new Map();

//     return function(arr) {
//         return arr.map(pair => {
//             const key = pair.join(",");
//             if (cache.has(key)) return cache.get(key);
//             const result = pair[0] + pair[1];
//             cache.set(key, result);
//             return result;
//         });
//     };
// }

// const sumPairs = memoize();
// console.log(sumPairs([[10, 10], [5, 5], [5, 10]])); // [20, 10, 15]
// console.log(sumPairs([[5, 5], [10, 10]]));           // [10, 20] (from cache)
  





// class test{
//         #bonus;
//     constructor(salary, bonus) {
//         this.salary = salary;
//         this.#bonus = bonus;
//     }
// bonusAmount() {
//     return parseInt(this.#bonus * 0.3);
// }

// }

// class employee extends test{
//     constructor(salary, bonus, name) {
//         super(salary, bonus);
//         this.name = name;
//     }}

//     let emp1 = new employee(5000, 1000, "moh");
//     console.log(emp1.salary); // 5000
//     console.log(emp1.name);   // "moh"
//     console.log(emp1.bonusAmount()); // 300
//     // console.log(emp1.#bonus); // SyntaxError: Private field '#bonus' must be declared in an enclosing class
  
// var twoSum = function(nums, target) {
//     const map = new Map();

//     for (let i = 0; i < nums.length; i++) {
//         const need = target - nums[i];
      
//         if (map.has(need)) {
//             return [need,nums[i]];
//         }

//         map.set(nums[i], i);
       
// }};


// console.log(twoSum([2,11,15,7], 9)); // Output: [0, 1]


// let date = new Date();
// console.log(date.getDate());


// function getDateInfo(date) {
//     return {
//         year: date.getFullYear(),
//         month: date.getMonth() + 1, // Months are zero-indexed
//         day: date.getDate(),
//         hours: date.getHours(),
//         minutes: date.getMinutes(),
//         seconds: date.getSeconds()
//     };
// }
// console.log(getDateInfo(new Date()));



// function* getDateInfo(){
//     yield 2;
//     yield 34;
//     yield 4;
//     yield 5;
//     yield 6;
// }
// console.log(getDateInfo().next());
// for (let value of getDateInfo()) {
//     console.log(value);
// }
// let I =            1
// let V =             5
// let X =             10
// let L =             50
// let C =             100
// let D =             500
// let M =             1000

// var romanToInt = function(s) {
//   console.log(s[0]);
//    let num = [...s];
//    console.log(num);
//    let last = 0;
//    let total = 0;
//    let values = num.map( para =>{
//      switch(para) {
//        case "I": return I;
//        case "V": return V;
//        case "X": return X;
//        case "L": return L;
//        case "C": return C;
//        case "D": return D;
//        case "M": return M;
//        default: return 0;
       
//       }})
// console.log(values);
// console.log(values.length);
// for(let i = 0; i < values.length; i++){
//   console.log(i,i+1, values.length-1);
//   if(values[i] < values[i+1]) {
  
//     total += values[i+1] - values[i];
//     i++;
  
//   } else {
//      total += values[i] ;
//        console.log(i);
//   }
//   console.log("fuck you");
//   } 
//  return total;
//   }
 

; // Output: 1994



//  if(values[i] > last){
//     total += values[i] - 2 * last;
//   } else {
//     total += values[i];
//   }
//   last = values[i];
  



//                            ****************** case 2  ******************
// var romanToInt = function(s) {
//     let res = 0;
//     const roman = {
//         'I': 1,
//         'V': 5,
//         'X': 10,
//         'L': 50,
//         'C': 100,
//         'D': 500,
//         'M': 1000
//     };

//     for (let i = 0; i < s.length - 1; i++) {
//         if (roman[s[i]] < roman[s[i + 1]]) {
//             res -= roman[s[i]];
//         } else {
//             res += roman[s[i]];
//         }
//     }

//     return res + roman[s[s.length - 1]];    
// };



// var addTwoNumbers = function(l1, l2) {

//  let list1 = +(l1.reverse().join(""));
//  let list2 = +(l2.reverse().join(""));

//  let result = (list1 + list2).toString().split('').reverse().map(Number);
// return l1 .length == 0 && l2.length == 0 ? [] : result;
    
// };


// var addTwoNumbers = function(l1, l2) {

//  const  reverse1 = [];
//  const  reverse2 = [];

// for (let i = l1.length - 1; i >= 0; i--) {
// let num = l1[i];
// reverse1.push(num);};
//  console.log("#################");
// for (let n = l2.length - 1; n >= 0; n--) {
// reverse2.push(l2[n]);};
 


//   let list1 = +(reverse1.toString().replaceAll(',', ''));
//   let list2 = +(reverse2.toString().replaceAll(',', ''));
//  console.log(list1);
//  console.log(list2);
//  let result = (list1 + list2).toString().split('').reverse().map(Number);
// return l1 .length == 0 && l2.length == 0 ? [] : result;
    
// }










// var removeDuplicates = function(nums) {
//     let k = 0;
//     let dummy = [];
//     for(let i = nums.length; i > 0 ; i--){
//       if(nums[i] === nums[i+1] ){
       
//         dummy.push("_")
       
     
//        console.log(nums)
//       }else{
//        dummy.unshift(nums[i])
//       k++
       
//       }
//     }
//     console.log(k)
//  console.log(dummy)
//     return  dummy
     
// };














// class listNode {
//     constructor(val = 0, next = null ) {
//       this.val = val;
//       this.next = next;
//     }
//   }

//   let t1 = new listNode(1)
//   listNode.next =t1
//   let t2 = new listNode(2)
//   t1.next =t2
//   console.log(t2.next === null)


// xhr.addEventListener("load",()=>{
// xhr.response()
// })














// let pro = new Promise((resolve) => {
// console.log("start");
// setTimeout(() => {
//     console.log("end");
//    resolve("resolved");
// }, 2000);
// })
// .then((value) => {  value + " and then"; })
// .then((value2) => { console.log("value2:", value2);
// })
// ;
// console.log("done2")




