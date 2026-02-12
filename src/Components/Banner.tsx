import { useState } from "react"
import "./css/Banner.css"
import Img from "./images/Img.webp"
import Img2 from "./images/Img2.png"
import Img3 from "./images/Img3.png"


export default function Banner() {

    const [numImg, setNumImg] = useState<number>(0);

    const imgs = [Img, Img2, Img3]

    const verificaNumImg = (i: number) => {
        if (i >= 0 && i <= 2) {
            setNumImg(i);
        }
    }

    return (
        <div className="banner">

            <button style={{background:"none"}} className="seta esquerda" onClick={() => verificaNumImg(numImg - 1)}>&#10094;</button>

            <img
                src={imgs[numImg]}
                alt="Banner Promocional"
                className="bannerImg"
            />

            <button className="seta direita" style={{background:"none"}} onClick={() => verificaNumImg(numImg + 1)}>&#10095;</button>

        </div>
    )


}