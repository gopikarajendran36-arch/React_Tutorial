import PropTypes from 'prop-types'

function Course(props){
//if we use if-else statement here,otherwise props.name
//now remove rating for seen button

    let purchased=false;
    
    function BuyCourse(discount){
        console.log(props.name,"purchased with",discount,"% discount");
        purchased = true;
        console.log(purchased);
    }

    return(
        props.name && <div className="card">
            <img src={props.image} alt={props.name} />
            <h3>{props.name}</h3>
            <p>{props.price}</p> 
            <button onClick={(event)=> {BuyCourse(20)}}>Buy Now</button>
            <p>{purchased ? "Already purchased" : "Get it now"}</p>
        </div> 
    );
}

Course.propTypes = {
    name: PropTypes.string,
    rating: PropTypes.number,
    show: PropTypes.bool
}

export default Course
