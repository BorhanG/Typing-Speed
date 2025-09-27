


/*var a,b,c;

a=12;
b=8;

//c=a-b;

c=a%b;

document.writeln(c);

//console.log(Name);

//document.writeln(Name);

//window.alert(Name); */

//Session 5

/* var today=new Date().getDate();
var day;

switch(today){
    case 0:
        day="Sunday";
        break;
    case 1:
        day="Monday";
        break;
    case 2:
        day="Tuesday";
        break;
    case 3:
        day="Wendsday";
        break;
    case 4:
        day="Thursday";
        break;
    case 5:
        day="Friday";
        break;
    case 6:
        day="Saturday"
        break;
    default:
        day="Your Value not found"
}

console.log("Today is: "+day);

document.writeln("Today is: "+day); */

//Session 6

//NAMED FUNCTIONS

/*function findBiggestFraction(a,b){
    a>b ? document.writeln("a: "+a) : document.writeln("b: "+b);
}

var First=3/4;

var Second=5/7;

findBiggestFraction(First,Second);

findBiggestFraction(7/16,13/25)*/

//Session 7

/*function findBiggestFraction(a,b){
    var result;
    a>b ? result=["firstFraction",a] : result=["secondFraction",b];
    return result;
}

//var newResult = findBiggestFraction(7/16,13/25);
//console.log(newResult);

var fractionResult=findBiggestFraction(7/16,13/25);

console.log("Fraction "+fractionResult[0]+" With a Value:"+fractionResult[1]+" is The Biggest.")*/


//ANONYMOUS FUNCTIONS
/*
var theBiggest=function(a,b){

    var result;
    a>b ? result=["a",a] : result=["b",b];
    return result;

}*/

//console.log(theBiggest(7/9,13/25));

//console.log(theBiggest());


//IMMEDIATLEY INVOKED FUNCTIONS

/*var theBiggest=(function(a,b){

    var result;
    a>b ? result=["a",a] : result=["b",b];
    return result;

})(7/9,13/25);

console.log(theBiggest);*/

//Session 8

/*var Variable1="Variable1"; //Global var

function myFunction(){
    var Variable2="Variable2"; //Local var

    console.log(Variable2);
}

var Result="Borhan";

var Result=213;

const Result2="Borhan";

//Result2=213;


function logscope(){
    let localVAr=2;

    if(localVAr=2){
        let localVar="Different Variable";
        console.log("Nested LocalVar "+localVar);
        
    }

    console.log("LogScope localVar :"+localVAr);
    
}

logscope();
*/

//Session 9

/*var person={
    firstName:"Borhan",
    lastName:"Golkar"
}

var person2=new Object();

person2.phoneNumber=09215327241;
person2.age=28;*/

/*var course={
    title:"JavaScript",
    teacher:"Borhan Golkar",
    level:1,
    isActive:true,
    views:0,
    updateView:function(){
        return++course.views;
    }
}

console.log(course.views);

course.updateView();

console.log(course.views);*/

//Session 10

/*function Course(title,teacher,level,isActive,views,updateView){

    this.title=title;
    this.teacher=teacher;
    this.level=level;
    this.isActive=isActive;
    this.views=views;
    this.updateView=function(){
        return ++this.views;
    }
}

var Course1=new Course("JavaScript","Mohammad Hashemi",1,true,0);
var Course2=new Course("Python","AmirHossein Amiri",2,true,110);
var Course3=new Course("Html Css","Milad Dehyami",2,true,120);

console.log(Course1);
console.log(Course2);
console.log(Course3);*/

//Session 14


/*const cars=["Benz","BMW","Peykan","Prode","Alfa Romeo"];

const car={name:"BMW X3",ProductYear:2006,color:"Blue",isABS:true}


for(key in cars){

    console.log("For in: "+key);
    
}

for(value of cars){

    console.log("For of: "+value);
    
}*/

//Session 15

/*const Cars=["Benz","BMW","Bentley","Audi","Lexus"];

var i=0;

/*while(Cars[i]){
    console.log(Cars[i]);
    i++
}

do{
    console.log(i);
    i++
}while(i>10);

for(let i=0;i<10;i++){

    if(i==5){
        continue;
    }

    console.log(i);
    
}*/

//Session 16

const element=document.getElementById("Test");

element.innerHTML="Date: "+Date();


