import "../css/Carrinho.css";
import { useEffect, useState } from "react";
import ImgProd from "../images/ProdutoImg.jpg"
import type { produto } from "../Schema/Produto";
import toast, { Toaster } from "react-hot-toast";

export default function Carrinho() {

    const produtosNoCarrinho_Inicial = sessionStorage.getItem("carrinho") ?? "[]";

    const [produtos, setProdutos] = useState<Array<produto>>(JSON.parse(produtosNoCarrinho_Inicial));
    const [total, setTotal] = useState<number>(0.0);


    useEffect(() => {
        let vlrTotal: number = 0.0
        produtos.map((elem) =>
            vlrTotal += (elem.preco * elem.quantidade)
        )
        setTotal(vlrTotal);

    }, [produtos])



    const removerProduto = (i: number) => {
        const produtosCarrinho: Array<produto> = JSON.parse(sessionStorage.getItem("carrinho") ?? "");
        produtosCarrinho.splice(i, 1)

        setProdutos(produtosCarrinho);
        sessionStorage.setItem("carrinho", JSON.stringify(produtosCarrinho))
        toast.success("Produto removido!")

    }

    const removerCarrinho = () => {
        sessionStorage.setItem("carrinho", "[]")
        setProdutos([])
        toast.success("Carrinho limpo!")
    }

    return (
        <div className="divCarrinho">

            <Toaster position="top-right"  />
            <div className="divLimparCarrinho">
                <button className="btnLimpar" onClick={() => removerCarrinho()}>Remover Tudo</button>
            </div>
            <div className="produtosCarrinho">
                {produtos.map((elem, i) => {

                    return (
                        <div className="produtoCarrinho" key={i}>
                            <div className="divImgProduto">
                                <img src={ImgProd} />
                            </div>

                            <p className="nomeProduto">{elem.nome}</p>
                            <p className="valorProduto">R$ {elem.preco.toFixed(2)}</p>
                            <p className="quantidadeProduto">x{elem.quantidade}</p>
                            <button className="btnRemover" onClick={() => removerProduto(i)}>Remover</button>

                        </div>
                    )
                })}
            </div>

            <div className="infoValor">
                SubTotal : R$ {total.toFixed(2)}
            </div>



        </div>
    )
}