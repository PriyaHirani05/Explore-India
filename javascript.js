document.addEventListener("DOMContentLoaded", function () {
    var modal = document.getElementById("destinationsModal");
    var btn = document.getElementById("destinationsBtn");
    var closeBtn = document.querySelector(".close-btn");

    btn.addEventListener("click", function (event) {
        event.preventDefault();
        modal.style.display = "flex";
    });

    closeBtn.addEventListener("click", function () {
        modal.style.display = "none";
    });
});

function validateform(){

    var Pattern1=/^[a-zA-Z]+$/
    var Pattern2=/^[a-zA-Z0-9.!#$%&'+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)$/ 
    var pattren3=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  
    let First_name=document.forms["signupform"]["firstname"].value;
    let last_name=document.forms["signupform"]["lastname"].value;
    let Email=document.forms["signupform"]["email"].value;
    let password = document.forms["signupform"]["password"].value;
    let confirmpass = document.forms["signupform"]["confirmpass"].value;
  
    if(First_name==""){
      alert("Name is Required")
    }
    else if(last_name ==""){
      alert("Name is Required")
    }
    else if (!Pattern1.test(First_name)){
      alert("Enter Valid Name")
    }
    else if(Email==""){
      alert("Email Address is Required")
    }
    else if (!Pattern1.test(last_name)){
      alert("Enter Valid Name")
    }
    else if (!Pattern2.test(Email)){
      alert("Enter Valid Email Address")
    }
    else if(password==""){
        alert("password is required")
    }
    else if(!pattren3.test(password)){
        alert("password must contain 8 characters, 1 uppercase, 1 lowercase, 1 number and 1 special character")
    }
    else if(confirmpass==""){
        alert("confirm password is required")
    }
    else if(password!=confirmpass){
        alert("password does not match")
    }
    else{
      alert("sign up successfully")
    }
  
  }

