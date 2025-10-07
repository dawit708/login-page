var ele=document.addEventListener("DOMContentLoaded",()=>
{
    const loginform=document.getElementById("loginform");
    const singupform=document.getElementById("signupForm");
    const formTitle=document.getElementById("formTitle");
    const switchTosignUp=document.getElementById("switchTosignUp");
    const switchToLogin=document.getElementById("switchToLogin");
// switch to sign up
switchTosignUp.addEventListener("click",(e)=>{
    e.preventDefault()
    loginform.classList.add("hidden")
    singupform.classList.remove("hidden")
    formTitle.innerText="sign up";
});


// switch to login
switchToLogin.addEventListener("click",(e)=>{
    e.preventDefault();
    singupform.classList.add("hidden")
    loginform.classList.remove("hidden")
    formTitle.innerText="Login"
})
//login form submission
loginform.addEventListener("submit",(e)=>{
e.preventDefault();
// validating the email and password
const email=document.getElementById("email").value
const password=document.getElementById("password").value
if (email && password) {
 alert("login is done .. it is redirecting to the dashboard page") 
 window.location.href="dashbord.html"  
}
else{
    alert("it is failed!!!");
}
});
// sign up form submission
singupform.addEventListener("submit",(e)=>{
    e.preventDefault();
   // validation the email and password and name
    const name=document.getElementById("name").value
const email=document.getElementById("email").value
const password=document.getElementById("password").value
if (name && email && password) {
    alert("sign up is done ...it is redirecting to the welcome page");
    window.location.href="welcome.html"

}
else{
    alert("sign up failed!!!")
}
})
});