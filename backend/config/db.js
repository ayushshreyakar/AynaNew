import mongoose from 'mongoose';

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://ayushshreyakar0802:ayna3102@cluster0.hgo8k30.mongodb.net/food-del').then(() => console.log("DB Connected"));
}

 