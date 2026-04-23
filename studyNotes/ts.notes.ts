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
 -for property:
  function decorator  (
    target: any  **
    name: string| symbol,
  ){}
 -for accessories, methods
  function decorator  (
    target: fuction,
    name: string| symbol,
    descriptor: PropertyDescriptor
  ){}
  -for parameter:
  function decorator  (
    target: fuction,
    nameofmethod: string| symbol,
    parameterIndex: number
  ){}



                                                 revision

    1- trim()    
    2- template literals:   
    3- STATIC
    4-this
    5- getter , setter  

*/









function dec1(target: any,){

  console.log("dec1");
  console.log(target);
}

function dec2(target: any, name: string){
  console.log("dec2");

  console.log(target);
}

function dec3(target: any, name: string){
  console.log("dec3");

  console.log(target);
}
@dec1
class Person {
  @dec2
   _test: string ;
  @dec3
 _test2 = '';
   
 constructor(_test:string){
   this._test = _test
 }
 set dssa(test: string){
   this._test = test;
 }

 get dssa(){
   return this._test;
 }
//   constructor(private names: string, private ages: number) {
//   }
// static test: string = 'test';

}


class Person2 extends Person {
  constructor(name: string, age: number) {
    super(name);
  }

}

const test1 = "test1"
let test2 = {"test2": "test2"}

let tes3 = {

  "test3": "test3",
  "test4": {test4: "test4"}


}

type test =  typeof tes3["test4"];

type best = { value1: string; value2: number; value3: boolean; }
   type eest<T> = { [key in keyof T]: string }

 function decorator  (
  target: (...args: any[]) => any, 
  CNX: ClassMethodDecoratorContext) {
    console.log(target); 
    CNX.addInitializer(function(this: any){
       this[CNX.name] = this[CNX.name].bind(this);
    })
  }
