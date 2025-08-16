
import photo from './assets/react.svg'

function ProfilePic(){
    const handleClick = (e) => e.target.style.display = 'none';
    return (<>
    <img onClick={(e)=>{handleClick(e)}} src={photo} alt="profile" ></img>
    </>)
}
export default ProfilePic;