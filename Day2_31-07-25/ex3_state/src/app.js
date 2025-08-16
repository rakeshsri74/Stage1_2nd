import React,{Component} from 'react';
import PropTypes from 'prop-types';

class App extends Component{
    constructor(){
        super();
        this.state = {
            msg:"Welcome To CTS"
        };
        this.updateSetState = this.updateState.bind(this);
    }
    updateState(){
        this.setState({
            msg:"Congrats....."
        });
    }

    render(){
        return(
            <div>
                <h1>{this.state.msg}</h1>
                <button onClick={this.updateSetState}>Set State</button>
            </div>
        );
    }
}
export default App;