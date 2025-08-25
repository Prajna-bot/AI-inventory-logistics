import React, { useState, useEffect } from 'react';
import axios from "axios";
import "./backg.css";
import Navbar2 from './Navbar2';

const Supply=()=>{
    const [graphUrl, setGraphUrl] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      axios.get('http://localhost:5000/supply')
        .then(response =>{ setGraphUrl(response.data);
                           setLoading(false);       
        })
        .catch(error => console.error('Error fetching graph URL:', error));
    }, []);
    console.log(graphUrl)

    
    if (loading) {
      return (
          <div>Loading...</div>
      );
    }
    return(
      <section className='backg'>
      <Navbar2/>  
      <div className="mt-5" style={{color:'white'}}>
                <h2 className="text-center">Supply chain: Route Optimisation</h2>
                {graphUrl ?( <>
                            <h3 className="text-center">Map plot</h3>
                            <img src={graphUrl.data.map} alt="Generated Graph" style={{height:'450px', padding:'10px', marginLeft:'350px'}} />  
                            <br/> 
                            <h6 className="text-center">Approximate Time: {graphUrl.data.min_time} mins
                                <br/>
                                Approximate Distance: {graphUrl.data.distance} meters
                            </h6>
                            </>)
                : <p>Loading...</p>}
            </div>
      </section>
    )
};
export default Supply;