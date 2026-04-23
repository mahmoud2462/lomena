 /* 
   splice(start index, delete count, [item1,item2,...itemX])
                ............................
 
     LOOPS:
   1-for
   2-while
   3-do   while
               ............................

     FUNCTIONS:

  -normal function
  -high order function
    1-map    (current element, index, array)
    2-filter (current element, index, array)
    3-reduce (callback function(accumulated value,current element,current index,source array){},intial value)
    4-foreach   (current element, index, array)   forEach does not return a new array
    5-sort   (a,b)   a and b are two elements to be compared
          ............................
   note : all high order functions take callback function as first parameter and optional intial value as second parameter (only for reduce)
   note : all high order functions do not change the original array except for reduce which returns a single value.
   note : all high order functions return a new array except for reduce which returns a single value.
   note : high order functions work only on arrays. (array-like objects need to be converted first using Array.from() or spread operator [...object] )
          ............................

      OBJECT:
  1-creat 
  2-object (object.assign())
  3-new object
          ............................
     
      DOM:
  1-document.getElementById()
  2-document.getElementsByClassName() returns HTML collection   'array like object'
  3-document.getElementsByTagName()
  4-document.querySelector() returns the first matching element 'string'
     document.querySelector([data-type="test"]) 
    document.querySelector(`[data-dc="${localStorage.getItem("bgcolor")}"]`)
     document.querySelector([css selector])   search

  5-document.querySelectorAll()
  6-document.createElement()
  7-element.appendChild()
  8-element.removeChild()
 
          ............................

      DOM (checking attributes):
  1-element.Attribute()
  2-element.hasAttribute()
  3-element.hasAttributes()
  4-element.removeAttribute()
          ............................
      
      DOM (CREATING ELEMENTS):
  1-document.createElement()
  2-element.appendChild()
  3-element.Attribute()
  4-element.getAttribute()
  5-element.createTextNode()
  6-element.createAttribute()
  7-element.createcomment()
  8-element.innerHTML
  9-element.textContent
  10-element.className
          ............................ 
         
      DOM (dealing with children): 
  1-element.children get element children only. ( use [index] to get specific child  )
  2-element.firstElementChild
  3-element.lastElementChild
  4-element.childNodes get all child nodes (element,comment,text)
  5-element.firstChild
  6-element.lastChild 
          
          ............................ 
         
      DOM (events): 
  1-element.onclick
  2-element.ondblclick
  3-element.oncontextmenu 
  4-element.onmouseover                                    search all events
  5-element.onmouseout
  6-element.onmouseenter
  7-element.onmouseleave
  8-element.onmousemove
  9-element.onkeydown
  10-element.onkeyup
  11-element.onkeypress
  12-element.onchange
  13-element.onfocus
  14-element.onblur

          ............................

      DOM (class list):  
  1-element.classlist().
  2-element.classlist.add()
  3-element.classlist.remove()
  4-element.classlist.toggle()
  5-element.classlist.contains()
  6-element.classlist.length()
  7-element.classlist.item(index)

          ............................
      DOM (class list):  
  1-element.style.property(camelCase typing method) = `value`;
  2-element.style.cssText =' property:value; property:value'
  3-window.getComputedStyle(element).property
  4-element.style.setProperty(`property`,`value`,`priority`)    inline style
  5-element.style.removeProperty(`property`)                    inline style
  
  to enter stylesheet use :
    document.styleSheets[index].cssRules[index].style.property = `value`;

     im. note: use += to add new style to existing one. (if not it will overwrite it)
          ............................

        DOM (dealing with elements):

   1-element.remove()
   2-element.before()      string or element      
   3-element.after()         string or element      
   4-element.append()   string or element      
   5-element.preped()    string or element
   6-element.replaceWith()   string or element
          .........................

       DOM (traversing):
   1-element.parentElement
   2-element.parentNode
   3-element.previousElementSibling
   4-element.nextElementSibling
   5-element.previousSibling
   6-element.nextSibling

         .........................
        DOM (searching):

         .........................
        DOM (clownging):
   1-element.cloneNode(boolean)  {true = with child nodes , false = without child nodes} always takes parent attributes.

            ......................... 

     BOM:  (NOT USED MUCH)

     1- alert()
     2- prompt()
     3- confirm()
    
      ......................... 

     BOM:

   1-setTimeout(function, milliseconds, param1, param2, ...)
   2-clearTimeout(timeoutID)  'timeoutID' is returned by setTimeout variable

   3-setInterval(function, milliseconds, param1, param2, ...)
   4-clearInterval(intervalID)

       ......................... 

     BOM:

   location object:
   1-location.href      gets the whole url or set a new  [url or  hash or file or mail]
   2-location.host      gets the hostname  [domain + port]
   3-location.hostname   only the domain name  [the main address only]
   4-location.pathname   gets the path of the page
   5-location.protocol   gets the protocol http: or https:
   6-location.assign()   loads a new document   [keeps the history]
   7-location.reload()   reloads the current page
   8-location.replace()  replaces the current document with a new one  [removes the current page from session history]
   9-location.hash       gets or sets the anchor part of a URL

          .........................

      BOM:

      open(url, name, window features, replace)  opens a new browser window
      close()  closes the window opened by open()
      stop()  stops the current page from loading
      print()  prints the current page

window features:
width,height,top,left,scrollbars,toolbar,location,status,menubar,resizable

          .........................

       BOM:

    scrollTo(x,y,scroll type) or ({top = y ,left = x}, scroll type)    scrolls the document to the specified coordinates
    scrollBy(x,y,scroll type) or ({top = y ,left = x}, scroll type) scrolls the document by the specified amount
 

       .........................

       BOM:
    history.back()   loads the previous URL in the history list
    history.forward()   loads the next URL in the history list
    history.go(n)   loads a specific page from the session history list, identified by its relative position to the current page

          . ........................

       BOM:
           localStorage 
           sessionStorage
      window.localStorage.setItem("key","value")  or localStorage.key = "value" or localStorage["key"] = "value"
      localStorage.updateItem("key","new value")  or localStorage.key = "new value"
      localStorage.getItem("key")
      localStorage.removeItem("key")
      localStorage.clear()
      localStorage.key(index)
      localStorage.length
      sessionStorage.getItem(sessionStorage.key(idex))
        
    important note: localStorage and sessionStorage only store strings. 
      If you want to store objects or arrays you need to convert them to strings using JSON.stringify() and parse them back using JSON.parse() when retrieving them.



                   ********************************************************************************
                                                  search for
     distruturing:
   1-Array distruturing
   [a,b,c] = [1,2,3]

   2-Object distruturing                                     
   {a,b,c} = {a:1,b:2,c:3}
   3-function distruturing

          ...........................
                  
                    ********************************************************************************

set data type:

  set.add(value)
  set.delete(value)
  set.has(value)
  set.clear()
  set.size

week set data type:

  weakset.add(value)
  weakset.delete(value)
  weakset.has(value)

             ...........................  @@@@@@@

week map data type:  key can only be an object and not a primitive data type and the value can be anything. 
(weakmap does not prevent garbage collection of the key object)

  weakmap.set(key,value)
  weakmap.get(key)
  weakmap.delete(key)
  weakmap.has(key)


             ...........................

   map data type: key can be any data type and the value can be anything. (map does not prevent garbage collection of the key object)

  map.set(key,value)
  map.get(key)
  map.delete(key)
  map.has(key)
  map.clear()
  map.size

             ...........................

  array methods:

 1- array.from(array-like object(iterable), map function, this value) 
  creates a new array from an array-like or iterable object. 
  The map function is optional and can be used to apply a function to each element of the array before it is added to the new array.
   The this value is also optional and can be used to set the value of this inside the map function.

  array.isArray(value)  determines whether the passed value is an Array.

 2-array.copyWithin(target, start, end[not included])  
 shallow copies part of an array to another location in the same array and returns it without modifying its length.

 3-array.fill(value, start, end)  fills all the elements of an array from a start index to an end index with a static value.
  
 4-array.some(callback function(element,index,array), this value)  
 tests whether"" at least one element"" in the array passes the test implemented by the provided function. It returns a Boolean value.

  5-array.every(callback function(element,index,array), this value)  
  tests whether ""all elements in the array"" pass the test implemented by the provided function. It returns a Boolean value.



             ...........................
        
  object.values(object) 
   returns an array of a given object's own enumerable property values, in the same order as that provided by a for...in loop 
    (the difference being that a for-in loop enumerates properties in the prototype chain as well).


                                  ***********************************************************

         regular expressions:
         patern matching:

   1- match() method retrieves the result of matching a string against a regular expression.
         It returns an array of matches or null if no match is found.

   2- test() method executes a search for a match between a regular expression and a specified string. Returns true or false.
    
   3- replace() method returns a new string with some or all matches of a pattern replaced by a replacement.
 The pattern can be a string or a regular expression, and the replacement can be a string or a function to be called for each match.
   4- replaceAll()   

      syntax:
       /pattern/modifiers (to add pattern matching behavior)
       var regex = /pattern/modifiers;
        var regex = new RegExp("pattern","modifiers");
       console.log(regex.test(string));  // returns true or false
       console.log(string.match(regex));  // returns an array of matches or null if no match is found
     @  console.log(string.replace(regex, replacement));  // returns a new string with some or all matches of a pattern replaced by a replacement
       
   modifiers:
     g: global search
     i: case-insensitive search
     m: multi-line search
  @   s: allows . to match newline characters
  @   u: unicode; treat pattern as a sequence of unicode code points
  @  y: sticky; matches only from the index indicated by the lastIndex property of the regular expression in the target string


                         ...........................

regular expression ranges:

1- /(a|s)/  matches either "a" or "s"
2- /[as]/  matches either "a" or "s"
3- /[a-s]/  matches any character from "a" to "s"
4- /[^as]/  matches any character that is not "a" or "s"
5- /[^a-s]/  matches any character that is not from "a" to "s"
6- /[a-zA-Z0-9]/  matches any alphanumeric character
7-/[1-9]/  matches any digit from 1 to 9

                         ...........................

regular expression:
character classes:
.: matches any character except newline characters
\d: matches any digit character (equivalent to [0-9])
\D: matches any non-digit character (equivalent to [^0-9])
\w: matches any word character (equivalent to [a-zA-Z0-9_])
\W: matches any non-word character (equivalent to [^a-zA-Z0-9_])
\s: matches any whitespace character (equivalent to [ \t\n\r\f\v])
\S: matches any non-whitespace character (equivalent to [^ \t\n\r\f\v])
\b: matches if the word is at the beginning or end of a word (word boundary)
\B: matches if the word is not at the beginning or end of a word (not a word boundary)
\0: matches a null character


                         ...........................

regular expression:
quantifiers:
n*: matches zero or more occurrences of the preceding character or group
n+: matches one or more occurrences of the preceding character or group
n?: matches zero or one occurrence of the preceding character or group
n{x}: matches exactly n occurrences of the preceding character or group
n{x,}: matches n or more occurrences of the preceding character or group
n{x,y}: matches at least n and at most m occurrences of the preceding character or group
n$: matches the end of the string   
^n: matches the beginning of the string
(?= n): positive lookahead; matches a group after the main expression without including it in the result
(?!n): negative lookahead; matches a group after the main expression only if it does not match n



                             ***********************************************************

                                  OBJECT ORIENTED PROGRAMMING (OOP)


     constructor function:


function Person(name, age) {
  this.name = name;
  this.age = age;
}
es6 class syntax:
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

instanceof operator:
object instanceof constructorFunction
returns true if the object is an instance of the constructor function or any of its prototypes, and false otherwise.

user1.constructor.name  returns the name of the constructor function that created the instance.

  

static methods and properties:
static methodName() {
  // method code
}
can be called directly on the class without creating an instance.

only static methods can be called on the class itself, and not on instances of the class.

inheritance:
class ChildClass extends ParentClass {
  constructor(parameters) {
    super(parameters); // call the parent class constructor

encapsulation:
class MyClass {
  #privateField; // private field (only accessible within the class)

  constructor() {
    this.#privateField = "This is a private field"; 



          ***************************  date and time  *****************************


1- Date() constructor creates a new date object representing the current date and time or a specified date and time.
2- Date.now() returns the number of milliseconds elapsed since January 1, 1970 00:00:00 UTC.
3- Date.parse(dateString) parses a date string and returns the number of milliseconds since January 1, 1970 00:00:00 UTC.
4- Date.UTC(year, month, day, hours, minutes, seconds, milliseconds) returns the number of milliseconds since January 1, 1970 00:00:00 UTC for a specified date and time.   


getTime() returns the number of milliseconds since January 1, 1970 00:00:00 UTC for the specified date. 
getFullYear() returns the year of the specified date according to local time.
getDay() returns the day of the week for the specified date according to local time, as a zero-based value (0 for Sunday, 1 for Monday, etc.).
getMonth() returns the month of the specified date according to local time, as a zero-based value (0 for January, 1 for February, etc.).
getDate() returns the day of the month for the specified date according to local time.
getHours() returns the hour for the specified date according to local time.
getMinutes() returns the minutes for the specified date according to local time.
getSeconds() returns the seconds for the specified date according to local time.
getMilliseconds() returns the milliseconds for the specified date according to local time.



setTime(milliseconds) sets the Date object to the time represented by the number of milliseconds since January 1, 1970 00:00:00 UTC.
setFullYear(year, month, date) sets the full year for a specified date according to local time.
setMonth(month, date) sets the month for a specified date according to local time.

$
performance.now() returns a high-resolution timestamp in milliseconds, which can be used to measure the performance of code execution.
performance.mark(name) creates a named timestamp in the browser's performance timeline, which can be used to measure the duration of specific code execution.
performance.measure(name, startMark, endMark) creates a named measurement in the browser's performance timeline, which can be used to measure the duration between two marks.
$


       ***************************  generators  *****************************













                            **************************  BACK END AND PROMISISES AND HTTP *****************************
older methods:
1- XMLHttpRequest()  (XHR)

   *** example of XHR:
  let xlr = new XMLHttpRequest();
  xlr.addEventListener("load",()=>{
  console.log(JSON.parse(xlr.response));
  })
  xlr.open('GET',"https://supersimplebackend.dev/products");
  xlr.send();
                    ***

2- fetch()  (returns a promise)

   *** example of fetch:
 fetch("https://supersimplebackend.dev/greeting")
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));
                ***

3-fetch with async/await post request:

   *** example of fetch with async/await post request:

async function fetchData() {
  try {
    const response = await fetch("https://supersimplebackend.dev/greeting", {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
        body: JSON.stringify({
        name: "the witcher"
        })});
    

    const order = await response.text();
    console.log(order);
  } catch (error) {
    console.error(error);
  }
}
                  ***

async/await:

   *** example of async/await:
// async function fetchGreeting() {
//   try {
//     const response = await fetch("https://supersimplebackend.dev/greeting");
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error(error);
//   }
// }

// fetchGreeting();
                ***
example of async/await with error handling:
 
      async function postGreeting() {
        try {
          const response = await fetch('https://supersimplebackend.dev/greeting', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            }
          });

          if (response.status >= 400) {
            throw response;
          }

          const text = await response.text();
          console.log(text);

        } catch (error) {
          if (error.status === 400) {
            const errorMessage = await error.json();
            console.log(errorMessage);
          } else {
            console.log('Network error. Please try again later.');
          }
        }
      }
      postGreeting();

                     *****

3- axios (third party library that returns a promise)








                          ***************************  NETWORKING AND TERMINAL PROMPTS  *****************************

  netstat -ano



































          *********************  map example  ****************************


var twoSum = function(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
    
        if (map.has(need)) {
            return [map.get(need), i];
        }

        map.set(nums[i], i);
        console.log(map);
    }
};

console.log(twoSum([2,11,15,7], 9)); // Output: [0, 1]


         **************    ANIMATION  *****************************************

function myMove() {
  let id = null;
  const elem = document.getElementById("animate");   
  let pos = 0;
  clearInterval(id);
  id = setInterval(frame, 200);
  function frame() {
    if (pos == 350) {
      clearInterval(id);
    } else {
      pos++; 
      elem.style.top = pos + "px"; 
      elem.style.left = pos + "px"; 
    }
  }
}











inerhtml
innertext
textcontent
window features








let mydocument = document.createElement("div");
mydocument.className = "product";
let myh1 = document.createElement("h1");
let myp = document.createElement("p");
let myhtext = document.createTextNode("product one");
let myptext = document.createTextNode("product discription goes here");
document.body.appendChild(mydocument);
mydocument.appendChild(myh1);
mydocument.appendChild(myp);
myh1.appendChild(myhtext);
myp.appendChild(myptext);
// myh1.setAttribute("title","product title");
// myp.setAttribute("class","product-paragraph");

// for(i=0;i<100;i++){
  
//   console.log(i);
// }











let mystring = "1,2,4,5,ee,_,_,l,z,e,r,o,w,e,b,s,c,h,o,o,l,3,f";
 let newmy = mystring.split("").filter(function (lol) {
 
  return  (isNaN(parseInt(lol)))
  }).filter(function (lol) {
  return lol !== "_"
  }).filter(function (lol) {
  return lol !== ","
  }).filter(function (lol,index) {
  return index !== 0 && lol !== [...mystring].pop()
  }).reduce((acc,cur) =>{ return acc + cur });

   



//     console.log(newmy.length);
 
function showdetails(a,b,c){
  if (typeof(a) === `boolean` ) {
   return a
  }else{ return "error"}
//  }else if (typeof(a) === 'number') {
//    if ( b === 'string'){
//       if (c === true) {
//       return `hello ${b} your age is ${a} you are available for hire` 
//     }else{
//       return `hello ${b} your age is ${a} you are not available for hire`
//     }}else{  
//       if (b === true){
//         return `hello ${c} your age is ${a} you are available for hire` 
//      }else{
//         return `hello ${c} your age is ${a} you are not available for hire`
//     }
}
console.log(showdetails("osama",38,true))
console.log(showdetails(23,"osama",true))  
console.log(showdetails(true,"osama",23))  
*/
