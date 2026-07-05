let GTM_ID = ''
if (window.location.hostname.includes('ceyhunaydogan.arpanumedical')) {
     GTM_ID = 'GTM-5H727LL'
}
if (window.location.hostname.includes('obesity.ceyhunaydogan')) {
     GTM_ID = 'GTM-P9SH8HC'
} else if (window.location.hostname.includes('lp.turkiyebariatric')) {
     GTM_ID = 'GTM-MBQRNTZJ'
}

;(function (w, d, s, l, i) {
     w[l] = w[l] || []
     w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
     var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != 'dataLayer' ? '&l=' + l : ''
     j.async = true
     j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl
     f.parentNode.insertBefore(j, f)
})(window, document, 'script', 'dataLayer', GTM_ID)
