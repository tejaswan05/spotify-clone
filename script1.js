 function random(){
    return Math.ceil(Math.random()*7)*1000;
 }
 
function blinkDots(element) {
    let dots = "";

    let id = setInterval(() => {
        if (dots.length === 3) {
            dots = "";
        } else {
            dots += ".";
        }

        element.innerHTML = element.dataset.text + dots;
    }, 500);

    return id;
}

 async function hack(){

    let prom1 =  new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("green");
        },1000);
 })
  prom1.then((green)=>{
     document.querySelector(".container").style.backgroundColor=green;
})
 let prom2 = await new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("initializing hacking");
        },random());
 });
 let c = document.createElement("div")
    c.className="text"
    c.dataset.text=prom2
    c.innerHTML=prom2
    document.querySelector(".container").appendChild(c);
    let blink = blinkDots(c);
    
  let prom3 = await new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("reading your files");
        },random());
 })
 let d = document.createElement("div")
    d.className="text"
    d.dataset.text=prom3
    d.innerHTML=prom3
    document.querySelector(".container").appendChild(d);
     let blink2 = blinkDots(d);
 let prom4 = await new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("sending your data to the dark web");
        },random());
 })
 let e = document.createElement("div")
    e.className="text"
    e.dataset.text=prom4
    e.innerHTML=prom4
    document.querySelector(".container").appendChild(e);
     let blink3 = blinkDots(e);


 

    




 }
 hack();