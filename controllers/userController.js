import User from "../models/User.js";

export const getAllUsers = async (req,res,next)=>{
 try{
    const users = await User.find();
    res.status(200).json(users);
 }catch(err){
    next(err);
 }
};

export const getuserById = async (req,res,next)=>{
 try{
    const user = await User.findById(req.params.id);

    if(!user){
        return res.status(404).json({message:"user not found"});
    }

    res.status(200).json(user);

 }catch(err){
    next(err);
 }
};

export const createUser = async (req,res,next)=>{
 try{

    const user = new User(req.body);
    await user.save();

    res.status(201).json({
        message:"user created",
        user
    });

 }catch(err){
    next(err);
 }
};

export const updateUser = async (req,res,next)=>{
 try{

    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true, runValidators:true}
    );

    if(!user){
        return res.status(404).json({message:"user not found"});
    }

    res.status(200).json({
        message:"user updated",
        user
    });

 }catch(err){
    next(err);
 }
};

export const deleteUser = async (req,res,next)=>{
 try{

    const user = await User.findByIdAndDelete(req.params.id);

    if(!user){
        return res.status(404).json({message:"user not found"});
    }

    res.status(200).json({
        message:"user deleted"
    });

 }catch(err){
    next(err);
 }
};