// we find user by the help of user id
const userModel=require('../database/models/user.model.js');
async function getCurrentUser(req,res){
    try {
        const userId=req.userId
        const user=await userModel.findById(userId);
        if(!user){
            return res.status(404).json({
                message:"user does not exist"
            });
        }
        return res.status(200).json({
            message:"user found",
            user
        });
    } catch (error) {
        return res.status(500).json({message:`failed to get current User ${error}`})
    }
}

module.exports={getCurrentUser};