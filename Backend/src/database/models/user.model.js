const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    credits:{
        type:Number,
        default:100
    }

},{timestamps:true});

const User=mongoose.model("User",userSchema);// phele section mai model ka name phir jo schema use kar raha hai woh 

module.exports=User;