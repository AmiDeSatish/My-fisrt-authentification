const ButtonLoggin = document.querySelector(".js-loggin")
const ButtonSignUp = document.querySelector(".js-signup")

const ButtonDecision = document.querySelector(".js-btn-decision")
let InputName = document.querySelector(".js-inputName")
let InputPassword = document.querySelector(".js-inputPassword")

const apiBase = "http://localhost:5003/"

ButtonLoggin.addEventListener("click",()=>{
  ButtonLoggin.classList.remove("nochoice")
  ButtonLoggin.classList.add("choice")
  ButtonSignUp.classList.remove("choice")
  ButtonSignUp.classList.add("nochoice")
  ButtonDecision.innerHTML = "Log in"
})

ButtonSignUp.addEventListener("click",() => {
  ButtonSignUp.classList.remove("nochoice")
  ButtonSignUp.classList.add("choice")
  ButtonLoggin.classList.remove("choice")
  ButtonLoggin.classList.add("nochoice")
  ButtonDecision.innerHTML = "Register"
})

ButtonDecision.addEventListener("click", async() => {
  console.log("Bouton décision cliqué")
  // User could try to log in OR register, we dont know yet
  let IsLogin = false
  let IsRegistration = false

  if(ButtonDecision.innerText == "Log in"){
    IsLogin = true
    console.log("Essaye de se connecter :", IsLogin)
  }
  else{
    IsRegistration = true;
    console.log("Essaye de s enregistrer : ", IsRegistration)
  }

  if(IsRegistration){
    let data 

    try{
      // Creation of the data to send via POST method
      // WARNING : response is the response from the server
      const response = await fetch(apiBase + "auth/register", {
        method : "POST",
        headers : { "Content-Type" : "application/json"},
        body : JSON.stringify({
          name : InputName.value,
          password : InputPassword.value
        }),
        credentials : "include" // autorise la reception de cookie
      })
      
      data = await response.json()
      // Get the response back from the api (the token)
      const IsOk = data.success

      // If everything is ok : 
      if(IsOk){
        window.location.href ="/mySpace"
      } 
      else {
        console.log("Success not ok.")
      }

    } catch(err){
        console.log("Fetch err : ", err)
    }

  } else if(IsLogin){
    let data
    
    try{
      const response = await fetch(apiBase + "auth/login",{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({
          name : InputName.value,
          password : InputPassword.value
        }),
        credentials : "include"
      })

      data = await response.json()
      const IsOk = data.success
      
      if(IsOk){
        window.location.href ="/mySpace"
      } 
      else {
        console.log("Success not ok.")
      }
    }
    catch(err){
      console.log("Login err :", err.message)
    }
  }
})