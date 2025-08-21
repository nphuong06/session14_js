import React, { Component } from 'react';

type Product = {
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
};

type State = {
    product: Product;
};

export default class ProductForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            product: {
                productCode: "",
                productName: "",
                price: 0,
                quantity: 0,
            },
        };
    }

    handleChange = (field: keyof Product, value: string) => {
        this.setState({
            product: {
                ...this.state.product,
                [field]: field === "price" || field === "quantity" ? Number(value) : value,
            },
        });
    };

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(this.state.product);
    };

    render() {
        const { product } = this.state;
        return (
            <div style={{ width: '300px', margin: '0 auto' }}>
                <h2>Thêm mới sản phẩm</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>Mã sản phẩm</label>
                    <input
                        type="text"
                        value={product.productCode}
                        onChange={(e) => this.handleChange("productCode", e.target.value)}
                    />
                    <br />
                    <label>Tên sản phẩm</label>
                    <input
                        type="text"
                        value={product.productName}
                        onChange={(e) => this.handleChange("productName", e.target.value)}
                    />
                    <br />
                    <label>Giá</label>
                    <input
                        type="number"
                        value={product.price}
                        onChange={(e) => this.handleChange("price", e.target.value)}
                    />
                    <br />
                    <label>Số lượng</label>
                    <input
                        type="number"
                        value={product.quantity}
                        onChange={(e) => this.handleChange("quantity", e.target.value)}
                    />
                    <br />
                    <button type="submit" style={{ marginTop: '10px', backgroundColor: 'blue', color: 'white', padding: '5px 10px' }}>
                        Đăng ký
                    </button>
                </form>
            </div>
        );
    }
}
