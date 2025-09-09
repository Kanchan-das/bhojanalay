// import mongoose from "mongoose";


//  const dbconnection = () =>{
//     mongoose
//     .connect(process.env.MONGO_URL,{
//         dbName:"RESAURANT"
//     })
//     .then(()=>{
//         console.log("Database connected successfully");
//     })
//     .catch((err)=>{
//         console.log("Database connection failed!" );
//     })  


// };
// export {dbconnection};


import mongoose from "mongoose";

export const dbconnection = () => {
  mongoose.connect(process.env.MONGO_URI, {
      dbName: "RESERVATIONS",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log(`Some error occured while connecing to database: ${err}`);
    });
};

