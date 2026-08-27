import "./Login.css"; // Imports the CSS styles into this file

function LoginPage() {
    return (
        <form className="login-form">
            <div className="form-group">
                <label htmlFor="username">Username</label>
                <input id="username" type="text" placeholder="username" />
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="password" />
            </div>

            <button type="submit" className="submit-btn">Submit</button>
        </form>
    );
}

export default function Login() {
    return (
        <section className="login-container">
            <h1>Login</h1>
            <LoginPage />
        </section>
    );
}