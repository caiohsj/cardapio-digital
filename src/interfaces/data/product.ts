export interface IProduct {
  id: number;
  group_id: number;
  uuid: string;
  descricao: string;
  name: string;
  img: string;
  valor: number;
}

export interface ICartProduct {
  produto_id: number;
  produto: string;
  valor_unit: number;
  qtde: number;
  obs: string;
  data: IProduct;
}
