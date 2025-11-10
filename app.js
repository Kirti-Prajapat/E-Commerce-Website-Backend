require('./Db/Connection.js')
const express = require("express")
const server = express()

const products = require("./Model/userModel.js")

const data=require("./Default/Default.js")
const cors = require("cors")
server.use(cors())


server.use(express.json())
server.use("/api/auth", require("./Routes/useRoute.js"))

// Sample protected admin route (just for testing)
// server.get("/api/admin", (req, res) => {
//   res.json({ message: "Admin panel backend working fine" });
// });

data();

server.get("/getProducts",async(req,res)=>{

    try{
        const data = await products.find({})

        res.json(data)

    }catch(err){

        res.json(err)

    }

})
// add product (admin)
server.post("/addProduct", async(req,res)=>{
    try{
        const product = new products(req.body);
        await product.save();
        res.json({success:true, message:"Product added successfully",product});

    }catch(error){
        res.status(500).json({success:false, message: error.message})
    }
});


// update product by id

server.put("updateProduct/:id", async(req,res)=>{
    try{
        const updated = await products.findByIdAndUpdate(req.params.id, req.body, {
         new: true });
         res.json({success:true, message:"Product updated", updated});
    }catch(error){
        res.status(500).json({success:false, message: error.message})
    }
})

//  delete product by id

server.delete('/deleteProduct/:id', async (req, res) => {
    try {
        await products.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});




server.listen(8900, ()=>{
    console.log("server run at:http://localhost:8900");    
})