import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Send, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

interface Message {
  type: 'user' | 'stylist';
  text: string;
  products?: { id: string; name: string; price: number; image: string }[];
}

const initialMessages: Message[] = [
  {
    type: 'stylist',
    text: "Hello! I'm your personal ParkerJoe stylist. How can I help you today? Whether you're looking for a special occasion outfit or everyday essentials, I'm here to guide you.",
  },
];

const suggestedPrompts = [
  'I need a first communion outfit',
  'What should my son wear to a wedding?',
  'Show me casual weekend looks',
  'Rodeo season is coming up',
  'I need a complete back-to-school wardrobe',
];

export default function StyleLoungePage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, Message> = {
        'communion': {
          type: 'stylist',
          text: "For a first communion, I'd recommend our Classic Ivory Suit. It's elegant, timeless, and photographs beautifully. Here are my top picks:",
          products: [
            { id: 'c1', name: 'Ivory Communion Suit', price: 295, image: '/collection-formal.jpg' },
            { id: 'c2', name: 'White Dress Shirt', price: 68, image: '/product-2.jpg' },
            { id: 'c3', name: 'Patent Leather Shoes', price: 125, image: '/product-3.jpg' },
          ],
        },
        'wedding': {
          type: 'stylist',
          text: "For a wedding, it depends on the dress code. For a formal wedding, I'd suggest our Charcoal Tailored Blazer paired with dress trousers. Here are some options:",
          products: [
            { id: 'w1', name: 'Charcoal Tailored Blazer', price: 198, image: '/product-2.jpg' },
            { id: 'w2', name: 'Navy Dress Trousers', price: 98, image: '/product-1.jpg' },
            { id: 'w3', name: 'Silk Bow Tie', price: 45, image: '/collection-formal.jpg' },
          ],
        },
        'casual': {
          type: 'stylist',
          text: "For casual weekend looks, you can't go wrong with our Cable Knit Sweater and dark denim. Comfortable yet polished:",
          products: [
            { id: 'ca1', name: 'Cable Knit Sweater', price: 125, image: '/collection-casual.jpg' },
            { id: 'ca2', name: 'Dark Denim Jeans', price: 78, image: '/product-1.jpg' },
            { id: 'ca3', name: 'Leather Sneakers', price: 95, image: '/product-3.jpg' },
          ],
        },
        'rodeo': {
          type: 'stylist',
          text: "Rodeo season calls for authentic western style! Our Western Heritage collection has everything you need:",
          products: [
            { id: 'r1', name: 'Western Denim Set', price: 168, image: '/collection-western.jpg' },
            { id: 'r2', name: 'Cowboy Boots', price: 195, image: '/product-3.jpg' },
            { id: 'r3', name: 'Plaid Western Shirt', price: 85, image: '/collection-casual.jpg' },
          ],
        },
      };

      const lowerInput = input.toLowerCase();
      let response = responses['casual'];
      
      if (lowerInput.includes('communion')) response = responses['communion'];
      else if (lowerInput.includes('wedding')) response = responses['wedding'];
      else if (lowerInput.includes('casual') || lowerInput.includes('weekend')) response = responses['casual'];
      else if (lowerInput.includes('rodeo')) response = responses['rodeo'];
      else {
        response = {
          type: 'stylist',
          text: "I'd be happy to help with that! Based on what you've described, here are some pieces that might work well:",
          products: [
            { id: 'd1', name: 'Classic Cashmere Sweater', price: 145, image: '/product-1.jpg' },
            { id: 'd2', name: 'Charcoal Tailored Blazer', price: 198, image: '/product-2.jpg' },
            { id: 'd3', name: 'Heritage Leather Belt', price: 68, image: '/product-3.jpg' },
          ],
        };
      }

      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAdd = (product: { id: string; name: string; price: number; image: string }) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: 'ParkerJoe',
      price: product.price,
      size: '5T',
      color: 'Navy',
      image: product.image,
    });
  };

  return (
    <div className="min-h-screen bg-pj-dark pt-32 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-pj-gold/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-pj-gold" />
            </div>
          </div>
          <span className="text-pj-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            AI-Powered Styling
          </span>
          <h1 className="font-display text-5xl md:text-6xl text-pj-cream mb-4">
            PJ <span className="text-gold-gradient italic">Stylist</span>
          </h1>
          <p className="text-pj-taupe max-w-2xl mx-auto">
            Your personal AI stylist understands your needs and curates the perfect 
            selection for any occasion. Ask anything about style, sizing, or outfits.
          </p>
        </div>

        {/* Chat Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-pj-surface border border-pj-gold/20 rounded-lg overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center gap-4 p-4 border-b border-pj-gold/20 bg-pj-forest/30">
              <div className="w-10 h-10 bg-pj-gold rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-pj-dark" />
              </div>
              <div>
                <p className="text-pj-cream font-medium">PJ Stylist</p>
                <p className="text-pj-taupe text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Online
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[500px] overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' ? 'bg-pj-gold/20' : 'bg-pj-gold'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-4 h-4 text-pj-gold" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-pj-dark" />
                      )}
                    </div>
                    <div>
                      <div className={`p-4 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-pj-gold text-pj-dark'
                          : 'bg-pj-forest/50 text-pj-cream border border-pj-gold/20'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                      
                      {/* Product Recommendations */}
                      {message.products && (
                        <div className="mt-4 grid grid-cols-3 gap-3">
                          {message.products.map(product => (
                            <div key={product.id} className="bg-pj-dark rounded-sm overflow-hidden group">
                              <div className="aspect-square overflow-hidden">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                                />
                              </div>
                              <div className="p-2">
                                <p className="text-pj-cream text-xs truncate">{product.name}</p>
                                <p className="text-pj-gold text-xs">${product.price}</p>
                                <button
                                  onClick={() => handleQuickAdd(product)}
                                  className="mt-2 w-full py-1 bg-pj-gold/20 text-pj-gold text-xs rounded-sm hover:bg-pj-gold hover:text-pj-dark transition-colors flex items-center justify-center gap-1"
                                >
                                  <ShoppingBag className="w-3 h-3" />
                                  Add
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-pj-gold rounded-full flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-pj-dark" />
                    </div>
                    <div className="bg-pj-forest/50 px-4 py-3 rounded-lg border border-pj-gold/20">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce animation-delay-100" />
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce animation-delay-200" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts */}
            <div className="px-4 py-3 border-t border-pj-gold/20 bg-pj-dark/50">
              <p className="text-pj-taupe text-xs mb-2">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => {
                      setInput(prompt);
                    }}
                    className="px-3 py-1.5 bg-pj-forest/50 text-pj-taupe text-xs rounded-full hover:bg-pj-gold/20 hover:text-pj-gold transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-pj-gold/20">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Describe what you're looking for..."
                  className="flex-1 px-4 py-3 bg-pj-dark border border-pj-gold/20 rounded-sm text-pj-cream placeholder:text-pj-taupe/50 focus:outline-none focus:border-pj-gold"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="px-6 py-3 bg-pj-gold text-pj-dark rounded-sm font-medium hover:bg-pj-cream transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
