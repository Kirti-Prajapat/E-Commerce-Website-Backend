const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {User} = require("../Model/userLogin")

// Signup controller
const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "Email already registered" });
     
    }

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashed, role:email === "admin@gmail.com" ? "admin" : "user"
})
    await newUser.save();
    res.status(201).json({ message: "User Registered Successfully", newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Signin controller
const signinUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: existingUser._id, email: existingUser.email,role: existingUser.role  }, "our Secret key", { expiresIn: "1d" });

    res.status(200).json({
      message: "Signin Successful",
      token,
      user: { id: existingUser._id, name: existingUser.name, email: existingUser.email, role: existingUser.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Middleware: Verify admin
const verifyAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, "our Secret key");
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

//  const products  = require("../Model/userModel")



// // add product


// // getll product

// const getallproduct = async(req, res)=>{
//     try{
//         const user = await products.find()
//         return res.status(200).json({
//              message: "product fetched sucessful",
//              user
//         })
//     } catch(error){
//         return res.status(500).json({
//              message: "error fetcheing data"
//         })
//     }
// }

// // update 
// const update = async(req, res)=>{
//     const {id} = req.params;
//     const {name,price, rating, review,desc, img, category } = req.body;

//     try{
//       const user = await products.findByIdAndUpdate(id, {
//         name,
//         price, 
//         rating, 
//         review,
//         desc, 
//         img, 
//         category
//       }, {new: true});
//       if(!user){
//         return res.status(404).json({
//         message: "Product not found",

//       });
//       }
//       return res.status(200).json({
//         message: "product update sucessfully",
//       user
//       })
//     }
//     catch(error){
//         return res.status(500).json({
//       message: "Error adding user",
//       error: error.message
//     });
//     }

//   }


// //  delete user

// const deleteproduct = async(req, res)=>{
//     const {id} = req.params;

//     try{
//         const product = await products.findByIdAndDelete(id);
//         if(!product){
//             return res.status(404).json({
//                 message: "Product not found",
//             })
//         }
//        return res.status(200).json({
//             message: "product delete sucessfully",
//             product
//     })
//     } catch(error){
//         return res.status(500).json({
//       message: "Error delete product",
//       error: error.message
//     });
//     }
// }

//   module.exports = {getallproduct,update, deleteproduct};


module.exports = {signupUser,signinUser, verifyAdmin};