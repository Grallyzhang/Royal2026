(function() {
  async function initReferral() {
    const params = new URLSearchParams(window.location.search);
    const refId = params.get('ref');

    // If ref exists in URL, handle it
    if (refId) {
      // Avoid claiming multiple times in the same session/device
      const hasClaimed = localStorage.getItem('loyalty_referral_claimed');
      if (hasClaimed === refId) {
        return; // Already processed
      }

      try {
        // Save to cart attributes so it persists to the order
        await fetch('/cart/update.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            attributes: { 'Referral_ID': refId }
          })
        });

        // Call our backend API to generate a discount code for the friend
        const shopDomain = Shopify.shop || window.location.hostname;
        const apiUrl = window.LoyaltyAPI?.getApiUrl?.('/api/referral/claim');
        if (!apiUrl) return;
        const apiRes = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ref: refId,
            shop: shopDomain
          })
        });

        const data = await apiRes.json();
        
        if (data.success) {
          // Mark as claimed
          localStorage.setItem('loyalty_referral_claimed', refId);

          // If there is a discount code, auto-apply it to the cart
          if (data.discountCode) {
            await fetch(`/discount/${data.discountCode}`);
          }

          // Show a welcome popup matching the theme style
          showReferralPopup(data.message, data.discountCode);
        }

      } catch (err) {
        console.error('Failed to process referral:', err);
      }
    }
  }

  function showReferralPopup(message, discountCode) {
    const popup = document.createElement('div');
    popup.id = 'loyalty-referral-modal';
    popup.className = 'loyalty-modal';
    popup.style.display = 'flex';
    popup.style.position = 'fixed';
    popup.style.zIndex = '10000';
    popup.style.left = '0';
    popup.style.top = '0';
    popup.style.width = '100%';
    popup.style.height = '100%';
    popup.style.overflow = 'auto';
    popup.style.backgroundColor = 'rgba(0,0,0,0.5)';
    popup.style.alignItems = 'center';
    popup.style.justifyContent = 'center';

    popup.innerHTML = `
      <div class="loyalty-modal-content" style="background-color: var(--loyalty-bg-color, #ffffff); margin: auto; padding: 40px; border-radius: 8px; width: 90%; max-width: 500px; position: relative; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
        <span class="loyalty-close-modal" onclick="this.parentElement.parentElement.remove()" style="color: #aaaaaa; position: absolute; top: 10px; right: 20px; font-size: 28px; font-weight: bold; cursor: pointer;">&times;</span>
        <h2 style="margin: 0 0 12px; font-size: 24px; font-weight: 700; color: var(--loyalty-text-color, #000);">Congratulations!</h2>
        <p style="font-size: 16px; margin: 20px 0; color: var(--loyalty-text-grey, #4c4c4c);">${message}</p>
        
        ${discountCode ? `
          <div style="background: var(--loyalty-bg-light, #f9f9f9); border: 1px dashed #ccc; padding: 15px; border-radius: 8px; margin: 20px 0; display: flex; justify-content: space-between; align-items: center;">
            <code style="font-size: 20px; font-weight: bold; color: var(--loyalty-primary-color, #F7C56F); letter-spacing: 2px;">${discountCode}</code>
            <button onclick="navigator.clipboard.writeText('${discountCode}').then(() => { this.innerText='COPIED'; setTimeout(()=>this.innerText='COPY', 2000); })" style="border: none; background: none; color: var(--loyalty-primary-color, #F7C56F); font-weight: bold; cursor: pointer; padding: 5px 10px; font-size: 14px;">COPY</button>
          </div>
          <p style="margin: 0 0 15px; font-size: 14px; color: var(--loyalty-text-grey, #4c4c4c);">The discount has been automatically applied to your cart.</p>
        ` : ''}
        
        <button class="loyalty-btn loyalty-btn-primary" onclick="this.parentElement.parentElement.remove()" style="width: 100%; margin-top: 15px;">Start Shopping</button>
      </div>
    `;

    document.body.appendChild(popup);
    
    // Close on background click
    window.addEventListener('click', function(event) {
      if (event.target === popup) {
        popup.remove();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReferral);
  } else {
    initReferral();
  }
})();
