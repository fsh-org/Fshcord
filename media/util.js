// Configurations
const SuperProperties = {
  os: 'Windows',
  os_version: '10',
  device: '',
  device_model_name: '',
  system_locale: 'en-US',
  browser: 'Chrome',
  browser_user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
  browser_version: '159.0.0.0',
  referrer: '',
  referring_domain: '',
  referrer_current: '',
  referring_domain_current: '',
  client_launch_id: crypto.randomUUID(),
  launch_signature: GenerateLaunchSignature(),
  release_channel: 'stable',
  has_client_mods: false,
  client_app_state: 'active',
  client_build_number: 700817,
  client_event_source: null
};
const SuperExtract = {
  brand: '"Google Chrome";v="159", "Not/A)Brand";v="8", "Chromium";v="159"', 
  ua: SuperProperties.browser_user_agent
};
const twemojiConfig = {
  size: 'svg',
  ext: '.svg',
  base: 'https://raw.githubusercontent.com/twitter/twemoji/refs/heads/master/assets/'
};
const userFlags = {
  STAFF: 0n,
  PARTNER: 1n,
  HYPESQUAD: 2n,
  BUG_HUNTER_LEVEL_1: 3n,
  MFA_SMS: 4n,
  PREMIUM_PROMO_DISMISSED: 5n,
  HYPESQUAD_ONLINE_HOUSE_1: 6n,
  HYPESQUAD_ONLINE_HOUSE_2: 7n,
  HYPESQUAD_ONLINE_HOUSE_3: 8n,
  PREMIUM_EARLY_SUPPORTER: 9n,
  TEAM_PSEUDO_USER: 10n,
  INTERNAL_APPLICATION: 11n,
  SYSTEM: 12n,
  HAS_UNREAD_URGENT_MESSAGES: 13n,
  BUG_HUNTER_LEVEL_2: 14n,
  UNDERAGE_DELETED: 15n,
  VERIFIED_BOT: 16n,
  VERIFIED_DEVELOPER: 17n,
  CERTIFIED_MODERATOR: 18n,
  BOT_HTTP_INTERACTIONS: 19n,
  SPAMMER: 20n,
  DISABLE_PREMIUM: 21n,
  ACTIVE_DEVELOPER: 22n,
  PROVISIONAL_ACCOUNT: 23n,
  HIGH_GLOBAL_RATE_LIMIT: 33n,
  DELETED: 34n,
  DISABLED_SUSPICIOUS_ACTIVITY: 35n,
  SELF_DELETED: 36n,
  PREMIUM_DISCRIMINATOR: 37n,
  USED_DESKTOP_CLIENT: 38n,
  USED_WEB_CLIENT: 39n,
  USED_MOBILE_CLIENT: 40n,
  DISABLED: 41n,
  QUARANTINED: 44n,
  COLLABORATOR: 50n,
  RESTRICTED_COLLABORATOR: 51n
};
const channelFlags = {
  GUILD_FEED_REMOVED: 0n,
  PINNED: 1n,
  ACTIVE_CHANNELS_REMOVED: 2n,
  REQUIRE_TAG: 4n,
  IS_SPAM: 5n,
  IS_GUILD_RESOURCE_CHANNEL: 7n,
  CLYDE_AI: 8n,
  IS_SCHEDULED_FOR_DELETION: 9n,
  IS_MEDIA_CHANNEL: 10n,
  SUMMARIES_DISABLED: 11n,
  APPLICATION_SHELF_CONSENT: 12n,
  IS_ROLE_SUBSCRIPTION_TEMPLATE_PREVIEW_CHANNEL: 13n,
  IS_BROADCASTING: 14n,
  HIDE_MEDIA_DOWNLOAD_OPTIONS: 15n,
  IS_JOIN_REQUEST_INTERVIEW_CHANNEL: 16n,
  OBFUSCATED: 17n,
  IS_MODERATOR_REPORT_CHANNEL: 19n,
  IS_SPOILER_CHANNEL: 21n
};
const messageFlags = {
  CROSSPOSTED: 0n,
  IS_CROSSPOST: 1n,
  SUPPRESS_EMBEDS: 2n,
  SOURCE_MESSAGE_DELETED: 3n,
  URGENT: 4n,
  HAS_THREAD: 5n,
  EPHEMERAL: 6n,
  LOADING: 7n,
  FAILED_TO_MENTION_SOME_ROLES_IN_THREAD: 8n,
  GUILD_FEED_HIDDEN: 9n,
  SHOULD_SHOW_LINK_NOT_DISCORD_WARNING: 10n,
  SUPPRESS_NOTIFICATIONS: 12n,
  IS_VOICE_MESSAGE: 13n,
  HAS_SNAPSHOT: 14n,
  IS_COMPONENTS_V2: 15n,
  SENT_BY_SOCIAL_LAYER_INTEGRATION: 16n
};
const attachmentFlags = {
  CLIP: 0n,
  THUMBNAIL: 1n,
  REMIX: 2n,
  SPOILER: 3n,
  CONTAINS_EXPLICIT_MEDIA: 4n,
  ANIMATED: 5n,
  CONTAINS_GORE_CONTENT: 6n
};
const channelType = {
  invalid: [4,14, 20,21], // Can't be opened / Unknown type
  text: [0,1,3,5,9,10,11,12,17,18,19],
  voice: [2,13],
  store: [6],
  forum: [7,8,15,16]
};
const SystemAuthor = {
  id: 0,
  avatar: 'system',
  global_name: 'System',
  username: 'system',
  bot: true,
  system: true,
  flags: 4097,
  public_flags: 4097,
  user: {
    id: '0',
    username: 'system',
    discriminator: '0',
    global_name: 'System',
    avatar: 'system',
    avatar_decoration_data: null,
    banner: null,
    banner_color: '#58b9ff',
    accent_color: 5814783,
    bio: 'This is a built-in user account'
  },
  user_profile: {
    pronouns: ''
  },
  badges: [],
  full: true
};
const UnknownAuthor = {
  id: 1,
  avatar: null,
  global_name: 'Deleted User',
  username: 'Deleted User',
  bot: false,
  system: false,
  flags: 0,
  public_flags: 0,
  user: {
    id: '1',
    username: 'Deleted User',
    discriminator: '0000',
    global_name: 'Deleted User',
    avatar: null,
    avatar_decoration_data: null,
    banner: null,
    banner_color: '#58b9ff',
    accent_color: 5814783,
    bio: ''
  },
  user_profile: {
    pronouns: ''
  },
  badges: [],
  full: true
};
const AutoModAuthor = {
  id: 2,
  avatar: 'system',
  global_name: 'AutoMod',
  username: 'automod',
  bot: true,
  system: true,
  flags: 4097,
  public_flags: 4097,
  user: {
    id: '2',
    username: 'automod',
    discriminator: '0',
    global_name: 'AutoMod',
    avatar: 'system',
    avatar_decoration_data: null,
    banner: null,
    banner_color: '#58b9ff',
    accent_color: 5814783,
    bio: 'This is a built-in user account'
  },
  user_profile: {
    pronouns: ''
  },
  badges: [],
  full: true
};
// {} gets evaluated, m is the message object
const systemMessages = {
  '1': `{getUserDisplay(m.author)} added {getUserDisplay(m.mentions[0])} to the {window.data.currentChannelType===3?'group':'thread'}.`, // RECIPIENT_ADD
  '2': `{getUserDisplay(m.author)} removed {getUserDisplay(m.mentions[0])} from the {window.data.currentChannelType===3?'group':'thread'}.`, // RECIPIENT_REMOVE
  '3': `{{systemMessages['3.'+(m.call.ended_timestamp?'0':m.call.participants.includes(window.data.user.id)?'1':'2')]}}`, // CALL
  '3.0': `{getUserDisplay(m.author)} started a call.`,
  '3.1': `{getUserDisplay(m.author)} started a call that ended.`,
  '3.2': `You missed a call from {getUserDisplay(m.author)}.`,
  '4': `{getUserDisplay(m.author)} changed the {channelType.forum.includes(window.data.currentChannelType) ? "post title" : "channel name"}: {m.content}`, // CHANNEL_NAME_CHANGE
  '5': `{getUserDisplay(m.author)} changed the channel icon.`, // CHANNEL_ICON_CHANGE
  '6': `{getUserDisplay(m.author)} pinned a message to this channel.`, // CHANNEL_PINNED_MESSAGE
  '7': `{{systemMessages['7.'+(new Date(m.timestamp).getTime()%13)]}}`, // USER_JOIN
  '7.0': `{getUserDisplay(m.author)} joined the party.`,
  '7.1': `{getUserDisplay(m.author)} is here.`,
  '7.2': `Welcome, {getUserDisplay(m.author)}. We hope you brought pizza.`,
  '7.3': `A wild {getUserDisplay(m.author)} appeared.`,
  '7.4': `{getUserDisplay(m.author)} just landed.`,
  '7.5': `{getUserDisplay(m.author)} just slid into the server.`,
  '7.6': `{getUserDisplay(m.author)} just showed up!`,
  '7.7': `Welcome {getUserDisplay(m.author)}. Say hi!`,
  '7.8': `{getUserDisplay(m.author)} hopped into the server.`,
  '7.9': `Everyone welcome {getUserDisplay(m.author)}!`,
  '7.10': `Glad you're here, {getUserDisplay(m.author)}.`,
  '7.11': `Good to see you, {getUserDisplay(m.author)}.`,
  '7.12': `Yay you made it, {getUserDisplay(m.author)}!`,
  '8': `{getUserDisplay(m.author)} just boosted the server{m.content.length?' {{m.content}} times':''}!`, // GUILD_BOOST
  '12': `{getUserDisplay(m.author)} has added {m.content} to this channel. Its most important updates will show up here.`, // CHANNEL_FOLLOW_ADD
  '14': `This server has been removed from Server Discovery because it no longer passes all the requirements. Check Server Settings for more details.`, // GUILD_DISCOVERY_DISQUALIFIED
  '15': `This server is eligible for Server Discovery again and has been automatically relisted!`, // GUILD_DISCOVERY_REQUALIFIED
  '16': `This server has failed Discovery activity requirements for 1 week. If this server fails for 4 weeks in a row, it will be automatically removed from Discovery.`, // GUILD_DISCOVERY_GRACE_PERIOD_INITIAL_WARNING
  '17': `This server has failed Discovery activity requirements for 3 weeks in a row. If this server fails for 1 more week, it will be removed from Discovery.`, // GUILD_DISCOVERY_GRACE_PERIOD_FINAL_WARNING
  '18': `{getUserDisplay(m.author)} started a thread: {m.content}. See all threads.`, // THREAD_CREATED
  '22': `**Wondering who to invite?**\nStart by inviting anyone who can help you build the server!`, // GUILD_INVITE_REMINDER
  '27': `{getUserDisplay(m.author)} started {m.content}`, // STAGE_START
  '28': `{getUserDisplay(m.author)} ended {m.content}`, // STAGE_END
  '29': `{getUserDisplay(m.author)} is now a speaker.`, // STAGE_SPEAKER
  '30': `{getUserDisplay(m.author)} requested to speak.`, // STAGE_RAISE_HAND
  '31': `{getUserDisplay(m.author)} changed the Stage topic: {m.content}`, // STAGE_TOPIC
  '36': `{getUserDisplay(m.author)} enabled security actions until {m.content}.`, // GUILD_INCIDENT_ALERT_MODE_ENABLED
  '37': `{getUserDisplay(m.author)} disabled security actions.`, // GUILD_INCIDENT_ALERT_MODE_DISABLED
  '38': `{getUserDisplay(m.author)} reported a raid in {window.data.servers.find(s=>s.id===window.data.currentServer).name}.`, // GUILD_INCIDENT_REPORT_RAID
  '46': `{getUserDisplay(m.author)}'s poll {m.embeds[0].fields[0].value} has closed.`, // POLL_RESULT
  '55': `{getUserDisplay(m.author)} activated HD Splash Potion`, // HD_STREAMING_UPGRADED
  '63': `{getUserDisplay(m.author)} added a new emoji, {m.content} :{m.content.split(':')[1]}:`, // EMOJI_ADDED
  '67': `{{window.data.user.id===m.author.id?'You have accepted the friend request':'{getUserDisplay(m.author)} accepted your friend request'}}`, // FRIEND_REQUEST_ACCEPTED
  '69': `{{systemMessages['69.'+m.guild_space_data.leaderboard.event]}}`, // GUILD_SPACE_MESSAGE
  '69.1': `{getUserDisplay(window.data.users[m.guild_space_data.leaderboard.user_id]??window.data.users['1'])} has won this week's competition with {m.guild_space_data.leaderboard.stat!==1?m.guild_space_data.leaderboard.value+(m.guild_space_data.leaderboard.stat===2?' game days':' unique games')+' and ':''}{Math.floor(m.guild_space_data.leaderboard.secondary_value/3600000)} h {Math.floor(m.guild_space_data.leaderboard.secondary_value/60000%60)} min game time.`,
  '69.2': `New classification comences! Who will win this week with more {m.guild_space_data.leaderboard.stat===1?'game days':m.guild_space_data.leaderboard.stat===2?'game days':'unique games'}? For now, {getUserDisplay(window.data.users[m.guild_space_data.leaderboard.user_id]??window.data.users['1'])} is on the lead.`,
  '69.3': `{getUserDisplay(window.data.users[m.guild_space_data.leaderboard.user_id]??window.data.users['1'])} has taken first spot from {getUserDisplay(window.data.users[m.guild_space_data.leaderboard.secondary_user_id]??window.data.users['1'])} with {m.guild_space_data.leaderboard.stat!==1?m.guild_space_data.leaderboard.value+(m.guild_space_data.leaderboard.stat===2?' game days':' unique games')+' and ':''}{Math.floor(m.guild_space_data.leaderboard.secondary_value/3600000)} h {Math.floor(m.guild_space_data.leaderboard.secondary_value/60000%60)} min game time.`
};
const dateFormats = {
  t: { timeStyle: 'short' },
  T: { timeStyle: 'medium' },
  d: { day: '2-digit', month: '2-digit', year: 'numeric' },
  D: { dateStyle: 'long' },
  f: { dateStyle: 'long', timeStyle: 'short' },
  F: { dateStyle: 'full', timeStyle: 'short' },
  s: { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' },
  S: { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }
};
const autoModText = {
  blocked: 'Blocked a message',
  flagged: 'Flagged a user'
};
function GenerateLaunchSignature() {
  const bits = BigInt('0b00000000100000000001000000010000000010000001000000001000000000000010000010000001000000000100000000000001000000000000100000000000');
  let value = BigInt('0x'+crypto.randomUUID().replaceAll('-',''));
  let fullMask = (1n << 128n) - 1n;
  value = value & (~bits & fullMask);
  let hex = value.toString(16).padStart(32, '0');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20)
  ].join('-');
}
function toBinaryString(numString) {
  if (!numString || isNaN(numString)) return '0';
  if (numString === '0') return '0';
  let result = '';
  let dividend = numString;
  while (dividend !== '0') {
    let newDividend = '';
    let carry = 0;
    let leadingZero = true;
    for (let i = 0; i < dividend.length; i++) {
      let current = carry * 10 + parseInt(dividend[i]);
      let quotient = Math.floor(current / 2);
      if (quotient !== 0 || !leadingZero) {
        newDividend += quotient.toString();
        leadingZero = false;
      }
      carry = current % 2;
    }
    result = carry.toString() + result;
    dividend = newDividend.length ? newDividend : '0';
  }
  return result;
}

