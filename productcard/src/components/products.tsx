
type product = {
    img: string
    proname: string
    proyear: string
    price: string
    plusicon:  string
    brand: string
}

export default function Products({img, proyear, price, plusicon, proname, brand}: product) {
    return (
        <div className="box">
            <img className="img" src={img} alt="shoe1 img" />
            <div className="prodetails">
                <div className="info">
                <h3>{proname}</h3>
                <h3>{proyear}</h3>
                <h4>{brand}</h4>
                <h3>{price}</h3>
                </div>
                <div className="icon-box">
                    <img className="icon" src={plusicon} alt="" />
                </div>
            </div>
        </div>
    )
}