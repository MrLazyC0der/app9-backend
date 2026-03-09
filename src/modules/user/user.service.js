import { UserModel } from "../../DB/models/user.model.js";

export const signup = async (req , res) =>{
   try {
        const { name, email, password, role } = req.body;

        if (!name ||!email || !password || ! role)
            return res.status(400).json({
                success: false,
                message: "All failds is requery"
            });

        const existingUser = await UserModel.findOne({ where: { email } });
        if (existingUser)
            return res.status(409).json({ success: false, message: "Email already exists" });

        

        const newUser = UserModel.build({ name, email, password, role });

        await newUser.save();
        return res.status(201).json({ message: "User added successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
    } 
}

export const updateUser = async (req ,res)=>{
    const { id } = req.params;
    const { name, email, role } = req.body;
    try{ 
        await UserModel.upsert(
        { id, name, email, role },  
        { validate: false }        
    );
        return res.status(200).json({ message: "User created or updated successfully" });
    }catch(error){
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
        
    }

}

export const getUserEmail = async (req ,res)=>{
    const { email } = req.query;
    try{
        const user = await UserModel.findOne({ where: { email } });
        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });
        return res.status(200).json({ success: true, user });
    }catch (error) {
    if (error.name === "SequelizeValidationError") {
        return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message });
}
}
export const getUserId = async (req ,res)=>{
    const { id } = req.params;
    try{
        const user = await UserModel.findByPk(id , {attributes : {exclude : ["role"]}});
        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });
        return res.status(200).json({ success: true, user });
    }catch(error){
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
}