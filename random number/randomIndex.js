import {Component} from 'react'
import './index.css'
class RandomNumberGenerator extends Component {
  state = {number: 0}
  GeneratRandom = () => {
    const res = Math.ceil(Math.random() * 100)
    console.log(res)
    this.setState({number: res})
  }
  render() {
    const {number} = this.state
    return (
      <div className="container">
        <h1 className="head">Random number</h1>
        <p className="phera">
          Generate a random number in the range of 0 to 100
        </p>
        <button className="Butto" onClick={this.GeneratRandom}>
          Generate
        </button>
        <p className="update-phera">{number}</p>
      </div>
    )
  }
}
export default RandomNumberGenerator
