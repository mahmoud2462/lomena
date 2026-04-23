let header = document.createElement("div");
header.className = "header"; 
header.style.cssText = 'display:flex; justify-content:space-between; align-items:center;margin-top:10px; '
let logo = document.createElement("i");
let logotext = document.createTextNode("Rocket");
logo.className = "fas fa-rocket";
logo.style.cssText = 'font-size:24px; color:#ff5722; margin-left:10px;'

// navbar 
let nav = document.createElement("nav");
nav.style.cssText = 'margin-right:10px; flex-basis:70%; '
// navbar elements

let ul = document.createElement("ul");
ul.style.cssText = 'display:flex; flex-direction:row; list-style:none; margin:0; padding:0; justify-content:flex-end; gap:20px;'

let box1 = document.createElement("li");
let box1attr = document.createAttribute("nigablue");
  box1.innerHTML = "<a class='box active' href='#'>Home</a>";
 
let box2 = document.createElement("li");
   box2.innerHTML = "<a class='box' href='#'>About</a>";

let box3 = document.createElement("li");
   box3.innerHTML = "<a class='box' href='#'>Test</a>";

let box4 = document.createElement("li");
  box4.innerHTML = "<a class='box' href='#'>Bio</a>";


// header append
document.body.appendChild(header);
header.appendChild(logo);
logo.appendChild(logotext);
header.appendChild(nav);
nav.appendChild(ul);
ul.appendChild(box1);
ul.appendChild(box2);
ul.appendChild(box3);
ul.appendChild(box4);



// boxs styles
let boxs = document.getElementsByTagName("a");
for (let i = 0; i < boxs.length; i++) {
  boxs[i].style.cssText = 'text-decoration:none; color:#333; font-size:18px; padding:8px 12px; border-radius:4px;'
}

// products section
let section = document.createElement("div");
 document.body.appendChild(section);
section.style.cssText = 'display: grid; grid-template-columns:repeat(3, 1fr); gap:15px; padding:10px; box-sizing:border-box;background-color:#f5f5f5; margin-top:20px;'

for(let i = 1 ; i < 10 ; i++ ){
  let product = document.createElement("div");
 section.appendChild(product);
  product.className = "product";
  product.style.cssText = 'background-color:white; padding:5px; text-align:center; border-radius:8px; box-shadow:0 2px 4px rgba(0,0,0,0.1);';
 product.innerHTML = `<p style="font-size:30px; font-weight:bold;"> ${i} <br> <span class="product-name">Product </span></p>`

}

document.querySelectorAll(".product-name").forEach((el) => {
  el.style.cssText = 'font-weight:bold; color:#ff5722; margin-bottom:1px;position:relative; font-size:15px;';
});
   







console.log(Array.isArray(boxs));
console.log(boxs);


  


  // setTimeout(function(username){
  //  alert(`Hello ${username}`);
  // }, 2000, "nigablue"); 

  let test = document.createElement('button');
  test.innerText = "click me";
  document.body.appendChild(test);
test.onclick =  () => {clearTimeout(1)};
;
let ssdChildren = document.getElementsByClassName("ssd")[0].children;
console.log(ssdChildren);
for(i=0;i<ssdChildren.length;i++){
ssdChildren[i].style.cssText += 'width:50px; height:50px; border-radius:5px; opacity:0.6; cursor:pointer; transition:all 0.3s ease;';
}
let ssdChildrenArray = Array.from(ssdChildren);

ssdChildrenArray.forEach (function(ele){

    ele.addEventListener("click", function(e){
      console.log(e.currentTarget.dataset.dc);
       ssdChildrenArray.forEach(function(el){
        el.classList.remove("active");
       el.style.setProperty('opacity','0.6');
       })
        this.classList.add("active");
        document.getElementsByClassName('active')[0].style.cssText += 'opacity:1;';
        document.body.children[8].style.backgroundColor = this.style.backgroundColor;
        document.body.children[8].style.opacity = this.style.opacity;
        localStorage.setItem("bgcolor", this.style.backgroundColor);
        localStorage.setItem("bgopacity", this.style.opacity);
    });
}); 
console.log(  document.querySelector(`[data-dc="rgb(165, 42, 42)"]`));
 window.localStorage.setItem("bgopacity", 'red');
 