import produtos from "./css/Produtos"
import "./css/CatalogoProdutos.css"

export default function Catalogo() {



    return (
        <div className="catalogo">
            {produtos.map((elem, i) => {
                return (
                    <div className="divProduto" key={"prod"+i}>
                        <img src="" alt="foto Do prod" />
                        <p className="nomeProd">{elem.nome}</p>
                        <p className="precoProd">R${elem.preco.toFixed(2)}</p>
                        <p className="descricaoProd" >{elem.desc}</p>
                    </div>
                )
            })}
        </div>
    )
}