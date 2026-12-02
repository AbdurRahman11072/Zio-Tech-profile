export interface ContactData {
  id?: string;
  fullName: string;
  email: string;
  whatsapp?: string;
  productDetails: string;
  budget: string;
  createdAt?: string;
}

export const contactService = {
  createContact: async (data: ContactData): Promise<ContactData> => {
    // Graceful client-side submission handler for ZIO TECH LIMITED inquiries
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ...data,
      id: `zio-inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
  },
};
