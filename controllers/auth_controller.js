import RegistraionData from "../models/registration.js";
import ContactData from "../models/contact.js";
import bcrypt from "bcryptjs";

const home = async (req, res) => {
  try {
    await res.send(" Home Controller");
  } catch (error) {
    console.log(error);
  }
};

const registration = async (req, res) => {
  try {
    const { username, address, phone, email, password } = req.body;

    const CheckEmail = await RegistraionData.findOne({ email: email });

    if (CheckEmail) {
      res.status(500).json({ msg: " Email Already Exists in Database." });
    } else {
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(password, salt);
      const record_inserted = await RegistraionData.create({
        username,
        address,
        phone,
        email,
        password: hash,
      });
      res.status(200).json({
        msg: "Account Created SuccessFully.",
        token: await record_inserted.generateToken(),
      });
    }
  } catch (error) {
    console.log(error);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body; // 1122
    const CheckEmail = await RegistraionData.findOne({ email: email });
    if (CheckEmail) {
      const PasswordCompare = await bcrypt.compare(
        password,
        CheckEmail.password,
      );
      if (PasswordCompare) {
        res.status(200).json({
          msg: "Login SuccessFully",
          token: await CheckEmail.generateToken(),
          UserId: CheckEmail._id.toString(),
        });
      } else {
        res.status(500).json({ msg: " Invalid Email Or Password" });
      }
    } else {
      res.status(500).json({ msg: " Invalid Email Or Password" });
    }
  } catch (error) {
    console.log(error);
  }
};

const Contact = async (req, res) => {
  try {
    const { first_name, last_name, email, phone, message } = req.body;
    const record_inserted = await ContactData.create({
      first_name,
      last_name,
      email,
      phone,
      message,
    });
    res.status(200).json({ msg: "Mail Sent SuccessFully." });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const getUserData = async (req, res) => {
  try {
    const userData = req.user; // Custom Request
    const token = req.token;
    const userID = req.userID;
    return res
      .status(200)
      .json({ msg: userData, token: token, userID: userID });
  } catch (error) {
    console.log(error);
  }
};

export { home, registration, login, Contact, getUserData };
