/* ============================================
   SRI KUMARAN XEROX & PRINTERS — Core JavaScript
   ============================================ */

// ─── Services Data ───────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Photo Frames",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&h=400&fit=crop",
    category: "Frames",
    price: 250,
    originalPrice: 350,
    badge: null,
    description: "Beautiful photo frames in various styles - Modern, Classic, and Wooden. Perfect for home and office. Includes glass, matting, and hanging hooks.",
    sizes: ["4 x 6 inch", "5 x 7 inch", "8 x 10 inch", "12 x 18 inch", "Custom Size"],
    icon: "🖼️",
    tags: ["frames", "photo frames", "custom frames"],
    rating: 4.6,
    reviews: 200,
    featured: true,
    customOptions: { type: "photo", upload: true },
    details: { service: "Photo Frames", styles: "Modern/Classic/Wooden", includes: "Glass, Matting, Hook" }
  },
  {
    id: 2,
    name: "Backlight Frames",
    image: "https://images.unsplash.com/photo-1563206767-5b1d97289374?w=600&h=400&fit=crop",
    category: "Frames",
    price: 500,
    originalPrice: null,
    badge: null,
    description: "Professional backlight frames with LED lighting for displays, menu boards, and signage. Enhances colors and creates stunning visual impact.",
    sizes: ["A4 (210 x 297 mm)", "A3 (297 x 420 mm)", "Custom Size"],
    icon: "💡",
    tags: ["backlight", "light box", "display"],
    rating: 4.5,
    reviews: 80,
    featured: false,
    customOptions: { type: "design", upload: true },
    details: { service: "Backlight Frames", lighting: "LED Backlight", usage: "Display/Signage" }
  },
  {
    id: 3,
    name: "Stickers (Any Shape with Digital Scoring)",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop",
    category: "Stickers",
    price: 5,
    originalPrice: 8,
    badge: null,
    description: "Custom stickers printed in any shape with digital scoring. Perfect for branding, product labels, event badges, and promotional items.",
    sizes: ["Small (50 pcs)", "Medium (25 pcs)", "Large (10 pcs)", "Custom"],
    icon: "🏷️",
    tags: ["stickers", "labels", "custom stickers"],
    rating: 4.7,
    reviews: 250,
    featured: true,
    customOptions: { type: "design", upload: true },
    details: { service: "Custom Stickers", shapes: "Any shape with digital scoring", material: "Vinyl/Paper/Clear", minOrder: "10 pcs" }
  },
  {
    id: 4,
    name: "Lamination (Matt, Glossy, Glitter, 3D)",
    image: "https://images.unsplash.com/photo-1564429237816-22f636d0134d?w=600&h=400&fit=crop",
    category: "Lamination",
    price: 25,
    originalPrice: null,
    badge: null,
    description: "Professional lamination services in various finishes - Matt, Glossy, Glitter, and 3D. Protects documents and enhances appearance.",
    sizes: ["A4", "A3", "Legal", "Custom Size"],
    icon: "✨",
    tags: ["lamination", "matt", "glossy", "glitter"],
    rating: 4.8,
    reviews: 350,
    featured: false,
    customOptions: null,
    details: { service: "Lamination", finishes: "Matt/Glossy/Glitter/3D", sizes: "A4, A3, Legal" }
  },
  {
    id: 5,
    name: "T-shirt Printing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop",
    category: "Custom Gifts",
    price: 300,
    originalPrice: 400,
    badge: "Popular",
    description: "Custom t-shirt printing with your design. Perfect for events, corporate teams, school uniforms, and promotional giveaways. Available in multiple colors and sizes.",
    sizes: ["Small (S)", "Medium (M)", "Large (L)", "XL", "XXL"],
    icon: "👕",
    tags: ["t-shirt", "custom printing", "apparel"],
    rating: 4.6,
    reviews: 120,
    featured: true,
    customOptions: { type: "tshirt", upload: true, options: ["Single Color Print", "Multi Color Print", "Full Print"] },
    details: { service: "T-shirt Printing", types: "Cotton/Polyester", print: "Screen/Digital", minOrder: "10 pieces" }
  },
  {
    id: 6,
    name: "Mug Printing",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=400&fit=crop",
    category: "Custom Gifts",
    price: 150,
    originalPrice: 200,
    badge: "Popular",
    description: "Personalized mug printing with your photo or design. Great for gifts, corporate giveaways, and events. Available in Standard and Magic mug variants.",
    sizes: ["Standard Mug (11 oz)", "Magic Mug", "Heart Shape Mug"],
    icon: "☕",
    tags: ["mug", "custom mug", "gift"],
    rating: 4.7,
    reviews: 180,
    featured: true,
    customOptions: { type: "mug", upload: true, options: ["Single Side", "Both Sides", "Full Wrap"] },
    details: { service: "Mug Printing", types: "Standard/Magic/Heart", print: "Single/Both Sides", minOrder: "5 pieces" }
  },
  {
    id: 7,
    name: "Keychain Printing",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    category: "Custom Gifts",
    price: 50,
    originalPrice: 75,
    badge: null,
    description: "Custom keychain printing for promotions, events, and personalized gifts. Available in various shapes and materials.",
    sizes: ["Round (38mm)", "Square (40mm)", "Rectangle", "Custom Shape"],
    icon: "🔑",
    tags: ["keychain", "custom keychain", "promo"],
    rating: 4.5,
    reviews: 100,
    featured: false,
    customOptions: { type: "keychain", upload: true },
    details: { service: "Keychain Printing", material: "Plastic/Metal/Acrylic", minOrder: "20 pieces" }
  },
  {
    id: 8,
    name: "Rubber Stamp Making",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop",
    category: "Custom Gifts",
    price: 100,
    originalPrice: null,
    badge: null,
    description: "Professional rubber stamps for office, business, and personal use. Available in Self-ink, Regular, and Dater types.",
    sizes: ["Small (2.5 cm)", "Medium (3.5 cm)", "Large (5 cm)", "Custom Size"],
    icon: "🔴",
    tags: ["rubber stamp", "stamp", "office"],
    rating: 4.8,
    reviews: 220,
    featured: false,
    customOptions: { type: "text", upload: false, placeholder: "Enter company name / text for stamp" },
    details: { service: "Rubber Stamp Making", types: "Self-ink/Regular/Dater", turnaround: "Same day" }
  }
];

