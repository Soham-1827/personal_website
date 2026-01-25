export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
