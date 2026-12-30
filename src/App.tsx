import { useEffect, useRef, useState } from 'react';
import { MENU_ITEMS, type BakeryItem, type CategoryId } from './data/menu';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { CustomCakeSection } from './components/CustomCakeSection';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { ProductModal } from './components/ProductModal';
import { CheckoutPage } from './components/CheckoutPage';
import { InvoicePage } from './components/InvoicePage';
import type { BagLineItem, InvoiceRecord } from './types/billing';

type ActiveView = 'storefront' | 'checkout' | 'invoice';

const BAG_STORAGE_KEY = 'bakers-loaf-pickup-bag';
const INVOICES_STORAGE_KEY = 'bakers-loaf-invoices';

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

function loadInitialInvoices(): InvoiceRecord[] {
  try {
    const raw = localStorage.getItem(INVOICES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InvoiceRecord[]) : [];
  } catch {
    return [];
  }
}

function parseHashView(invoices: InvoiceRecord[]): {
  view: ActiveView;
  invoice: InvoiceRecord | null;
} {
  const hash = window.location.hash;
  if (hash === '#checkout') {
    return { view: 'checkout', invoice: null };
  }
  if (hash.startsWith('#invoice/')) {
    const invoiceNo = decodeURIComponent(hash.replace('#invoice/', ''));
    const match = invoices.find((entry) => entry.invoiceNumber === invoiceNo);
    if (match) {
      return { view: 'invoice', invoice: match };
    }
  }
  return { view: 'storefront', invoice: null };
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [bagItems, setBagItems] = useState<BagLineItem[]>(loadInitialBag);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(loadInitialInvoices);
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    const savedInvoices = loadInitialInvoices();
    return parseHashView(savedInvoices).view;
  });
  const [activeInvoice, setActiveInvoice] = useState<InvoiceRecord | null>(() => {
    const savedInvoices = loadInitialInvoices();
    return parseHashView(savedInvoices).invoice;
  });
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BakeryItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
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
    try {
      localStorage.setItem(INVOICES_STORAGE_KEY, JSON.stringify(invoices.slice(0, 20)));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [invoices]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashView(invoices);
      setActiveView(next.view);
      setActiveInvoice(next.invoice);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [invoices]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const navigateTo = (view: ActiveView, invoice?: InvoiceRecord) => {
    if (view === 'checkout') {
      window.location.hash = '#checkout';
      setActiveView('checkout');
      setActiveInvoice(null);
      window.scrollTo({ top: 0 });
    } else if (view === 'invoice' && invoice) {
      window.location.hash = `#invoice/${encodeURIComponent(invoice.invoiceNumber)}`;
      setActiveInvoice(invoice);
      setActiveView('invoice');
      window.scrollTo({ top: 0 });
    } else {
      window.location.hash = '';
      setActiveView('storefront');
      setActiveInvoice(null);
      window.scrollTo({ top: 0 });
    }
  };

  const bagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToBag = (item: BakeryItem, quantity = 1) => {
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

  const handleProceedToCheckout = () => {
    setIsBagOpen(false);
    navigateTo('checkout');
  };

  const handleCompleteOrder = (invoice: InvoiceRecord) => {
    setInvoices((prev) => [invoice, ...prev]);
    setBagItems([]);
    navigateTo('invoice', invoice);
  };

  const handleViewInvoice = (invoice: InvoiceRecord) => {
    setIsBagOpen(false);
    navigateTo('invoice', invoice);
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

  if (activeView === 'checkout') {
    return (
      <CheckoutPage
        items={bagItems}
        onBack={() => navigateTo('storefront')}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />
    );
  }

  if (activeView === 'invoice' && activeInvoice) {
    return (
      <InvoicePage
        invoice={activeInvoice}
        allInvoices={invoices}
        onSelectInvoice={(inv) => navigateTo('invoice', inv)}
        onBackToBakery={() => navigateTo('storefront')}
      />
    );
  }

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
        invoices={invoices}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
        onViewInvoice={handleViewInvoice}
      />
    </div>
  );
}
