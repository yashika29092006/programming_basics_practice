import {useContext} from 'react'
import UserContext from './UserContext'
import "../App.css"

function Profile(){
    const userName = useContext(UserContext);
    return(
        <div>
            <h2>Username</h2>
            <p>{userName}</p>
        </div>
    )

}
export default Profile;