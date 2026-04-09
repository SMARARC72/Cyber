import { useState, useEffect, useRef } from 'react';
import { Send, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Message {
  type: 'user' | 'stylist';
  text: string;
  products?: { id: string; name: string; price: number; image: string }[];
}

const initialMessages: Message[] = [
  {
    type: 'stylist',
    text: 'STYLE_LAB v2.0 INITIALIZED.\nHOW CAN I HELP YOU TODAY?',
  },
];

const suggestedPrompts = [
  'FIRST COMMUNION OUTFIT',
  'WEDDING GUEST LOOK',
  'RODEO SEASON GEAR',
  'BACK TO SCHOOL',
  'WEEKEND STREET STYLE',
];

const responses: Record<string, Message> = {
  'COMMUNION': {
    type: 'stylist',
    text: 'ANALYZING REQUEST...\nFIRST COMMUNION DETECTED.\nRECOMMENDING FORMAL ATTIRE WITH TRADITIONAL ELEMENTS.',
    products: [
      { id: 'c1', name: 'IVORY_SUIT', price: 295, image: '/collection-formal.jpg' },
      { id: 'c2', name: 'DRESS_SHIRT', price: 68, image: '/product-2.jpg' },
      { id: 'c3', name: 'LEATHER_SHOES', price: 125, image: '/product-3.jpg' },
    ],
  },
  'WEDDING': {
    type: 'stylist',
    text: 'WEDDING EVENT DETECTED.\nFORMAL DRESS CODE REQUIRED.\nCURATING SOPHISTICATED OPTIONS.',
    products: [
      { id: 'w1', name: 'CHARCOAL_BLAZER', price: 198, image: '/product-2.jpg' },
      { id: 'w2', name: 'DRESS_PANTS', price: 98, image: '/product-1.jpg' },
      { id: 'w3', name: 'BOW_TIE', price: 45, image: '/collection-formal.jpg' },
    ],
  },
  'RODEO': {
    type: 'stylist',
    text: 'WESTERN AESTHETIC DETECTED.\nRODEO SEASON APPROVED.\nDEPLOYING HERITAGE COLLECTION.',
    products: [
      { id: 'r1', name: 'WESTERN_DENIM', price: 168, image: '/collection-western.jpg' },
      { id: 'r2', name: 'COWBOY_BOOTS', price: 195, image: '/product-3.jpg' },
      { id: 'r3', name: 'PLAID_SHIRT', price: 85, image: '/collection-casual.jpg' },
    ],
  },
  'STREET': {
    type: 'stylist',
    text: 'URBAN STYLE PREFERENCE DETECTED.\nSTREETWEAR COLLECTION ACTIVATED.',
    products: [
      { id: 's1', name: 'STREET_HOODIE', price: 128, image: '/collection-street.jpg' },
      { id: 's2', name: 'CARGO_PANTS', price: 145, image: '/product-1.jpg' },
      { id: 's3', name: 'CHUNKY_KICKS', price: 198, image: '/product-2.jpg' },
    ],
  },
};

export default function StyleLabPage() {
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

    const userMessage: Message = { type: 'user', text: input.toUpperCase() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const upperInput = input.toUpperCase();
      let response = responses['STREET'];
      
      if (upperInput.includes('COMMUNION')) response = responses['COMMUNION'];
      else if (upperInput.includes('WEDDING')) response = responses['WEDDING'];
      else if (upperInput.includes('RODEO')) response = responses['RODEO'];

      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickAdd = (product: { id: string; name: string; price: number; image: string }) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: 'PJ_LABS',
      price: product.price,
      size: 'M',
      color: 'BLACK',
      image: product.image,
    });
  };

  return (
    <div className="min-h-screen bg-edge-void pt-32 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} AI-POWERED</span>
          <h1 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
            STYLE<span className="text-neon-cyan">_</span>LAB
          </h1>
          <p className="font-mono text-edge-ghost mt-4">
            YOUR PERSONAL AI STYLIST. ASK ANYTHING.
          </p>
        </div>

        {/* Terminal */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-edge-surface border border-edge-cyan/30 rounded-sm overflow-hidden shadow-neon">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-edge-void border-b border-edge-cyan/30">
              <div className="w-3 h-3 bg-edge-magenta" />
              <div className="w-3 h-3 bg-edge-cyan" />
              <div className="w-3 h-3 bg-edge-lime" />
              <span className="ml-4 font-mono text-xs text-edge-ghost">STYLE_LAB.exe</span>
            </div>

            {/* Messages */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'text-right' : ''}`}>
                    <div
                      className={`inline-block p-4 whitespace-pre-line ${
                        message.type === 'user'
                          ? 'bg-edge-cyan text-edge-void font-mono'
                          : 'bg-edge-void border border-edge-cyan/30 text-edge-cream font-mono'
                      }`}
                    >
                      {message.text}
                    </div>

                    {message.products && (
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        {message.products.map(product => (
                          <div key={product.id} className="bg-edge-void border border-edge-cyan/20 overflow-hidden group">
                            <div className="aspect-square overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                              />
                            </div>
                            <div className="p-3">
                              <p className="font-mono text-xs text-edge-white">{product.name}</p>
                              <p className="font-mono text-xs text-edge-cyan">${product.price}</p>
                              <button
                                onClick={() => handleQuickAdd(product)}
                                className="mt-2 w-full py-1 bg-edge-cyan/20 text-edge-cyan text-xs font-mono hover:bg-edge-cyan hover:text-edge-void transition-colors flex items-center justify-center gap-1"
                              >
                                <ShoppingBag className="w-3 h-3" />
                                ADD
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-edge-void border border-edge-cyan/30 px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-edge-cyan animate-bounce" />
                      <span className="w-2 h-2 bg-edge-cyan animate-bounce animation-delay-100" />
                      <span className="w-2 h-2 bg-edge-cyan animate-bounce animation-delay-200" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <div className="px-6 py-3 border-t border-edge-cyan/30 bg-edge-void/50">
              <p className="font-mono text-xs text-edge-ghost mb-2">SUGGESTED:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="px-3 py-1 bg-edge-cyan/10 text-edge-cyan text-xs font-mono hover:bg-edge-cyan/20 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-edge-cyan/30">
              <div className="flex gap-3">
                <span className="font-mono text-edge-cyan">{'>'}</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="DESCRIBE WHAT YOU NEED..."
                  className="flex-1 bg-transparent font-mono text-edge-white placeholder:text-edge-ghost/50 focus:outline-none uppercase"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="px-4 py-2 bg-edge-cyan text-edge-void hover:bg-edge-white transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
