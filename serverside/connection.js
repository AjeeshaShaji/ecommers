
import mongoose from "mongoose";

export default async function connection() {

    let database = await mongoose.connect(process.env.Dburl + process.env.Dbname).then(() => {
        console.log("Database is connected succesfully");
    }).catch((error) => {
        console.log(error);
    })
    return database;

}