import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Mail, Phone, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/arnabdas9575@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _captcha: "false",
          _template: "box",
        }),
      });

      const result = await response.json();

      if (result.success === "true") {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for reaching out. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Network error. Please check your connection.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "arnabdas9575@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 6289790425" },
    { icon: MapPin, label: "Location", value: "Kolkata, India" }
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/Arnabdas123456" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/arnab-das-42204b265/" },
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/its_arnab_dev_/" },
  ];

  return (
    <section id="contact" className="py-28 px-5 sm:px-8 relative overflow-hidden bg-dark-darker">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-vice-orange/40 to-transparent" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-[radial-gradient(circle,hsl(274_82%_62%/0.14)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="w-20 h-1 mx-auto mb-5 rounded-full bg-gradient-to-r from-vice-orange via-vice-pink to-vice-turquoise" />
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider mb-4 vice-gradient-text">
            Contact
          </h2>
          <p className="text-white/75 font-sans text-base md:text-xl max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's start a conversation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="vice-card rounded-3xl p-7">
              <h3 className="text-3xl font-display tracking-wider uppercase text-vice-turquoise mb-6">
                Get In Touch
              </h3>

              <div className="space-y-3">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center space-x-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-vice-pink/35 hover:bg-white/[0.06] transition-all duration-300 group"
                  >
                    <div className="p-3 rounded-xl bg-gradient-to-br from-vice-orange/20 to-vice-pink/20 border border-white/10 group-hover:scale-105 transition-transform duration-300">
                      <item.icon className="w-5 h-5 text-vice-pink group-hover:text-vice-turquoise transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/55 font-semibold">{item.label}</p>
                      <p className="text-white font-sans text-sm sm:text-base">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="vice-card rounded-3xl p-7">
              <h3 className="text-3xl font-display tracking-wider uppercase text-vice-orange mb-6">
                Connect Online
              </h3>

              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-vice-turquoise/60 hover:bg-vice-turquoise/10 transition-all duration-300 hover:shadow-electric group"
                  >
                    <social.icon className="w-5 h-5 text-vice-pink group-hover:text-vice-turquoise group-hover:scale-110 transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 vice-card rounded-3xl p-7 sm:p-9">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-semibold text-vice-turquoise mb-2.5">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3.5 bg-black/35 border border-white/15 rounded-2xl text-white font-sans text-sm focus:border-vice-pink focus:outline-none focus:ring-2 focus:ring-vice-pink/25 transition-all duration-300"
                    placeholder="your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-semibold text-vice-turquoise mb-2.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3.5 bg-black/35 border border-white/15 rounded-2xl text-white font-sans text-sm focus:border-vice-pink focus:outline-none focus:ring-2 focus:ring-vice-pink/25 transition-all duration-300"
                    placeholder="enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] font-semibold text-vice-turquoise mb-2.5">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3.5 bg-black/35 border border-white/15 rounded-2xl text-white font-sans text-sm focus:border-vice-pink focus:outline-none focus:ring-2 focus:ring-vice-pink/25 transition-all duration-300 resize-none"
                  placeholder="enter your message..."
                />
              </div>

              <Button
                type="submit"
                variant="neon"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
