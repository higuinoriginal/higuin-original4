


// CADASTRO DOS PRODUTOS
const products = [
    { id: 1, name: "Camisa MCD Anjos", price: 230.00 },
    { id: 2, name: "Camiseta Letreiro Preta", price: 230.00 },
    { id: 3, name: "Camiseta Letreiro Branca", price: 230.00 },
    { id: 4, name: "Bermuda Renascentista", price: 279.99 },
    { id: 5, name: "Bermuda Olhos Místicos", price: 279.99 },
    { id: 6, name: "Bermuda Floral Cobre", price: 279.99 },
    { id: 7, name: "Bermuda Graffiti Skulls", price: 279.99 },
    { id: 8, name: "Camiseta Koi Branca", price: 230.00 },
    { id: 9, name: "Manga Longa Dark", price: 230.00 }
];

// CARRINHO
let cart = [];

// ADICIONAR PRODUTO
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) {
        alert("Produto não encontrado!");
        return;
    }

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(`${product.name} foi adicionado ao carrinho!`);
}

// ATUALIZAR CARRINHO
function updateCart() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.textContent = totalItems;
    }

    const cartTotal = document.getElementById("cart-total");

    if (cartTotal) {
        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        cartTotal.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }
}

// REMOVER PRODUTO
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}
