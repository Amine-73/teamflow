import bcrypt from  "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";


const generateToken = (userId) => {
    const secret = process.env.JWT_SECRET;

    return jwt.sign(
        {id:userId},
        secret,
        {expiresIn:"7d"}
    );
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



export const authUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        // 1. Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Username, email and password are required."
            });
        }

        // 2. Validate email format
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        // 3. Check if email already exists
        const existingUser=await User.findOne({email:email})
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        // 4. Hash the password
        const hashedPassword=await bcrypt.hash(password,10)

        // 5. Create and save the user
        const user=new User({
            username:username,
            email:email,
            password:hashedPassword
        })
        await user.save()
        const data={
            id:user._id,
            username:user.username,
            email:user.email,
        }
        

        // 6. Return user data without password
        res.status(201).json({success:true,message:"the user created successfully ",data})
    } catch (error) {
        // 7. Handle duplicate email error
    
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }
        
        // 8. Pass unexpected errors to next()
        next(error)
    }
};


export const loginUser=async (req,res,next)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({success:false,message:"email and password required !!!"})
        }
        const user=await User.findOne({email:email});
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No account found with this email. Please register first."
            });
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password. Please try again."
            });
        }
        //generate Token
        const token=generateToken(user._id)
        const data={
            userId:user._id,
            username:user.username,
            email:user.email,
            token
        }
        res.status(200).json({success:true,message:"login successfully",data})
    } catch (error) {
        next(error)
    }
}


export const getMe = async (req, res, next) => {
    try {
        const id = req.user.id;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User Not found"
            });
        }

        const data = {
            userId: user._id,
            username: user.username,
            email: user.email
        };

        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data
        });

    } catch (error) {
        next(error);
    }
};
