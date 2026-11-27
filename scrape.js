const fs = require('fs');

async function scrape() {
  try {
    const res = await fetch('https://thesmartdolfin.com/wp-json/wc/store/v1/products?per_page=100');
    const products = await res.json();

    const catRes = await fetch('https://thesmartdolfin.com/wp-json/wc/store/v1/products/categories');
    const categories = await catRes.json();

    const homeRes = await fetch('https://thesmartdolfin.com/');
    const homeHtml = await homeRes.text();

    // Extract logo or images
    const logoRegex = /https:\/\/[^"'\s]+\.(?:png|jpg|jpeg|webp|svg)/gi;
    const allImgs = homeHtml.match(logoRegex) || [];
    const logo = allImgs.find(url => url.toLowerCase().includes('logo')) || allImgs[0] || '';

    // Sample prices for B2B portal if prices are 0 or unlisted on public site
    const b2bPrices = [799, 1199, 1499, 1899, 2199, 2499, 2999, 3499, 3999, 4499];

    const cleanProducts = products.map((p, idx) => {
      let rawPrice = parseInt(p.prices?.price || '0', 10);
      let price = rawPrice > 0 ? rawPrice / 100 : b2bPrices[idx % b2bPrices.length];
      let desc = p.short_description || p.description || '';
      desc = desc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!desc) {
        desc = `Professional-grade ${p.name} engineered for superior protection, ergonomic grip, and industrial workplace safety compliance.`;
      }

      return {
        id: 'sd-' + p.id,
        sku: p.sku || `SD-${p.name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toUpperCase()}-${p.id}`,
        title: p.name,
        description: desc,
        price: price,
        stock: 50 + (idx * 17) % 200,
        category: p.categories?.[0]?.name || 'Industrial Safety',
        imageUrl: p.images?.[0]?.src || '',
        isPopular: idx % 3 === 0,
      };
    });

    const cleanCategories = categories.map(c => ({
      id: 'cat-' + c.id,
      name: c.name,
      slug: c.slug,
      count: c.count
    }));

    const result = {
      logo,
      categories: cleanCategories,
      products: cleanProducts
    };

    fs.writeFileSync('lib/scraped-data.json', JSON.stringify(result, null, 2), 'utf8');
    console.log(`SUCCESS: Scraped ${cleanProducts.length} products and ${cleanCategories.length} categories.`);
    console.log('Logo found:', logo);
  } catch (err) {
    console.error('Scrape error:', err);
  }
}

scrape();
