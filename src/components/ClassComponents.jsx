import React, { Component } from 'react'

export default class ClassComponents extends Component {
    constructor(props) {
        super(props)
        this.state = {
            count : 0,
            name:"Akhil"
        }
    }
    increment = () => {
        this.setState({count: this.state.count + 1})
    }
  render() {
    return (
      <div>
        <h2>Class Components</h2>
        <button onClick={this.increment}>Increment</button>
      </div>
    )
  }
}
