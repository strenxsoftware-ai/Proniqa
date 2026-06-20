
"use client";

import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function CartSidebar() {
  const { cart, removeFromCart, updateQuantity } = useStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-center opacity-60">
        <ShoppingBag className="w-12 h-12 mb-2" />
        <p className="font-headline text-lg">Your cart is as empty as a velvet box</p>
        <p className="text-sm">Explore our collection to find your sparkle</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pt-6">
      <h2 className="font-headline text-2xl mb-6 text-primary tracking-widest uppercase">Shopping Bag</h2>
      
      <ScrollArea className="flex-1 pr-4">
        <div className="space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 group">
              <div className="relative w-20 h-24 overflow-hidden rounded bg-secondary">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-medium leading-tight">{item.name}</h3>
                  <p className="text-xs opacity-60 mt-1 uppercase tracking-tighter">{item.finish} • {item.category}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-border/30 rounded">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:text-primary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:text-primary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="pt-6 space-y-4">
        <Separator className="bg-border/30" />
        <div className="flex justify-between items-end">
          <span className="text-sm opacity-60">Subtotal</span>
          <span className="text-xl font-headline text-primary font-bold">${subtotal.toFixed(2)}</span>
        </div>
        <p className="text-[10px] opacity-40 italic">Shipping and taxes calculated at checkout</p>
        <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-6 rounded-none tracking-widest">
          CHECKOUT NOW
        </Button>
      </div>
    </div>
  );
}
