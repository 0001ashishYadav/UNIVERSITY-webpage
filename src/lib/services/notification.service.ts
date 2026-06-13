export interface NotificationRequest {
  recipientEmail?: string;
  recipientPhone?: string;
  subject: string;
  message: string;
}

export const notificationService = {
  sendEmail: async (request: NotificationRequest): Promise<{ success: boolean }> => {
    console.log(`[Notification Service] Sending Email to ${request.recipientEmail || 'All'}: \nSubject: ${request.subject}\nBody: ${request.message}`);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  },

  sendSMS: async (request: NotificationRequest): Promise<{ success: boolean }> => {
    console.log(`[Notification Service] Sending SMS to ${request.recipientPhone}: \nMessage: ${request.message}`);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true };
  }
};
