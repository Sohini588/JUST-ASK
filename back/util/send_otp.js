import nodemailer from "nodemailer"

const send_otp=async({to,subject,html})=>{
let transport=nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:465,
    secure:true,
    auth:{
        user:process.env.app_email,
        pass:process.env.app_password
    }
})

const send=await transport.sendMail({
    from:`satya mallick <${process.env.app_email}>`,
    to:to,
    subject:subject,
    html:html
})

 return send;
}

export default send_otp;