import user from "../Model/userModel.js";
export const create = async (req, res) => {
    try{
        const newUser = new user(req.body);
        const {email} = newUser;
        const userExist = await user.findOne({email});
        if(userExist){
            return res.status(400).json({ errorMessage: "User already exists" });
        }
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    }catch(error){
        res.status(500).json({ errorMessage: error.message });
    }
};
export const getUsers = async (req, res) => {
    try {
        const userData = await user.find();
        console.log(userData);
        if (userData.length === 0 || !userData) {
            return res.status(404).json({ message: "No users found" });
        }
        res.status(200).json(userData);
    }catch (error) {
        res.status(500).json({ errorMessage: "Internal server error" });
    }
};