// Code from https://github.com/evanw/thumbhash MIT
function thumbHashToRGBA(_){let{PI:$,min:t,max:e,cos:o,round:r}=Math,l=_[0]|_[1]<<8|_[2]<<16,a=_[3]|_[4]<<8,f=(63&l)/63,u=(l>>6&63)/31.5-1,h=(l>>12&63)/31.5-1,n=l>>23,s=a>>15,p=e(3,s?n?5:7:7&a),i=e(3,s?7&a:n?5:7),b=n?(15&_[5])/15:1,m=(_[5]>>4)/15,R=n?6:5,T=0,c=($,t,e)=>{let o=[];for(let r=0;r<t;r++)for(let l=r?0:1;l*t<$*(t-r);l++)o.push(((_[R+(T>>1)]>>((1&T++)<<2)&15)/7.5-1)*e);return o},A=c(p,i,(l>>18&31)/31),g=c(3,3,1.25*((a>>3&63)/63)),H=c(3,3,1.25*((a>>9&63)/63)),x=n&&c(5,5,m),D=thumbHashToApproximateAspectRatio(_),L=r(D>1?32:32*D),U=r(D>1?32/D:32),d=new Uint8Array(L*U*4),w=[],B=[];for(let C=0,G=0;C<U;C++)for(let j=0;j<L;j++,G+=4){let k=f,q=u,v=h,y=b;for(let z=0,E=e(p,n?5:3);z<E;z++)w[z]=o($/L*(j+.5)*z);for(let F=0,I=e(i,n?5:3);F<I;F++)B[F]=o($/U*(C+.5)*F);for(let J=0,K=0;J<i;J++)for(let M=J?0:1,N=2*B[J];M*i<p*(i-J);M++,K++)k+=A[K]*w[M]*N;for(let O=0,P=0;O<3;O++)for(let Q=O?0:1,S=2*B[O];Q<3-O;Q++,P++){let V=w[Q]*S;q+=g[P]*V,v+=H[P]*V}if(n)for(let W=0,X=0;W<5;W++)for(let Y=W?0:1,Z=2*B[W];Y<5-W;Y++,X++)y+=x[X]*w[Y]*Z;let _3=k-2/3*q,__=(3*k-_3+v)/2,_$=__-v;d[G]=e(0,255*t(1,__)),d[G+1]=e(0,255*t(1,_$)),d[G+2]=e(0,255*t(1,_3)),d[G+3]=e(0,255*t(1,y))}return{w:L,h:U,rgba:d}}
function thumbHashToApproximateAspectRatio(_){let $=_[3],t=128&_[2],e=128&_[4];return(e?t?5:7:7&$)/(e?7&$:t?5:7)}
function thumbHashrgbaToDataURL(_,$,t){let e=4*_+1,o=6+$*(5+e),r=[137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,_>>8,255&_,0,0,$>>8,255&$,8,6,0,0,0,0,0,0,0,o>>>24,o>>16&255,o>>8&255,255&o,73,68,65,84,120,1],l=[0,498536548,997073096,651767980,1994146192,1802195444,1303535960,1342533948,-306674912,-267414716,-690576408,-882789492,-1687895376,-2032938284,-1609899400,-1111625188],a=1,f=0;for(let u=0,h=0,n=e-1;u<$;u++,n+=e-1)for(r.push(u+1<$?0:1,255&e,e>>8,255&~e,e>>8^255,0),f=(f+a)%65521;h<n;h++){let s=255&t[h];r.push(s),f=(f+(a=(a+s)%65521))%65521}for(let[p,i]of(r.push(f>>8,255&f,a>>8,255&a,0,0,0,0,0,0,0,0,73,69,78,68,174,66,96,130),[[12,29],[37,41+o]])){let b=-1;for(let m=p;m<i;m++)b^=r[m],b=(b=b>>>4^l[15&b])>>>4^l[15&b];b=~b,r[i++]=b>>>24,r[i++]=b>>16&255,r[i++]=b>>8&255,r[i++]=255&b}return"data:image/png;base64,"+btoa(String.fromCharCode(...r))}
function thumbHashToDataURL(_){let $=thumbHashToRGBA(_);return thumbHashrgbaToDataURL($.w,$.h,$.rgba)}

