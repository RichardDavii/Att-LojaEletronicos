import type Produto from "../Schema/Produto"

export default function InfoProduto() {

    const dataProducts = () => {

        const dataLocalStorage = localStorage.getItem("paginaProd") ?? ""

        if (dataLocalStorage) {
            var produto: Produto = JSON.parse(dataLocalStorage)

            return (
                <div className="infoProduto">
                    <p>{produto.nome}</p>
                    <p>R${produto.preco.toFixed(2)}</p>
                    <p>{produto.desc}</p>
                </div>
            )

        }

    }

    return (
        <div className="produto">

            <div className="imgProduto">
                <img alt="img" />
            </div>

            {dataProducts()}


        </div>
    )


}




