import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Searchbar.css';
import  { useState } from 'react';


export default function Searchbar() {
    const [ city, setCity] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "1c5c6b82e9eee8e05caebb5ab872abf7";

    let getWatherInfo = async() => {
       let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsionResponse = await response.json();
       console.log(jsionResponse);

       let result ={
        temp: jsionResponse.main.temp,
        tempMin : jsionResponse.main.temp_min,
        tempMax : jsionResponse.main.temp_max,
        humidity : jsionResponse.main.humidity,
        feelsLike: jsionResponse.main.feels_like,
        weather : jsionResponse.weather[0].description,
       };
       console.log(result);
    };

    function handleChange (evt)  {
        evt.preventDefault()
        setCity(evt.target.value);
        console.log(city);
    };
       
    const handleSubmit = (evt) => {
        try{
         evt.preventDefault();
        getWatherInfo();           
        }catch(err){
            console.log(err);
        };

    };

    return (
        <div className='Serchbox'>
          <h1>Material UI</h1>
           <form onSubmit={handleSubmit} >
            <TextField  label="City name" variant="outlined"  required value={city} onChange={handleChange}/>
            <br /><br />
            <Button variant="contained" type='submit' >Search</Button>
           </form>          
        </div>
    )
}

