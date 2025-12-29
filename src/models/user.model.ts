import mongoose from "mongoose"

interface IUser {
    _id ?: mongoose.Types.ObjectId,
    name : string,
    image : string,
    email : string,
    password ?: string,
    createdAt ?: Date,
    UpdatedAt ?: Date,
}

const userSchema  = new mongoose.Schema<IUser>({
    name : { type : String,required : true },
    email : { type : String,required: true,unique : true},
    password : { type : String,required: false,},
    image : { type : String}

},{timestamps : true})

const User = mongoose.models.User || mongoose.model('User',userSchema)

export default User

