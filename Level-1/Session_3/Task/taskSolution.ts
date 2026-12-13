/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

function cookRice(){
   console.log("Rice starting...");
   let time = 0;
   for(let ms = 0; ms < 100000000; ++ms){
      time += ms;
   }
   console.log("Rice done!");
}

// Non-blocking version

function cookRiceAsync(){
   console.log("Rice starting...");
   setTimeout(()=>{
      console.log("Rice done!");
   }, 2000);
}

cookRice();
console.log("Am Farouk yells at the next customer");
cookRiceAsync();
console.log("Am Farouk yells at the next customer");

// cookRice() blocks because JS runs on a single thread, so the next line waits
// until the loop finishes. 3m farouk can only yell after the function ends.
// cookRiceAsync() doesn't block, setTimeout schedules the callback for later.
// All synchronous code runs first, then the event loop runs the callback,
// so 3m farouk keeps yelling immediately.

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback: (msg:string) => void){
   console.log("Calling the rice supplier...");
   setTimeout(callback, 1000, "Rice delivered!");
}

orderRice((msg) => {
   console.log(msg);
});

console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

let koshariOrder = new Promise((res, rej) => {
   setTimeout(() => {
      res("Order ready! 🍝");
   }, 2000);
});

koshariOrder.then((res)=>{
   console.log(res);
}).catch((rej)=>{
   console.log(rej);
});

let sauceOrder = new Promise((res, rej) => {
   rej("We're out of da2a!");
});

sauceOrder.then((res)=>{
   console.log(res);
}).catch((rej)=>{
   console.log(rej);
});

// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(){
   return new Promise<string>((res, rej) => {
      setTimeout(() => {
         res("Rice ready")
      }, 1000);
   });
}

function getChickpeas(rice:string){
   return new Promise<string>((res, rej) => {
      setTimeout(() => {
         res("Chickpeas ready, rice was: " + rice);
      }, 1000);
   });
}

function getSauce(chickpeas:string){
   return new Promise<string>((res, rej) => {
      setTimeout(() => {
         res("Sauce added, previous: " + chickpeas);
      }, 1000);
   });
}

getRice()
.then((rice)=> getChickpeas(rice))
.then((chickpeas)=> getSauce(chickpeas))
.then((order)=> {console.log(order)})
.catch((e)=> {console.log(e);});

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(){
   try {
      let rice = await getRice();
      let chickpeas = await getChickpeas(rice);
      let order = await getSauce(chickpeas);
      console.log(order);
   }
   catch (e) {
      console.log(e);
   }
}

makeKoshari();