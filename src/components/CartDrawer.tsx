import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCart();

  const freeShippingThreshold = 150;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;

    if (!drawer || !overlay) return;

    if (isOpen) {
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(drawer, {
        x: 0,
        duration: 0.4,
        ease: 'power3.out',
      });
    } else {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(drawer, {
        x: '100%',
        duration: 0.4,
        ease: 'power3.in',
      });
    }
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className={`fixed inset-0 bg-edge-void/90 backdrop-blur-sm z-50 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-edge-surface z-50 border-l border-edge-cyan/30"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-edge-cyan/30">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-edge-cyan" />
            <h2 className="font-display text-xl text-edge-white">
              BAG ({totalItems})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 border border-edge-cyan/30 flex items-center justify-center text-edge-ghost hover:border-edge-cyan hover:text-edge-cyan transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-b border-edge-cyan/30 bg-edge-void/50">
            <div className="flex items-center justify-between font-mono text-xs mb-2">
              <span className="text-edge-ghost">
                {amountToFreeShipping > 0 ? (
                  <>ADD ${amountToFreeShipping.toFixed(0)} FOR FREE SHIPPING</>
                ) : (
                  <span className="text-edge-lime">FREE SHIPPING UNLOCKED</span>
                )}
              </span>
              <span className="text-edge-cyan">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="h-1 bg-edge-void border border-edge-cyan/30">
              <div
                className="h-full bg-edge-cyan transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6" style={{ maxHeight: 'calc(100vh - 250px)' }}>
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 border border-edge-cyan/30 flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-10 h-10 text-edge-ghost" />
              </div>
              <h3 className="font-display text-xl text-edge-white mb-2">
                BAG EMPTY
              </h3>
              <p className="font-mono text-sm text-edge-ghost mb-6">
                TIME TO COP SOMETHING FRESH.
              </p>
              <button
                onClick={onClose}
                className="btn-cyber"
              >
                SHOP NOW
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 pb-6 border-b border-edge-cyan/10"
                >
                  {/* Image */}
                  <div className="w-24 h-24 bg-edge-void border border-edge-cyan/20 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="font-mono text-xs text-edge-ghost">{item.brand}</p>
                        <h4 className="font-display text-lg text-edge-white">
                          {item.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-edge-ghost hover:text-edge-magenta transition-colors"
                        aria-label="Remove item"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="font-mono text-xs text-edge-ghost mb-3">
                      {item.color} / {item.size}
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center border border-edge-cyan/20">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-edge-ghost hover:text-edge-cyan transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-sm text-edge-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-edge-ghost hover:text-edge-cyan transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <p className="font-display text-lg text-edge-cyan">
                        ${(item.price * item.quantity).toFixed(0)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 border-t border-edge-cyan/30 p-6 bg-edge-surface">
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-sm text-edge-ghost">SUBTOTAL</span>
              <span className="font-display text-2xl text-edge-cyan">
                ${subtotal.toFixed(0)}
              </span>
            </div>

            <p className="font-mono text-xs text-edge-ghost mb-4">
              SHIPPING & TAXES CALCULATED AT CHECKOUT.
            </p>

            {/* Checkout Button */}
            <button className="w-full btn-cyber mb-3">
              CHECKOUT
            </button>

            {/* Continue Shopping */}
            <button
              onClick={onClose}
              className="w-full py-3 font-mono text-sm text-edge-ghost hover:text-edge-cyan transition-colors"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </div>
    </>
  );
}
