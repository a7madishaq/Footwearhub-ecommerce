"use client";

import { useEffect , useRef } from "react";
import { FaShoppingCart } from "react-icons/fa";

interface TypesProps {

    setCategory : (category : string) => void;
    setPriceRange : (priceRange : string) => void;
    setColor : (color : string) => void;
}

export const Types = ({setCategory , setPriceRange , setColor} : TypesProps) => {

    const checkedByDefultInCategory = useRef(null);
    const checkedByDefultInPrice= useRef(null);
    const checkedByDefultInColor = useRef(null);

    useEffect(() => {

        checkedByDefultInCategory.current.checked = true;
        checkedByDefultInPrice.current.checked = true;
        checkedByDefultInColor.current.checked = true;
    } , []);

    const handleChangeInCategory = (e : React.ChangeEvent<HTMLInputElement>) => {

        setCategory(e.target.value);
    }

    const handleChangeInPrice = (e : React.ChangeEvent<HTMLInputElement>) => {

        setPriceRange(e.target.value);
    }

    const handleChangeInColor = (e : React.ChangeEvent<HTMLInputElement>) => {

        setColor(e.target.value);
    }

    return <div  style={{display : 'flex'}}>
        
        <div style={{display : 'flex' , flexDirection : 'column' , gap : '20px'}}>

            <div style={{display : 'flex' , justifyContent : 'center' , alignItems : 'center' , padding:'10px'}}><FaShoppingCart style={{color : 'gray' , fontSize : '30'}}/></div>

            <div style={{display : 'flex' , flexDirection : 'column' , gap : '10px'}}>
                <h2 className="text-2xl font-semibold">Category</h2>
                <div style={{display : 'flex' , flexDirection : 'column' , gap : '3px' , fontSize : '1rem'}}>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" ref={checkedByDefultInCategory} value="All" name="type1" id="all1" onChange={handleChangeInCategory}/><label htmlFor="all1">All</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="sneakers" name="type1" id="Sneakers" onChange={handleChangeInCategory}/><label htmlFor="Sneakers">Sneakers</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="flats" name="type1" id="Flats" onChange={handleChangeInCategory}/><label htmlFor="Flats">Flats</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="sandals" name="type1" id="Sandals" onChange={handleChangeInCategory}/><label htmlFor="Sandals">Sandals</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="heels" name="type1" id="Heels" onChange={handleChangeInCategory}/><label htmlFor="Heels">Heels</label></div>
                </div>
            </div>

            <div style={{display : 'flex' , flexDirection : 'column' , gap : '10px'}}>
                <h2 className="text-2xl font-semibold">Price</h2>
                <div style={{display : 'flex' , flexDirection : 'column' , gap : '3px' , fontSize : '1rem'}}>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" ref={checkedByDefultInPrice} value="All" name="type2" id="all2" onChange={handleChangeInPrice}/><label htmlFor="all2">All</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="0-50" name="type2" id="p1" onChange={handleChangeInPrice}/><label htmlFor="p1">$0 - $50</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="50-100" name="type2" id="p2" onChange={handleChangeInPrice}/><label htmlFor="p2">$50 - $100</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="100-150" name="type2" id="p3" onChange={handleChangeInPrice}/><label htmlFor="p3">$100 - $150</label></div>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" value="over-150" name="type2" id="p4" onChange={handleChangeInPrice}/><label htmlFor="p4">Over $150</label></div>
                </div>
            </div>

            <div style={{display : 'flex' , flexDirection : 'column' , gap : '10px'}}>
                <h2 className="text-2xl font-semibold">Color</h2>
                <div style={{display : 'flex' , flexDirection : 'column' , gap : '3px' , fontSize : '1rem'}}>
                    <div style={{display : 'flex' , gap : '7px'}}><input type="radio" ref={checkedByDefultInColor} value="All" name="type3" id="all3" onChange={handleChangeInColor}/><label htmlFor="all3">All</label></div>
                    <div style={{display : 'flex' , gap : '7px' , accentColor : 'black'}}><input type="radio" value="black" name="type3" id="Black" onChange={handleChangeInColor}/><label htmlFor="Black">Black</label></div>
                    <div style={{display : 'flex' , gap : '7px' , accentColor : 'blue'}}><input type="radio" value="blue" name="type3" id="Blue" onChange={handleChangeInColor}/><label htmlFor="Blue">Blue</label></div>
                    <div style={{display : 'flex' , gap : '7px' , accentColor : 'red'}}><input type="radio" value="red" name="type3" id="Red" onChange={handleChangeInColor}/><label htmlFor="Red">Red</label></div>
                    <div style={{display : 'flex' , gap : '7px' , accentColor : 'green'}}><input type="radio" value="green" name="type3" id="Green" onChange={handleChangeInColor}/><label htmlFor="Green">Green</label></div>
                    <div style={{display : 'flex' , gap : '7px' , accentColor : 'white'}}><input type="radio" value="white" name="type3" id="White" onChange={handleChangeInColor}/><label htmlFor="White">White</label></div>
                </div>
            </div>

        </div>

    </div>
}
