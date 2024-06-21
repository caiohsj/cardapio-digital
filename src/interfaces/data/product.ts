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
  id: number;
  group_id: number;
  uuid: string;
  descricao: string;
  nome: string;
  img: string;
  valor: number;
  quantity: number;
  notes: string;
}
