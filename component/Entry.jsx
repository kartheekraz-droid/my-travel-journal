export default function Entry(props) {
 

    return (
        <article className="journal-entry">
            <div className="main-image-container">
            <img  className="main-image"
             src={props.img.src} 
             alt={props.img.alt} />
            
            </div>
            
            <div>
                <div className="location">
               <img  className="marker-icon" src="../assets/marker.png" alt="marker icon" />
               <span>{props.country}</span>
                   <a className="google-maps-link" href= {props.googleMapsLink} target="_blank" rel="noopener noreferrer">
                View on Google Maps
                  </a></div>
                  <h2>{props.title}</h2>
                  <p> {props.description}</p>
            </div>
                      
            
        </article>
    )
}