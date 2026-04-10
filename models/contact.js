import mongoose from 'mongoose';
const contactSchema = new mongoose.Schema({
    	first_name : {
            type:String,
            required:[true,"first name is required"],
            minlength:[3,"first name must be atleast 3 character long"],
            maxlength:[20,"first name must be 20 character long max"],
            trim:true
        },
        last_name : {
            type:String,
            required:[true,"last name is required"],
            minlength:[3,"last name must be atleast 3 character long"],
            maxlength:[20,"last name must be 20 character long max"],
            trim:true
        },
        email : {
            type:String,
            required:[true,"email is required"],
            unique:true,
            trim:true,
            lowercase:true,
            match:[/.+@.+.+/,"Please enter a valid email address"]
        },
        phone : {
            type:String,
            required:[true,"phone number is required"],
            match:[/^[0-9]{10,15}$/,"Phone number must contain 10 to 15 digits"],
            trim:true
        },
        message : {
            type:String,
            required:[true,"message is required"],
            trim:true
        }
});


const ContactData = mongoose.model('Contact',contactSchema);
export default ContactData;
