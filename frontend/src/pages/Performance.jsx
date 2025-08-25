import React,{ useEffect, useState } from "react";
import axios from "axios";
import "./backg.css";
import Navbar2 from "./Navbar2";


const Performance=()=>{
    const [graphUrl, setGraphUrl] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/graph', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(response => setGraphUrl(response.data))
      .catch(error => console.error('Error fetching graph URL:', error));
  }, []);

    return(
        <section className="backg">
            <Navbar2/>
            <div className="mt-5" style={{color:'white'}}>
                <h2 className="text-center">Performance</h2>
                {graphUrl ?( <>
                            <img src={graphUrl.graph_url1} alt="Generated Graph" style={{width:'500px', padding:'10px'}} /> 
                            <img src={graphUrl.graph_url2} alt="Generated Graph" style={{width:'500px', padding:'10px'}} />
                            <img src={graphUrl.graph_url3} alt="Generated Graph" style={{width:'500px', padding:'10px'}} />  
                            </>)
                : <p>Loading...</p>}
            </div>
        </section>
    )
};
export default Performance;     