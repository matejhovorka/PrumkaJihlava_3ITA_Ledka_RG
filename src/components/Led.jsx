import { useState, useEffect } from 'react';

export default function Led() {
    const [Red, setRed] = useState(false);
    const [Green, setGreen] = useState(false);
    const [Vysledek, setVysledek] = useState('#000000');
    
    useEffect(() => {           
                if(Red && Green) setVysledek('#ffff00');
                else if(Red) setVysledek('#ff0000');
                else if(Green) setVysledek('#00ff00');
                else setVysledek('#000000');
            
      }, [Red, Green]);
      

    
    return (
        <div>
            <h1>Ledka RG</h1>
           
            <div style={{border:'5px solid black', borderTopLeftRadius: '125px', borderTopRightRadius: '125px', backgroundColor: Vysledek, height: '250px', width: '250px', color: 'white'}}></div>
            <br />
            <button onClick={() => setRed(!Red)}>RED {Red ? 'ON' : 'OFF'}</button>
            <button onClick={() => setGreen(!Green)}>GREEN {Green ? 'ON' : 'OFF' }</button>
            <br />
            
        </div>
    )
  }
 


 