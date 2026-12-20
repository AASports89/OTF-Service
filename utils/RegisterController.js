import bcrypt from 'bcryptjs';
import Token from './Token.js';

const load = "Loading...";

const RegisterController = async (req, res) => {
  
  const { USERNAME, PASSWORD, FIRST_NAME, LAST_NAME, IS_ADMIN } = req.body;
  if (USERNAME === "" ||
      PASSWORD === "" ||
      FIRST_NAME === "" ||
      LAST_NAME === "" ||
      !IS_ADMIN) 
    {
      return res.status(400).send("⛔❗| All Fields Are Required |❗⛔");
    }
    try 
    {
      const [checkUsername] = await req.pool.query(
      `SELECT COUNT(*) AS count FROM USER WHERE USERNAME = ${USERNAME}`,
      [USERNAME]);
    if (checkUsername[0].count > 0) 
    {
      return res.status(400).send("⛔❗| Username Already Exists |❗⛔");
    }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(PW, salt);
      console.log(hashedPassword);

      const [insertUser] = await req.pool.query(
      `INSERT INTO USER (USERNAME, PASSWORD, FIRST_NAME, LAST_NAME, IS_ADMIN) VALUES (
      ${USERNAME}, ${PASSWORD}, ${FIRST_NAME}, ${LAST_NAME}, ${IS_ADMIN})`,
      [USERNAME, hashedPassword, FIRST_NAME, LAST_NAME, IS_ADMIN]
    );

    res.status(201).json({ id: insertUser.USER_ID, USERNAME });
  } catch (error) {
    console.error("⛔❗| Error User Registeration - ", error + " |❗⛔"); 
    res.status(500).send("⛔❗| Internal Server Error |❗⛔");
  }
};

export default RegisterController;