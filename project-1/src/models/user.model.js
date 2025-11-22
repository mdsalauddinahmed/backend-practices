/* 
Id string pk
username string
email string
fullName string
avatar string
coverImage string
watchHistory ObjectId[] videos
password string
 refreshToken string
 createdAt Date
 updateAt Date

 */
 import mongoose,{Schema} from "mongoose";
 import bcrypt from "bcryptjs";
 import jwt from "jsonwebtoken";
 

 const userSchema = new Schema({

     username:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        index: true,


     },
     email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
     },
     fullName:{
        type: String,
        required: true,
        trim:true,
        index:true
     },
     avatar:{
        type: String,
        required: true,

     },
     CoverImage:{
        type:String,

     },
     watchHistory:[
       {
        type:Schema.Types.ObjectId,
        ref:"Video"
       }
     ],
     password:{
        type:String,
        required:[true,"password is requird"]
     },
     refreshToken:{
        type:String
     }
 },
 {
    timestamps:true
 }
)

userSchema.pre("save",async function(next){


   if(!this.modified("password")) return next();
   this.password = bcrypt.hash(this.password,10);
   next();
})


userSchema.methods.generateAccessToken = function(){
   jwt.sign({
      _id:this._id,
      username:this.username,
      email:this.email,
      fullname:this.fullname
   },process.env.JWT_SECRET,{expiresIn:"7d"});
}

userSchema.methods.generateRefreshToken = function(){
   jwt.sign({
      _id:this._id,
        
   },process.env.JWT_SECRET);
}

userSchema.methods.isPasswordCorrect = async function (password){
   return await bcrypt.compare(password,this.password)
}   



export const user = mongoose.model("user",userSchema)



 