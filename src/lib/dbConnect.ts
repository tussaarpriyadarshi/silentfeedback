import mongoose  from "mongoose";


//we are injecting type her
//so that to know what type of object is
//coming after database connection
type ConnectionObject={
    isConnected?:number
}

const connection:ConnectionObject={}


async function dbConnect(): Promise<void> {
    console.log("Attempting to connect to the database..."); // Add this log
    if (connection.isConnected) {
        console.log("Already connected to DB");
        return;
    }
    try {
       // console.log("MongoDB URL:", process.env.MONGODB_URL);
        const db = await mongoose.connect(process.env.MONGODB_URL || '', {});
        connection.isConnected = db.connections[0].readyState;
        console.log("DB connected successfully");
    } catch (error) {
        console.log("Database connection failed", error);
        process.exit(1);
    }
}


export default dbConnect;

