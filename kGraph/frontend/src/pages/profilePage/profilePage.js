import './profilePage.css'
import { colors } from '../../utility/colors'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';


export default function ProfilePage() {
    const [msg, setMsg] = useState("");
    const [msgColor, setMsgColor] = useState(colors.errMsgColor);

    const [newPass, setNewPass] = useState("");
    const [userEmail, setUserEmail] = useState("@gmail.com");
    const navigate = useNavigate();

    async function passwordSubmit(event) {
        event.preventDefault();
        setMsgColor(colors.errMsgColor);
        if (!newPass) {
            setMsg("Please enter a new password");
            return;
        }
        if (newPass.length < 8) {
            setMsg("Password must be at least 8 characters long");
            return;
        }
        setMsgColor(colors.successMsgColor)
        setMsg("Password changed successfully!");

    }
    async function deleteAccount(event) {
        event.preventDefault();
        setMsgColor(colors.successMsgColor);
        setMsg("Account deleted successfully!");
        setTimeout(() => {
            navigate("/login");
        }, 1000);

    }
    return (
        <>
            <p className='msg' style={{ color: msgColor }}>{msg}</p>
            <div id="userPage">
                <h1>User Profile</h1>
                <label className="profileLabel" htmlFor='profileEmail'>
                    Email
                    <input className='profileInput' id="profileEmail" type='email' value={userEmail} disabled />
                </label>
                <label className="profileLabel" htmlFor='profileNewPass'>
                    New Password
                    <input className='profileInput' id="profileNewPass" type='password' value={newPass} onChange={(e) => setNewPass(e.target.value)} />
                </label>
                <div id="profileBtnDiv">
                    <button type='button' id="passUpBtn" onClick={(e) => passwordSubmit(e)}>Save</button>
                    <button type='button' id="deleteBtn" onClick={(e) => deleteAccount(e)}>Delete Account</button>
                </div>
            </div>
        </>
    )
}