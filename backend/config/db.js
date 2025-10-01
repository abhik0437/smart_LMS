import mongoose from 'mongoose';



let connection;
const connectDB = async()=> {
    try {

    connection = await mongoose.connect(process.env.MONGO_URL);
    console.log('Mongodb connected successfully');
}catch(err){
    console.log(err);
}

}

export default connectDB;