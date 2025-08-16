

function UserGreeting(props){
    if(props.isLoggedIn){
        return <h2>Yes you are logged in {props.userName}</h2>
    }
        return <h2>Please log in</h2>
}
export default UserGreeting;