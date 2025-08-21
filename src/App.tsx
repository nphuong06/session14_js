import React, { Component } from 'react'
type InitialState = {
  fullName: string,
}

export default class App extends Component<{},InitialState> {
  /*
  I. LifeCycle: Class component
  1. mount
  2. update
  3. unmount

  II. Form
  
  */ 
  constructor(props: {}) {
    super(props);
    this.state = {
      fullName:"Hồng Vân"
    }
  }
  componentDidMount(): void {
    console.log("component dismount được gọi");
    // Nơi thường dùng để Call API lấy data để đưa vào DOM
      
  }
  shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialState>, nextContext: any): boolean {
    console.log("shouldComponentUpdate");
    return true;
      
  }
  componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialState>, snapshot?: any): void {
    console.log("componentDidUpdate");
      
  }
  componentWillUnmount(): void {
      // Khi mà component bị remove khỏi DOM
  }
  changeName = ()=>{
    this.setState({ fullName: "Minh Huyền" });
  }
  render() {
    console.log("component render lần đầu");
    
    return <div>
      Class Component
      <p>Họ và tên sinh viên</p>
      <button onClick={this.changeName}>Change</button>
      </div>
    
  }
}

