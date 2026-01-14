import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{ type: String, required: true },
    email:{ type: String, required: true },
    address: { type: String, required: true },
}); 

const user = mongoose.model("Users", userSchema,"Users");
export default user;