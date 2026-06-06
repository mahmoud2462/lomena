/*       
                                          LEC 1 instal angular
                                    ------------------------------
 npm install -g @angular/cli
 ng new project-name
 npm start  to run the project
 ng g c place  to create a component
 
                                    -----------------------------------
                                            // LEC 2 Components
                                            --------------------
                               
# we can add a outer wraper to the component to add common things to all components.

<app-header> the content</app-header>    
and in the wrapper component:
div class="wrapper">
<ng-content/>
</div>

                                   -----------------------------------
                                            // LEC 6 
                                            --------------------
#selectors: (like css selectors) we can select mu:
1- element selector:  selector:"app-header" or selector:"[button]"
2- class selector:    selector:""
3- attribute selector:  selector:[]

#<ng-content/>: 
 -used to add content that is between the opening and closing tags of the component
  in spesific place like:  <app-header><ng-content/></app-header>
 -to put content in 2 different places we use:
  1- select atribute:
    <app-header><ng-content select="h1"></ng-content></app-header>
    *all the content will be added to the first ng content*
  2- select class:
   <ng-content select=".wrapper"></ng-content>
  3- select ngprojectas: 
 -in latest version of angular we can make afallback content by rapping it inside ngcontent:
  <ng-content select="h1"> fallback content </ng-content>    
 -ng-content* what it take place for * isnt afected by css so we can use: 
  1-encapsulation: ViewEncapsulation.None *to disable encapsulation*  
  2-use :host in css to style the content of the parent component.
   *parent of the component is the one which rappe the component after render*
   *we can use @hostbinding to do the same thing*
   *we can use host to set an event listener to the parent component*
   *we can use @hostlistener to do the same thing*
  emample:
    @component({
      host: {
         class: 'wrapper',
        '(click)': 'onClick()'
      }
    })
 #to get access to the host element we can use:
  el = inject(ElementRef);
#to add class dynamically to element we use:
 -<div [class.wrapper] = "value == true"></div>
 or
 -<div [class] = "{
    wrapper: value == true,
    anotherClass: value == false
    }"></div>
 -we can style using the same way 
  [style]= "{'background-color': value == true ? 'red' : 'green'}
 *in js and ts we cant use - or space in class name so we use camelCase or use it in "" *

#to use template reference variable in component use:
   1- pass it as an input to the component:
   2- use @viewChild() to get the element: we use ngAfterViewInit to get the element
   3- use @viewChildren() to get all the elements:
   4- use @contentChild() to get the content of the component(projected content): ngAfterContentInit to get the element
   5- use @contentChildren() to get all the content of the component(projected content):


# to perform certain action when signal value changes we use:
  -costractor(){
  effect(() => {
    console.log(this.name);
  }) 
   ai  this.name$.subscribe((value) => console.log(value));
  }





                        -------------------------------------------------------------
                                               LEC 8 pipes
                                  ------------------------------------------
   syntax: | pipeName: args                               
# pipes:
1- built in pipes:                               
  1- date pipe:
  2- decimal pipe:
    - number: min_number.min_fraction-max_fraction
  2- currency pipe:
  3- json pipe:
  4- lowercase pipe:
  5- uppercase pipe:
  6- slice pipe:
  7- async pipe:

2- custom pipes:
  1- create pipe:
    @Pipe({
      name: 'customPipe',
      standalone: true,
      pure: false *used to disable caching to make pipe run every time*
                  *in default pipe caching and dont run till the refrance of the value changes*
    })
    export class CustomPipe implements PipeTransform {
      transform(value: any, ...args: any[]): any {
        return value;
      }
    }
  2- use pipe in template: {{value | customPipe}}

*to see example of pipe to change cel to fah we go to lec 7*
                        -------------------------------------------------------------
                                    LEC 11 WORKING WITH RXJS (OBSERVABLES)
                                  ------------------------------------------


1- how to use rxjs.

import { Observable, of } from 'rxjs';
interval(1000).subscribe((value) => console.log(value));

 * interval is built in observable that generates a sequence of numbers every 1 second
 * subscribe is a method that takes a callback function that will be called when the observable emits a value.
   it can accept:
     1- error handler   (executed when the observable throws an error)
     2- complete handler  (executed when the observable completes)
     3- next handler      (executed when the observable emits a value)

 *pipe() can be called on one or more functions, each of which can take one argument ("UnaryFunction") and uses it to return a value.

2- how to convert sigal to observable and observable to signal.
  name$ = toObservable(this.name);
  name  = toSignal(name$, { initialValue: 'John' }); self cleaning and to disable this use manualCleanig: true


3- how to create custom observable.
  name$ = new Observable((observer) => {
   observer.next('John');   determine the next value is emitted
   observer.error('Jane');
   observer.complete(value);
  })



   of(1, 2, 3, 4, 5).subscribe((value) => console.log(value));

                 ---------------------------------------------------------------------------
                              LEC 12 SENDING HTTP REQUESTS AND HANDLING ITS RESPONSE
                            ----------------------------------------------------------
 to contact with backend.

     #first in app.module.                       
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    PlacesComponent,
    // ... etc
  ],
  imports: [BrowserModule, FormsModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {

     #second iin standalone component.                       

  1-import(HttpClient) from '@angular/common/http';
  2- inject(HttpClient) in component and provide it in component.or///  and provide it in root module.

THEN: 
 
we use get to get('') data, get accept 2 parameters:
  1- url
  2- options (optional) 1- observe: response (to get the full data) if not set default is "body"
example:
  NgOnInit(): void {
   this.http.get<{places:Place[]}>('http://localhost:3000/api/places',{observe: 'response'*retur all respose* or "events" *return events and rsponse* }).subscribe((data) => {
   cosle.log(data.places); or console.log(data.body.places);
   });
   }

#to set a place holder till the request is completed: 
  - set a signal with false value and set it to true in the start of ngOnInit, then use complete to set it to false again
#to set a fallback to handle errors:
 1- use error in subscribe.
  or
 1- use pipe(catchError()=>{
  return throwError(() => {new Error('Network error. Please try again later.');}).
  then use error handler in subscribe with error.massage.

#methods to update data in backend and use it in frontend without reloading the page:
 1-optimistic update:
   -update the array before sending the request.
   -set error that return the array to the original array in case of error.
   -use array.some(()=> ) to make sure there is no duplication.
  

#using interseptors to handle errors and add loading spinner to the page.(look at photos)




                 ------------------------------------------------------------------------------------------
                     LEC 13. Handling User Input & Working with Forms (Template-driven & Reactive)
                     ----------------------------------------------------------------------------
there is two ways to handle user input:
1- template-driven.
2- reactive.

                           1- TEMPLATE-DRIVEN: use template to handle user input.


 # we use two way binding:
     <input type="text" [(ngModel)]="text" />

 # we can also  use ngModel to bind the value and we shoud set a name for the input.
   example:
     <input type="text"  name="text" ngModel />

   then use temple variable to bind the value and use ngform to validate the form:
     <form #form = "ngForm" />
     then put the valse using ngsubmit:
     <form #form = "ngForm" (ngsubmit)="onSubmit(form)" /> 
   then use form.form.value to get the value of the form.
 
$ notes: -to use ngform, ngmodel and ngsubmit in template you should import formsModule from '@angular/forms'.
         -to use ngform in component you should import NgForm from '@angular/forms'

 # to validate the form:
   use directives like required and pattern and email and minlegth in the tag.
   use template variable to bind the value and use ngform to validate the form.
   example: 
  in ts file:
   invalidemail = computed(() => {
    const email = this.formd()?.form.get('email');
    return email?.invalid && email?.touched && email?.dirty;
  })
   in template:
     <form #form = "ngForm" (ngsubmit)="onSubmit(form)">
       <input type="email" name="email" ngModel required email #email="ngModel" />
     </form>
    @if(email.invalid && email.touched && email.dirty)
     <p class="error">Email is required.</p>

$ notes: when using ngmodel anglular gives the input some classes based on the conditions:
          1- ng-valid
          2- ng-invalid
          3- ng-pristine
          4- ng-dirty
          5- ng-touched
          6- ng-untouched
         use this classes to style the form and show errors and check the validation.
 # to reset the form:
    form.reset();
    we also can mark the form as pristine or dirty or untouched or touched:
    form.markAsPristine();
 # to save the user email if reload the page:
    example:

      formd = viewChild<NgForm>('formr'); ;
      }
      constructor() {
        afterNextRender(() => {
            const email = window.localStorage.getItem('email');
        if (email) {
          const value = JSON.parse(email);
            setTimeout(() => {     *we use settimeout to give the form time to render*
              
             this.formd()?.form.setValue({
              email: value,
              password: ''
              });
            or
            this.formd()?.form.controls['email'].setValue(value);
             },1);
      }
        const value = this.formd()?.form.valueChanges.pipe(debounceTime(1000) *to save if only the user stop typing for 1 sec* ).subscribe({
          next: (value) => {
            console.log(value);
            window.localStorage.setItem('email', JSON.stringify(value.email));
          }
        });
        this.destroyRef.onDestroy(() => {
          value.unsubscribe();
        });
        });
      }



  
                                                2- REACTIVE FORMS METHOD.

  #how to use reactive forms:
    import { FormGroup, FormControl, Validators, reactiveFormsModule } from '@angular/forms';
    example:
    in ts file:
      form = new FormGroup({
        email: new FormControl('', {
          validators: [Validators.required, Validators.email]}),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
      });
      
      invalidemail = computed(() => {
       return form.controls.email.invalid && Form.controls.email.touched && Form.controls.email.dirty;
      })



    in template:

      <form [formGroup]="form">
        <input type="email" formControlName="email" />
        <input type="password" formControlName="password" />
      </form>
      or
      <form >
        <input type="email" name="email" [formControl]="form.controls.email" />
        <input type="password" name="password" formControlName="password" />
      </form>
     @if(invalidemail){
      <p class="error">Email is required.</p>
     }

  #validation:
    in ts file: 
    import { FormGroup, FormControl, Validators, reactiveFormsModule } from '@angular/forms';4
    this.form.controls.email.addvalidators([Validators.required, Validators.email]);  *advanced validation*

  #to create a custom validator or a custom async validator:

    import {AbstractControl, of} from '@angular/forms';

      function inem(email:AbstractControl){
      if (email.value.includes('@') && email.value == 'admin') {
        return null;
      }
      return {invalidemail: true};
      }
    function pass(pass:AbstractControl){
      if (pass.value.includes('@') && pass.value == 'admin') {
        return of(null);
      }
      return of({invalidemail: true});
      }
    

 $note: -this function is written before compnent.
        -to use async validator you should import 'of' from 'rxjs'
        -async validators should return observable.

        -in nested form group we use "get".

        example: *example of validate equalization to input value*,*parameterd custom validator* (to check if the password is equal to the confirm password):
        function pass(cn1: string , cn2: string){
          return(cotrol:AbstractControl) => {
           const val1 = control.get("cn1")?.value;
           const  val2 = control.get("cn2")?.value;
           
            if (val1 === val2) {
              return of(null);
            }
            return of({invalidpassward: true});
            }
        }
         



      email: new FormControl('', {
          validators: [Validators.required, Validators.email, inem],
            asyncValidators: [pass]
      }),
        
  #to save the user email if reload the page:      
    
    ngOnInit() {
      const emaill = window.localStorage.getItem('email');
      if (emaill) {
        const value = JSON.parse(emaill);
      
         this.form.controls.email.setValue(value.email);
         orö
         this.form.patchValue({     *patchvalue can set any number of controls*
         email: value.email 
         });

      }
   
    const value = this.form.valueChanges.pipe(debounceTime(1000)).subscribe({
      next: (value) => {
      
        window.localStorage.setItem('email', JSON.stringify({email: value.email}));
      }
    });
    };
  #for using nested formGroup:

    example:
    in ts file:
    
      form = new FormGroup({
       password: new FormGroup({
         password: new FormControl('', [Validators.required, Validators.minLength(6)]),
         confirm_password: new FormControl('', [Validators.required, Validators.minLength(6)])
       })
        email: new FormControl(''),
      })

    in template:
      <div [formGroup]="form">
        <input type="email" formControlName="email" />
        <div formGroupName="password">
          <input type="password" formControlName="password" />
          <input type="password" formControlName="confirm_password" />
        </div>
      </div>

  # for using formArray:
   form = new FormGroup({
        emails: new FormArray([
          new FormControl(false),
          new FormControl(false)
        ])

  



                 -------------------------------------------------------------------------------
                       LEC 14. Routing & Building Multi-page Single Page Applications
                     ------------------------------------------------------------------------

   -routing is adding something in somewhere in the page when adding a something in the url of the page.
   -we use router by providing it in boot strap function in main.ts file:

    import { provideRouter } from '@angular/router';

    bootstrapApplication(AppComponent,
    {providers:
    [provideRouter(router)
    ] 
    }
    ).catch((err) => console.error(err));
  
  - form more cleaner way we create the array of objects in separate file:
    export let routes: Routes = [{
    path: ""   *your domain/* (no need to write the domain name cause it is written in default),
    component: ... ;
    }]  
  - we can also separate the providers array:
   export appcofig: ApplicationConfig = {
   providers:[provideRouter([router])] 
   })
 
  # to determine the router place in page we use routerOutlet tag.

   <router-outlet></router-outlet>

  # to change the url name we use : (we dont use href because we dont want to reload the page)
   <a [routerLink]="tasks">

  # to change the class of the link that we use:
   <a [routerLink]="tasks" routerLinkActive="selected">

  # to change the url name by dynamic way we use :
   -in main.ts:
     import { withComponentInputBinding } from '@angular/router';
     bootstrapApplication(AppComponent,
    {providers:
    [provideRouter(router,
    withComponentInputBinding()
    )]
    }
   -in routes.ts:
     export const routes : Routes =  [{
       path : 'user/:user', * : is important*
       component: UserTasksComponent
     }]
   -in template of the link:
   <a [routerLink]="['/tasks', task().id]">
   
  # we can use the dynamic url as an input parameter in the selected component use withComponentInputBinding:
  # to use the dynamic url in the children of component:
   -in main.ts:
     Import withComponentInputBinding() from '@angular/router';
     Import withRouterConfig() from '@angular/router';
     put it in provideRouter like 
     provideRouter(
     router,
     withComponentInputBinding(),
     withRouterConfig({paramsInheritanceStrategy : 'always'})): *to make the dynamic url usable in the children of component*
   -in the component:
    user *must be same like the dynamic url* = input.required<string>()
   
  -another way to get the dynamic url is to use activatedRoute:
    import { ActivatedRoute } from '@angular/router';
    usernname: string = '';
    constructor(private route: ActivatedRoute) {}
    ngOnInit() {  
    const subscibtion = this.route.paramMap.subscribe({next:(params) => {
    this.usernname = this.UsersService.users.find((user) => user.id === params.get('user'))?.name || ''; 
    }})
    }
      this.destroyRef.onDestroy(() => subscibtion.unsubscribe());

  -third way to get the dynamic url is to use activatedRoute.snapshot and it is better than the second way because it  is not subscribe and it is faster but it is not reactive and it will not update the value if the url changes:
    import { ActivatedRoute } from '@angular/router';
    constructor(private route: ActivatedRoute) {}
      this.usernname = this.UsersService.users.find((user) => user.id === this.activatedRoute.snapshot.paramMap.get('user'))?.name || ''; 
      }

  -forth way to get the dynamic url is to use activatedRoute.snapshot and resolve and it is more leaner:
   -in routes.ts:
    export const routes : Routes =  [{
    path : 'user/:user',
    component: UserTasksComponent,
    resolve: {
      user: UserResolverService
    }
  }]
  -in ts file:
  import { ActivatedRoute } from '@angular/router';
  export const UserResolver: ResolveFn<string> = (
   activateRoute: ActivatedRouteSnapshot,
   routerState: RouterStateSnapshot) => {
    const userService = inject(UsersService);
    const user = userService.users.find((user) => user.id ===  activateRoute.paramMap.get('user'))?.name || '';
     return user;
  }
$note: to set dynamic title we use title service in route like resolve and use it in ts file:
  export const userTitle: ResolveFn<string> = (
    routes, state) => {
     return UserResolverService(routes, state); *we use resolve function to simpify the code*
    }

  -in the component:
  user = input.required<User>()
 or 
 ngOnInit(): void {
   this.user = this.activatedRoute.data.subscribe({next:(data) => { *data holds resolve  and data*
      this.user = data['user'];
    }
 }

$notes: - resolve function will resolve when ever route parameter change and it will not resolve when other parameter change(like query params) so we use rungaurdsandresolvers: 'always' or "paramsorquaryparamschange" to resolve the data when the url change. 
  


  # nested routes:

  -nested routes are used to show children component in parent component when use specific url.
  -use children in the route object.
  -children path inherit the parent path.
  -to use nested routes we use  array in the route object.
  -we also use routerOutlet to determine the place of the nested component in html page of the parent component.
  -we use redirectTo *to redirect to another url*.
  -pathMatch can be "full" *the whole url must match the path* or "prefix" *the start of url must match the path*.
  -using path: '**' to show a component when the url is not found. 
  -example:
    export const routes : Routes =  [{
    path : 'user/:user',
    component: UserTasksComponent,
    children: [
      {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full'
      },
      {
        path: 'tasks',
        component: TaskComponent
      },
      {
        path: 'tasks/new',
        component: NewTaskComponent
      }
       ]
      },
    {
    path: '**',
    component:  NoTaskComponent
    }
  ];

# when using nested routes we can use the parent url in the child component by using relative link:
   <a [routerLink]="['tasks']">  *without / because it is relative link*

# to redirect to another page from ts file (like routerlink in template) we cant use relative link*:
  import { Router } from '@angular/router';
  this.router.navigate(['/tasks'],{replaceUrl: true}); *replaceUrl to replace the current url in the history*  
  
# using query parameters: *use to add or get data from the url(after "?" in the url)*
  import { Routerlink } from '@angular/router';
  import { withcomponentinputbinding } from '@angular/router';  *in main.ts*
  -in template:
    <a routerLink="./" [queryParams]="{ order: order() === 'asc' ? 'desc' : 'asc'}">   *must use routerlink*
     Sort {{order() == 'asc'? ' Descending' : ' Ascending'}}
    </a>  
  -in ts file:
   order = input<asc|desc| undefined>(); **must be same like the query parameter name**

   *from ai*
   constructor() {
    this.router.navigate([], {queryParams: {order: 'asc'}, queryParamsHandling: 'merge'}); *to merge the new query parameters with the old ones* 
   }
  
 -another way to get the query parameters is to use activatedRoute:
    import { ActivatedRoute } from '@angular/router';
    ActivatedRoute = inject(ActivatedRoute);
    order: asc|desc| undefined; 
   ngOnInit(): void {
   subscibtion = this.activatedRoute.queryParams.subscribe({next:(params) => {
      this.order = params['order'];
    }})
      this.destroyRef.onDestroy(() => subscibtion.unsubscribe());   *to prevent memory leak*
   }


 # guards:
  -guards are used to protect the route from unauthorized access.
  -also used in 
  -there are 5 types of guards:
    1-canActivate: used to protect the route from unauthorized access.
    2-canActivateChild: used to protect the child route from unauthorized access.  
    3-canDeactivate: used to protect the route from unauthorized access.
   example:
    export const NameGuard: CanDeactivateFn<NewTaskComponent> = (
    component
      ) => {
        if(component.submitted()){ 
          return true;
        }
      if (component.enteredTitle()||component.enteredDate()||component.enteredSummary()) {   
       return  window.confirm('Discard changes?');
      } 
        return true;
    
      }

    4-canLoad: used to protect the route from unauthorized access.
    5-canMatch: used to protect the route from unauthorized access.
    example:
    const dummycanmatch: CanMatchFn = (route, segments) => {
      const router = inject(Router);
      if (Math.random() > 0.5) {
        return true;
      }
     return new RedirectCommand (router.parseUrl('/dicger'))
       
    }
     
  #note: 
   - to make the resolve function rexcuted then the url reloded (same url):
   1- set runGuardsAndResolvers: 'always' in the route.
   2- use router.navigate with the same url and set 
    -onSameUrlNavigation: 'reload'  
    -relativeTo: 'this.activatedRoute'
    -queryParamsHandling: 'preserve' or 'merge' to preserve the query parameters.
    


 
                  ---------------------------------------------------------------------- 
                                   LEC 15. Code Splitting & Deferrable Views
                           ------------------------------------------------------











  # If you want to run some code whenever the input value changes, you can also define an extra setter function that contains the to-be-executed code. Like this:
    @Input()
    set userId(uid: string) {
      console.log(uid);
    }








  # to navigate to another page:
    this.router.navigate([route]);
 


     





























 # to disable the form:
   <form #form = "ngForm" (ngsubmit)="onSubmit(form)" [disabled]="form.form.invalid">
     <input type="email" name="email" ngModel required email #email="ngModel" />
   </form>  












 

























*/
