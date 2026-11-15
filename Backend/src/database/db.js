const mongoose=require('mongoose');
async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGODB_URL);
    console.log("database connected");
    }catch(err){
        console.log(`DataBase Error ${err}`);
    }
   
}
module.exports=connectDb;