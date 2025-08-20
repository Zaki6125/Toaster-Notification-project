// function createToaster(confi){
//     return function(str){
//      let div = document.querySelector("div");
//      div.textContent = str ;
//      div.className = `${confi.theme === "dark" ? "bg-gray-800 text-black" : "bg-gray-100 text-white "} px-6 py-3 rounded shadow-lg pointer-events-none` ;
//      document.querySelector(".parent").appendChild(div);
//         if(confi.postionX !== "left" || confi.postionY !=="top")
//         {
//             document.querySelector(".parent").className +=  `${confi.postionX === "right" ? "right-5 " : "left-5"}` `${confi.postionY === "bottom" ? "bottom-5" : "top-5"}`
//         }
//      setTimeout(()=>{
//         document.querySelector(".parent").removeChild(div);
     
//      },confi.duration *1000)
//     }
// }
// let toaster = createToaster({
//     postionX : "right" ,
//     postionY : "top" ,
//     theme : "light" ,
//     duration : 3
// })
// toaster("Succsseful complete the task") ;

// setTimeout(()=>{
//     toaster("This is toaster notification");
// },2000) ;

// setTimeout(()=>{
//     toaster("This is also toaster notification");
// },1500);

function createToaster(config) {
  // Parent container select
  let parent = document.querySelector(".parent");

  // Parent positioning class
  parent.className = `parent fixed flex flex-col gap-3 p-4 
    ${config.postionX === "right" ? "right-5" : "left-5"} 
    ${config.postionY === "bottom" ? "bottom-5" : "top-5"}`;

  // Return closure
  return function (str) {
    // ✅ New div create every time
    let div = document.createElement("div");
    div.textContent = str;

    // Theme apply
    div.className = `${
      config.theme === "dark"
        ? "bg-gray-800 text-white"
        : "bg-gray-100 text-black"
    } px-6 py-3 rounded shadow-lg pointer-events-none transition-opacity duration-500`;

    // Add to parent
   document.querySelector(".parent").appendChild(div);

    // Auto remove after duration
    setTimeout(() => {
      div.style.opacity = "0"; // fade-out
      setTimeout(() => 
      document.querySelector(".parent").removeChild(div), 500);
    }, config.duration * 1000);
  };
}

let toaster = createToaster({
  postionX: "right",
  postionY: "top",
  theme: "light",
  duration: 3,
});

toaster("✅ Successful complete the task");

setTimeout(() => {
  toaster("⚠️ This is toaster notification");
}, 2000);

setTimeout(() => {
  toaster("❌ This is also toaster notification");
}, 1500);
