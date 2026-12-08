import mongoose from 'mongoose';

const connectDB = async() =>{
  try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Mongodb is connected through mongoose!');
  }
  catch(error){
    console.log('Error in connecting to mongodb',error.message);
    process.exit(1);   //stop the application and exit with failure msg
  }
}

export default connectDB;