const product = [
    {
        id: 1,
        name: "TV",
        price: 2000.0
    },
    {
        id: 2,
        name: "Computador",
        price: 3000.0
    },
]

export function findProduct(id: Number) {
    return product.find(x => x.id == id);
}