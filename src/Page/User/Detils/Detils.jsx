import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Detils() {
    const [product , setProducts] = useState({});
    const {id} = useParams();
    const getDetils = async ()=>{
  const {data} = await axios.get(`https://forkify-api.jonas.io/api/v2/recipes/${id}`);
        setProducts(data.data.recipe);
    }

    useEffect(()=>{
        getDetils();
    },[id])

  return (
    <div className="container">
        <div className="row">
            {           
                    <div className="col">
                        <div className="card d-flex justify-content-center align-items-center">
                            <div className="card-title">
                                <h2>{product.title}</h2>
                            </div>
                            <div className="img-fluid d-block mx-auto my-3">
                                <img src={product.image_url}/>                                
                            </div>
                            <div className="card-footer">
                                <span>{product.publisher}</span>
                            </div>

                        </div>
                    </div>

                
                
            }
        </div>
    </div>
  )
}
