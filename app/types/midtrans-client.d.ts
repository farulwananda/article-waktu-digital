declare module 'midtrans-client' {
  interface SnapOptions {
    isProduction?: boolean;
    serverKey?: string;
    clientKey?: string;
  }

  interface TransactionDetails {
    order_id: string;
    gross_amount: number;
  }

  interface CustomerDetails {
    email?: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
  }

  interface Callbacks {
    finish?: string;
    error?: string;
    pending?: string;
  }

  interface TransactionParameter {
    transaction_details: TransactionDetails;
    customer_details?: CustomerDetails;
    callbacks?: Callbacks;
    [key: string]: any;
  }

  interface SnapResponse {
    token: string;
    redirect_url: string;
  }

  class Snap {
    constructor(options: SnapOptions);
    createTransaction(parameter: TransactionParameter): Promise<SnapResponse>;
  }

  export { Snap, SnapOptions, TransactionParameter, SnapResponse };
  export default { Snap };
}
