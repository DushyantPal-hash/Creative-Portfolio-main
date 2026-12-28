import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { InsertContact } from "@/types/contact";

export default function ContactForm() {
  const [formData, setFormData] = useState<InsertContact>({
    name: "",
    email: "",
    message: "",
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `New contact message from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    window.location.href = `mailto:aditya.pal32742@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormData({ name: "", email: "", message: "" });
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
      onSubmit={handleSubmit}
      className="bg-[#0a0a0a45] border border-border p-8 md:p-12 max-w-2xl"
    >
      <h3 className="text-2xl font-display font-bold mb-8 text-white">
        Send a Message
      </h3>

      {isSuccess && (
        <div
          className="mb-6 p-4 bg-primary/10 border border-primary flex items-center gap-3"
          data-testid="success-message"
        >
          <CheckCircle2 className="w-5 h-5 text-primary" />
          <p className="text-sm text-primary">
            Your email app opened with the message ready to send.
          </p>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest"
          >
            Name
          </label>
          <Input
            id="name"
            data-testid="input-name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-background border-border focus:border-primary text-white"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest"
          >
            Email
          </label>
          <Input
            id="email"
            type="email"
            data-testid="input-email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="bg-background border-border focus:border-primary text-white"
            required
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-mono text-muted-foreground mb-2 uppercase tracking-widest"
          >
            Message
          </label>
          <Textarea
            id="message"
            data-testid="input-message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="bg-background border-border focus:border-primary text-white min-h-[150px] resize-none"
            required
          />
        </div>

        <Button
          type="submit"
          data-testid="button-submit"
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-base transition-all duration-300 hover:scale-[1.02]"
        >
          SEND MESSAGE <Send className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.form>
  );
}
