import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  const [products , setProducts] = useState([]);

  const getPizza = async ()=>{
    const {data} = await axios.get(`https://forkify-api.jonas.io/api/v2/recipes?search=pizza`);
    setProducts(data.data.recipes)
    
  }

  useEffect(()=>{

    getPizza();
  },[]);
  return (
    <>
    
    
    <div className="container mt-5">
      <div className="row"> 
        {
          products.map(pro=>{
            return(
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex">
                <div className="card h-100 ">
                   <img src={pro.image_url} className="card-img-top"/>
                   <div className="card-body flex-grow-1">
                    <h2 className='title-card fs-5'>{pro.publisher}</h2>
                   </div>
                   <div className="card-footer d-flex justify-content-center">
                    <Link className='btn btn-dark' to={`/${pro.id}`}>detiles</Link>
                   </div>
                  
                </div>
                

              </div>
            )
          })


      
          }
        
      </div>
      </div></>
  )
}
