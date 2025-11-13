import jwt from "jsonwebtoken";


export const protect=(req,res,next)=>{
    console.log(req)
    const token =req.headers.authorization;
console.log(token);


    if(!token){
        res.status(404).json({msg:"no token provided"})
    }

    const  exttoken = token.split(" ")[1];

    try{
        const decoded= jwt.verify(exttoken,process.env.JWT_KEY);
        req.user=decoded;
        next();
        console.log("success");
        
    }
    catch{
        return res.status(404).json({msg:"invalid token"});
    }

};