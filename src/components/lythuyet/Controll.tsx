import React, { Component } from 'react';

type User = {
    email: string;
    password: string;
};

type InitialState = {
    user: User;
};

export default class Controll extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            user: {
                email: "",
                password: "",
            },
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Giá trị nhập", this.state.user);
        // Gửi dữ liệu lên server
        this.setState({
            user: {
                email: "",
                password: ""
            }
        })
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log("Giá trị name", e.target.name);
        const { name, value } = e.target;
        this.setState({
            user: { ...this.state.user, [name]: value, password: value }
        })
    };

    render() {
        return (
            <div>
                Form dùng kĩ thuật controll
                <form action="" onSubmit={this.handleSubmit}>
                    <label htmlFor="email">Email</label>
                    <input
                        type="text"
                        onChange={this.handleChange} />
                    name="email"
                    value={this.state.user.email} <br />
                    <label htmlFor="password">Passwork</label>
                    <input type="text" name="password" onChange={this.handleChange} />
                    <br />
                    <button>Login</button>
                </form>
            </div>
        );
    }
}