alert("歡迎來到.....")
const btn=document.querySelector("#btn")
const wd=document.getElementById("wd")
const bn=document.getElementById("bn")
btn.addEventListener("click",()=>{
wd.textContent="你好"
})
bn.addEventListener("click",()=>{
    bn.textContent="你太閒了"
})
var myFunction = function(){
    let answer = confirm('你是學生嗎？');
    if(answer){
      alert('學生');
    }else{
      alert('老師');
    }
  }