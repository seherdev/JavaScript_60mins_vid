alert("hello again")

console.log("console.log usage")
console.log(10+10)
//this console log, error kısmında da yardım etcek bize
//resultu görmek için de incele yaparak console u seçerek yapabilirsin

//GENEL KURALLAR JAVASCRIPT
/*  --->naming rules: -start with letter or $ or _ , no space, no keywoard alone
----->primitive data types:String, number, boolean, undefined, null.
----->reference: object, array
*/

//FUNC KOLAYLIĞI ÖRNEK
function sayHello(name){
  //--------------parameter bu ("name")
  console.log("hello dear" + name);
}

sayHello("Tomie");
//-------argument bu
//birkaç kez çağırıp farklı isim 
sayHello("chris")
sayHello("alice")

//BAŞKA FUNC
function addNumbers(num1, num2){
  console.log(num1 + num2);
}
