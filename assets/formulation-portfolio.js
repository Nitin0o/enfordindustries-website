(() => {
  const host = document.getElementById('formulationPortfolioCards');
  if (!host) return;

  const api = 'https://sales.enfordindustries.com/api/public/formulation-portfolio';
  const text = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value == null ? '' : String(value);
    return node;
  };

  const render = products => {
    host.replaceChildren();
    if (!Array.isArray(products) || products.length === 0) {
      const card = text('article', 'tile portfolio-empty', '');
      card.append(
        text('div', 'eyebrow', 'ENFORD PRODUCT DEVELOPMENT'),
        text('h3', '', 'Functional hydrocolloid systems'),
        text('p', '', 'Discuss a stabiliser or texturant requirement with our team. Share the application and target performance to begin a technical product discussion.'),
      );
      const link = text('a', 'textlink', 'Discuss a formulation →');
      link.href = '#formulation-brief';
      card.append(link);
      host.append(card);
      return;
    }

    products.forEach(product => {
      const card = text('article', 'product-card formulation-public-card', '');
      card.append(text('div', 'category', product.category || 'Food ingredients'));
      card.append(text('h3', '', product.name || 'ENFORD functional system'));
      card.append(text('p', '', product.shortDescription || product.description || 'Functional ingredient system for food manufacturing.'));
      if (product.applicationAreas?.length) {
        const list = text('ul', 'portfolio-application-list', '');
        product.applicationAreas.forEach(item => list.append(text('li', '', item)));
        card.append(list);
      }
      if (product.dosage && (product.dosage.minimum != null || product.dosage.maximum != null)) {
        const range = [product.dosage.minimum, product.dosage.maximum].filter(v => v != null).join('–');
        card.append(text('p', 'portfolio-dosage', 'Recommended use level: ' + range + (product.dosage.basis ? ' ' + product.dosage.basis : '')));
      }
      if (product.packaging?.length) card.append(text('p', 'portfolio-packaging', 'Available packs: ' + product.packaging.join(', ')));
      const enquiry = text('a', 'textlink', 'Enquire about this product →');
      const message = 'Hello ENFORD Team, I would like to enquire about ' + (product.name || 'your functional hydrocolloid system') + ' (' + (product.productCode || '') + '). Please share the technical data sheet, sample options and commercial details.';
      enquiry.href = 'https://wa.me/917585870505?text=' + encodeURIComponent(message);
      enquiry.target = '_blank';
      enquiry.rel = 'noopener';
      card.append(enquiry);
      host.append(card);
    });
  };

  fetch(api, { method: 'GET', mode: 'cors', cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('Portfolio request failed');
      return response.json();
    })
    .then(data => render(data.products || []))
    .catch(() => {
      // Keep the service enquiry experience available if the live portfolio is temporarily unreachable.
      render([]);
    });
})();
