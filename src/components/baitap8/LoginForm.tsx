import React, { Component } from "react";

type State = {
    email: string;
    password: string;
    message: string;
};

export default class LoginForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
            password: "",
            message: "",
        };
    }

    handleChange = (e: any) => {
        this.setState({
            [e.target.name]: e.target.value,
        } as unknown as Pick<State, keyof State>);
    };

    handleSubmit = (e: any) => {
        e.preventDefault();

        const { email, password } = this.state;

        if (!email || !password) {
            this.setState({ message: "Email và Mật khẩu không được để trống" });
            return;
        }

        const storedEmail = localStorage.getItem("email");
        const storedPassword = localStorage.getItem("password");

        if (email === storedEmail && password === storedPassword) {
            this.setState({ message: "Đăng nhập thành công" });
        } else {
            this.setState({ message: "Đăng nhập thất bại" });
        }
    };

    render() {
        return (
            <div style={{ maxWidth: "400px", margin: "0 auto" }}>
                <h2>Đăng nhập tài khoản</h2>
                <form onSubmit={this.handleSubmit}>
                    <div>
                        <label>Email</label>
                        <input
                            type="text"
                            name="email"
                            value={this.state.email}
                            onChange={this.handleChange}
                            style={{ width: "100%", marginBottom: "10px" }}
                        />
                    </div>
                    <div>
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            name="password"
                            value={this.state.password}
                            onChange={this.handleChange}
                            style={{ width: "100%", marginBottom: "10px" }}
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "10px",
                            backgroundColor: "blue",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                        }}
                    >
                        Đăng nhập
                    </button>
                </form>
                {this.state.message && (
                    <p style={{ marginTop: "15px", color: "red" }}>{this.state.message}</p>
                )}
                <p style={{ marginTop: "20px", fontStyle: "italic" }}>
                    Form đăng nhập tài khoản
                </p>
            </div>
        );
    }
}
