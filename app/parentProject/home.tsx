"use client";

import { AiFillShopping , AiFillStar} from "react-icons/ai";
import { Types } from '@/components/Types';
import { Search } from '@/components/Search';
import { Navigation } from '@/components/Navigation';
import { useState } from 'react';
import { motion } from "framer-motion";

interface printDataInterface {

  id : string;
  img : string;
  title : string;
  company : string;
  category : string;
  color : string;
  prevPrice : number;
  newPrice : number;
  reviews : number;
  starRating : number;
}

const App = ({initialData} : {initialData : printDataInterface[]}) => {
 
  const [printData , setPrintData] = useState<printDataInterface[]>(initialData);
  const [category , setCategory] = useState<string>('All');
  const [priceRange , setPriceRange] = useState<string>('All');
  const [color , setColor] = useState<string>('All');
  const [search , setSearch] = useState<string>('');
  const [typeOfShoes , setTypeOfShoes] = useState<string>('All');
  
  // { 

  // NOTE:
  // Data is fetched once in a Server Component and passed to this Client Component.
  // Since all required data already exists on the client, filtering is handled
  // locally instead of making multiple backend requests on every filter change.
  // This improves performance, reduces network overhead, and simplifies state flow.

  // Previously, multiple fetch functions were calling the `/api/home` POST route 
  // to apply filters on the backend (see app/api/home/route.ts for the full logic).

  // const getCategory = async (prop : string) : Promise<void> => {

  //   setCategory(prop);

  //   try{

  //     const req = await fetch('/api/home' , {

  //       method : 'POST' ,
  //       headers : {"Content-Type": "application/json"} ,
  //       body : JSON.stringify({category : prop , priceRange , color , search , typeOfShoes})
  //     });

  //     const res = await req.json();
      
  //     if(res.success){

  //       setPrintData(res.data);
  //     }
  //     else{

  //       console.error("Error in Getting Data From Route" , res.message);
  //       alert(res.message);
  //     }
  //   }
  //   catch(err){

  //     console.log("Error in Getting Data From Components" , err);
  //   }
  // }

  // const getPriceRange = async (prop : string) : Promise<void> => {

  //   setPriceRange(prop);
    
  //   try{

  //     const req = await fetch('/api/home' , {

  //       method : 'POST' ,
  //       headers : {"Content-Type": "application/json"} ,
  //       body : JSON.stringify({category , priceRange : prop , color , search , typeOfShoes})
  //     });

  //     const res = await req.json();
      
  //     if(res.success){

  //       setPrintData(res.data);
  //     }
  //     else{

  //       console.error("Error in Getting Data From Route" , res.message);
  //       alert(res.message);
  //     }
  //   }
  //   catch(err){

  //     console.log("Error in Getting Data From Components" , err);
  //   }
  // }

  // const getColor = async (prop : string) : Promise<void> => {

  //   setColor(prop);
    
  //   try{

  //     const req = await fetch('/api/home' , {

  //       method : 'POST' ,
  //       headers : {"Content-Type": "application/json"} ,
  //       body : JSON.stringify({category , priceRange , color : prop , search , typeOfShoes})
  //     });

  //     const res = await req.json();
      
  //     if(res.success){

  //       setPrintData(res.data);
  //     }
  //     else{

  //       console.error("Error in Getting Data From Route" , res.message);
  //       alert(res.message);
  //     }
  //   }
  //   catch(err){

  //     console.log("Error in Getting Data From Components" , err);
  //   }
  // }

  // let searchController : AbortController | null = null;

  // const getSearch = async (prop : string) : Promise<void> => {

  //   setSearch(prop);
    
  //   if(searchController){

  //     searchController.abort();
  //   }

  //   searchController = new AbortController();

  //   try{

  //     const req = await fetch('/api/home' , {

  //       method : 'POST' ,
  //       headers : {"Content-Type": "application/json"} ,
  //       body : JSON.stringify({category , priceRange , color , search : prop , typeOfShoes}) ,
  //       signal : searchController.signal
  //     });

  //     const res = await req.json();
      
  //     if(res.success){

  //       setPrintData(res.data);
  //     }
  //     else{

  //       console.error("Error in Getting Data From Route" , res.message);
  //       alert(res.message);
  //     }
  //   }
  //   catch(err){

  //     console.log("Error in Getting Data From Components" , err);
  //   }
  // }

  // const getTypeOfShoes = async (prop : string) : Promise<void> => {

  //   setTypeOfShoes(prop);
    
  //   try{

  //     const req = await fetch('/api/home' , {

  //       method : 'POST' ,
  //       headers : {"Content-Type": "application/json"} ,
  //       body : JSON.stringify({category , priceRange , color , search , typeOfShoes : prop})
  //     });

  //     const res = await req.json();
      
  //     if(res.success){

  //       setPrintData(res.data);
  //     }
  //     else{

  //       console.error("Error in Getting Data From Route" , res.message);
  //       alert(res.message);
  //     }
  //   }
  //   catch(err){

  //     console.log("Error in Getting Data From Components" , err);
  //   }
  // }
  
  // }

  const getCategory = (prop : string) => {

    setCategory(prop);
    let data = initialData;

    if(prop !== "All"){

      data = data.filter((shoes) => shoes.category === prop);
    }

    if(priceRange !== "All"){

      if(priceRange === "0-50"){

        data = data.filter((shoes) => shoes.newPrice > 0 && shoes.newPrice <= 50);
      }
      else if(priceRange === "50-100"){

        data = data.filter((shoes) => shoes.newPrice > 50 && shoes.newPrice <= 100);
      }
      else if(priceRange === "100-150"){

        data = data.filter((shoes) => shoes.newPrice > 100 && shoes.newPrice <= 150);
      }
      else{

        // priceRange === "over-150"
        data = data.filter((shoes) => shoes.newPrice > 150);
      }
    }

    if(color !== "All"){

      data = data.filter((shoes) => shoes.color === color);
    }

    const cleanSearch = search.trim().toLowerCase();

    if(cleanSearch.length){

      data = data.filter((shoes) => shoes.title.toLowerCase().includes(cleanSearch));
    }

    if(typeOfShoes !== "All"){

      data = data.filter((shoes) => shoes.company === typeOfShoes);
    }

    setPrintData(data);
  }

  const getPriceRange = (prop : string) => {

    setPriceRange(prop);
    let data = initialData;

    if(category !== "All"){

      data = data.filter((shoes) => shoes.category === category);
    }

    if(prop !== "All"){

      if(prop === "0-50"){

        data = data.filter((shoes) => shoes.newPrice > 0 && shoes.newPrice <= 50);
      }
      else if(prop === "50-100"){

        data = data.filter((shoes) => shoes.newPrice > 50 && shoes.newPrice <= 100);
      }
      else if(prop === "100-150"){

        data = data.filter((shoes) => shoes.newPrice > 100 && shoes.newPrice <= 150);
      }
      else{

        // prop === "over-150"
        data = data.filter((shoes) => shoes.newPrice > 150);
      }
    }

    if(color !== "All"){

      data = data.filter((shoes) => shoes.color === color);
    }

    const cleanSearch = search.trim().toLowerCase();

    if(cleanSearch.length){

      data = data.filter((shoes) => shoes.title.toLowerCase().includes(cleanSearch));
    }

    if(typeOfShoes !== "All"){

      data = data.filter((shoes) => shoes.company === typeOfShoes);
    }

    setPrintData(data);
  }

  const getColor = (prop : string) => {

    setColor(prop);
    let data = initialData;

    if(category !== "All"){

      data = data.filter((shoes) => shoes.category === category);
    }

    if(priceRange !== "All"){

      if(priceRange === "0-50"){

        data = data.filter((shoes) => shoes.newPrice > 0 && shoes.newPrice <= 50);
      }
      else if(priceRange === "50-100"){

        data = data.filter((shoes) => shoes.newPrice > 50 && shoes.newPrice <= 100);
      }
      else if(priceRange === "100-150"){

        data = data.filter((shoes) => shoes.newPrice > 100 && shoes.newPrice <= 150);
      }
      else{

        // priceRange === "over-150"
        data = data.filter((shoes) => shoes.newPrice > 150);
      }
    }

    if(prop !== "All"){

      data = data.filter((shoes) => shoes.color === prop);
    }

    const cleanSearch = search.trim().toLowerCase();

    if(cleanSearch.length){

      data = data.filter((shoes) => shoes.title.toLowerCase().includes(cleanSearch));
    }

    if(typeOfShoes !== "All"){

      data = data.filter((shoes) => shoes.company === typeOfShoes);
    }

    setPrintData(data);
  }

  const getSearch = (prop : string) => {

    setSearch(prop);
    let data = initialData;

    if(category !== "All"){

      data = data.filter((shoes) => shoes.category === category);
    }

    if(priceRange !== "All"){

      if(priceRange === "0-50"){

        data = data.filter((shoes) => shoes.newPrice > 0 && shoes.newPrice <= 50);
      }
      else if(priceRange === "50-100"){

        data = data.filter((shoes) => shoes.newPrice > 50 && shoes.newPrice <= 100);
      }
      else if(priceRange === "100-150"){

        data = data.filter((shoes) => shoes.newPrice > 100 && shoes.newPrice <= 150);
      }
      else{

        // priceRange === "over-150"
        data = data.filter((shoes) => shoes.newPrice > 150);
      }
    }

    if(color !== "All"){

      data = data.filter((shoes) => shoes.color === color);
    }

    const cleanSearch = prop.trim().toLowerCase();

    if(cleanSearch.length){

      data = data.filter((shoes) => shoes.title.toLowerCase().includes(cleanSearch));
    }

    if(typeOfShoes !== "All"){

      data = data.filter((shoes) => shoes.company === typeOfShoes);
    }

    setPrintData(data);
  }
  
  const getTypeOfShoes = (prop : string) => {

    setTypeOfShoes(prop);
    let data = initialData;

    if(category !== "All"){

      data = data.filter((shoes) => shoes.category === category);
    }

    if(priceRange !== "All"){

      if(priceRange === "0-50"){

        data = data.filter((shoes) => shoes.newPrice > 0 && shoes.newPrice <= 50);
      }
      else if(priceRange === "50-100"){

        data = data.filter((shoes) => shoes.newPrice > 50 && shoes.newPrice <= 100);
      }
      else if(priceRange === "100-150"){

        data = data.filter((shoes) => shoes.newPrice > 100 && shoes.newPrice <= 150);
      }
      else{

        // priceRange === "over-150"
        data = data.filter((shoes) => shoes.newPrice > 150);
      }
    }

    if(color !== "All"){

      data = data.filter((shoes) => shoes.color === color);
    }

    const cleanSearch = search.trim().toLowerCase();

    if(cleanSearch.length){

      data = data.filter((shoes) => shoes.title.toLowerCase().includes(cleanSearch));
    }

    if(prop !== "All"){

      data = data.filter((shoes) => shoes.company === prop);
    }

    setPrintData(data);
  }

  const addShoeToCart = async (id : string) : Promise<void> => {

    const req = await fetch(`/api/cart?id=${id}` , {

      method : "POST" ,
    });

    const res = await req.json();

    if(!res.success){

      alert(res.message);
    }
  }

  return <div className='app-container'>

    <div className='app-left'>
        
      <Types setCategory={getCategory} setPriceRange={getPriceRange} setColor={getColor}/>
        
    </div>
      
    <div className='app-right'>

      <div className='app-top'>

        <Search setSearch={getSearch}/>

      </div>

      <div className='app-mid'>

        <Navigation setTypeOfShoes={getTypeOfShoes}/>

      </div>

      <div className='app-bottom'>

        {

          printData.map(item => {

            return <div key={item.id}>

              <div className='app-box'>

                <div style={{display : 'flex' , justifyContent : 'center' , alignItems : 'center'}}><img src={item.img} alt='a7mad.ishaq' style={{width : '150px'}}/></div>

                <div>{item.title}</div>

                <div style={{display : 'flex' , gap : '10px'}}>

                  <div style={{color : 'gold' , fontSize : '0.9rem' , display : 'flex' , justifyContent : 'center' , alignItems : 'center'}}>

                    {Array(item.starRating ?? 0).fill(null).map((_ , i) => (<AiFillStar key={i}/>))}

                  </div>

                  <div style={{fontSize : '0.9rem'}}>({item.reviews} reviews)</div>

                </div>

                <div style={{display : 'flex' , justifyContent : 'space-between' , alignItems : 'center'}}>

                  <div style={{display : 'flex' , gap : '0.5vw'}}>

                    <div><del>${item.prevPrice}</del></div>
                    <div>${item.newPrice}</div>

                  </div>

                  <div><motion.button whileHover={{scale : 1.2}} whileTap={{ scale: 0.9 }} onClick={() => addShoeToCart(item.id)}><AiFillShopping style={{fontSize : '20px' , color : 'rgb(0 , 0 , 0 , 0.6)'}}/></motion.button></div>

                </div>

              </div>

            </div>

          })

        }

      </div>

    </div>

  </div>
}

export default App;