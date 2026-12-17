import {Link} from 'react-router-dom'

function Pagenotfound(){
    return(
        <>
        <h1>Pagenotfound</h1>
        <p>The page u are looking for doesnot exist</p>
        <Link to = "/">Go back to home page</Link>
        </>
    )
}export default Pagenotfound;