const products = require("../Model/userModel.js")

const Data = require("../Api/ApiData.js")


const data=async()=>{

    await products.deleteMany({})

    await products.insertMany(Data)

}

module.exports=data