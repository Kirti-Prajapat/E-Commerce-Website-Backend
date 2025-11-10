const mongoose = require('mongoose');
const db = "mongodb+srv://redux:123@cluster0.aka6eoa.mongodb.net/redux?appName=Cluster0";

mongoose.connect(db, {
  useNewUrlParser:true,
  useUnifiedTopology:true
})
.then(() => console.log('MongoDB connection Start'))
.catch(error => {
  console.log('Connection error:', error.message);
});