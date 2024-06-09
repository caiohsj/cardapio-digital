import { IProduct } from "@/interfaces/data/product";

export const products: IProduct[] = [
  {
    id: 1,
    group_id: 1,
    uuid: "prod-1",
    nome: "Pizza de calabresa",
    descricao: "Mussarela , requeijão , presunto tomate e orégano",
    img: "https://sgnh.com.br/wp-content/uploads/2021/07/pizza_calabresa.png",
    valor: 45.90
  },
  {
    id: 2,
    group_id: 1,
    uuid: "prod-2",
    nome: "Pizza de frango",
    descricao: "Mussarela, frango desfiado, requeijão, presunto, tomate e orégano",
    img: "https://www.saboresajinomoto.com.br/uploads/images/recipes/pizza-de-frango-1.jpg",
    valor: 45.90
  },
  {
    id: 3,
    group_id: 1,
    uuid: "prod-3",
    nome: "Pizza de camarão",
    descricao: "Mussarela, camarão, requeijão, presunto, tomate e orégano",
    img: "https://claudia.abril.com.br/wp-content/uploads/2020/02/receita-pizza-de-camarao.jpg",
    valor: 55.90
  },
  {
    id: 4,
    group_id: 1,
    uuid: "prod-4",
    nome: "Pizza de chocolate",
    descricao: "Chocolate e confete",
    img: "https://static.itdg.com.br/images/1200-675/ab93c09d82d7004b7c440fe5d3d734ad/131483-original.jpg",
    valor: 55.90
  },
  {
    id: 5,
    group_id: 2,
    uuid: "prod-5",
    nome: "Iogurte Nestlé",
    descricao: "Sabor Morango 1250g",
    img: "https://static.paodeacucar.com/img/uploads/1/417/24784417.jpg",
    valor: 12.99
  }
];
