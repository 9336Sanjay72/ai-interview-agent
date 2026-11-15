const jwt=require('jsonwebtoken');
const userModel=require('../database/models/user.model.js');
        /*register*/
    
async function googleAuth(req,res){
    try {
        const {name,email}=req.body;
        let user=await userModel.findOne({email});
        // if we do not find any user then  create it
        if(!user){
            user=await userModel.create({
                name:name,
                email:email,
                
            })
        }
        /*create token */
        let token = jwt.sign(
                { userId: user._id },
                process.env.JWT_SECRET_KEY,
                { expiresIn: "7d" }
            );
        // console.log("token created ");
        res.cookie("token",token,{
            http:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000//7 days converted to millisecond
        })
        return res.status(200).json({
            message:"user created successfully",
            user
        });
    } catch (error) {
        return res.status(500).json({
            message:`Google auth error ${error}`
        })
    }
}
      /* logged out*/
async function loggedOut(req,res) {
    try {
        await res.clearCookie("token");
        return res.status(200).json({message:"log Out successfully"});
    } catch (error) {
        return res.status(500).json({
            message:` Log Out  error ${error}`
        })
    }
    
}
module.exports={googleAuth,loggedOut}