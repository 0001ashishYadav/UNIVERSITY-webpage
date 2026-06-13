export interface PaymentDetails {
  studentId: string;
  amount: number;
  feeType: string;
  semester: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  timestamp: string;
  error?: string;
}

export const paymentService = {
  processFeePayment: async (details: PaymentDetails): Promise<PaymentResult> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Simulating success
    const isSuccessful = Math.random() > 0.05; // 95% success rate
    
    if (isSuccessful) {
      return {
        success: true,
        transactionId: "TXN-" + Math.floor(100000000 + Math.random() * 900000000),
        timestamp: new Date().toISOString(),
      };
    } else {
      return {
        success: false,
        transactionId: "",
        timestamp: new Date().toISOString(),
        error: "Gateway Timeout. Please try again.",
      };
    }
  },
  
  fetchReceipt: async (transactionId: string): Promise<{ receiptUrl: string } | null> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      receiptUrl: `/receipts/receipt-${transactionId}.pdf`,
    };
  }
};
