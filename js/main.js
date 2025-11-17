
var inputSuiteName=document.querySelector("#siteName");
var inputSuiteUrl=document.querySelector("#siteUrl");
var clickButtonSubmit=document.querySelector(".bottom-sub");
var dNone=document.querySelector('.shasha');
var tbody=document.querySelector("tbody");
var closeWarningMessage = document.querySelector(".close");

var storNameAndUrl=[];
    if (localStorage.getItem("array")!=null) {
        storNameAndUrl = JSON.parse(localStorage.getItem("array"));
        setInputOfTable();    
    }
    

 clickButtonSubmit.addEventListener("click",function(e){
    var userAdd={
        name:inputSuiteName.value, 
        url:inputSuiteUrl.value,
    }
    
    clickButtonSubmit.innerHTML="submit";
    inputSuiteName.style.backgroundColor="white";
    inputSuiteUrl.style.backgroundColor="white";
    storNameAndUrl.push(userAdd);
    localStorage.setItem("array",JSON.stringify(storNameAndUrl));
    getShash();
    setInputOfTable();
    getDeleteInput();
    // console.log( storNameAndUrl );
 });
function getShash(){
    var rageXName =/^[a-z0-9]{3,}$/i;
    var rageXUrl =/\.[a-z0-9]{2,}/i;
    if(rageXName.test(inputSuiteName.value)==false || rageXUrl.test(inputSuiteUrl.value)==false){
        dNone.classList.remove('d-none');
        storNameAndUrl.pop();
       localStorage.setItem("array",JSON.stringify(storNameAndUrl));
    }
}

function  setInputOfTable(){
    var store ="";
    for( var i = 0  ; i < storNameAndUrl.length  ; i++ ){

       store +=`<tr>
        <td class="pt-3">${[i]}</td>
        <td class="pt-3">${storNameAndUrl[i].url}</td>
        <td> <a  target="_blank" href="${storNameAndUrl[i].url}"><button  class="btn btn-visit"><i class="fa-solid fa-eye pe-2"></i>Visit</button></a></td>
        <td><button onclick="getDeleteTable(${i})" class="btn btn-delete"><i class="fa-solid fa-trash-can pe-2"></i>Delete</button></td>
        <td><button onclick="getUpdate(${i})" class="btn btn-delete"><i class="fa-solid fa-trash-can pe-2"></i>update</button></td>
    </tr>`
    }
    tbody.innerHTML=store;
    
    // for (let i = 0; i < storNameAndUrl.length; i++) {
        
    //     const myTr = document.createElement("tr");
    //     const myIndex=  document.createElement("td");
    //     myIndex.innerHTML=[i];
    //     myTr.append(myIndex);
    //     const m=  document.createElement("td");
    //     m.innerHTML=storNameAndUrl[i].url;
    //     myTr.append(m);
    //     const my=  document.createElement("td");
    //     my.innerHTML=storNameAndUrl[i].name;
    //     myTr.append(my);
    //     tbody.append(myTr);
    // }
}

function getDeleteInput(){
    inputSuiteName.value="";
    inputSuiteUrl.value="";
}

function getDeleteTable(ind){
    storNameAndUrl.splice(ind,1);
    localStorage.setItem("array",JSON.stringify(storNameAndUrl));
    setInputOfTable();  
}
inputSuiteName.addEventListener("keyup",function(){
    var rageX =/^[a-z0-9]{3,}$/i;
    if ( rageX.test(inputSuiteName.value)){
        inputSuiteName.classList.remove("is-invalid")
        inputSuiteName.classList.add( "is-valid" )
    }else{
        inputSuiteName.classList.add( "is-invalid" )
    } 
});

inputSuiteUrl.addEventListener("keyup",function(){      
    var rageX =/\.[a-z0-9]{2,}/i;
    if ( rageX.test(inputSuiteUrl.value)){
        inputSuiteUrl.classList.remove("is-invalid")
        inputSuiteUrl.classList.add( "is-valid" )
    }else{
        inputSuiteUrl.classList.add( "is-invalid" )
    } 
});
closeWarningMessage.addEventListener('click', function(){
    dNone.classList.add('d-none');
});

function getUpdate(x){
    clickButtonSubmit.innerHTML="update";
    inputSuiteName.style.backgroundColor="rgba(255, 0, 0, 0.331)";
    inputSuiteUrl.style.backgroundColor="rgba(255, 0, 0, 0.331)";
    inputSuiteName.value = storNameAndUrl[x].name;
    inputSuiteUrl.value = storNameAndUrl[x].url;
}








