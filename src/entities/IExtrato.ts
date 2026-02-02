type TipoTransacao = "CREDITO" | "DEBITO";

export interface ITransacao {
    idConta: number,
    valor: number,
    tipo: TipoTransacao,
    descricao: string
}
export interface ITransferencia {
    idContaOrigem: number,
    idContaDestino: number,
    valor: number
}

export interface IExtrato {
    nome: string,
    saldo: number,
    transacoes: ITransacao[]
}