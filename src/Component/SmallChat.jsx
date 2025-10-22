import React from 'react'
import MainComponent from './MainComponent';

export default function SmallChat() {
    let [handelstate, sethandelstate] = React.useState(false);;


    return (
        <div>
            <h1>Hello</h1>
            <p>This is a small chat component.</p>

            <button onClick={() => sethandelstate(!handelstate)} style={{ padding: '10px', margin: '10px', borderRadius: "90px" }}>Click Me For Chat</button>

            {handelstate ?
            <MainComponent/>
            :null
        }



        </div>
    )
}
