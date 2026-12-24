export function buildWhatsAppUrl(message, number = '919711555675') {
  const cleanNumber = String(number).replace(/\D/g, '') || '919711555675';
  const defaultMsg =
    'Hello Shree Shiv Shakti, I visited your website and would like to know more about your interior decoration products and services.';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export function buildProductWhatsAppUrl(productName, number = '919711555675') {
  const msg = `Hello Shree Shiv Shakti, I am interested in your ${productName} collection. Please share available designs, pricing and installation details.`;
  return buildWhatsAppUrl(msg, number);
}

export function buildServiceWhatsAppUrl(serviceName, number = '919711555675') {
  const msg = `Hello Shree Shiv Shakti, I would like to enquire about your ${serviceName} service in Delhi NCR. Please share details and how to request a quotation.`;
  return buildWhatsAppUrl(msg, number);
}

export function buildConsultationWhatsAppUrl(number = '919711555675') {
  const msg =
    'Hello Shree Shiv Shakti, I would like to request a consultation and quotation for my home/office interior project in Delhi NCR.';
  return buildWhatsAppUrl(msg, number);
}
