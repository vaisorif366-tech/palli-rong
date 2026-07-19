const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

const products = {
  clothing: [
    { id: 'classic-cotton-shirt', name: 'Classic Cotton Shirt', price: 650, description: 'Lightweight comfort for everyday work and outings.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'] },
    { id: 'urban-linen-jacket', name: 'Urban Linen Jacket', price: 980, description: 'A polished layer that stays breathable in warm weather.', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'] },
    { id: 'soft-knit-kurta', name: 'Soft Knit Kurta', price: 1150, description: 'Elegant traditional styling with modern softness.', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'] },
    { id: 'everyday-denim', name: 'Everyday Denim', price: 1350, description: 'Durable denim cut for comfort all day long.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'] },
    { id: 'summer-breeze-dress', name: 'Summer Breeze Dress', price: 1490, description: 'A breezy silhouette made for warmer days.', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'] },
    { id: 'formal-blazer', name: 'Formal Blazer', price: 1890, description: 'Tailored structure and sharp finish for important days.', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'] },
    { id: 'premium-hoodie', name: 'Premium Hoodie', price: 1240, description: 'Cozy warmth with a clean premium finish.', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'] },
    { id: 'travel-tote-bag', name: 'Travel Tote Bag', price: 990, description: 'Spacious and stylish for errands, travel, and daily use.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'] },
    { id: 'minimalist-scarf', name: 'Minimalist Scarf', price: 620, description: 'Soft texture and versatile colour for every look.', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'] },
    { id: 'cozy-pajama-set', name: 'Cozy Pajama Set', price: 880, description: 'Relaxed comfort crafted for easy nights at home.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80'] },
    { id: 'workwear-trouser', name: 'Workwear Trouser', price: 1450, description: 'Built for movement and designed for all-day wear.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'] },
    { id: 'weekend-sneakers', name: 'Weekend Sneakers', price: 1750, description: 'Classic comfort with a polished daily finish.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'] }
  ],
  farming: [
    { id: 'heavy-duty-watering-can', name: 'Heavy Duty Watering Can', price: 860, description: 'Balanced and durable for home gardens and nurseries.', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80'] },
    { id: 'garden-tool-set', name: 'Garden Tool Set', price: 1250, description: 'A complete kit for digging, pruning, and shaping soil.', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80'] },
    { id: 'soil-probe-kit', name: 'Soil Probe Kit', price: 740, description: 'Measure soil health with ease and accuracy.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80'] },
    { id: 'harvest-basket', name: 'Harvest Basket', price: 980, description: 'Sturdy basket for efficient gathering and transport.', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80'] },
    { id: 'portable-sprayer', name: 'Portable Sprayer', price: 1620, description: 'A lightweight sprayer for care and maintenance.', image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80'] },
    { id: 'mulch-film-roll', name: 'Mulch Film Roll', price: 690, description: 'Protect soil moisture and support healthier growth.', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80'] },
    { id: 'farm-utility-cart', name: 'Farm Utility Cart', price: 3450, description: 'Built for heavy loads and long daily use.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80'] },
    { id: 'crop-shears', name: 'Crop Shears', price: 1100, description: 'Precision cutting for pruning and trimming tasks.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80'] },
    { id: 'work-gloves', name: 'Work Gloves', price: 450, description: 'Comfortable grip for demanding outdoor tasks.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80'] },
    { id: 'seedling-tray', name: 'Seedling Tray', price: 780, description: 'An efficient tray for starting plant life indoors.', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80'] },
    { id: 'fertilizer-spreader', name: 'Fertilizer Spreader', price: 2140, description: 'Even distribution for healthy growth and better yields.', image: 'https://images.unsplash.com/photo-1429061883143-28d5cb4b7a8b?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1429061883143-28d5cb4b7a8b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80'] },
    { id: 'solar-lantern', name: 'Solar Lantern', price: 1580, description: 'Reliable light that supports late-night farm tasks.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80'] }
  ],
  pets: [
    { id: 'comfort-pet-bed', name: 'Comfort Pet Bed', price: 2999, description: 'Soft cushioning designed for restful naps and comfort.', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80'] },
    { id: 'pet-grooming-kit', name: 'Pet Grooming Kit', price: 980, description: 'Everything needed for clean and tidy pet care.', image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80'] },
    { id: 'whisker-feeder-bowl', name: 'Whisker Feeder Bowl', price: 720, description: 'Easy-feeding bowl with a non-slip base and modern finish.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80'] },
    { id: 'pet-training-leash', name: 'Pet Training Leash', price: 890, description: 'A sturdy leash for safe, confident walks.', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80'] },
    { id: 'paw-toy-pack', name: 'Paw Toy Pack', price: 650, description: 'Playful toys that keep pets engaged and active.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80'] },
    { id: 'calming-blanket', name: 'Calming Blanket', price: 1250, description: 'Soft warmth for comfort during travel and rest.', image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80'] },
    { id: 'dental-chew-bundle', name: 'Dental Chew Bundle', price: 840, description: 'Tasty treats that support healthy teeth and gums.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80'] },
    { id: 'pet-carrier', name: 'Pet Carrier', price: 2250, description: 'A secure carrier for safe travel and visits.', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80'] },
    { id: 'auto-water-fountain', name: 'Auto Water Fountain', price: 2680, description: 'Fresh-flowing hydration that keeps pets happy.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80'] },
    { id: 'pet-snack-box', name: 'Pet Snack Box', price: 780, description: 'A curated mix of treats for everyday rewards.', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80'] },
    { id: 'cooling-mat', name: 'Cooling Mat', price: 1420, description: 'A refreshing relief mat for warm days.', image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80'] },
    { id: 'fur-brush-set', name: 'Fur Brush Set', price: 690, description: 'Gentle grooming for smooth coats and happy pets.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80'] }
  ],
  foods: [
    { id: 'organic-rice-basket', name: 'Organic Rice Basket', price: 850, description: 'Premium staple grains for everyday family meals.', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'] },
    { id: 'premium-tea-collection', name: 'Premium Tea Collection', price: 1320, description: 'Rich blends to bring calm to your table.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'] },
    { id: 'fresh-spice-box', name: 'Fresh Spice Box', price: 780, description: 'A handpicked collection of aromatic pantry favourites.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80'] },
    { id: 'honey-jar-set', name: 'Honey Jar Set', price: 960, description: 'Golden sweetness for tea, breakfast, and baking.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'] },
    { id: 'healthy-snack-box', name: 'Healthy Snack Box', price: 890, description: 'A balanced mix of crunchy treats and wholesome bites.', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'] },
    { id: 'breakfast-oat-mix', name: 'Breakfast Oat Mix', price: 620, description: 'A wholesome blend for nourishing breakfasts.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'] },
    { id: 'gourmet-nut-pack', name: 'Gourmet Nut Pack', price: 1100, description: 'Rich and satisfying premium nuts for everyday snacking.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80'] },
    { id: 'instant-soup-trio', name: 'Instant Soup Trio', price: 540, description: 'Quick and comforting pantry solutions for busy days.', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'] },
    { id: 'pure-ginger-candy', name: 'Pure Ginger Candy', price: 480, description: 'A zesty treat with a traditional homemade feel.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'] },
    { id: 'fruit-preserve-pack', name: 'Fruit Preserve Pack', price: 740, description: 'Sweet fruit preserves for breakfast and sharing.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80'] },
    { id: 'whole-grain-flour', name: 'Whole Grain Flour', price: 680, description: 'Naturally milled flour for hearty baking.', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'] },
    { id: 'tea-infuser-kit', name: 'Tea Infuser Kit', price: 950, description: 'A refined set for brewing and serving tea at home.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', gallery: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'] }
  ]
};

