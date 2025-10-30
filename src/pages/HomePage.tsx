import { useRef } from "react";
import Logo from "../assets/rewearlogo.png";
import "../styles/homepage.scss";

export function HomePage() {
  const produtosPopulares = [
    { id: 1, nome: "Casaco Vintage", imagem: "/roupa.jpg", preco: "45 €" },
    { id: 2, nome: "Camisa Oversized", imagem: "/roupa.jpg", preco: "25 €" },
    { id: 3, nome: "Calças Cargo", imagem: "/roupa.jpg", preco: "35 €" },
    { id: 4, nome: "Blusão de Ganga", imagem: "/roupa.jpg", preco: "40 €" },
    { id: 5, nome: "T‑Shirt Tie‑Dye", imagem: "/roupa.jpg", preco: "20 €" },
    { id: 6, nome: "Saia Casual", imagem: "/roupa.jpg", preco: "30 €" },
    { id: 7, nome: "Sapatilhas Brancas", imagem: "/roupa.jpg", preco: "60 €" },
    { id: 8, nome: "Mala Crossbody", imagem: "/roupa.jpg", preco: "50 €" },
  ];

  const carrosselRef = useRef<HTMLDivElement>(null);

  const slide = (direcao: "esquerda" | "direita") => {
    if (!carrosselRef.current) return;
    const container = carrosselRef.current;
    const largura = container.querySelector(".item")?.clientWidth || 200;
    const gap = 24; // gap definido no CSS (1.5rem ~ 24px)
    const scrollAmount = largura + gap;
    if (direcao === "direita") {
      container.scrollLeft += scrollAmount * 2; // mover 2 itens
    } else {
      container.scrollLeft -= scrollAmount * 2;
    }
  };


  return (
    <main className="home">
      <section className="hero">
        <img src={Logo} alt="Rewear" className="hero__logo" />
      </section>

      <section className="mais-procurados">
        <h2>Mais Procurados</h2>
        <div className="carrossel-container">
          <span className="seta esquerda" onClick={() => slide("esquerda")}>&lt;</span>
          <div className="galeria" ref={carrosselRef}>
            {produtosPopulares.map((produto) => (
              <div className="item" key={produto.id}>
                <img src={produto.imagem} alt={produto.nome} />
                <h3>{produto.nome}</h3>
                <span>{produto.preco}</span>
              </div>
            ))}
          </div>
          <span className="seta direita" onClick={() => slide("direita")}>&gt;</span>
        </div>
      </section>
    </main>
  );
}
