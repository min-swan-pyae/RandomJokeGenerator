var joke=document.querySelector('#joke');
var btn=document.querySelector('#btn');
const url="https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,political,racist,sexist,explicit&type=single";

let getJoke=()=>{
   joke.classList.remove("fade");
    fetch(url)
    .then(data=>data.json())
    .then(item=> {
        joke.innerHTML=`${item.joke}`;
        joke.classList.add("fade");
        
    });
   
}
btn.addEventListener("click",getJoke);
getJoke();