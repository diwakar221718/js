

// ********object**************
// direct way of creating object
// const student={
//     fullname:"dimpal",
//     marks:90,
//     printmarks:function(){
//         console.log("marks=",this.marks) //this is keyword
//     },
// }


// const employee={
//     calcTax() {
//         console.log("tax rate is 10%");
//     }
// }

// const karanArjun={
//     salary:50000,
//     calcTax(){
//         console.log("tax rate is 20%")
//     }
// }

// karanArjun.__proto__=employee


// *************classes in js*************

// class ToyotaCar{
//     constructor(brand){
//         this.brand=brand;
//         console.log("creating new class") //invoked automaticall
//     }
//         start() {
//             console.log("start");
//         }
        
//         stop(){
//             console.log("stop")
//         }
//         // setbrand(brand){
//         //     this.brandname=brand;
//         // }
//     }
    
// let fortuner= new ToyotaCar("fortuner");
// let lexus=new ToyotaCar(); //if argument not passed it not give error


// **********inheritance in js***************
// class parents{
//     hello(){
//         console.log("hello!")
//     }
// }

// class child extends parents{
//     work(){
//         super.hello()
//         console.log("doing works")
//     }
// }
// let obj=new child()

// class person{
//     constructor(name){
//         console.log("inside parents constructor")
//         this.species="homo sapiens"
//         this.name=name
//     }
//     eat(){
//         console.log("eat")
    // }

//     sleep(){
//         console.log("sleep")
//     }
//     work(){
//         console.log("inside parent work")
//         console.log("do nothing")
//     }

// }

// class Engineer extends person{
//     constructor(branch,name){
//         console.log("inside child constructor")
//         super(name);        //to invoke parent class constructor
//         this.branch=branch
//         console.log("exit child constuctor")
//     }
//     work(){
//         console.log("inside child work")
//         super.work() //access work function of parent class
//         console.log("solve problems,build something")
//     }
// }


// let newObj=new Engineer("che engineer","dimpal yadav");


//***********practice question******/

let DATA="secret information"
class User{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }

    viewData(){
        console.log("data=",DATA);
    }
}

class Admin extends User{
    editData(){
        DATA="some new value"
    }
}

let student1=new User("dimpal","xyz@123.com");
let student2=new User("diwakar","abc@345.com");
let student3=new User("rahul","asd@145.com");

let teacher1=new User("dean","qwe@123.com");


let admin1=new Admin("admin","axz@123.com")