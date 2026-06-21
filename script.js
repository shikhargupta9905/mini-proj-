var isstatus=document.querySelector("h5")
var addstatus = document.querySelector("#add")
flag=0
addstatus.addEventListener("click", function(){
   if (flag==0){
     isstatus.innerHTML= "Friends"
    isstatus.style.color= "green"
        addstatus.innerHTML= "remove friend"

    flag=1
   }
   else{
    isstatus.innerHTML= "Stranger"
    addstatus.innerHTML= "add friend"
    isstatus.style.color= "red"
    flag=0
   }
})
