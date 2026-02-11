import produtos from "../Produtos"
import "../css/CatalogoProdutos.css"
import Banner from "../Banner"
import ProdutoImg from "../images/ProdutoImg.jpg"
export default function Catalogo() {



    return (
        <div className="geral">

            <Banner />

            <div className="catalogo">

                {produtos.map((elem, i) => {
                    return (
                        <div className="divProduto" key={"prod-" + i}>
                            <img src={ProdutoImg} alt="foto Do prod" />
                            <p className="nomeProd">{elem.nome}</p>
                            <p className="precoProd">R${elem.preco.toFixed(2)}</p>
                            <p className="descricaoProd" >{elem.desc}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}