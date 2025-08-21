import React, { Component } from "react";

type State = {
    gender: string;
    submittedGender: string;
};

export default class GenderForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            gender: "",
            submittedGender: "",
        };
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ gender: event.target.value });
    };

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); 
        this.setState({ submittedGender: this.state.gender });
    };

    render() {
        const { gender, submittedGender } = this.state;

        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <label>Giới tính:</label>
                    <div>
                        <label>
                            <input
                                type="radio"
                                value="Nam"
                                checked={gender === "Nam"}
                                onChange={this.handleChange}
                            />
                            Nam
                        </label>
                    </div>
                    <div>
                        <label>
                            <input
                                type="radio"
                                value="Nữ"
                                checked={gender === "Nữ"}
                                onChange={this.handleChange}
                            />
                            Nữ
                        </label>
                    </div>
                    <div>
                        <label>
                            <input
                                type="radio"
                                value="Khác"
                                checked={gender === "Khác"}
                                onChange={this.handleChange}
                            />
                            Khác
                        </label>
                    </div>
                    <button type="submit">Submit</button>
                </form>

                {submittedGender && (
                    <p>Giới tính được chọn: {submittedGender}</p>
                )}
            </div>
        );
    }
}
