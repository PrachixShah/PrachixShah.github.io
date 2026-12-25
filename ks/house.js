/* An older saved copy of the page asked for this file. Fetch the current page. */
try{if(!sessionStorage.getItem('ks-old')){sessionStorage.setItem('ks-old','1');location.replace(location.pathname+'?v='+Date.now().toString(36)+location.hash)}}catch(e){}
