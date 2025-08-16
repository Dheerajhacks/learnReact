import profilePic from './assets/react.svg'

export default function Card(){
    return(
        <div className="card">
            <img className='card-image' src={profilePic} alt="profile pic" ></img>
            <h2 className='card-title'>Dheeru</h2>
        <p>I am learning react</p>
        </div>
    )
}