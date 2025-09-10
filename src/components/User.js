import React from "react";

//this is a class based component 
//we do basic things like basic syntax,props
class User extends React.Component{//react.component is like a class we are extending it for our own class

    constructor(props){
        super(props);//

        //this is useState like we use in fn component here we use state as an object
        //it stores all the state variables
        this.state = {
            count:0,
            userInfo:{
                name:"Dummy",
                location:"default"
            }
        }
        // console.log(this.props.name+"child constructor");
    }

    //this method works as same as stateEffect
    //we use this for api calls but why
    //bcz this component renders at last and only one time
    async componentDidMount(){
        // console.log(this.props.name+"child mount");
        const data = await fetch("https://api.github.com/users/adarsh7124");
        const json = await data.json();
        this.setState({
            userInfo: json
        })
        console.log(json);
    }

    componentDidUpdate() {
    console.log('Component Did Update');
  }

  componentWillUnmount() {
    console.log('Component Will Unmount');
  }

    render(){
        const {role,location} = this.props;
        const {count} = this.state;

        // console.log(this.props.name+"child render");
        const {login} = this.state.userInfo;

        return (
            <div className="contributors-card">
                <button onClick={() => {

                    //NEVER UPDATE STATE VARIABLES DIRECTLY
                    // this.state.count = this.state.count + 1;

                    // here we use setState like this we assign update to that variable by the the help of setSate
                    this.setState({
                    // * USE setState() method instead
                        count:this.state.count + 1
                    });
                }}>Count Increase</button>

                {/* // * accessing the state variable */}
                {/* <h1>Count: {this.state.count}</h1> */}
                <h1>Count: {count}</h1>
                <h2>Name: {login}</h2>
                <h3>Role: {role}</h3>
                <h3>Location: {location}</h3>
                <h3>Contact: @adarssh.5</h3>
            </div>
            
        );
    }
}

export default User;

// In class based component there is two phase 
// Render Phase
// Commit Phase
// https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/


// Suppose the Parent Component is also Class based Component then 
// How the process of LifeCycle Works
//    Parent Constructor method
//    Parent Render method
//     - Child Constructor method
//     - Child Render method
//     - Child componentDidMount method
//    Parent componentDidMount method

// If there are two child how LifeCycle Works
//    Parent Constructor method
//    Parent Render method
//     - Child 1 Constructor method
//     - Child 1 Render method
//     - Child 2 Constructor method
//     - Child 2 Render method
//     - Child 1 componentDidMount method
//     - Child 2 componentDidMount method
//    Parent componentDidMount method



/* ****************************************************************
 *
 *
 * ----- Mounting CYCLE -----
 *   Constructor (dummy)
 *   Render (dummy)
 *       <HTML Dummy></HTML>
 *   Component Did Mount
 *       <API Call>
 *       <this.setState> - State variable is updated
 *
 * ----- UPDATE CYCLE -----
 *       render(API data)
 *       <HTML (new API data)>
 *   Component Did Update
 *   Component Will Unmount
 *
 *
 * Life Cycle Diagram Website Reference: https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/
 */