function formatPrice(price) {
  return `Tk ${price.toLocaleString('en-US')}`;
}

function renderProducts(category) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const items = products[category] || [];
  grid.innerHTML = items
    .map(
      (item) => `
        <article class="card product-card">
          <img src="${item.image}" alt="${item.name}" />
          <div class="product-content">
            <h3>${item.name}</h3>
            <p class="price">${formatPrice(item.price)}</p>
            <p>${item.description}</p>
            <a class="btn btn-secondary" href="product-details.html?product=${item.id}">View Details</a>
          </div>
        </article>
      `
    )
    .join('');
}

let currentQuantity = 1;
let selectedProduct = null;

function populateProductDetails(productId) {
  const product = Object.values(products)
    .flat()
    .find((item) => item.id === productId);

  if (!product) {
    const container = document.querySelector('.detail-layout');
    if (container) {
      container.innerHTML = '<div class="detail-info"><h2>Product not found</h2><p>Choose a product from the category pages to continue.</p></div>';
    }
    return;
  }

  selectedProduct = product;
  currentQuantity = 1;

  document.getElementById('detailName').textContent = product.name;
  document.getElementById('detailPrice').textContent = formatPrice(product.price);
  document.getElementById('detailDescription').textContent = product.description;
  document.getElementById('detailMainImage').src = product.image;
  document.getElementById('detailMainImage').alt = product.name;
  document.getElementById('quantityValue').textContent = currentQuantity;

  const gallery = document.getElementById('detailGallery');
  gallery.innerHTML = product.gallery
    .map(
      (image, index) => `
        <button class="detail-thumbnail ${index === 0 ? 'active' : ''}" type="button" data-src="${image}">
          <img src="${image}" alt="${product.name} ${index + 1}" />
        </button>
      `
    )
    .join('');

  gallery.querySelectorAll('.detail-thumbnail').forEach((button) => {
    button.addEventListener('click', () => {
      const src = button.getAttribute('data-src');
      document.getElementById('detailMainImage').src = src;
      gallery.querySelectorAll('.detail-thumbnail').forEach((thumb) => thumb.classList.remove('active'));
      button.classList.add('active');
    });
  });
}