const WHATSAPP_NUMBER = "916385938660";
const BUSINESS_NAME = "Sri Kumaran Xerox & Printers";
const BUSINESS_EMAIL = "srikumaranprinters2012@gmail.com";
const BUSINESS_ADDRESS = "Doctor Ponnusamy Complex, Puthu Dharapuram Road, Palani - 624 601, Tamil Nadu";

// ─── Cart Utilities ───────────────────────────
const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('sk_cart') || '[]');
  },
  save(items) {
    localStorage.setItem('sk_cart', JSON.stringify(items));
    Cart.updateBadge();
    window.dispatchEvent(new Event('cartUpdated'));
  },
  add(productId, qty = 1, size = null, customData = null) {
    const cart = Cart.get();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const key = size ? `${productId}_${size}` : `${productId}`;
    const existing = cart.find(i => i.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        productId,
        name: product.name,
        category: product.category,
        price: product.price,
        icon: product.icon,
        size: size || (product.sizes ? product.sizes[0] : null),
        qty,
        customData: customData
      });
    }
    Cart.save(cart);
    showToast(`${product.name} added to cart!`, '🛒');
  },
  remove(key) {
    const cart = Cart.get().filter(i => i.key !== key);
    Cart.save(cart);
  },
  updateQty(key, qty) {
    const cart = Cart.get();
    const item = cart.find(i => i.key === key);
    if (item) {
      if (qty <= 0) { Cart.remove(key); return; }
      item.qty = qty;
      Cart.save(cart);
    }
  },
  total() {
    return Cart.get().reduce((sum, i) => sum + i.price * i.qty, 0);
  },
  count() {
    return Cart.get().reduce((sum, i) => sum + i.qty, 0);
  },
  clear() {
    Cart.save([]);
  },
  updateBadge() {
    const count = Cart.count();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.classList.toggle('hidden', count === 0);
    });
  }
};

// ─── Nav Scroll ───────────────────────────────
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  Cart.updateBadge();
}

// ─── Toast ────────────────────────────────────
let toastTimer;
function showToast(message, icon = '✓') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon"></span><span class="toast-msg"></span><span class="toast-close">✕</span>`;
    document.body.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.classList.remove('show');
    });
  }
  toast.querySelector('.toast-icon').textContent = icon;
  toast.querySelector('.toast-msg').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ─── Format Price ─────────────────────────────
function formatPrice(p) {
  return '₹' + p.toLocaleString('en-IN');
}

// ─── Product Card HTML ────────────────────────
function productCardHTML(product) {
  return `
    <div class="product-card" data-product-id="${product.id}" onclick="window.location.href='product.html?id=${product.id}'" style="cursor:pointer;">
      <div class="product-card-image">
        <div class="product-img-wrap">
          ${product.image ? `<img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><div class="product-img-emoji" style="display:none;">${product.icon}</div>` : `<div class="product-img-emoji">${product.icon}</div>`}
        </div>
        ${product.badge ? `<span class="product-card-badge ${product.badge === 'New' ? 'new' : ''}">${product.badge}</span>` : ''}
        <div class="product-card-actions" onclick="event.stopPropagation();">
          <button class="btn btn-primary btn-sm" onclick="quickBuy(${product.id})">Buy Now</button>
          <button class="btn btn-outline btn-sm" onclick="Cart.add(${product.id}); event.stopPropagation();">Add to Cart</button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.category}</div>
        <div class="product-card-name">${product.name}</div>
        <div class="product-card-price">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
          ${product.sizes && product.sizes.length ? `<span style="font-size:0.75rem;color:var(--mid-grey);display:block;margin-top:4px;">${product.sizes[0]}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

// ─── Quick Buy ────────────────────────────────
function quickBuy(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  // Clear cart - buy only this product
  Cart.clear();
  
  // Add to cart with default size
  const defaultSize = product.sizes ? product.sizes[0] : 'Standard';
  Cart.add(productId, 1, defaultSize);
  
  // Redirect to checkout
  window.location.href = 'checkout.html';
}

// ─── WhatsApp Checkout ────────────────────────
function checkoutViaWhatsApp() {
  const cart = Cart.get();
  if (!cart.length) {
    showToast('Your enquiry list is empty!', '⚠️');
    return;
  }

  let msg = `*Hello Sri Kumaran Xerox!* 🖨️\n\nI'd like to enquire about:\n\n`;
  cart.forEach(item => {
    msg += `• *${item.name}*\n  Size: ${item.size || 'Standard'} | Qty: ${item.qty}\n\n`;
  });
  msg += `\nPlease provide quote and availability. Thank you!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// ─── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
});