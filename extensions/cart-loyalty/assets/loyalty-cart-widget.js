(()=>{
  async function init(){
    try{
      let pts = 0;
      
      // Get customer ID from liquid injected global if available
      const customerId = window.loyaltyCustomerId;
      if (customerId) {
        // Fetch real points from API
        const numericId = customerId.split('/').pop();
        const apiUrl = window.LoyaltyAPI?.getApiUrl?.(`/api/customer/${numericId}/points`);
        if (!apiUrl) return;
        const apiRes = await fetch(apiUrl);
        if (apiRes.ok) {
          const data = await apiRes.json();
          if (data.points !== undefined) {
            pts = data.points;
          }
        }
      }

      // Fallback: If Liquid rendering failed to inject points, we update it via JS
      const textEls = document.querySelectorAll('[data-ll-text]');
      textEls.forEach(el => {
        // Only replace if it still says "{points}" or "0" incorrectly, or just replace it always to be safe
        let msg = el.getAttribute('data-raw-msg');
        if(!msg) {
          msg = el.textContent.trim();
          el.setAttribute('data-raw-msg', msg);
        }
        
        // If the server-side Liquid injection failed, it might literally say "You have  points" or "You have {points} points"
        if(msg.includes('{points}')) {
          el.textContent = msg.replace('{points}', pts);
        } else if (msg.match(/\d+/)) {
           // It might have rendered "0" from liquid default, let's just replace the number if we fetched a real one
           if(pts > 0) {
              el.textContent = msg.replace(/\d+/, pts);
           }
        } else {
           // Fallback replacement if no number is found but we want to show points
           el.textContent = `You have ${pts} points`;
        }
      });
    }catch(e){
      // Silently fail
      console.error("Failed to fetch points", e);
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();
