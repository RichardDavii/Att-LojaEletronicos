import "./css/Header.css"
import type ChildProps from "./Schema/ChildProps"


export default function Header(props: ChildProps) {


    return (
        <header>
            <p onClick={() => props.setAba(1)}>Home</p>
            <p onClick={() => props.setAba(2)}>Produtos</p>
            <p onClick={() => props.setAba(3)}>Carrinho</p>
        </header>
    )
}