class SmartMedia extends HTMLElement {
  static observedAttributes = ['data-type', 'data-width', 'data-height', 'data-alt', 'data-placeholder', 'data-full', 'data-spoiler'];
  constructor() {
    super();
    this.loaded = false;
    this.observer = new IntersectionObserver((entries)=>{
      if (this.loaded) return;
      if (entries.some(entry=>entry.isIntersecting)) {
        this.observer.disconnect();
        this.load();
        this.loaded = true;
      }
    }, { rootMargin: '200px 0px' });
  }
  connectedCallback() {
    if (this.loaded) return;
    let present = attr=>this.dataset[attr]?` ${attr}="${this.dataset[attr]}"`:'';
    if (this.dataset.width) this.style.width = this.dataset.width+'px';
    if (this.dataset.height) this.style.height = this.dataset.height+'px';
    this.innerHTML = `<img class="placeholder"${present('width')}${present('height')} style="opacity:1" draggable="false" aria-hidden="true" decoding="async" src="${thumbHashToDataURL(Uint8Array.from(atob(this.dataset.placeholder),c=>c.charCodeAt(0)))}">
<${this.dataset.type.replace('image','img')} class="full${this.dataset.spoiler==='true'?' spoiler" onclick="this.classList.remove(`spoiler`)':''}"${present('width')}${present('height')}${present('alt')} style="opacity:0" draggable="false" decoding="async" controls>${this.dataset.type!=='image'?`</${this.dataset.type}>`:''}`;
    this.observer.observe(this);
  }
  disconnectedCallback() {
    this.observer.disconnect();
  }
  load() {
    let placeholder = this.querySelector('.placeholder');
    let full = this.querySelector('.full');
    full.src = this.dataset.full;
    full[this.dataset.type==='image'?'onload':'oncanplaythrough'] = ()=>{
      requestAnimationFrame(()=>{
        full.addEventListener('transitionend', ()=>{ placeholder.remove() }, { once: true });
        placeholder.style.opacity = 0;
        full.style.opacity = 1;
      });
    };
  }
}
customElements.define('smart-media', SmartMedia);

