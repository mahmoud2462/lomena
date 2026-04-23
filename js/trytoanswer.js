


// function subarraySum(arr, k) {

//   let map = new Map();
//   map.set(0, 1);

//   let sum = 0;
//   let count = 0;

//   for (let num of arr) {

//     sum += num;

//     if (map.has(sum - k)) {
//       count += map.get(sum - k);
//     }

//     map.set(sum, (map.get(sum) || 0) + 1);
//   }

//   return count;
// }


// class TreeNode {
//   constructor(val) {
//     this.val = val;
//     this.left = null
//     this.right = null
//   }
// }


// function buildTree(preorder, inorder){

//   function helper(preStart, preEnd, inStart, inEnd){

//     // ❌ Base Case
//     if(preStart > preEnd || inStart > inEnd){
//       return null;
//     }

//     // ✅ Root from preorder
//     let rootVal = preorder[preStart];
//     let root = new TreeNode(rootVal);

//     // 🔍 Find root in inorder
//     let index = inorder.indexOf(rootVal);

//     // 📏 Count left subtree size
//     let leftSize = index - inStart;

//     // 🌿 Build LEFT subtree
//     root.left = helper(
//       preStart + 1,
//       preStart + leftSize,
//       inStart,
//       index - 1
//     );

//     // 🌿 Build RIGHT subtree
//     root.right = helper(
//       preStart + leftSize + 1,
//       preEnd,
//       index + 1,
//       inEnd
//     );

//     return root;
//   }

//   return helper(0 , preorder.length-1 , 0 , inorder.length-1);
// }

// buildTree( [3, 9, 20, 15, 7],[9, 3, 15, 20, 7])
 




// let tr = function name(params) {
//     let dicu = 0 ;

//   return function n (para = 5  ) {
//    dicu = params + para;
//   return dicu}
 
// }



//  console.log(tr(5)())










// function inorder(root){

//   if(!root) return;   // stop if node doesn't exist

//   inorder(root.left); // go left
//   console.log(root.val); // print
//   inorder(root.right); // go right
// }







// function factorial(n) {
//   if (n === 1) return 1;        // 🛑 Base Case
//   return n * factorial(n - 1);  // 🔁 Recursive Call
// }

// console.log(factorial(5)); // 120








// class Node {
//   constructor(key, value){
//     this.key = key;
//     this.value = value;
//     this.prev = null;
//     this.next = null;
//   }
// }

// class LRUCache {

//   constructor(capacity){
//     this.capacity = capacity;
//     this.map = new Map();

//     this.head = new Node(0,0);
//     this.tail = new Node(0,0);

//     this.head.next = this.tail;
//     this.tail.prev = this.head;
//   }

//   remove(node){
//     node.prev.next = node.next;
//     node.next.prev = node.prev;
//   }

//   insert(node){
//     node.next = this.head.next;
//     node.prev = this.head;

//     this.head.next.prev = node;
//     this.head.next = node;
//   }

//   get(key){
//     if(!this.map.has(key)) return -1;

//     let node = this.map.get(key);
//     this.remove(node);
//     this.insert(node);

//     return node.value;
//   }

//  put(key,value){

//   if(this.map.has(key)){
//     let node = this.map.get(key);
//     node.value = value;
//     this.remove(node);
//     this.insert(node);
//     return;
//   }

//   let node = new Node(key,value);
//   this.insert(node);
//   this.map.set(key,node);

//   if(this.map.size > this.capacity){
//     let lru = this.tail.prev;
//     this.remove(lru);
//     this.map.delete(lru.key);
//   }
// }
// }

  

// //  var lengthOfLastWord = function(s) {

// //    if (!s.length > 1 ){ return 0;}

// //   let splited = s.split(" ")
// //   let splitedLen = splited.length
 
// //   console.log(splited)
// //   console.log(splitedLen)
// //   for(let i = splitedLen-1; i >= 0; i--){
// //     console.log(splited[i])
// //      if (splited[i] !== "" ){
// //       return splited[i].length ;
// //   }}


// // };



// // const n = function x(ar1){
    
// //   return function(ar2){
// //   let test =  function(ar3 ){
   
   
// //     console.log(ar2)
// //     return ar3 + 1;
      
// //     }(ar2);

// //    return test;
// //   }
// // }()(3);

