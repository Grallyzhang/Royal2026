(()=>{
  function formatPoints(cents, rate){
    const dollars = (cents||0)/100;
    const pts = Math.floor(dollars * (rate||1));
    return pts;
  }

  async function init(){
    try{
      const token = window.__LL_TOKEN__;
      let pts = 0;
      if (token) {
        // Example Storefront GraphQL call to fetch shop name (validate token)
        await fetch('/api/2024-01/graphql.json', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': token,
          },
          body: JSON.stringify({query: '{ shop { name } }'})
        }).catch(()=>{});
      }
      // Fallback to cart.js for points estimate
      const res = await fetch('/cart.js', {credentials:'same-origin'});
      const cart = await res.json();
      const rate = 1; 
      pts = formatPoints(cart.total_price, rate);
      document.querySelectorAll('[data-ll-text]').forEach(el=>{
        el.textContent = `You have: ${pts} points`;
      });
    }catch(e){
      // Silently fail
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();
