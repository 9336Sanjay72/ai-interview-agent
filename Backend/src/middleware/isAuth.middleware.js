const jwt=require('jsonwebtoken')
async function isAuth(req,res,next) {
    try {
        let {token}=req.cookies;
        if(!token){
            return res.status(400).json({
                message:"user does not exist"
            });
        }
        const jwtVerify=jwt.verify(token,process.env.JWT_SECRET_KEY);
        if(!jwtVerify){
             return res.status(400).json({
                message:"user does not have valid token"
            });
        }
        req.userId=jwtVerify.userId;
        next();
    } catch (error) {
        return res.status(500).json({
            message:`isAuth error ${error}`
        });
    }
    
}
module.exports={isAuth}