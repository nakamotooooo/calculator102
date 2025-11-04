import indexHtml from './index.html';
import styleCss from './style.css';
import codeJs from './code.js';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Route handling
    if (path === '/' || path === '/index.html') {
      return new Response(indexHtml, {
        headers: { 'content-type': 'text/html;charset=UTF-8' }
      });
    }
    
    if (path === '/style.css') {
      return new Response(styleCss, {
        headers: { 'content-type': 'text/css;charset=UTF-8' }
      });
    }
    
    if (path === '/code.js') {
      return new Response(codeJs, {
        headers: { 'content-type': 'application/javascript;charset=UTF-8' }
      });
    }

    return new Response('Not Found', { status: 404 });
  }
};