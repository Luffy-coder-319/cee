import emailjs from '@emailjs/browser';

// Initialize EmailJS with your public key
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

export interface EmailTemplateParams {
  to_name: string;
  from_name: string;
  message: string;
  amount?: string;
  order_id?: string;
  product_name?: string;
  customer_email: string;
}

export const sendOrderConfirmationEmail = async (params: EmailTemplateParams) => {
  try {
    const templateParams = {
      ...params,
      service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    };

    await emailjs.send(
      templateParams.service_id,
      templateParams.template_id,
      templateParams
    );
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

export const sendContactFormEmail = async (params: EmailTemplateParams) => {
  try {
    const templateParams = {
      ...params,
      service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      template_id: import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID,
    };

    await emailjs.send(
      templateParams.service_id,
      templateParams.template_id,
      templateParams
    );
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};
