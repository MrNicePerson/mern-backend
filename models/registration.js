import mongoose from "mongoose";
import jwt from 'jsonwebtoken';
import 'dotenv/config'


const RegistrationStructure = mongoose.Schema({
        username : {
            type:String,
            required:[true,"Username is required"],
            minlength:[3,"Username must be atleast 3 character long"],
            maxlength:[20,"Username must be 20 character long max"],
            trim:true
        },
        email: {
            type: String,
            required: [true, "Email address is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/.+\@.+\..+/, "Please enter a valid email address"]
          },

          password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters long"]
          },

          phone: {
            type: String,
            required: [true, "Phone number is required"],
            match: [/^[0-9]{10,15}$/, "Phone number must contain 10 to 15 digits"],
            trim:false
        },

          address: {
            type: String,
            required: [true, "Address is required"],
            trim: true
          }
        
});





RegistrationStructure.methods.generateToken = function () {
  try {
    return jwt.sign(
      {
        userID: this._id.toString(),
        userEmail: this.email,
        userPhone: this.phone,
      },
      process.env.JWT_TOKEN_KEY,
      {
        expiresIn: "2d",
      }
    );
  } catch (error) {
    console.log("Jwt Token Error", error);
  }
};


// Creating Model 
const RegistraionData = mongoose.model('Registration',RegistrationStructure);


export default RegistraionData;