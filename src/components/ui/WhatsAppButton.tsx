import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const url = "https://wa.me/2349039971286?text=Hello%20Zikorra%20Academy%2C%20I%20would%20like%20to%20make%20an%20admission%20enquiry.";
  return <a className="whatsapp" href={url} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={28}/></a>;
}
