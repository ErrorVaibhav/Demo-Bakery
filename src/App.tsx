import { useEffect, useRef, useState } from 'react';
import { MENU_ITEMS, type BakeryItem, type CategoryId } from './data/menu';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { CustomCakeSection } from './components/CustomCakeSection';
import { Footer } from './components/Footer';
import { BagDrawer, type BagLineItem, type ConfirmedOrder } from './components/BagDrawer';
import { ProductModal } from './components/ProductModal';

const BAG_STORAGE_KEY = 'bakers-loaf-pickup-bag';
const LAST_ORDER_STORAGE_KEY = 'bakers-loaf-last-order';

function loadInitialBag(): BagLineItem[] {
  try {
    const raw = localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    return parsed
      .map((entry) => {
        const item = MENU_ITEMS.find((candidate) => candidate.id === entry.id);
        if (!item || entry.quantity <= 0) return null;
        return { item, quantity: entry.quantity };
      })
      .filter((entry): entry is BagLineItem => entry !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [bagItems, setBagItems] = useState<BagLineItem[]>(loadInitialBag);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BakeryItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<ConfirmedOrder | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const compact = bagItems.map((entry) => ({
        id: entry.item.id,
        quantity: entry.quantity,
      }));
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [bagItems]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const bagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToBag = (item: BakeryItem, quantity = 1) => {
    setLastOrder(null);
    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: Math.min(20, entry.quantity + quantity) }
            : entry
        );
      }
      return [...prev, { item, quantity }];
    });

    setRecentlyAddedId(item.id);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setBagItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleConfirmOrder = (order: ConfirmedOrder) => {
    setLastOrder(order);
    setBagItems([]);
    try {
      localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors gracefully
    }
  };

  const handleNavigateCategory = (category: CategoryId) => {
    setActiveCategory(category);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCustomOrders = () => {
    document.getElementById('custom-orders')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onNavigateCategory={handleNavigateCategory}
      />

      <main className="flex-1">
        <HeroSection onExploreMenu={scrollToMenu} onPreOrderClick={scrollToCustomOrders} />

        <MenuSection
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToBag={(item) => handleAddToBag(item, 1)}
          onSelectItem={setSelectedItem}
          recentlyAddedId={recentlyAddedId}
        />

        <CustomCakeSection />
      </main>

      <Footer />

      <ProductModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddMultipleToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        lastOrder={lastOrder}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onConfirmOrder={handleConfirmOrder}
        onClearLastOrder={() => setLastOrder(null)}
      />
    </div>
  );
}
