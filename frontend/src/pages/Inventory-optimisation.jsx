import React, { useEffect, useState }from 'react';
import axios from "axios";
import "./backg.css";
import Navbar2 from './Navbar2';

const Inventory_optimisation=()=>{
  const [graphUrl, setGraphUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/demand', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(response => {setGraphUrl(response.data);
                        setLoading(false);} )
      .catch(error => console.error('Error fetching graph URL:', error));
  }, []);
  console.log(graphUrl)
    if (loading) {
      return (
          <div>Loading...</div>  // You can replace this with a more elegant loading UI like a spinner
      );
  }
    return(
      <section className='backg'>
      <Navbar2/>  
      <h1 className='text-center mt-5' style={{color:'white'}}>Inventory optimisation</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h2 className="text-center" style={{color:'white'}}>Demand Forecast</h2>
          <div>
                 {graphUrl ?(<>
                  <img src={graphUrl.graph_url} alt="Generated Graph" style={{height:'500px',width:'600px', padding:'20px',marginLeft:'70px'}} />
                  </>)
                : <p>Loading...</p>}
          </div>
      </div>
      <div className='text-center' style={{color:'white', flex: 1 }}>
      <h3>Shelf Space Allocation</h3>
        <table className='mt-4' border="1" style={{ width: '95%'}}>
          <thead>
            <tr>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ccc' }}>Product Name</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ccc' }}>Stock Turnover Ratio</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ccc' }}>Revenue Contribution</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ccc' }}>Shelf Space Allocation</th>
            </tr>
          </thead>
          <tbody>
            {graphUrl.shelfData ? (
                            graphUrl.shelfData.map((item, index) => (
                                <tr key={index}>
                                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.product_name}</td>
                                    <td style={{ padding: '10px',border: '1px solid #ccc' }}>{item.stock_turnover_ratio}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{item.revenue_contribution}</td>
                                    <td style={{ padding: '10px',border: '1px solid #ccc' }}>{item.shelf_space_allocation}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '10px' }}>No data available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
      </div>
    </section>
    )
};
export default Inventory_optimisation;