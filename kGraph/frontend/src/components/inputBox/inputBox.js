import './inputBox.css';
import { resetInputBox } from '../../utility/resetInputBox';
import { Link } from 'react-router-dom';

export default function InputBox({ field, setField, header, submitEvent }) {
    const keys = Object.keys(field);
    function resetFields() {
        resetInputBox(keys, setField);
    }
    return (
        <>
            <p className="msg" style={{ color: field['msg']['color'] }}>{field['msg']['content']}</p>
            <form id="inputBox" onSubmit={(e) => { e.preventDefault(); submitEvent(e); }}>
                <h1>{header}</h1>
                {
                    keys.map((elem) => {
                        return (elem !== "msg" &&
                            <label className='inputField' htmlFor={elem} key={elem}>
                                {field[elem]['header']}
                                <input id={elem} type={field[elem]['type']} value={field[elem]['content']}
                                    onChange={(e) => {
                                        setField((prev) => ({
                                            ...prev,
                                            [elem]: {
                                                ...prev[elem],
                                                content: e.target.value
                                            }
                                        }))
                                    }}
                                    name={elem}
                                    placeholder={field[elem]['placeholder']}
                                    autoComplete="on"
                                />
                            </label>
                        )
                    })
                }
                <div id="btnDiv">
                    <button type="submit" id="confirm">Confirm</button>
                    <button type="button" id="reset" onClick={(e) => { e.preventDefault(); resetFields(); }}>Reset</button>
                </div>
                {header === "Login" && <Link className="linkItem" to="/signup">Create Account</Link>}
                {header === "Sign Up" && <Link className="linkItem" to="/login">Login</Link>}
            </form>
        </>
    )
}