// // // n(2);
// // // console.log( n('hello 3') );
// // console.log( n );
// // // console.log( x("Hello 3"));
// // // console.log( n('hello 4') );


  

//     var singleNumber = function(nums) {
//         let test = new Set();
//         for(let i = 0; i< nums.length; i++){
//             if(test.has(nums[i])){
//                 test.delete(nums[i])
//             }else{
//                 test.add(nums[i])
//             }
          
//         }
//         return test
//     };


// console.log(singleNumber([4,1,2,1,2]))







// var minimumDistance = function(nums) {
//   let map = new Map();
//   let nuum = [];

//   for (let i = 0; i < nums.length; i++) {
//     map.set(nums[i], [...(map.get(nums[i]) || []), i]);

//     if (map.get(nums[i]).length === 3) {
//       let f = map.get(nums[i]);
//       console.log("f" + f);
      
//       nuum.push(
//         Math.abs(f[0] - f[1]) +
//         Math.abs(f[0] - f[2]) +
//         Math.abs(f[1] - f[2])
//       );
//     }
//   }

//   return nuum.length ? Math.min(...nuum) : -1;
// };
// console.log(minimumDistance([5,3,5,5,5]))





var myAtoi = function(s) {
  s = s.replaceAll(" ", "")
  const num = [0];
    console.log(s);

  
 for (let i = 0; i < s.length; i++) {
   const e = s[i];
  //  console.log(typeof(+e) );
   
   
  if ((e != '-'&& '+') && isNaN(+e)) {

    console.log('here1' + e);
    console.log(e == '-'| '+');
    console.log(e != '-'|| '+');
    
    return +num.join('')
  }
 
 if ( e == 0 ) {
    console.log('here2' + e);

  for (let index = i; index < s.length; index++) {
    const el = s[index];  
    if ( typeof(+el) == "number") { 
      num.push(el)
    }else{
      return +num.join('')
    }
    
  }
 }
 if ((e == '-' && (num[0] != '-' && '+')) || (e == '+' && (num[0] != '-' && '+')) ) {
   num.unshift(e)
 }
  if (e == '-' || e == '+') {
    continue;
  }
    console.log('here3' + e);

    num.push(e)
 }
    console.log('here4');
 
  return +num.join('')  
};



console.log(myAtoi("  -1w23w"));

let [n,n2] = [1,2];


let str = "-m034"
let n11 = ["+",0,1]
let n1 =  +n11.join('')
// console.log(isNaN(+str[0]));
console.log(str[0] != "-" );
console.log(str[0] == "-" );
console.log(+str[0] == 0 );
console.log(+str[0]  );
// console.log(+n11.join(''));



var myAtoi2 = function(s) {
    if (!s) return 0;
    
    // Constants for 32-bit signed integer range
    const INT_MAX = 2**31 - 1;
    const INT_MIN = -(2**31);
    
    let i = 0;
    const n = s.length;
    
    // Step 1: Skip leading whitespace
    while (i < n && s[i] === ' ') {
        i++;
    }
    
    // Check if we've reached the end
    if (i === n) return 0;
    
    // Step 2: Check for sign
    let sign = 1;
    if (s[i] === '+') {
        i++;
    } else if (s[i] === '-') {
        sign = -1;
        i++;
    }
    
    // Step 3: Read digits and convert
    let res = 0;
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        const digit = parseInt(s[i]);
        res = res * 10 + digit;
        
        if (sign * res <= INT_MIN) {
            return INT_MIN;
        }
        if (sign * res >= INT_MAX) {
            return INT_MAX;
        }
        
        i++;
    }
    
    // Step 4: Apply sign and return
    return res * sign;    
};

console.log("sddddddddddddd");
console.log( myAtoi2(" 8233333222"));
 























/*  ***********************************************searsh********************************************



Typed Arrays for numeric heavy work



******

// use web worker to run the code in a separate thread for better performance and to avoid blocking the main thread.
// const worker = new Worker("worker.js");
// worker.postMessage(data);


*********


3. Real Benchmarking Tool

Use:

Benchmark.js

Example:

var suite = new Benchmark.Suite;

suite
.add('for loop', function() {
  for (let i=0;i<1000;i++){}
})
.add('while loop', function() {
  let i=0; while(i<1000){i++;}
})
.on('complete', function() {
  console.log(this.filter('fastest').map('name'));
})
.run();

*/
