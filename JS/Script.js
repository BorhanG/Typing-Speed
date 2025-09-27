/*const Names=["Mohammad","Ali","Milad","Sara","Zahra"]

function CreateLiElement(){

    for (const items of Names) {
        
    

    var node=document.createElement("li");

    var textnode=document.createTextNode(items)

    node.appendChild(textnode);

    document.getElementById("myList").appendChild(node)
}
}

CreateLiElement();*/

/*const DIV=document.getElementById("Demo");

DIV.onmouseover=function(){
    document.getElementById("Demo").style.backgroundColor="red";
}

DIV.onmouseleave=function(){
    document.getElementById("Demo").style.backgroundColor="blue";
}*/


/*const ELEMENT=document.getElementById("myBtn");

// ELEMENT.addEventListener('click',function(){
//         document.getElementById("test").innerHTML=Date();
// });

//  function displayDate(){
//      document.getElementById("test").innerHTML=Date();
//  }

let p1=7;
let p2=4;

ELEMENT.addEventListener('click',function(){
    myFunction(p1,p2);
});

// ELEMENT.addEventListener('click',otherFunction);

function myFunction(a,b){
    document.getElementById("test").innerHTML=a*b;
}

// function otherFunction(){
//     alert("Other function happend");
// }*/

const pEl=document.getElementById("myP1");

const Div1 = document.getElementById("myDiv");

const Button1=document.getElementById("BBB");

Button1.addEventListener('click',RemoveDiv);

function RemoveDiv(){
    Div1.removeEventListener('mousemove',RandomNumber);
}

// Div1.addEventListener('click',function(){
//     alert("You Clicked on Div");
// },true)

// pEl.addEventListener('click',function(){
//     alert("You Clicked on P");
// },true)

Div1.addEventListener('mousemove',RandomNumber);

function RandomNumber(){
    document.getElementById("test").innerHTML=Math.random();
}