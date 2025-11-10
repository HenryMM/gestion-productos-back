export class Products {
  constructor(
    // UUID string
    public id: string,
    // varchar(255)
    public nombre: string,
    // text
    public descripcion: string,
    // numeric(10,2) represented as string to preserve precision
    public precio: string,
    // integer
    public stock: number,
  ) {}
}
