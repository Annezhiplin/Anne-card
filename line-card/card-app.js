'use strict';
// Retain the original three Flex bubbles, artwork, typography and colors.
// Each service now has its own destination; the personal contact remains unchanged.
const flexCard = {
  "type": "flex",
  "altText": "林芷平 Anne｜電子名片・西裝訂製・肌膚管理",
  "contents": {
    "type": "carousel",
    "contents": [
      {
        "type": "bubble",
        "size": "mega",
        "hero": {
          "type": "image",
          "url": "https://annezhiplin.github.io/Anne-card/line-card/anne.jpg",
          "size": "full",
          "aspectRatio": "1:1",
          "aspectMode": "cover",
          "action": {
            "type": "uri",
            "label": "林芷平 Anne",
            "uri": "https://liff.line.me/2012619906-dSxl9LHV"
          }
        },
        "body": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "18px",
          "backgroundColor": "#F6ECE3",
          "spacing": "sm",
          "contents": [
            {
              "type": "text",
              "text": "PERSONAL CARD",
              "size": "xxs",
              "color": "#77563A",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "林芷平 Anne",
              "size": "xl",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "個人形象美學顧問",
              "size": "sm",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "separator",
              "margin": "md",
              "color": "#DDC9B8"
            },
            {
              "type": "text",
              "text": "Lé Tailor 台灣區負責人・西裝設計師\nRene-Cell 卡麗斯・肌膚管理顧問",
              "size": "sm",
              "color": "#604A3C",
              "wrap": true,
              "margin": "md"
            }
          ]
        },
        "footer": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "14px",
          "paddingTop": "0px",
          "spacing": "sm",
          "backgroundColor": "#F6ECE3",
          "contents": [
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#62452C",
              "action": {
                "type": "uri",
                "label": "加我 LINE 好友",
                "uri": "https://line.me/ti/p/OzcqMaJYTX"
              }
            },
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#85654D",
              "action": {
                "type": "uri",
                "label": "開啟電子名片",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV"
              }
            },
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#85654D",
              "action": {
                "type": "uri",
                "label": "分享給好友",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV?share=1&v=carousel"
              }
            }
          ]
        }
      },
      {
        "type": "bubble",
        "size": "mega",
        "hero": {
          "type": "image",
          "url": "https://annezhiplin.github.io/Anne-card/line-card/tailor.jpg",
          "size": "full",
          "aspectRatio": "1:1",
          "aspectMode": "cover",
          "action": {
            "type": "uri",
            "label": "西裝訂製服務",
            "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=tailor"
          }
        },
        "body": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "18px",
          "backgroundColor": "#F6ECE3",
          "spacing": "sm",
          "contents": [
            {
              "type": "text",
              "text": "MY SERVICES",
              "size": "xxs",
              "color": "#77563A",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "西裝訂製服務",
              "size": "xl",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "個人 × 企業 × 團隊",
              "size": "sm",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "separator",
              "margin": "md",
              "color": "#DDC9B8"
            },
            {
              "type": "text",
              "text": "量身訂製西裝／襯衫\n羊毛大衣／商務外套\n企業制服／團體訂製\n形象管理學講座",
              "size": "sm",
              "color": "#604A3C",
              "wrap": true,
              "margin": "md"
            }
          ]
        },
        "footer": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "14px",
          "paddingTop": "0px",
          "spacing": "sm",
          "backgroundColor": "#F6ECE3",
          "contents": [
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#62452C",
              "action": {
                "type": "uri",
                "label": "預約諮詢／訂製",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=tailor"
              }
            },
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#85654D",
              "action": {
                "type": "uri",
                "label": "詢問西裝工作坊",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=workshop"
              }
            }
          ]
        }
      },
      {
        "type": "bubble",
        "size": "mega",
        "hero": {
          "type": "image",
          "url": "https://annezhiplin.github.io/Anne-card/line-card/skincare.jpg",
          "size": "full",
          "aspectRatio": "1:1",
          "aspectMode": "cover",
          "action": {
            "type": "uri",
            "label": "肌膚管理服務",
            "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=skin"
          }
        },
        "body": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "18px",
          "backgroundColor": "#F6ECE3",
          "spacing": "sm",
          "contents": [
            {
              "type": "text",
              "text": "SKINCARE SERVICE",
              "size": "xxs",
              "color": "#77563A",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "肌膚管理服務",
              "size": "xl",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "text",
              "text": "修護 × 強化 × 緊緻",
              "size": "sm",
              "color": "#36251B",
              "wrap": true,
              "weight": "bold"
            },
            {
              "type": "separator",
              "margin": "md",
              "color": "#DDC9B8"
            },
            {
              "type": "text",
              "text": "精準肌膚修護・敏感肌調理\n緊緻拉提・一對一膚質諮詢",
              "size": "sm",
              "color": "#604A3C",
              "wrap": true,
              "margin": "md"
            }
          ]
        },
        "footer": {
          "type": "box",
          "layout": "vertical",
          "paddingAll": "14px",
          "paddingTop": "0px",
          "spacing": "sm",
          "backgroundColor": "#F6ECE3",
          "contents": [
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#62452C",
              "action": {
                "type": "uri",
                "label": "預約體驗／諮詢",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=skin"
              }
            },
            {
              "type": "button",
              "style": "primary",
              "height": "sm",
              "color": "#85654D",
              "action": {
                "type": "uri",
                "label": "了解服務與產品",
                "uri": "https://liff.line.me/2012619906-dSxl9LHV?service=products"
              }
            }
          ]
        }
      }
    ]
  }
};
const LIFF_ID = '2012619906-dSxl9LHV';
const LIFF_URL = 'https://liff.line.me/' + LIFF_ID;
const ENDPOINT = 'https://annezhiplin.github.io/Anne-card/';
const LINE_URL = 'https://line.me/ti/p/OzcqMaJYTX';
const SHARE_URL = LIFF_URL + '?share=1&v=carousel';
const byId = id => document.getElementById(id);
const services = {
  contact: ['預約與聯絡 Anne', '想聊聊或了解我的服務嗎？歡迎透過個人 LINE 聯絡。', 'Anne 你好，我想與你聯絡，請問方便聊聊嗎？'],
  tailor: ['西裝訂製／預約諮詢', '量身訂製西裝、襯衫、羊毛大衣、商務外套及團體訂製。', 'Anne 你好，我想了解西裝訂製，請問可以預約諮詢或量身嗎？'],
  workshop: ['詢問西裝工作坊', '想了解西裝版型、細節與穿搭美學，請向 Anne 詢問近期場次。', 'Anne 你好，我想了解西裝工作坊，請問近期有哪些場次可以報名？'],
  talk: ['企業講座／團體合作', '企業形象管理學講座、制服與團隊西裝訂製合作。', 'Anne 你好，我想了解企業形象管理學講座或團體西裝訂製合作，可以與你討論嗎？'],
  skin: ['預約肌膚管理體驗', '一對一了解膚質與保養需求，預約肌膚管理體驗。', 'Anne 你好，我想預約肌膚管理體驗，請問近期有哪些時間可以安排？'],
  products: ['了解肌膚管理服務與產品', '了解 Rene-Cell 卡麗斯日常保養、敏感肌調理及一對一膚質諮詢。', 'Anne 你好，我想了解 Rene-Cell 肌膚管理服務與保養產品，可以向你諮詢嗎？']
};
function readRoute() {
  const direct = new URLSearchParams(location.search);
  let state = new URLSearchParams();
  // LIFF may initially put the original query in liff.state before its second redirect.
  // This only reads approved route values; do not rewrite or remove LIFF login parameters.
  const raw = direct.get('liff.state');
  if (raw) {
    try { state = new URL(raw, ENDPOINT).searchParams; } catch (_) {}
  }
  return {
    share: (direct.get('share') || state.get('share')) === '1',
    service: direct.get('service') || state.get('service') || ''
  };
}
function moveTo(id) {
  const el = byId(id);
  if (!el) return;
  el.scrollIntoView({ block:'start', behavior:'auto' });
  el.focus({preventScroll:true});
}
function selectService(key, reveal=false) {
  if (!Object.prototype.hasOwnProperty.call(services,key)) key='contact';
  const content=services[key];
  byId('service-select').value=key;
  byId('contact-title').textContent=content[0];
  byId('contact-description').textContent=content[1];
  byId('inquiry').value=content[2];
  byId('contact-status').textContent='';
  if(reveal) moveTo('contact');
}
let lastAppliedRoute = '';
function applyRoute() {
  const route = readRoute();
  const key=JSON.stringify(route);
  if(key===lastAppliedRoute) return;
  lastAppliedRoute=key;
  if (route.share) moveTo('share');
  else if (Object.prototype.hasOwnProperty.call(services,route.service)) selectService(route.service,true);
}
async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(value); return true; } catch (_) {}
  }
  const el = document.createElement('textarea');
  el.value=value; el.setAttribute('readonly','');
  el.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
  document.body.appendChild(el);
  el.select(); el.setSelectionRange(0,el.value.length);
  let copied=false;
  try { copied = document.execCommand('copy'); } catch (_) {}
  el.remove();
  return copied;
}
function status(id,msg) { byId(id).textContent=msg; }
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', ev => {
    ev.preventDefault();
    selectService(link.dataset.service,true);
  });
});
byId('service-select').addEventListener('change', ev=>selectService(ev.target.value));
byId('copy-inquiry').addEventListener('click', async()=>{
  const field=byId('inquiry');
  if (await copyText(field.value)) status('contact-status','詢問訊息已複製。請開啟 LINE 並貼上送出。');
  else { field.focus(); field.select(); status('contact-status','請長按選取並複製上方詢問訊息，再開啟 LINE。'); }
});
byId('line-contact').href=LINE_URL;
byId('share-text').href='https://line.me/R/share?text='+encodeURIComponent('林芷平 Anne｜電子名片\nLé Tailor 西裝訂製・Rene-Cell 肌膚管理\n'+LIFF_URL+'\n一般網頁備用：'+ENDPOINT);
byId('open-in-line').href=SHARE_URL;
byId('copy-card').addEventListener('click', async()=>{
  if (await copyText(LIFF_URL)) status('share-flex-message','電子名片網址已複製，可以貼到 LINE 或其他聊天軟體。');
  else {
    status('share-flex-message','請長按下方連結複製，或使用「用 LINE 分享連結」。');
    const field=document.createElement('input');
    field.type='url'; field.value=LIFF_URL; field.readOnly=true;
    field.setAttribute('aria-label','可手動複製的電子名片連結');
    field.style.cssText='display:block;width:100%;margin-top:8px;padding:10px;border:1px solid #bc9f8b;border-radius:8px;background:#fffaf6;color:#36251b';
    byId('share-flex-message').append(field);
    field.focus(); field.select();
  }
});
byId('save-contact').addEventListener('click', ()=>{
  const v=['BEGIN:VCARD','VERSION:3.0','FN:林芷平 Anne','N:林;芷平;;;','ORG:Lé Tailor / Rene-Cell','TITLE:個人形象美學顧問','URL:'+LINE_URL,'END:VCARD',''].join('\r\n');
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob([v],{type:'text/vcard;charset=utf-8'}));
  a.href=url; a.download='Anne_林芷平.vcf';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
});
function loadLiff() {
  if(window.liff) return Promise.resolve(window.liff);
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://static.line-scdn.net/liff/edge/2/sdk.js';
    script.async=true;
    script.onload=()=>window.liff ? resolve(window.liff) : reject(new Error('LIFF SDK unavailable'));
    script.onerror=()=>reject(new Error('LIFF SDK load failed'));
    document.head.appendChild(script);
  });
}
const ready = Promise.race([
  loadLiff().then(async sdk=>{ await sdk.init({liffId:LIFF_ID}); return sdk; }),
  new Promise((_,reject)=>setTimeout(()=>reject(new Error('LIFF init timeout')),12000))
]).catch(err=>{ console.warn('LINE share unavailable:',err?.code||err?.message); return null; });
// Route immediately for slow/blocked SDK, and process the restored URL again after init.
applyRoute();
ready.then(sdk=>{
  applyRoute();
  if(sdk && sdk.isInClient()) byId('open-in-line').hidden=true;
});
const shareButton=byId('share-flex-card');
shareButton.addEventListener('click', async()=>{
  if(shareButton.disabled) return;
  shareButton.disabled=true;
  shareButton.textContent='正在開啟 LINE 分享…';
  status('share-flex-message','');
  try {
    const sdk=await ready;
    if(!sdk) {
      status('share-flex-message','目前無法載入 LINE 三張名片分享。請使用「用 LINE 分享連結」，或「在 LINE 開啟分享頁」再試一次。');
      return;
    }
    if (!sdk.isLoggedIn()) {
      if(sdk.isInClient()) {
        status('share-flex-message','請重新從 LINE 聊天室開啟名片，或直接使用「用 LINE 分享連結」。');
        return;
      }
      status('share-flex-message','三張名片分享需要 LINE 登入，登入後請再次點選分享。');
      sdk.login({redirectUri:ENDPOINT+'?share=1&v=carousel'});
      return;
    }
    if(!sdk.isApiAvailable('shareTargetPicker')) {
      status('share-flex-message','此瀏覽環境無法使用三張名片分享。請直接用 LINE 分享連結，或複製網址。');
      return;
    }
    const result=await sdk.shareTargetPicker([flexCard],{isMultiple:true});
    status('share-flex-message', result?.status==='success'?'三張名片已分享成功。':'已取消分享，尚未傳送任何名片。');
  } catch (err) {
    console.warn('LINE share error:',err?.code||err?.message);
    status('share-flex-message','三張名片分享暫時無法完成，你仍可直接用 LINE 分享連結或複製名片網址。');
  } finally {
    shareButton.disabled=false;
    shareButton.textContent='分享三張 LINE 名片';
  }
});
