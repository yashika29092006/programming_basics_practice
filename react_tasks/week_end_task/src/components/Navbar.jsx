import "../LandingPage.css"
import logo from '../assets/logo.png'
import insta1 from '../assets/social_light1.png'
import facebook from "../assets/social_light2.png"


function Navbar(){
  return(
    <div className="nav">
      <nav className="navbar" >
        <div className="logo_name">
        <img src={logo} alt="error"/>
        <p className="logo_letter">Logo</p>
        </div>
        <div className="social">
          <img src={insta1} alt="error"/>
          <img src={facebook} alt="error"/>
        </div>
      </nav>
    </div>
  )
}
export default Navbar;