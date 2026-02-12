import { useState } from "react"
import type { produto } from "../Schema/Produto";
import produtos from "../Produtos";
import Img from "../images/ProdutoImg.jpg";
import "../css/BuscaProdutos.css"
import type ChildProps from "../Schema/ChildProps";

export default function BuscaProdutos(props: ChildProps) {



    const [produtosFilter, setProdutosFilter] = useState<Array<produto>>(produtos);
    const [produtoDigitado, setProdutoDigitado] = useState<string>("");


    const filtrarProdutos = () => {

        if (produtoDigitado == "" && produtosFilter != produtos) return setProdutosFilter(produtos);

        var PRODUTODIGITADO = produtoDigitado.toUpperCase();

        setProdutosFilter(produtos.filter((elem) => elem.nome.toUpperCase().includes(PRODUTODIGITADO)));

    }
    const redirecionarPaginaProduto = async (i: number) => {
        sessionStorage.setItem("paginaProd", JSON.stringify(produtos[i]))
        props.setAba(4);
    }

    return (
        <div className="divProdutos">
            <div className="barraBusca">
                <input type="text" placeholder="Digite o nome do produto"
                    onChange={(e) => setProdutoDigitado(e.target.value)} />

                <button onClick={() => filtrarProdutos()}>Buscar</button>
            </div>


            <div className="produtos">
                {produtosFilter.map((elem, i) => {
                    return (
                        <div className="divProduto" key={"prod-" + i}>
                            <img src={Img} alt="foto Do prod" />
                            <p className="nomeProd">{elem.nome}</p>
                            <p className="precoProd">R${elem.preco.toFixed(2)}</p>
                            <p className="descricaoProd" >{elem.desc}</p>
                            <button onClick={() => redirecionarPaginaProduto(i)}>View</button>
                        </div>
                    )
                })}
            </div>


        </div>
    )

}