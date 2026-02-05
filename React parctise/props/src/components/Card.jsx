import React from 'react'

import Button from './Button'
import { Bookmark } from 'lucide-react'

const Card = (prop) => {
    return (
        <div >

            <div className="card">
                <div> <div className="top">

                    <img src={prop.image} alt="" />
                    <Button name="Save" icon={<Bookmark />} />
                </div>
                    <div className="center">
                        <h3>{prop.name} <span>{prop.time}</span></h3>
                        <h2>{prop.job}</h2>
                        <div className='tag'>
                            {prop.tag.map((item, index) => (
                                <h4 key={index}>{item}</h4>
                            ))}
                        </div>

                        {prop.points.map((item, index) => (
                            <ul className='points' >
                                <li key={index}>{item}</li>
                            </ul>
                        )
                        )
                        }



                    </div>

                </div>
                <div className="bottom">
                    <div className="salary">
                        {prop.salary.map((item, index) => (
                            <h3 key={index}>{item}</h3>
                        ))}
                    </div>
                    <Button name="Apply Now" icon={null} />

                </div>

            </div>
        </div >
    )
}

export default Card





// import React from 'react'
// import Button from './Button'

// function Card(prop) {
//     return (
//         <div>
//             <div className="card">
//                 <img src={prop.image} alt="" className="image" />
//                 <h1 className="name">{prop.name}</h1>
//                 <p className="info">{prop.info}</p>
//                 <Button text="Contact Me" />
//                 <Button text="View Profile" />
//             </div>

//         </div >
//     )
// }

// export default Card