const firstnameInput=document.getElementById("firstnameInput")
const lastnameInput=document.getElementById("lastnameInput")
const emailInput=document.getElementById("emailInput")
const passwordInput=document.getElementById("passwordInput")
const submitBtn=document.getElementById("submitBtn")
submitBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    const userinfo={
        firsname:
        firstnameInput.value,
        lastname:
        lastnameInput.value,
        email:
        emailInput.value,
        password:
        passwordInput.value

    }
    console.log(userinfo)
})
const passwordVisible=document.getElementById("passwordVisible")
const passwordInvisible=document.getElementById("passwordInvisible")
const passwordToggle=document.getElementById("passwordToggle")
passwordToggle.addEventListener("click",(e)=>{
    e.preventDefault()
    passwordVisible.classList.toggle("hidden")
    passwordInvisible.classList.toggle("hidden")
    passwordInput.setAttribute("type",passwordInvisible.classList.contains("hidden")? "text" :"password")
    
})
