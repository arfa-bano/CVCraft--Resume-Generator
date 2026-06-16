// alert("loading");
function addNewWeField() {
// console.log("Adding new field");

let newNode = document.createElement("textarea");
newNode.classList.add("form-control");
newNode.classList.add("weField");
newNode.classList.add("mt-2");
newNode.setAttribute("rows", 3);
newNode.setAttribute("placeholder" , "Enter here");

let weOb = document.getElementById("we");
let weAddbuttonOb = document.getElementById("weAddbutton");

weOb.insertBefore(newNode, weAddbuttonOb);

}

function addNewAQField() {

let newNode = document.createElement("textarea");
newNode.classList.add("form-control");
newNode.classList.add("aqField");
newNode.classList.add("mt-2");
newNode.setAttribute("rows", 3);
newNode.setAttribute("placeholder" , "Enter here");

let aqOb = document.getElementById("aq");
let aqAddbuttonOb = document.getElementById("aqAddbutton");

aqOb.insertBefore(newNode , aqAddbuttonOb);
}

//generating cv
function generateCV() {
    //console.log("generating CV");
   
 let nameField = document.getElementById('nameField').value;
 document.getElementById("nameT1").innerText = nameField.toUpperCase();

//  let nameT1= document.getElementById("nameT1").innerText = nameField.toUpperCase();

  //direct

 document.getElementById("nameT2").innerText = nameField.toUpperCase();

  //contact
 document.getElementById("contactT").innerText = document.getElementById("contactField" ).value;
 document.getElementById("emailT").innerText = document.getElementById("emailField" ).value;

  //address
 document.getElementById("addressT").innerText = document.getElementById("addressField").value;
 //add links
let pt=document.getElementById("ptField").value;
let gt=document.getElementById("gtField").value;
let linked=document.getElementById("linkedField").value;

document.getElementById("ptT").innerText=pt;
document.getElementById("ptT").href=pt;
document.getElementById("ptT").target="_blank";

document.getElementById("gtT").innerText=gt;
document.getElementById("gtT").href=gt;
document.getElementById("gtT").target="_blank";

document.getElementById("linkedT").innerText=linked;
document.getElementById("linkedT").href=linked;
document.getElementById("linkedT").target="_blank";
  

  //objective

  document.getElementById("objectiveT").innerText = document.getElementById("objectiveField").value;

  //we 
  let wes = document.getElementsByClassName("weField");

  let str = "";

  for (let e of wes) {
    if (e.value.trim() !== "") {
     str += `<li>${e.value}</li>`;
  }
}
  document.getElementById("weT").innerHTML = str;

  //aq

  let aqs = document.getElementsByClassName("aqField");

  let str1 = "";

  for (let e of aqs) {
    if (e.value.trim() !== "") {
        str1 += `<li>${e.value}</li>`;
    }
}

  document.getElementById("aqT").innerHTML = str1;
  

  //code for setting image
  let imageInput =
document.getElementById("imgField");

if(imageInput.files.length>0){

let file=imageInput.files[0];

let reader=new FileReader();

//set image to template//

reader.onload=function(){
document.getElementById(
"imgTemplate"
).src=reader.result;
};

reader.readAsDataURL(file);

}

  document.getElementById("cv-form").style.display="none";
  document.getElementById("cv-template").style.display="block";
}

//print CV
function printCV() {
  window.print();
}