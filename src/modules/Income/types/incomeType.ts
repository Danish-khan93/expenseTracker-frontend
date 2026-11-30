export type IncomeType = {
  id: number;
  userId: number;
  amount: number;
  title: string;
  categoryId: number;
  paymentMetodeId: number;
  paymentMetodeName:
    | "Cash"
    | "BankTransfer"
    | "OnlinePayment"
    | "DebitCard"
    | "CreditCard"
    | "Cheque"
    | "DigitalWallet";
  note: string;
  dateOfPayment: string;
  statusName: "Paid" | "Pending" | "Rejected";
  statusId: number;
  createdAt: string;
  updatedAt: string;
};

export type IncomeResponse = {
  status: string;
  code: number;
  data: IncomeType;
  message: string;
};
