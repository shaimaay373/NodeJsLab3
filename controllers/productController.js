import Product from "../models/Product.js";

export const getAllProduct = async(req,res,next)=>{
 try{

    const products = await Product.find();
    res.status(200).json(products);

 }catch(err){
    next(err);
 }
};

export const getProductById = async(req,res,next)=>{
 try{

    const product = await Product.findById(req.params.id);

    if(!product){
        return res.status(404).json({message:"product not found"});
    }

    res.status(200).json(product);

 }catch(err){
    next(err);
 }
};

export const createProduct = async(req,res,next)=>{
 try{

    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
        message:"product created",
        product
    });

 }catch(err){
    next(err);
 }
};

export const updateProduct = async(req,res,next)=>{
 try{

    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true, runValidators:true}
    );

    if(!product){
        return res.status(404).json({message:"product not found"});
    }

    res.status(200).json({
        message:"product updated",
        product
    });

 }catch(err){
    next(err);
 }
};

export const deleteProduct = async(req,res,next)=>{
 try{

    const product = await Product.findByIdAndDelete(req.params.id);

    if(!product){
        return res.status(404).json({message:"product not found"});
    }

    res.status(200).json({
        message:"product deleted"
    });

 }catch(err){
    next(err);
 }
};