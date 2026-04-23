"use strict";
/*                                                 notes



#npm install -g typescript


#discremented union. ( set two values for shared property in two objects to if check them).

#instanceof operator:
 -to check if an object is an instance of a class or an interface.
 -can be used like a type guard.
 -can be used like :
    if (obj instanceof Array) {
      // obj is an instance of MyClass
    }
    if (obj instanceof Object) {
      // obj is an instance of MyClass
    }
    cant be used with string (without new string()) because string is premetive data type and not a class or an interface.

 #type gaurd:
 #template literals:
 #function overloading:
 #index type feature:
   using []
 # as const feature:
  used after declaring a variable to make it asreadonly and constrected to the value of the variable.

 #custom generic type:
 #custom generic function:
 #infered type:
 #satisfies operator:
  -used after declaring a variable to detirmine the type of the variable.
  -used when need to add unlimited number of properties to an object (better than declaring after : because then trying to use udefined property no error occurs).
  -most used in custom services.  (cant remimber the exact name)
 #generic types constrains:
   T Extends type(type you need)

 #to extract the type of data in array(type) we use:
   type test = array[number].
 #maped type feature:
   type best = { value1: string; value2: number; value3: boolean; }
   type test<T> = { [key in keyof T]: string }
 #template literals in types:
 #conditional types:
  type example<T> = T extends any[] ? T[number] : number
 #infer keyword:
  type example<T> = T extends (...args:any[]) => infer RV ? RV : T
  we can use ReturnType<fn> to get the return type of a function.

### ECMASCRIPT DECORATORS:

-decorator is a function that can be used to modify a class, method, accessor, property or parameter.
 example:
  function decorator <T extends new (...args: any[]) => any> (
  target: T,
  CNX: classMethodDecoratorCotext) {
    console.log(target); *this code excutes when the decorator binded*
  }
-to target a method from class:
  const name = class.methodName (but it can make error if there is this keyword in the method)
-to fix this error :
 function decorator  (
  target: (...args: any[]) => any,
  CNX: classMethodDecoratorCotext) {
    console.log(target); *this code excutes when the decorator binded*
    CNX.addInitializer(function(this: any){
     this[CNX.name] = this[CNX.name].bind(this);
    })
  }

### Experimental DECORATORS:

 -for class:
  function decorator  (
    target: fuction
  ){}
 -for method:
  function decorator  (
    target: fuction
  ){}
 -for property:
  function decorator  (
    target: any  **
    name: string| symbol,
  ){}
 -for accessories
  function decorator  (
    target: fuction,
    name: string| symbol,
    descriptor: PropertyDescriptor
  ){}




                                                 revision

    1- trim()
    2- template literals:
    3- STATIC
    4-this
    5- getter , setter

*/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
function dec1(target) {
    console.log("dec1");
    console.log(target);
}
function dec2(target, name) {
    console.log("dec2");
    console.log(target);
}
function dec3(target, name) {
    console.log("dec3");
    console.log(target);
}
let Person = class Person {
    _test;
    _test2 = '';
    constructor(_test) {
        this._test = _test;
    }
    set dssa(test) {
        this._test = test;
    }
    get dssa() {
        return this._test;
    }
};
__decorate([
    dec2
], Person.prototype, "_test", void 0);
__decorate([
    dec3
], Person.prototype, "_test2", void 0);
Person = __decorate([
    dec1
], Person);
class Person2 extends Person {
    constructor(name, age) {
        super(name);
    }
}
const test1 = "test1";
let test2 = { "test2": "test2" };
let tes3 = {
    "test3": "test3",
    "test4": { test4: "test4" }
};
function decorator(target, CNX) {
    console.log(target);
    CNX.addInitializer(function () {
        this[CNX.name] = this[CNX.name].bind(this);
    });
}
//# sourceMappingURL=ts.notes.js.map