function openOrderModal() {
  const orderModal = document.getElementById('orderModal');
  const productNameInput = document.getElementById('productName');
  const quantityInput = document.getElementById('quantity');
  const formSection = document.getElementById('formSection');
  const successSection = document.getElementById('successSection');
  const status = document.getElementById('formStatus');

  if (!orderModal || !selectedProduct) return;

  productNameInput.value = selectedProduct.name;
  quantityInput.value = currentQuantity;
  status.textContent = '';
  formSection.hidden = false;
  successSection.hidden = true;
  orderModal.classList.add('show');
  orderModal.setAttribute('aria-hidden', 'false');
}

function closeOrderModal() {
  const orderModal = document.getElementById('orderModal');
  const orderForm = document.getElementById('orderForm');

  if (!orderModal) return;

  orderModal.classList.remove('show');
  orderModal.setAttribute('aria-hidden', 'true');
  orderForm?.reset();
}

function setupOrderFlow() {
  const orderNowButton = document.getElementById('orderNowButton');
  const closeModalButton = document.querySelector('.modal-close');
  const orderModal = document.getElementById('orderModal');
  const orderForm = document.getElementById('orderForm');
  const formStatus = document.getElementById('formStatus');
  const formSection = document.getElementById('formSection');
  const successSection = document.getElementById('successSection');
  const increaseButton = document.getElementById('increaseQty');
  const decreaseButton = document.getElementById('decreaseQty');
  const quantityValue = document.getElementById('quantityValue');

  orderNowButton?.addEventListener('click', openOrderModal);
  closeModalButton?.addEventListener('click', closeOrderModal);

  orderModal?.addEventListener('click', (event) => {
    if (event.target === orderModal) {
      closeOrderModal();
    }
  });

  increaseButton?.addEventListener('click', () => {
    currentQuantity += 1;
    quantityValue.textContent = currentQuantity;
    document.getElementById('quantity').value = currentQuantity;
  });

  decreaseButton?.addEventListener('click', () => {
    currentQuantity = Math.max(1, currentQuantity - 1);
    quantityValue.textContent = currentQuantity;
    document.getElementById('quantity').value = currentQuantity;
  });

  orderForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    if (!name || !phone || !address) {
      formStatus.textContent = 'Please fill in your name, phone number, and address.';
      return;
    }

    formSection.hidden = true;
    successSection.hidden = false;
    formStatus.textContent = '';
  });
}

function initPage() {
  const page = document.body.dataset.page;

  if (page === 'clothing') {
    renderProducts('clothing');
  } else if (page === 'farming') {
    renderProducts('farming');
  } else if (page === 'pets') {
    renderProducts('pets');
  } else if (page === 'foods') {
    renderProducts('foods');
  } else if (page === 'details') {
    const params = new URLSearchParams(window.location.search);
    populateProductDetails(params.get('product'));
    setupOrderFlow();
  }

  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

initPage();
