import toast, { Toaster } from "react-hot-toast";
import type ChildProps from "../Schema/ChildProps";
import type { produto } from "../Schema/Produto"
import "../css/InfoProduto.css"
import ImgProd from "../images/ProdutoImg.jpg"

export default function InfoProduto(props: ChildProps) {

    const adicionarCarrinho = () => {

        const produto: produto | string = sessionStorage.getItem("paginaProd") ?? "";
        const carrinho = sessionStorage.getItem("carrinho") ?? "";
        var novoCarrinho: Array<produto> = [];

        if (!carrinho || carrinho == "[]") {
            novoCarrinho.push(JSON.parse(produto));
            sessionStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
            toast.success("Produto adicionado ao carrinho!");

            return;
        }

        let indice = -1;

        novoCarrinho = JSON.parse(carrinho);

        novoCarrinho.map((elem, i) => {

            if (elem.id == JSON.parse(produto).id) {
                indice = i;
            }

        })

        if (indice >= 0) {
            novoCarrinho[indice].quantidade += 1;
            sessionStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
        } else {
            novoCarrinho.push(JSON.parse(produto));
            sessionStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
        }
        toast.success("Produto adicionado ao carrinho!");
    }


    const dataProducts = () => {

        const dataLocalStorage = sessionStorage.getItem("paginaProd") ?? ""

        if (dataLocalStorage || dataLocalStorage != "[]") {
            var produto: produto = JSON.parse(dataLocalStorage)

            return (
                <div className="infoProduto">
                    <p>{produto.nome}</p>
                    <p>R${produto.preco.toFixed(2)}</p>
                    <p>{produto.desc}</p>

                    <button onClick={() => adicionarCarrinho()}>Carrinho</button>

                    <Toaster position="top-right"/>
                </div>
            )

        }

    }

    return (
        <div className="produto">

            <div className="imgProduto">
                <img alt="img" src={ImgProd} />
            </div>

            {dataProducts()}


        </div>
    )


}




