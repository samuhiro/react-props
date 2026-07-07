import { useState } from "react"

function Login({ onLogin, t }) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const isFormValid = username.length >= 1 && password.length >= 8

    const [isLogged, setIsLogged] = useState(false);

    const overlayStyle = {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
    }

    const formStyle = {
        backgroundColor: "white",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
    }

    function handleSubmit(e) {
        e.preventDefault()
        onLogin(username)
        setIsLogged(true)
    }

    return (
        <>
            {
                !isLogged &&
                <div style={overlayStyle}>

                    <form onSubmit={handleSubmit} style={formStyle}>
                        <input
                            name="username"
                            type="text"
                            placeholder={t.username}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder={t.password}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button type="submit" disabled={!isFormValid}>
                            {t.login}
                        </button>
                    </form>
                </div >
            }
        </>
    )
}

export default Login
