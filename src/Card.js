export default function Card({value}){                
    return(
        <>
            <div className="image_setion">
                <img src={value.image} height={"200px"} width={"150px"}></img>
            </div>
            <div className="details_section">
                <h2>{value.title}</h2>
                <p>{value.reviews}</p>
                {
                    value.details.map((item,index)=>{
                        return(
                            <div key={index}>
                              <li>{item}</li>
                            </div>
                        )
                    })
                }
                <p style={{color:"green"}}>{value.offers.exchangeOffer}</p>
                <p style={{color:"green"}}>{value.offers.bankOffer}</p>
            </div>
            <div className="price_section">
                <h3>{value.price}</h3>
                <p className="textDeco">{value.originalPrice}</p>
                <p style={{color:"green"}}>{value.discount}</p>
            </div>
        </>
    )
}