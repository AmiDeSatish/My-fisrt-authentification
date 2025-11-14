import jwt from "jsonwebtoken"

function authMiddleWare(req,res,next){
  // Extraction du token dans le cookie 
  console.log("MiddleWare checking")
  const UserToken = req.cookies.token
  console.log("Token get from the cookie :",UserToken)
  // Verification des tokens
  console.log("Start of the verification")
  jwt.verify(UserToken, process.env.JWT_SECRET,(err,decoded) => {
    if(err){
      return res.status(401).json({message : "Token is invalid"})
    }
    // Add user data to the request if everything is good
    req.userId = decoded.id
    // If ok, send the request to the server
    next()
  })
  console.log("Verifiaction passed, everything is ok.")
  
}

export default authMiddleWare
