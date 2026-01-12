export type ShowAllState = {
  Дата: boolean
  Оператор: boolean
  СтатусОплаты: boolean
}

type ValuePiece = Date | null
export type Value = ValuePiece | [ValuePiece, ValuePiece]

export type SubscriptionTableProps = {
  activeOperator: string[]
  paymentMethod: string[]
}
