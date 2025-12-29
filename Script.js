//Scope - functional scope, global scope, and block scope
//function scope - function ke andar hi use ho skte hai varible
//global scope - pure code mein kahi bhi use ho skte hai varible
//block scope- {} curly braces mein hi use ho skte hai varible

//execution context 

// “Jab JavaScript code run hota hai to sabse pehle ek Execution Context create hota hai. Execution Context mainly do phases me kaam karta hai: Memory Phase aur Execution Phase. Memory Phase me JavaScript sab variables aur functions ko memory me allocate karti hai — functions ka complete definition store hota hai aur variables ke liye space allocate karke var ko undefined aur let/const ko uninitialized rakhti hai. Fir Execution Phase me code line-by-line run hota hai, values assign hoti hain, functions execute hote hain aur output generate hota hai.”

//Dyanamic scoping and Lexical scoping

//Lexical Scoping
//Lexical Scoping ka matlab hai ki ek function kin variables ko access kar sakta hai, yeh is baat par depend karta hai ki wo function code me physically kaha likha gaya hai — call kaha se ho raha hai, isse koi farq nahi padta.

//Lexical scoping means what a function can access depends entirely on where it is physically written in the code, not where it is called from.
function abcd(){
    let a=12;
    function defg(){
        console.log(a);
    }
}

//Dynamic Scoping
//Dynamic scoping ka matlab hai ki ek function ko kaunsi value milegi, yeh is baat par depend karta hai ki usse kahaan se call kiya ja raha hai. Yani scope run-time par decide hota hai, likhe jaane wali jagah par nahi.

//“Dynamic scoping means the value a function gets depends on where it is called from. In dynamic scope, the scope is decided at runtime, not by where the function is written in the code.”
/*
var a = 10;

function foo() {
  console.log(a);
}

function bar() {
  var a = 20;
  foo();
}

bar();
*/

//Closures
//Closure tab banta hai jab ek inner function apne parent function ke variables ko access kar paata hai, chahe parent function execute ho chuka ho.
  
//“A closure is created when an inner function remembers and can access variables from its outer function’s scope, even after the outer function has finished executing.”

//“Closure wo hota hai jab ek function apne saath apne outer variables ko lock karke rakh leta hai, taaki wo baad me bhi unhe use kar sake.”

//“A closure is when a function locks and stores its outer variables with itself, so it can use them later even after the outer function has finished.”
/*
function outer() {
  let a = 10;

  function inner() {
    console.log(a);
  }

  return inner;
}

const fun = outer();
fun();


function countForMe(){
    let c = 0;
    return function(){
        c++;
        console.log(c);
    };
}
let fnc  = countForMe();
fnc();
fnc();

let fnc2 = countForMe();
fnc2();
fnc2();
fnc2();
fnc2();
fnc2();
*/

//Toster

function createToaster(config){
  return function(notification){
    let div = document.createElement("div");

    div.className = `
      fixed
      ${config.positionY === "top" ? "top-10" : "bottom-10"}
      ${config.positionX === "right" ? "right-10" : "left-10"}
      ${config.theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-black"}
      px-6 py-3 rounded-lg shadow-lg
      transition-all duration-500 opacity-0 translate-y-3
    `;

    div.textContent = notification;
    document.body.appendChild(div);

    // show animation
    setTimeout(() => {
      div.classList.remove("opacity-0","translate-y-3");
    }, 50);

    setTimeout(()=>{
      document.body.removeChild(div)
    }, config.duration * 1000);
  };
}

let toaster = createToaster({
  positionX:"left",
  positionY:"top",
  theme: "dark",
  duration: 3,
});

toaster("This is a dummy notification!");

