// function sum(a,b){
//     console.log(a+b);
// }

// function calculator(a,b,sumcallback){
//     sumcallback(a,b)
// }

// calculator(2,3,sumh)

// const hello=()=>{
//     console.log("hello")
// }

// setTimeout(hello,3000)

// function getData(dataid){
//     setTimeout(()=>{
//         console.log("data",dataid)
//     },2000);
// }

// getData(1)
// getData(5)
// getData(4)


// ************promise********

// let promise=new Promise((resolve,reject)=>{
//     console.log("i am a promise");
//     // resolve(123);
//     reject("some error occured")
// })


// working of promise.....

// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             // console.log("data",dataId);
//             // resolve("success")
//             reject("error")
//             if (getNextData){
//                 getNextData();
//             }
//         },5000)
//     })
// }


// use of promise............

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("i am a promise");
//         reject("some network error occured");
//         // resolve("success")
//     })
// }

// let promise=getPromise();
// promise.then(()=>{
//     console.log("promise fulfilled")
// })

// promise.catch((err)=>{
//     console.log("rejected",err)
// })


// ************promise chaining********************
function asyncfunc(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data1");
            resolve("success")
        },4000);
    });
}

function asyncfunc2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data2");
            resolve("success")
        },4000);
    });
}


console.log("fetching data1.......")
let p1=asyncfunc();
p1.then((res)=>{
    console.log(res);
})

console.log("fetching data2.......")
let p2=asyncfunc2();
p2.then((res)=>{
    console.log(res);
})















