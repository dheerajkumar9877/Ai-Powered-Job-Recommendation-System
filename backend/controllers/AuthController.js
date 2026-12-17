const  AuthModel = require('../models/AuthModels');

const sendOTP = require("../utils/sendOTP");

const bcrypt = require("bcrypt");

const otpMap = new Map();

class Auth{

    async isVerifedOtp(req ,res){
        try {
            const {email ,otp } = req.body ;

            const data = otpMap.get(email);

            if(!data){
                return res.status(400).json({
                    message:"Otp not found"
                });
            }

            if(Date.now() > data.expiresAt){
                otpMap.delete(email);

                return res.status(400).json({
                    message:"OTP expires Request new OTP"
                });
            }

            const isMatch =await bcrypt.compare(otp , data.otp);

            if(!isMatch){
                return res.status(400).json({
                    message:"Incorrect OTP"
                })
            }

        } catch (error) {
            console.log("ERROR IN OTP")
            return res.status(500).json({
                message: error.message
            })
        }
    }

    async register(req , res) {

        try {
            const { name, email, password, role } = req.body;

            const existingUser = await AuthModel.findByEmail(email);

             if (existingUser) {
                return res.status(409).json({
                    message: "Email already registered"
                });
            }

            const otp = Math.floor(1000 + Math.random() * 9000).toString() ;

            await sendOTP(email, otp);

            const hashedOTP = await bcrypt.hash(otp, 10);

            otpMap.set(email, {
                otp: hashedOTP,
                expiresAt: Date.now() + 10 * 60 * 1000,
                name,
                password,
                role
            });

            await this.isVerifedOtp(req, res);

            const data  = otpMap.get(email);

            const result = await AuthModel.register(
                data.name ,
                data.email,
                data.password,
                data.role
            )

            return res.status(201).json({
                success: true ,
                message: "Register successful",
                userId: result.insertId
            })

        } catch (error) {

            console.log("ERROR DURING REGISTRATION :" );

            res.status(500).json({
                message : error.message
            });

        }
    }
}

module.exports = new Auth() ;