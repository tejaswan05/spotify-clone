async function getsong() {
  let a = await fetch("http://127.0.0.1:3000/projects/spotify/songs/")
  let response = await a.text()
  
  let div=document.createElement("div")
div.innerHTML= response



 let as=div.getElementsByTagName("a")
 let song=[]
 let name=[]
 for(let i=0;i<as.length;i++){
    let element=as[i]
    if(element.href.endsWith("mp3")){
        song.push(element.href)
        name.push(element.innerText.split("(")[0])
        
}
 }
  
 return song;
}



async function getsongname() {
  let a = await fetch("http://127.0.0.1:3000/projects/spotify/songs/")
  let response = await a.text()
  
  let div=document.createElement("div")
div.innerHTML= response



 let as=div.getElementsByTagName("a")
 let song=[]
 let name=[]
 for(let i=0;i<as.length;i++){
    let element=as[i]
    if(element.href.endsWith("mp3")){
        song.push(element.href)
        name.push(element.innerText.split("(")[0])
    
}
 }
 
 return name;
}
async function getsongimage() {
  let a = await fetch("http://127.0.0.1:3000/projects/spotify/images/")
  let response = await a.text()
  
  let div=document.createElement("div")
div.innerHTML= response



 let as=div.getElementsByTagName("a")
 let image=[]
 let name=[]
 for(let i=0;i<as.length;i++){
    let element=as[i]
    if(element.href.endsWith("jpeg")){
        image.push(element.href)
        name.push(element.innerText.split("(")[0])
    
}
 }
 
 return image;
}



async function songsnum(){
    let song=await getsong()
    return song.length
    
    
}
async function songs(a) {
    let song=await getsong()
    return song[a]
    
}
async function songsname(a) {
    let name =await getsongname()
   
    return name[a]
    
}
async function songsimage(a) {
    let image =await getsongimage()
   
    return image[a]
    
}


async function box(a){
let b= document.createElement("span")
b.className=`songbox songbox${a} `

   b.innerHTML=`
      <div class="playicon">
                        <svg data-encore-id="icon" class="playicon1" role="img" aria-hidden="true" viewBox="0 0 24 24"
                            fill="black"
                            style="width:38px; height:38px; background:#1ED760; border-radius:50%; display:flex; justify-content:center; align-items:center; ">
                            <path
                                d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606">
                            </path>
                        </svg>
                    </div>
                    
                    <div class="trendbox">
                        <div class="songimg songimg${a}">boxx</div>

                    </div>


                    <div class="trendname trendname${a}">
                        
                    </div>

                `
await document.querySelector(".trendsong").append(b)
document.querySelector(`.trendname${a}`).innerHTML=await songsname(a)
document.querySelector(`.songimg${a}`).innerHTML=`<img src= "${await songsimage(a)} " class="poster" style="width:184px;height:184px;">`

document.querySelector(`.songbox${a}`).addEventListener("click", async() => {
    
    let audio = new Audio(await songs(a));
    audio.play();
});

    
}
async function boxes(){
    let total = await songsnum()
for(let i =0;i< total;i++){
     await box(i)
     
}

}
   async function main(){
   await boxes()  
}
main()





    


