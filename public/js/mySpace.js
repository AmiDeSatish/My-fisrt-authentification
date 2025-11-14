const UserNameText = document.querySelector(".js-username")

const apiBase = "http://localhost:5003"

async function ChangeTextUserName(){
  let data

  try{
    const response = await fetch(apiBase + "/info",{
      credentials: "include"
    })

    if(!response.ok){throw new Error("erreur serveur")}
    data = await response.json()
  }
  catch(err){
    console.log("Erreur pour recuperer user info.")
    console.log("Message : ",err.message)
    return
  }

  UserNameText.innerHTML = data.name
}

window.addEventListener("DOMContentLoaded", ChangeTextUserName)
