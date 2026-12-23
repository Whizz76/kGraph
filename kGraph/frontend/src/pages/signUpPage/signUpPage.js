import InputBox from "../../components/inputBox/inputBox";
import { colors } from "../../utility/colors";
import { useState } from "react";
import axios from "axios";

export default function SignUpPage() {
    const [field, setField] = useState({
        msg: { color: colors.errMsgColor, content: "" },
        email: { header: "Email", type: "email", placeholder: "", content: "" },
        password: { header: "Password", type: "password", placeholder: "", content: "" }
    })

    async function submitData() {
        setField((prev) => ({
            ...prev,
            msg: { color: colors.errMsgColor, content: "" }
        }))

        if (field.email.content.length === 0) {
            setField(prev => {
                return {
                    ...prev,
                    msg: { color: colors.errMsgColor, content: "Enter Email" }
                }
            })
            return;
        }
        if (field.password.content.length === 0) {
            setField(prev => {
                return {
                    ...prev,
                    msg: { color: colors.errMsgColor, content: "Enter Password" }
                }
            })
            return;
        }
        try {
            const response = await axios.post("http://localhost:8080/login", {
                email: field.email.content,
                password: field.password.content
            })
            console.log(response)
            setField(prev => {
                return {
                    ...prev,
                    msg: { color: colors.successMsgColor, content: "Login Successful" }
                }
            })
        } catch (error) {
            setField(prev => {
                return {
                    ...prev,
                    msg: { color: colors.errMsgColor, content: "Invalid Credentials" }
                }
            })
        }

    }

    return (
        <>
            <InputBox field={field} setField={setField} header={"Sign Up"} submitEvent={submitData} />
        </>
    )
}