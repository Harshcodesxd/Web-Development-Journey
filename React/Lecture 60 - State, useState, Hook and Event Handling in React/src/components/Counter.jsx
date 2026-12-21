import { useState } from "react";

function Counter({ printCountValue}) {
    // we can't modify | Change props coz ye kisi or n diye h.    props are immutable
    // useState() //state ko manage krega ye hook -> internal data of component  || state changes with time.     states are mutable

    // const result = useState(0) // if you put nothing will give undefined in initial value

    // const result = useState(0);
    // const value = result[0];
    // const setValue = result[1];
    // OR
    let [value, setValue] = useState(0); // we use this in industry array destructuring.
    // const [theme , setTheme] = useState("dark") // this is convention taki easy to read ho settheme theme ko hi change krega na ki theme ko
    // const [user , setUser] = useState({})       // this is convention taki easy to read ho setUser user ko hi change krega na ki theme ko

    // let count = 0; // normal variable

    printCountValue(value)

    function increment() {
        // count++;
        // setValue(value + 1);
        // setValue(value + 1);
        // setValue(value + 1); // it will produce only 1 as output.

         setValue((prev) => prev + 1); 
         printCountValue(++value)
        //  setValue((prev) => prev + 1); 
        //  setValue((prev) => prev + 1); // prev means last value konsi update hui h it will ask always phele kya update hui h 


        //  setValue(value++);  // post increment 
        //  setValue(value++);  
        //  setValue(value++);  

        //  setValue(++value);  // pre increment 
        //  setValue(++value);  
        //  setValue(++value);  

        
    }
    function decrement() {
        // count--;
        // setValue(value--);

         setValue((prev) => prev - 1);
         printCountValue(--value)
    }

    return (
        <div>
            <h1>Counter</h1>

            <button onClick={increment}>+</button>
            <p>{value}</p>
            <button onClick={decrement}>-</button>
        </div>
    );
}

export default Counter;