// Fetching
function proxyFetch(url, o) {
  let opts = {
    method: 'GET',
    headers: {
      'accept': '*/*',
      'accept-language': 'en;q=0.9',
      'authorization': localStorage.getItem('token'),
      'pragma': 'no-cache',
      'priority': 'u=1, i',
      'sec-ch-ua': SuperExtract.brand,
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent': SuperExtract.ua,
      'x-super-properties': btoa(JSON.stringify(SuperProperties))
    }
  };
  if (o?.method) opts.method=o.method;
  if (o?.headers) {
    Object.keys(o.headers).forEach(h=>{
      opts.headers[h] = o.headers[h];
    });
  }
  if (o?.body) {
    opts.body = o.body;
    if (!opts.headers['content-type']) opts.headers['content-type']='application/json';
  }
  return fetch('https://api.fsh.plus/request?url='+encodeURIComponent(url), {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(opts),
    signal: AbortSignal.timeout(10000) // 10s max
  });
}

// Sanitize
function sanitizeHTML(text) {
  if (text===null||text===undefined||Number.isNaN(text)) return text;
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

// Custom elements
class EmojiLoader extends HTMLElement {
  connectedCallback() {
    let img = document.createElement('img');
    if (this.getAttribute('data-emoji')==='true') img.classList.add('emoji');
    img.width = this.getAttribute('data-width');
    img.height = this.getAttribute('data-height');
    img.draggable = 'false';
    img.loading = 'lazy';
    img.src = `https://cdn.discordapp.com/emojis/${this.getAttribute('data-id')}.${this.getAttribute('data-format')||'webp'}?size=96`;
    img.onerror = ()=>{
      img.outerText = this.getAttribute('data-fallback')||'';
    };
    this.replaceWith(img);
  }
}
class MentionChip extends HTMLElement {
  connectedCallback() {
    let type = this.getAttribute('data-type');
    let id = this.getAttribute('data-id');
    let span = document.createElement('span');
    span.classList.add('mention-chip');
    let icon = '';
    let content = '';
    let inter;
    switch(type) {
      case 'user':
        icon = '@';
        content = id;
        if (data.users[id]) content = getUserDisplay(data.users[id]);
        break;
      case 'role':
        if (window.data.currentServer>10) inter = window.data.servers.find(s=>s.id===window.data.currentServer).roles.find(r=>r.id===id);
        if (!inter) inter = window.data.servers.map(srv=>srv.roles.find(r=>r.id===id)).find(r=>r!==undefined);
        if (inter&&inter.color!==0) span.style.setProperty('--mcol', colorToRGB(inter.color));
        icon = '@';
        content = inter?inter.name:'Unknown Role';
        break;
      case 'game':
        if (window.data.games[id]!==undefined) {
          content = window.data.games[id]===null?'unknown game':window.data.games[id].name;
          if (window.data.games[id]!==null) icon = `<img src="https://cdn.discordapp.com/app-icons/${id}/${window.data.games[id].icon_hash}.png?size=32&keep_aspect_ratio=false" width="16" height="16" draggable="false" loading="lazy" aria-hidden="true">`
        } else {
          proxyFetch(`https://discord.com/api/v9/games?game_ids=${id}`)
            .then(game=>game.json())
            .then(game=>{
              game = JSON.parse(game.content)[0];
              window.data.games[id] = game===undefined?null:game;
              this.connectedCallback();
            });
          return;
        }
        break;
      case 'channel':
        if (window.data.currentServer>10) inter = window.data.servers.find(s=>s.id===window.data.currentServer).channels.find(c=>c.id===id);
        if (!inter) inter = window.data.servers.map(srv=>srv.channels.find(c=>c.id===id)).find(ch=>ch!==undefined);
        icon = '#';
        content = inter?inter.name:'Unknown Channel';
        break;
      case 'slash':
        icon = '/';
        content = this.getAttribute('data-name');
        break;
    }
    span.innerHTML = icon;
    span.appendChild(document.createTextNode(content));
    span.onclick = ()=>{
      switch(type) {
        case 'user':
          showMinifiedProfile(span, id);
          break;
        case 'role':
          // TODO: Show members with role
          break;
        case 'game':
          // TODO: Show game profile, do we want this?
          break;
        case 'channel':
          loading(inter.name);
          setTop(inter.name, inter.type);
          switchMessage(inter.id, inter.type);
          break;
        case 'slash':
          // TODO: Autocomplete command
          break;
      }
    };
    this.replaceWith(span);
  }
}
customElements.define('emoji-loader', EmojiLoader);
customElements.define('mention-chip', MentionChip);

// MD Parse
function parseMD(text, extended=2) {
  let reserve = {};
  function reservemd(txt) {
    let id = Math.floor(Math.random()*Math.pow(10, 16)).toString(10).padStart(16, '0');
    reserve[id] = txt;
    return `¬r${id}¬r`;
  }
  // Basic escaping
  text = text
    .replaceAll('&', '&amp;')
    .replaceAll(/\\([^&\s])/gu, (_, char)=>`&#${char.codePointAt(0)};`)
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
  // Elements that need reserve
  if (extended>0.5) text = text.replaceAll(/```([^¬]|¬)*?```/g, (match)=>reservemd(`<code class="block">${match.slice(3,-3)}</code>`));
  text = text
    .replaceAll(/\`.+?\`/g, (match)=>reservemd(`<code>${match.slice(1,-1)}</code>`)) // Inline code
    .replaceAll(/\[(.+?)\]\((?:&lt;)?(https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]|&amp;)*)>?\)/g, (_,g1,g2)=>reservemd(`<a href="${g2.replaceAll('&amp;','&')}" target="_blank">${parseMD(g1.replaceAll('&lt;','<').replaceAll('&quot;','"').replaceAll('&apos;',"'").replaceAll('&amp;','&'), Math.min(0.5, extended))}</a>`))
    .replaceAll(/(?:&lt;)?(https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]|&amp;)*)>?/g, (_,g1)=>reservemd(`<a href="${g1.replaceAll('&amp;','&')}" target="_blank">${g1}</a>`));
  // Discord
  text = text
    .replaceAll(/&lt;a?:.+?:[0-9]+?>/g, (match)=>{
      let parts = match.replace('>','').split(':');
      return reservemd(`<emoji-loader data-id="${parts[2]}" data-format="${parts[0]==='&lt;a'?'gif':'webp'}" data-fallback="${match}" data-emoji="true" data-width="18" data-height="18"></emoji-loader>`);
    });
  // General
  text = text
    .replaceAll(/\*\*.+?\*\*/g, (match)=>`<b>${match.slice(2,-2)}</b>`) // Bold
    .replaceAll(/\*.+?\*/g, (match)=>`<i>${match.slice(1,-1)}</i>`) // Italic 1
    .replaceAll(/\_\_.+?\_\_/g, (match)=>`<u>${match.slice(2,-2)}</u>`) // Underline
    .replaceAll(/\_.+?\_/g, (match)=>`<i>${match.slice(1,-1)}</i>`) // Italic 2
    .replaceAll(/\~\~.+?\~\~/g, (match)=>`<s>${match.slice(2,-2)}</s>`) // Strikethrough
    .replaceAll(/\|\|.+?\|\|/g, (match)=>`<span style="cursor:pointer;color:var(--bg-3);border-radius:0.25rem;background-color:var(--bg-3);transition:500ms;" onclick="this.style.color='var(--text-1)';this.style.backgroundColor='var(--bg-0)'">`+match.slice(2,-2)+'</span>')
    .replaceAll(/^\>\>\> ([^¬]|¬)+/gm, (match)=>'> '+match.slice(4).split('\n').join('\n> '))
    .replaceAll(/^(- |\* |)\> (.*?)$/gm, (_,g1,g2)=>`${g1}<blockquote>${g2}</blockquote>`); // Blockquote
  // Extended
  if (extended>0) {
    text = text
      .replaceAll(/&lt;t:[0-9]+?(:[tTdDfFsSR])?>/gm, (match)=>{match=match.split(':');match[1]=Number(match[1].replace('>',''))*1000;return `<code title="${formatDate(match[1], 'F')}" style="display:unset"${((match[2]??'f')[0])==='R'?` class="timestamp-relative" data-time="${match[1]}"`:''}>${formatDate(match[1], (match[2]??'f')[0])}</code>`});
    // Mentions
    text = text
      .replaceAll(/&lt;@\!?[0-9]+?>/g, (match)=>reservemd(`<mention-chip data-type="user" data-id="${match.replaceAll(/&lt;@|\!|>/gm,'')}"></mention-chip>`))
      .replaceAll(/&lt;@&amp;[0-9]+?>/g, (match)=>reservemd(`<mention-chip data-type="role" data-id="${match.slice(10,-1)}"></mention-chip>`))
      .replaceAll(/&lt;@\$[0-9]+?>/g, (match)=>reservemd(`<mention-chip data-type="game" data-id="${match.slice(6,-1)}"></mention-chip>`))
      .replaceAll(/&lt;#[0-9]+?>/g, (match)=>reservemd(`<mention-chip data-type="channel" data-id="${match.slice(5,-1)}"></mention-chip>`))
      .replaceAll(/&lt;\/([-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}(?: [-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}){0,2}):([0-9]+?)>/gu, (_,g1,g2)=>reservemd(`<mention-chip data-type="slash" data-id="${g2}" data-name="${g1}"></mention-chip>`));
  }
  if (extended>1) {
    text = text
      .replaceAll(/^(<blockquote>|)### (.+?)(<\/blockquote>|)$/gm, (_,g1,g2,g3)=>`${g1}<span style="font-size:110%">${g2}</span>${g3}`) // 3rd heading
      .replaceAll(/^(<blockquote>|)## (.+?)(<\/blockquote>|)$/gm, (_,g1,g2,g3)=>`${g1}<span style="font-size:125%">${g2}</span>${g3}`) // 2nd heading
      .replaceAll(/^(<blockquote>|)# (.+?)(<\/blockquote>|)$/gm, (_,g1,g2,g3)=>`${g1}<span style="font-size:150%">${g2}</span>${g3}`) // 1st heading
      .replaceAll(/^(<blockquote>|)-# (.+?)(<\/blockquote>|)$/gm, (_,g1,g2,g3)=>`${g1}<span style="font-size:80%;color:var(--text-2);">${g2}</span>${g3}`); // -1st heading
  }
  if (extended>0.5) {
    text = text
      .replaceAll(/^(<blockquote>|)(?:-|\*) (<blockquote>|)(.+?)(?:<\/blockquote>|)$/gm, (_,g1,g2,g3)=>`${g1}<li>${g2}${g3}${g2?'</blockquote>':''}</li>${g1?'</blockquote>':''}`) // Unordered list
      .replaceAll(/(?:^\d+\. .*(?:\r?\n(?=\d+\. ))?)+/gm, (match)=>'<ol>'+match.replaceAll(/^(.+?)$\n?/gm, (match)=>`<li>${match.replace(/^\d+. /m,'')}</li>`)+'</ol>')
      .replaceAll(/<\/li>[ \t\r]*?\n/g,'</li>');
  }
  // Twemojis
  text = text
    .replaceAll(/:[a-zA-Z0-9:_-]+?:/g, (match)=>{
      if (!window.emoji_colons[match.toLowerCase()]) return match;
      match = window.emoji_colons[match.toLowerCase()];
      return match;
    });
  text = twemoji.parse(text, twemojiConfig);
  // Reserve
  Object.entries(reserve)
    .toReversed()
    .forEach(res=>{
      text = text.replace(`¬r${res[0]}¬r`, res[1]);
    });
  return text;
}
setInterval(()=>{
  Array.from(document.querySelectorAll('.timestamp-relative'))
    .forEach(relative => {
      relative.innerText = formatDate(Number(relative.getAttribute('data-time')), 'R');
    });
}, 1000);

// Icons
const iconCache = {};
function fetchIcon(type) {
  return new Promise((resolve, reject) => {
    fetch(`/media/icon/${type}.svg`)
      .then(res=>res.text())
      .then(res=>{
        iconCache[type] = res;
        resolve();
      })
      .catch(err=>{
        reject()
      });
  })
}
function getIcon(type, size) {
  if (iconCache[type]) return iconCache[type]
    .replace(/width="[0-9]+?"/, `width="${size}"`)
    .replace(/height="[0-9]+?"/, `height="${size}"`);
  return '<img>';
}

// Users
function getUser(id) {
  return window.data.users[id];
}
function getUserDisplay(obj) {
  return sanitizeHTML(obj.nick??obj.global_name??obj.display_name??obj.username??obj.user?.global_name??obj.user?.display_name??obj.user?.username);
}
function getUserAvatar(id, hash, size = 64) {
  if (!hash) {
    // Complete mess we have to do cause user ids are very long
    return `https://cdn.discordapp.com/embed/avatars/${Number('0b'+toBinaryString(id).replace(/.{22}$/m,''))%6}.png`;
  }
  if (hash==='system') return '/media/fshcord.png';
  return `https://cdn.discordapp.com/avatars/${id}/${hash}.${hash.startsWith('a_')?'gif':'webp'}?size=${size}`;
}
function getUserBanner(id, hash, color, size = 480) {
  return `<div class="banner" style="--color:${color}">${hash?`<img src="https://cdn.discordapp.com/banners/${id}/${hash}.${hash.startsWith('a_')?'gif':'webp'}?size=${size}" draggable="false" loading="lazy" aria-hidden="true">`:''}</div>`
}
function getUserDeco(hash) {
  if (!hash) return '';
  return `https://cdn.discordapp.com/avatar-decoration-presets/${hash}.png?passthrough=true`;
}
function getUserFlags(bitfield) {
  let flags = {};
  bitfield = BigInt(bitfield);
  for (const [name, position] of Object.entries(userFlags)) {
    flags[name] = (bitfield & (1n << position))>0n;
  }
  return flags;
}
function getUserClan(clan, omit=false) {
  if (!clan) return '';
  if (!clan.tag) return '';
  return `<span class="tag"${omit?'':' style="background-color:var(--bg-3)"'}><img src="https://cdn.discordapp.com/clan-badges/${clan.identity_guild_id??clan.id}/${clan.badge_hash??clan.badge}.png?size=16" width="12" height="12" draggable="false" loading="lazy" aria-hidden="true">${sanitizeHTML(clan.tag)}</span>`;
}
let UserColorCache = {};
function getUserColor(server, mem) {
  if (!mem?.roles) return '';
  let id = mem.id ?? mem.user.id;
  if (UserColorCache[server]) {
    if (UserColorCache[server][id]) {
      return UserColorCache[server][id];
    } else {
      let c = UserColorCache[server]._roles.filter(rol=>mem.roles.includes(rol.id));
      if (!c[0]) c = [{ color: 10070709 }];
      c = colorToRGB(c[0].color);
      UserColorCache[server][id] = c;
      return c;
    }
  } else {
    UserColorCache[server] = {};
    UserColorCache[server]._roles = window.data.servers
      .find(ser=>ser.id===server).roles
      .filter(rol=>rol.color!==0)
      .toSorted((a,b)=>b.position-a.position);
    return getUserColor(server, mem);
  }
}

// Protobuf
function cleanProto(value) {
  if (typeof value==='bigint') return value.toString();
  if (Array.isArray(value)) return value.map(cleanProto);
  if (value!==null&&typeof value==='object') {
    let keys = Object.keys(value);
    if (keys.length===1&&keys[0]==='value') return cleanProto(value.value);
    return Object.fromEntries(Object.entries(value).map(entry=>[entry[0], cleanProto(entry[1])]));
  }
  return value;
}

// Flags
function getFlags(bitfield, object) {
  let flags = {};
  bitfield = BigInt(bitfield);
  for (const [name, position] of Object.entries(object)) flags[name] = (bitfield & (1n << position))>0n;
  return flags;
}

// Messages
let InviteCache = {};
async function getInvite(code) {
  if (InviteCache[code]) return InviteCache[code];
  let fetc = await proxyFetch(`https://discord.com/api/v10/invites/${code}`);
  fetc = await fetc.json();
  fetc = JSON.parse(fetc.content);
  InviteCache[code] = fetc;
  return fetc;
}

// Attachments
function formatBytes(bytes) {
  bytes = Number(bytes);
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB','RiB','QiB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// General utility
Object.prototype.merge = (a,b)=>{
  Object.keys(b).forEach(k=>a[k]=b[k]);
}
function colorToRGB(color) {
  if ((typeof color)==='string' && color.startsWith('#')) return color;
  return `#${color.toString(16).padStart(6,'0').slice(0,6)}`;
}
function formatDate(date, format='f') {
  if (format==='R') {
    // Relative
    let now = new Date().getTime();
    let da = new Date(date);
    let dat = da.getTime();
    let off = Math.floor((now - dat)/1000);
    if (off === 0) return 'now';
    if (off > 0) {
      if (off < 60) return `${off} seconds ago`;
      if (off < (60 * 60)) return `${Math.floor(off/60)} minutes ago`;
      if (off < (24 * 60 * 60)) return `${Math.floor(off/(60*60))} hours ago`;
      if (off < (2 * 24 * 60 * 60)) return `today at ${da.toLocaleString(navigator, dateFormats.t)}`;
      if (off < (3 * 24 * 60 * 60)) return `yesterday at ${da.toLocaleString(navigator, dateFormats.t)}`;
      if (off < (30 * 24 * 60 * 60)) return `${Math.floor(off/(24*60*60))} days ago`;
      if (off < (365 * 24 * 60 * 60)) return `${Math.floor(off/(30*24*60*60))} months ago`;
      return `${Math.floor(off/(365*24*60*60))} years ago`;
    } else {
      off = off * -1;
      if (off < 60) return `in ${off} seconds`;
      if (off < (60 * 60)) return `in ${Math.floor(off/60)} minutes`;
      if (off < (24 * 60 * 60)) return `in ${Math.floor(off/(60*60))} hours`;
      if (off < (2 * 24 * 60 * 60)) return `today at ${da.toLocaleString(navigator, dateFormats.t)}`;
      if (off < (3 * 24 * 60 * 60)) return `tomorrow at ${da.toLocaleString(navigator, dateFormats.t)}`;
      if (off < (30 * 24 * 60 * 60)) return `in ${Math.floor(off/(24*60*60))} days`;
      if (off < (365 * 24 * 60 * 60)) return `in ${Math.floor(off/(30*24*60*60))} months`;
      return `in ${Math.floor(off/(365*24*60*60))} years`;
    }
  } else if (format==='r') {
    // Short relative (internal)
    let now = new Date().getTime();
    let da = new Date(date);
    let dat = da.getTime();
    let off = Math.floor((now - dat)/1000);
    if (off < (2 * 24 * 60 * 60)) return `today at ${da.toLocaleString(navigator, dateFormats.t)}`;
    if (off < (3 * 24 * 60 * 60)) return `yesterday at ${da.toLocaleString(navigator, dateFormats.t)}`;
    if (off < (30 * 24 * 60 * 60)) return `${Math.floor(off/(24*60*60))} days ago`;
    if (off < (365 * 24 * 60 * 60)) return `${Math.floor(off/(30*24*60*60))} months ago`;
    return `${Math.floor(off/(365*24*60*60))} years ago`;
  } else {
    // Others
    if (!dateFormats[format]) return date;
    return new Date(date).toLocaleString(navigator, dateFormats[format])
  }
}

// Other
function loading(text, empty=false) {
  Toastify({
    text: (empty?'':'Loading ')+text,
    duration: 2000,
    close: true,
    gravity: 'bottom',
    position: 'right',
    stopOnFocus: true,
    style: {
      background: 'var(--black-1)'
    }
  }).showToast();
}
function report(text, obj) {
  console.log(text, obj);
}
function copy(text) {
  navigator.clipboard.writeText(text);
}