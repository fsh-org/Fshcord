if (!localStorage.getItem('token')) window.location.replace('/login');

// Main
window.data = {};

// Extra settings
window.data.extra_settings = {
  avatar_deco: true,
  nameplates: true,
  tags: true
};
try {
  let s = JSON.parse(localStorage.getItem('extra'));
  Object.keys(s).forEach(k=>window.data.extra_settings[k]=s[k]);
} catch(err) {
  // Ignore :3
}

window.data.users = {
  '0': SystemAuthor,
  '1': UnknownAuthor,
  '2': AutoModAuthor
};
window.data.presences = {};
window.data.servers = [];
window.data.dms = [];
window.data.threads = {};
window.data.slash = {};
window.data.games = {};

window.data.messageCache = {};
window.data.fullChannel = {};
window.data.channelTyping = {};

window.data.currentServer = '0';
window.data.currentChannel = '0';
window.data.currentChannelType = 0;

window.data.serverLastChannel = {};
try {
  let s = JSON.parse(localStorage.getItem('slc'));
  Object.keys(s).forEach(k=>window.data.serverLastChannel[k]=s[k]);
} catch(err) {
  // Ignore :3
}

let messageContainer = document.getElementById('messages');

// Menus
function showContextMenu(event, type, data) {
  event.preventDefault();
  let menu = document.getElementById('contextmenu');
  menu.show();
  menu.style.left = event.x+'px';
  menu.style.top = event.y+'px';
  switch(type) {
    case 'server':
    case 'channel':
      menu.innerHTML = `<button onclick="copy('${sanitizeHTML(data.name)}')">Copy name</button>
<button onclick="copy('${data.id}')">Copy id</button>`;
      break;
    default:
      menu.innerHTML = 'Error';
      report('Unknown context menu type: '+type, data);
  }
}
window.addEventListener('click', ()=>{document.getElementById('contextmenu').close()});

let userpopupevent = false;
function handleUserPopupClose(event) {
  let menu = document.getElementById('usermenu');
  if (!menu.open) return;
  let menubound = menu.getBoundingClientRect();
  let isInDialog = (menubound.top <= event.clientY && event.clientY <= menubound.top + menubound.height && menubound.left <= event.clientX && event.clientX <= menubound.left + menubound.width);
  if (!isInDialog) {
    menu.close();
    window.removeEventListener('click', handleUserPopupClose);
    userpopupevent = false;
  }
}
async function showMinifiedProfile(element, user) {
  if (userpopupevent) {
    window.removeEventListener('click', handleUserPopupClose);
    userpopupevent = false;
  }
  // Show modal
  let bound = element.getBoundingClientRect();
  let menu = document.getElementById('usermenu');
  menu.innerText = 'Loading user data...';
  menu.show();
  let menubound = menu.getBoundingClientRect();
  menu.style.left = bound.left-(bound.left>window.innerWidth/2?menubound.width-10:bound.width+10)+'px';
  menu.style.top = bound.top+'px';
  if (window.innerHeight<menubound.bottom) {
    menu.style.top = bound.top-(menubound.bottom-window.innerHeight)+'px';
  }

  setTimeout(()=>{
    userpopupevent = true;
    window.addEventListener('click', handleUserPopupClose);
  }, 0);

  // Modal content
  if (!getUser(user) || !getUser(user)?.full) {
    let usr = await proxyFetch(`https://discord.com/api/v10/users/${user}/profile?type=popout&with_mutual_guilds=true&with_mutual_friends=true&with_mutual_friends_count=false${window.data.currentServer!=='0'?`&guild_id=${window.data.currentServer}`:''}`);
    usr = await usr.json();
    if (JSON.parse(usr.content).code !== 10013) {
      window.data.users[user] = JSON.parse(usr.content);
      window.data.users[user].full = true;
    } else {
      if (!window.data.users[user]) {
        usr = await proxyFetch(`https://discord.com/api/v9/users/${user}`);
        usr = await usr.json();
        if ([10013, 40001].includes(JSON.parse(usr.content).code)) {
          user = '1';
        } else {
          window.data.users[user] = JSON.parse(usr.content);
          window.data.users[user].full = false;
        }
      }
    }
  }
  user = window.data.users[user];
  menu.innerHTML = `<div>
  <div class="avatar">
    <img src="${getUserAvatar((user.user??user).id, (user.user??user).avatar, 80)}" width="80" height="80" draggable="false" loading="lazy" aria-hidden="true" style="border-radius:5rem">
    ${window.data.extra_settings.avatar_deco?`<img src="${getUserDeco((user.user??user)?.avatar_decoration_data?.asset)}" class="decoration" width="100" height="100" draggable="false" loading="lazy" aria-hidden="true" onerror="this.remove()">`:''}
  </div>
  ${getUserBanner((user.user??user).id, user?.user?.banner, user?.user?.banner_color??colorToRGB(user?.user?.accent_color??5595886))}
</div>
<div class="name">
  <b>${getUserDisplay(user.user??user)}</b>
  <span style="display:block">${sanitizeHTML((user.user??user).username)}${user?.user?.discriminator?.length>1?'#'+user.user.discriminator:''}${user?.user_profile?.pronouns?` · ${sanitizeHTML(user.user_profile.pronouns)}`:''}</span>
  <div class="badges">
    ${user.user?'':'<img src="/media/icon/limited.svg" width="25" height="25" draggable="false" loading="lazy" alt="This profile has limited info" title="This profile has limited info">'}
    ${(user.badges??[]).map(b=>`<a${b.link?` href="${b.link}"`:''} target="_blank" title="${sanitizeHTML(b.description)}" aria-hidden="true"><img src="https://cdn.discordapp.com/badge-icons/${b.icon}.png" width="25" height="25" alt="${sanitizeHTML(b.description)}" draggable="false" loading="lazy" aria-hidden="true"></a>`).join('')}
  </div>
</div>
<span class="bio">${user?.user?.bio?parseMD(user.user.bio.trim(), 1):''}</span>`;
  menubound = menu.getBoundingClientRect();
  if (window.innerHeight<menubound.bottom) menu.style.top = bound.top-(menubound.bottom-window.innerHeight)+'px';
  if (bound.left>window.innerWidth/2) menu.style.left = bound.left-menubound.width-10+'px';
}

const MessageField = document.getElementById('message-input');
let CurrentlySending = false;
function sendMessage() {
  if (CurrentlySending) return;
  CurrentlySending = true;
  proxyFetch(`https://discord.com/api/v10/channels/${window.data.currentChannel}/messages`, {
    method: 'POST',
    body: JSON.stringify({
      content: MessageField.value
    }),
    signal: AbortSignal.timeout(10000) // 10s
  })
    .then(res=>res.json())
    .then(res=>{
      CurrentlySending = false;
      MessageField.value = '';
      MessageField.setAttribute('rows', 1);
      window.data.channelTyping[window.data.currentChannel] = 0;
    })
    .catch(err=>{
      CurrentlySending = false;
    });
}
let pastquery = '';
MessageField.onkeyup = MessageField.onkeydown = (evt)=>{
  if (evt.key==='Enter'&&!evt.shiftKey) {
    evt.preventDefault();
    sendMessage();
    return;
  }
  // Typing indicator
  let last = window.data.channelTyping[window.data.currentChannel] ?? 0;
  if (Date.now() > last+(10 * 1000)) {
    window.data.channelTyping[window.data.currentChannel] = Date.now();
    proxyFetch(`https://discord.com/api/v10/channels/${window.data.currentChannel}/typing`, { method: 'POST' })
  }
  // Slash
  if ((/^\/[-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}(?: [-_\u02BC\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}){0,2}$/u).test(MessageField.value)) {
    let query = MessageField.value.slice(1);
    if (pastquery===query) return;
    pastquery = query;
    let apps = window.data.slash[window.data.currentServer].applications.toSorted((a,b)=>a.name.localeCompare(b.name));
    let sections = {};
    Object.values(apps).map(app=>sections[app.id]=[]);
    window.data.slash[window.data.currentServer].application_commands
      .filter(cmd=>cmd.name.includes(query))
      .forEach(cmd=>sections[cmd.application_id].push(cmd));
    document.getElementById('slash-bar').innerHTML = `<div class="profiles">
  ${Object.keys(sections).filter(sec=>sections[sec].length>0).map(sec=>apps.find(app=>app.id===sec)).map(sec=>`<button><img src="https://cdn.discordapp.com/avatars/${sec.id}/${sec.icon}.webp?size=32" alt="${sanitizeHTML(sec.name)}" width="32" height="32" draggable="false" loading="lazy"></button>`).join('')}
</div>
<div class="cmds">
  ${Object.keys(sections).filter(sec=>sections[sec].length>0).map(sec=>`<span>${sanitizeHTML(apps.find(app=>app.id===sec).name)}</span>${sections[sec].map(cmd=>`<button><span>/${sanitizeHTML(cmd.name)}</span><span style="color:var(--text-2)">${sanitizeHTML(cmd.description)}</span></button>`).join('')}`).join('')}
</div>`;
  } else {
    document.getElementById('slash-bar').innerText = '';
  }
};
MessageField.oninput = (evt)=>{
  evt.target.style.height = 'auto';
  evt.target.style.height = Math.min(evt.target.scrollHeight-16, 17 * 8) + 'px';
};
document.getElementById('message-send').onclick = sendMessage;

/*
Message types
0: DEFAULT
9: GUILD_BOOST_TIER_1
10: GUILD_BOOST_TIER_2
11: GUILD_BOOST_TIER_3
13: GUILD_STREAM
19: REPLY
20: CHAT_INPUT_COMMAND
21: THREAD_STARTER_MESSAGE
23: CONTEXT_MENU_COMMAND
24: AUTO_MODERATION_ACTION
25: ROLE_SUBSCRIPTION_PURCHASE
26: INTERACTION_PREMIUM_UPSELL
32: GUILD_APPLICATION_PREMIUM_SUBSCRIPTION
33: PRIVATE_CHANNEL_INTEGRATION_ADDED
34: PRIVATE_CHANNEL_INTEGRATION_REMOVED
35: PREMIUM_REFERRAL
39: GUILD_INCIDENT_REPORT_FALSE_ALARM
40: GUILD_DEADCHAT_REVIVE_PROMPT
41: CUSTOM_GIFT
42: GUILD_GAMING_STATS_PROMPT
43: POLL
44: PURCHASE_NOTIFICATION
45: VOICE_HANGOUT_INVITE
47: CHANGELOG
48: NITRO_NOTIFICATION
49: CHANNEL_LINKED_TO_LOBBY
50: GIFTING_PROMPT
51: IN_GAME_MESSAGE_NUX
52: GUILD_JOIN_REQUEST_ACCEPT_NOTIFICATION
53: GUILD_JOIN_REQUEST_REJECT_NOTIFICATION
54: GUILD_JOIN_REQUEST_WITHDRAWN_NOTIFICATION
56: CHAT_WALLPAPER_SET
57: CHAT_WALLPAPER_REMOVED
58: REPORT_TO_MOD_DELETED_MESSAGE
59: REPORT_TO_MOD_TIMEOUT_USER
60: REPORT_TO_MOD_KICK_USER
61: REPORT_TO_MOD_BAN_USER
62: REPORT_TO_MOD_CLOSED_REPORT
64: PREMIUM_GROUP_INVITE
65: VOICE_SESSION
66: GUILD_BOOST_UPSELL
68: MEDIA_MENTION_MESSAGE
*/
/*
age_verification_system_notification
application_news x
auto_moderation_notification
[
  {
    "type": "auto_moderation_notification",
    "fields": [
      {
        "name": "notification_type",
        "value": "activity_alerts_enabled",
        "inline": false
      },
      {
        "name": "action_by_user_id",
        "value": "816691475844694047",
        "inline": false
      }
    ],
    "content_scan_version": 0
  }
]
gift
post_preview
safety_policy_notice
safety_system_notification
*/
function renderEmbed(embed, data) {
  let c;
  switch (embed.type) {
    case 'auto_moderation_message':
      return `${renderMessage(embed.description.replace(embed.fields.find(field=>field.name==='keyword_matched_content').value, '***$&***'), embed.user, { flags: 0 })}
<span>Keyword: ${embed.fields.find(field=>field.name==='keyword').value} &nbsp; Rule: ${embed.fields.find(field=>field.name==='rule_name').value} &nbsp; ${embed.fields.find(field=>field.name==='timeout_duration')?.value?`Timeout: ${embed.fields.find(field=>field.name==='timeout_duration').value} seconds`:''}</span>`;
    case 'components':
      return renderComponents(embed.components??[], data);
    case 'gifv':
      return `<video src="${embed.video.proxy_url}" width="${Math.floor(embed.video.width/2)}" height="${Math.floor(embed.video.height/2)}" muted autoplay loop loading="lazy" class="message-attach"></video>`;
    case 'image':
      return `<img src="${embed.thumbnail.proxy_url}" width="${Math.floor(embed.thumbnail.width/2)}" height="${Math.floor(embed.thumbnail.height/2)}" draggable="false" loading="lazy" class="message-attach">`;
    case 'poll_result':
      return `<div class="message-rich-embed message-poll-result">
  ${embed.fields[5]?.value?`<span>${embed.fields[5].value}</span>`:''}
  <div>
    <span>${embed.fields[3]?.value?embed.fields[4].value+' ✓':'The results were tied'}</span>
    <span class="small">${embed.fields[3]?.value?'Winning answer • ':''}${((embed.fields[1].value/embed.fields[2].value*100)||0).toFixed(2).replace('.00','')}%</span>
  </div>
</div>`;
    case 'article':
    case 'link':
    case 'rich':
    case 'video':
      c=[embed.title, embed.description, embed?.author?.name, embed?.provider?.name].filter(e=>!!e).length;
      return `<div class="message-rich-embed" style="--embed-color:${colorToRGB(embed.color??0)}">
  ${embed.thumbnail&&embed.type!=='video'?`<img src="${embed.thumbnail.proxy_url}" class="message-attach thumbnail" width="60" height="60" draggable="false" loading="lazy">`:''}
  ${embed?.provider?.name?`<a${embed.provider?.url?` href="${embed.provider.url}"`:''} class="sub">${sanitizeHTML(embed.provider.name)}</a>`:''}
  ${embed?.author?.name?`<a${embed.author?.url?` href="${embed.author.url}"`:''} class="sub">${embed.author.proxy_icon_url?`<img src="${embed.author.proxy_icon_url}" draggable="false" loading="lazy">`:''}${sanitizeHTML(embed.author.name)}</a>`:''}
  ${embed.title?`<a${embed.url?` href="${embed.url}"`:''} class="etitle">${parseMD(embed.title, 0)}</a>`:''}
  ${embed.description&&embed.type!=='video'?`<span class="desc">${parseMD(embed.description)}</span>`:''}
  ${embed.fields?`<div class="fields">${embed.fields.map(f=>`<div style="${f.inline?'':'flex:1 1 100%'}">
  <span class="etitle">${parseMD(f.name, 0.5)}</span>
  <span class="desc">${parseMD(f.value, 1)}</span>
</div>`).join('')}</div>`:''}
  ${embed.video?(embed.video.proxy_url?`<video src="${embed.video.proxy_url}" class="message-attach" style="max-width:100%" controls></video>`:`<iframe src="${embed.video.url}" class="message-attach" allow="autoplay" frameborder="0" scrolling="no" sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-presentation" allowfullscreen></iframe>`):''}
  ${embed.image&&embed.type!=='video'?
    Array.isArray(embed.image)?`<div class="gallery">${embed.image.map(item=>`<smart-media data-type="${(item.content_type??'image/png').split('/')[0]}" data-width="${item.width}" data-height="${item.height}" data-placeholder="${item.placeholder}" data-full="${item.proxy_url}"></smart-media>`).join('')}</div>`:
    `<img src="${embed.image.proxy_url}" draggable="false" loading="lazy" class="message-attach big" style="max-width:100%;margin-top:${embed.thumbnail?(c>2?'0':(c>1?'15':'40')):'0'}px">`:''}
  ${embed?.footer?.text||embed.timestamp?`<span class="footer">${embed?.footer?.text?`<span class="text">${embed.footer.proxy_icon_url?`<img src="${embed.footer.proxy_icon_url}" draggable="false" loading="lazy">`:''}${sanitizeHTML(embed.footer.text)}</span>`:''}${embed?.footer?.text&&embed.timestamp?'<span class="dot"></span>':''}${embed.timestamp?`<span>${formatDate(embed.timestamp)}</span>`:''}</span>`:''}
</div>`;
    // Custom Internal
    case 'invite':
      let id = Math.floor(Math.random()*0xFFFFFFFF).toString(16);
      getInvite(embed.link)
        .then(res=>{
          if (res.code===10006) {
            document.getElementById('si-'+id).innerHTML = `<span style="padding:10px">Unknown invite ${sanitizeHTML(embed.link)}</span>`;
            return;
          }
          if (res.type!==0) {
            report(`Unhandeled invite type ${res.type}`, res);
            document.getElementById('si-'+id).innerHTML = `<span style="padding:10px">Unhandeled invite type ${res.type}</span>`;
            return;
          }
          let server = window.data.servers.find(srv=>srv.id===res.guild.id);
          document.getElementById('si-'+id).innerHTML = `${res.profile.custom_banner_hash||res.guild.splash||res.guild.banner?`<img class="banner" src="https://cdn.discordapp.com/${res.profile.custom_banner_hash?`discovery-splashes/${res.guild.id}/${res.profile.custom_banner_hash}`:(res.guild.splash?`splashes/${res.guild.id}/${res.guild.splash}`:(res.guild.banner?`banners/${res.guild.id}/${res.guild.banner}`:''))}.jpg?size=480" draggable="false" loading="lazy" onerror="this.remove()">`:''}
<div style="padding:10px">
  <img src="https://cdn.discordapp.com/icons/${res.guild.id}/${res.guild.icon}.png?size=64" draggable="false" loading="lazy">
  <span>
    <b>${sanitizeHTML(res.guild.name)} ${window.data.extra_settings.tags&&res.profile.tag?getUserClan(res.profile):''}</b>
    <span style="font-size:80%;color:var(--text-2);">${res.profile.online_count} online &nbsp; ${res.profile.member_count} members</span>
  </span>
</div>
${res.profile.description?`<div><span style="color:var(--text-2);font-size:90%;">${sanitizeHTML(res.profile.description)}</span></div>`:''}
<div class="traits">
  ${res.profile.traits.map(trait=>`<span>${trait.emoji_name?twemoji.parse(window.emoji_colons[`:${trait.emoji_name}:`]??'', twemojiConfig):''}${sanitizeHTML(trait.label)}</span>`).join('')}
</div>
${server?`<button onclick="switchChannel('${res.guild.id}')">Go to server</button>`:'<button disabled>Join</button>'}`;
        });
      return `<div class="server-invite" id="si-${id}">
  Loading invite "${sanitizeHTML(embed.link)}"
</div>`;
    default:
      report(`Unknown embed type: ${embed.type}`, embed);
      return `<span>Unknown embed type: ${embed.type}</span>`;
  }
}
/*
2  Button -partial style6
3  String Select -partial multi select { min_values: 1, max_values: 1 }
4  Text Input
5  User Select
6  Role Select
7  Mentionable Select
8  Channel Select
13 File
16 Content Inventory Entry
17 Container -partial spoiler
18 Label (label, description)
19 File Upload
20 Checkpoint Card
21 Radio Group
22 Checkbox Group
23 Checkbox
25 OverflowMenu { label, components }
26 MenuActionItem { style: Danger/Default, disabled, label, description, emoji }
27
28 Color picker { default }
29 Section V2 { components, leading_accessory, trailing_accessory }
*/
function componentInteraction(type, cid, data, values=null) {
  data = JSON.parse(data.replaceAll("'",'"'));
  proxyFetch('https://discord.com/api/v10/interactions', {
    method: 'POST',
    body: JSON.stringify({
      type: 3, // Message component
      application_id: data.app,
      message_id: data.id,
      message_flags: data.flags,
      channel_id: window.data.currentChannel,
      guild_id: window.data.currentServer,
      session_id: window.data.ws.session_id,
      data: {
        component_type: type,
        custom_id: cid,
        ...(values?{values}:{})
      }
    })
  });
}
function renderComponents(comp, data) {
  if (Array.isArray(comp)) return comp.map(com=>renderComponents(com, data)).join('');
  switch(comp.type) {
    case 1: // Action Row
      return `<div class="component c1">${renderComponents(comp.components, data)}</div>`;
    case 2:
      return `${comp.style===5?`<a href="${comp.url}" target="_blank">`:''}
<button class="component c2 style-${comp.style}" ${comp.disabled?'disabled':(comp.style!==5?`onclick="componentInteraction(2, '${comp.custom_id}', \`${JSON.stringify(data).replaceAll('"',"'")}\`)"`:'')}>${comp.emoji?(comp.emoji.id?`<emoji-loader data-id="${comp.emoji.id}" data-width="16" data-height="16"></emoji-loader>`:twemoji.parse(comp.emoji.name, twemojiConfig)):''}${sanitizeHTML(comp.label??'')}${comp.style===5?'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256"><path d="M109.25 0C119.605 0 128 8.39466 128 18.75V18.75C128 29.1053 119.605 37.5 109.25 37.5H57.5C46.4543 37.5 37.5 46.4543 37.5 57.5V198.5C37.5 209.546 46.4543 218.5 57.5 218.5H198.5C209.546 218.5 218.5 209.546 218.5 198.5V146.75C218.5 136.395 226.895 128 237.25 128V128C247.605 128 256 136.395 256 146.75V226C256 242.569 242.569 256 226 256H30C13.4315 256 0 242.569 0 226V30C0 13.4315 13.4315 0 30 0H109.25Z"></path><path d="M156 18.75C156 8.39466 164.395 0 174.75 0H236C247.046 0 256 8.95431 256 20V81.25C256 91.6053 247.605 100 237.25 100V100C226.895 100 218.5 91.6053 218.5 81.25V57.5C218.5 46.4543 209.546 37.5 198.5 37.5H174.75C164.395 37.5 156 29.1053 156 18.75V18.75Z"></path><path d="M114.742 114.742C107.419 122.064 107.419 133.936 114.742 141.258C122.064 148.581 133.936 148.581 141.258 141.258L114.742 114.742ZM235 21L221.742 7.74175L114.742 114.742L128 128L141.258 141.258L248.258 34.2583L235 21Z"></path></svg>':''}</button>
${comp.style===5?'</a>':''}`;
    case 3:
      return `<div class="component c3">
  <button class="preview" onclick="document.getElementById('c3o-${comp.id}').classList.toggle('hidden')">
    ${comp.options.filter(opt=>opt.default)[0]?
      '':
      `<span style="color:var(--text-2)">${sanitizeHTML(comp.placeholder)??'Select'}</span>`
    }
    <span style="color:var(--text-1)">v</span>
  </button>
  <div class="menu hidden" id="c3o-${comp.id}">
    ${comp.options.map(opt=>`<div class="opt" onclick="componentInteraction(3, '${comp.custom_id}', \`${JSON.stringify(data).replaceAll('"',"'")}\`, ['${opt.value}'])">
  ${opt.emoji?.name?(opt.emoji.id?`<emoji-loader data-id="${opt.emoji.id}" data-width="44" data-height="44"></emoji-loader>`:opt.emoji.name):''}
  <span>
    <b>${sanitizeHTML(opt.label)}</b>
    <span style="color:var(--text-2)">${sanitizeHTML(opt.description)}</span>
  </span>
</div>`).join('')}
  </div>
</div>`;
    case 9: // Section
      return `<div class="component c9"><div class="c9-inner">${renderComponents(comp.components, data)}</div>${comp.accessory?`<div class="accessory">${renderComponents(comp.accessory, data)}</div>`:''}</div>`;
    case 10: // Text Display
      return `<span class="component c10">${parseMD(comp.content)}</span>`;
    case 11: // Thumbnail
      return `<smart-media class="component c11" data-type="image" data-width="${[85,85,60,60,40][comp.size]}" data-height="${[85,85,60,60,40][comp.size]}" data-placeholder="${comp.media.placeholder}" data-full="${comp.media.proxy_url}"${comp.description?` data-alt="${comp.description}"`:''}${comp.spoiler?' data-spoiler="true"':''}></smart-media>`;
    case 12: // Media Gallery
      return `<div class="gallery">${comp.items.map(item=>`<smart-media data-type="${(item.media.content_type??'image/png').split('/')[0]}" data-width="${item.media.width}" data-height="${item.media.height}" data-placeholder="${item.media.placeholder}" data-full="${item.media.proxy_url}"${item.description?` data-alt="${item.description}"`:''}${item.spoiler?' data-spoiler="true"':''}></smart-media>`).join('')}</div>`;
    case 14: // Separator
      return `<div class="component c14" style="--divider:${comp.divider?'var(--bg-3)':'transparent'};--spacing:${comp.spacing===1?'10px':'20px'}"></div>`;
    case 17:
      return `<div class="component c17"${comp.accent_color?` style="--color:${colorToRGB(comp.accent_color||0)}"`:''}>${renderComponents(comp.components, data)}</div>`;
    case 24: // Collapsible
      return comp.items.map(item=>`<details class="component c24"${item.expanded?' open':''}><summary>
  <span>${sanitizeHTML(item.label)}</span>
  ${item.description?`<span class="small">${sanitizeHTML(item.description)}<span>`:''}
</summary>${renderComponents(item.components, data)}</details>`).join('')+'<div class="component c14" style="--divider:var(--bg-3);--spacing:5px"></div>';
    default:
      report(`Unknown component type: ${comp.type}`, comp);
      return `<span>Unknown component type: ${comp.type}</span>`;
  }
}
function renderPoll(poll) {
  return `<div class="poll">
  <span>${sanitizeHTML(poll.question.text)}</span>
  ${poll.results.is_finalized?'':`<span class="small">Select one${poll.allow_multiselect?' or more':''} answers</span>`}
  <div>
    ${poll.answers.map(ans=>`<div>
  ${ans.poll_media.emoji?(ans.poll_media.emoji.id?`<emoji-loader data-id="${ans.poll_media.emoji.id}" data-width="16" data-height="16"></emoji-loader>`:twemoji.parse(ans.poll_media.emoji.name, twemojiConfig)):''}
  <span>${sanitizeHTML(ans.poll_media.text)}</span>
</div>`).join('')}
  </div>
  <span class="small">${poll.results.answer_counts.map(a=>a.count).reduce((acc,val)=>acc+val,0)} votes · ${poll.results.is_finalized?'Closed':'Ends '+formatDate(poll.expiry,'R')}</span>
</div>`;
}
function renderMessage(content, author, m) {
  let compdata = author.guild_id?{}:{ id: m.id, app: author.id, flags: m.flags };
  if (m.embeds?.length&&m.embeds.length>1&&m.embeds.every(obj=>obj.type==='rich'&&obj.url===m.embeds[0].url)) {
    m.embeds[0].image = m.embeds.map(obj=>obj.image);
    m.embeds.splice(1);
  }
  return `<div class="message${m.deleted?' deleted':''}${(m.mentions??[]).map(e=>e.id).includes(window.data.user.id)?' mention':''}${getFlags(m.flags, messageFlags).EPHEMERAL?' ephemeral':''}${author.guild_id?' forward':''}">
  ${author.guild_id?`<div class="reply-preview"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" style="margin-left:20px;flex-shrink:0;"><path d="M0 164H32V240C32 248.837 24.8366 256 16 256V256C7.16344 256 0 248.837 0 240V164Z" fill="#ACACAC"></path><path d="M52 112H240C248.837 112 256 119.163 256 128V128C256 136.837 248.837 144 240 144H52V112Z" fill="#ACACAC"></path><path d="M52 112C45.1713 112 38.4094 113.345 32.1005 115.958C25.7915 118.572 20.0591 122.402 15.2304 127.23C10.4018 132.059 6.57151 137.792 3.95826 144.1C1.34502 150.409 -1.03111e-06 157.171 0 164L31.9854 164C31.9854 161.372 32.5031 158.769 33.5089 156.341C34.5148 153.912 35.989 151.706 37.8476 149.848C39.7061 147.989 41.9125 146.515 44.3408 145.509C46.769 144.503 49.3716 143.985 52 143.985V112Z" fill="#ACACAC"></path></svg> Forwarded</div>`:''}
  ${m.type===19&&m.message_reference?`<div class="reply-preview">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" style="margin-left:20px;flex-shrink:0;"><path d="M0 164H32V240C32 248.837 24.8366 256 16 256V256C7.16344 256 0 248.837 0 240V164Z" fill="#ACACAC"></path><path d="M52 112H240C248.837 112 256 119.163 256 128V128C256 136.837 248.837 144 240 144H52V112Z" fill="#ACACAC"></path><path d="M52 112C45.1713 112 38.4094 113.345 32.1005 115.958C25.7915 118.572 20.0591 122.402 15.2304 127.23C10.4018 132.059 6.57151 137.792 3.95826 144.1C1.34502 150.409 -1.03111e-06 157.171 0 164L31.9854 164C31.9854 161.372 32.5031 158.769 33.5089 156.341C34.5148 153.912 35.989 151.706 37.8476 149.848C39.7061 147.989 41.9125 146.515 44.3408 145.509C46.769 144.503 49.3716 143.985 52 143.985V112Z" fill="#ACACAC"></path></svg>
    ${m.referenced_message?`<img src="${getUserAvatar(m.referenced_message.author.id, m.referenced_message.author.avatar)}" width="20" height="20" draggable="false" loading="lazy" aria-hidden="true" onclick="showMinifiedProfile(this, '${m.referenced_message.author.id}')">`:''}
    ${m.referenced_message?`<span class="name" onclick="showMinifiedProfile(this, '${m.referenced_message.author.id}')">${getUserDisplay(m.referenced_message.author)}</span>`:''}
    <span class="inner">${parseMD(window.data.messageCache[m.message_reference.channel_id].find(nm=>nm.id===m.message_reference.message_id)?.content??m?.referenced_message?.content??'Could not find referenced message', 0)}</span>
  </div>`:''}
  ${m.type===20?`<div class="reply-preview">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256" style="margin-left:20px;flex-shrink:0;"><path d="M0 164H32V240C32 248.837 24.8366 256 16 256V256C7.16344 256 0 248.837 0 240V164Z" fill="#ACACAC"></path><path d="M52 112H240C248.837 112 256 119.163 256 128V128C256 136.837 248.837 144 240 144H52V112Z" fill="#ACACAC"></path><path d="M52 112C45.1713 112 38.4094 113.345 32.1005 115.958C25.7915 118.572 20.0591 122.402 15.2304 127.23C10.4018 132.059 6.57151 137.792 3.95826 144.1C1.34502 150.409 -1.03111e-06 157.171 0 164L31.9854 164C31.9854 161.372 32.5031 158.769 33.5089 156.341C34.5148 153.912 35.989 151.706 37.8476 149.848C39.7061 147.989 41.9125 146.515 44.3408 145.509C46.769 144.503 49.3716 143.985 52 143.985V112Z" fill="#ACACAC"></path></svg>
    <img src="${getUserAvatar(m.interaction.user.id, m.interaction.user.avatar)}" width="20" height="20" draggable="false" loading="lazy" aria-hidden="true" onclick="showMinifiedProfile(this, '${m.interaction.user.id}')">
    <span class="name" onclick="showMinifiedProfile(this, '${m.interaction.user.id}')">${getUserDisplay(m.interaction.user)}</span>
    <span> used </span>
    <span>${sanitizeHTML(m.interaction.name)}</span>
  </div>`:''}
  ${author.guild_id?'':author.hide?'<div class="avatar" aria-hidden="true"></div>':`<div class="avatar" aria-hidden="true" onclick="showMinifiedProfile(this, '${author.id}')">
    <img src="${getUserAvatar(author.id, author.avatar)}" width="40" height="40" draggable="false" loading="lazy" aria-hidden="true">
    ${window.data.extra_settings.avatar_deco?`<img src="${getUserDeco(author?.avatar_decoration_data?.asset)}" class="decoration" width="50" height="50" draggable="false" loading="lazy" aria-hidden="true" onerror="this.remove()">`:''}
  </div>`}
  <span>
    ${author.hide||author.guild_id?'':`<span><span class="name" onclick="showMinifiedProfile(this, '${author.id}')"${window.data.currentServer!=='0'?` style="--rc:${getUserColor(window.data.currentServer, data.servers.find(e=>e.id===window.data.currentServer).members?.find(mem=>mem.user.id===author.id))}"`:''}>${getUserDisplay(author)}</span>${[author.system,m.webhook_id,author.bot].filter(e=>!!e).length?`<span class="tag">${author.system?'SYSTEM':(m.webhook_id?'WEBHOOK':(author.bot?`BOT${getUserFlags(author.flags??author.public_flags).VERIFIED_BOT?' ✔':''}`:''))}</span>`:''}${window.data.extra_settings.tags&&author.clan?getUserClan(author.clan):''}<span class="timestamp">${formatDate(m.timestamp, 'r')}</span>${!m.webhook_id&&getUserFlags(author.flags??author.public_flags).SPAMMER?'<span>· Possible spammer</span>':''}</span>`}
    <span class="inner">${parseMD(content)}${m.edited_timestamp?'<span class="edited"> (edited)</span>':''}</span>
    ${m.attachments?.length?'<div class="gallery">'+m.attachments.map(attach=>{
      if (!attach.content_type) attach.content_type=`image/${attach.url.split('?')[0].split('.').slice(-1)[0]}`;
      if (attach.content_type.startsWith('image/')&&!attach.width) attach.content_type=`application/${attach.content_type.split('/')[1]}`;
      let flags = getFlags(attach.flags??'0', attachmentFlags);
      if (!attach.content_type.startsWith('image/')&&!attach.content_type.startsWith('video/')) return `<${attach.content_type.startsWith('image/')?'img':attach.content_type.startsWith('audio/')?'audio':attach.content_type.startsWith('video/')?'video':'div'} src="${attach.url}" width="${Math.floor(attach.width/2)}" height="${Math.floor(attach.height/2)}" class="message-attach${flags.SPOILER?` spoiler" onclick="this.classList.remove('spoiler')`:''}" loading="lazy" controls>${attach.content_type.startsWith('image/')?'':attach.content_type.startsWith('audio/')?'</audio>':attach.content_type.startsWith('video/')?'</video>':`<a download="${sanitizeHTML(attach.filename)}">${sanitizeHTML(attach.filename)}</a> · ${formatBytes(attach.size)}</div>`}`;
      return `<smart-media data-type="${(attach.content_type??'image/png').split('/')[0]}" data-width="${attach.width}" data-height="${attach.height}" data-placeholder="${attach.placeholder}" data-full="${attach.url}"${flags.SPOILER?' data-spoiler="true"':''}></smart-media>`;
    }).join('')+'</div>':''}
    ${m.embeds?.length?m.embeds.map(embed=>renderEmbed(embed, compdata)).join(''):''}
    ${renderComponents(m.components??[], compdata)}
    ${m.poll?renderPoll(m.poll):''}
    ${m.sticker_items?.length?m.sticker_items.map(sticker=>{
      if (sticker.format_type===3) return `<lottie-sticker class="message-attach" data-id="${sticker.id}"></lottie-sticker>`;
      return `<img src="https://media.discordapp.net/stickers/${sticker.id}.${['webp','png','png','webp','gif'][sticker.format_type]}?size=160&quality=lossless" width="160" height="160" draggable="false" loading="lazy" class="message-attach">`;
    }).join(''):''}
    ${m.message_snapshots?renderMessage(m.message_snapshots[0].message.content, m.message_reference, m.message_snapshots[0].message):''}
    ${m.reactions?.length?`<div class="reactions">${m.reactions.map(reaction=>`<button${reaction.me?' class="me"':''}>${reaction.emoji.id?`<emoji-loader data-id="${reaction.emoji.id}" data-format="${reaction.emoji.animated?'gif':'webp'}" data-width="16" data-height="16"></emoji-loader>`:twemoji.parse(reaction.emoji.name, twemojiConfig)}${reaction.count}</button>`).join('')}</div>`:''}
    ${m.thread?`<div class="thread">
      <span>${sanitizeHTML(m.thread.name)} · ${m.thread.message_count} messages</span>
    </div>`:''}
    ${author.guild_id?(server = window.data.servers.find(srv=>srv.id===author.guild_id), channel = server?server.channels.find(ch=>ch.id===author.channel_id):null, server&&channel?`<button class="forward-footer" onclick="switchChannel('${author.guild_id}',false);setTop('${sanitizeHTML(channel.name)}', ${channel.type});switchMessage('${author.channel_id}',${channel.type})">${sanitizeHTML(server.properties.name)} ›</button>`:''):''}
    ${getFlags(m.flags, messageFlags).EPHEMERAL?`<span>Only you can see this · <button style="font-weight:normal;padding:2px;border:none;border-radius:0.25rem;" onclick="window.data.messageCache[window.data.currentChannel]=window.data.messageCache[window.data.currentChannel].filter(msg=>msg.id!=='${m.id}');switchMessage(window.data.currentChannel,window.data.currentChannelType)">Delete this message</button></span>`:''}
  </span>
</div>`;
}
function showMessages(list) {
  if (!list) {
    messageContainer.innerText = '';
    return;
  }
  messageContainer.innerHTML = list.map((m,i,a)=>{
    let invites = Array.from(m.content.matchAll(/(?:^|(?<=\s)|https?:\/\/(?:www\.)?)discord(?:\.gg|\.com\/invite|app\.com\/invite)\/([a-zA-Z0-9_\-]+)/gm));
    if (invites.length) {
      if (!m.embeds.filter(em=>em.type==='invite')[0]) {
        invites.forEach(invite=>{
          m.embeds.push({ type: 'invite', link: invite[1] });
        });
      }
    }
    // System
    if (systemMessages[m.type.toString()]) {
      let text = systemMessages[m.type.toString()]
        .replaceAll(/\{\{(.*?)\}\}/g, (_match, g1)=>eval(g1))
        .replaceAll(/\{(.*?)\}/g, (_match, g1)=>eval(g1));
      return renderMessage(text, SystemAuthor, m);
    }
    // AutoMod
    if (m.type===24) {
      m.embeds[m.embeds.findIndex(embed=>embed.type==='auto_moderation_message')].user = m.author;
      let text = autoModText[m.embeds[0].fields.find(f=>f.name==='decision_outcome').value]??'';
      return renderMessage(text, AutoModAuthor, m);
    }
    // Normal
    if (![0,19,20,23].includes(m.type)) {
      report(`Unhandled message type: ${m.type}`, m);
      return `<div>Unhandled message type: ${m.type}</div>`;
    }
    let auth = m.author;
    if ([19,20,23].includes(m.type)||systemMessages[a[i+1]?.type.toString()]) {
      auth.hide = false;
    } else {
      if (a[i+1]?.author?.id===auth.id) {
        auth.hide = true;
        if ((new Date(m.timestamp).getTime()-new Date(a[i+1].timestamp).getTime())>(8*60*1000)) auth.hide = false;
      }
    }
    return renderMessage(m.content, auth, m);
  }).join('');
  // Lottie stickers
  Array.from(document.querySelectorAll('lottie-sticker.message-attach'))
    .forEach(s=>{
      lottie.loadAnimation({
        container: s,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: `https://api.fsh.plus/file?url=${encodeURIComponent(`https://discord.com/stickers/${s.getAttribute('data-id')}.json`)}`
      });
    });
  // Scroll
  function loadMore() {
    proxyFetch(`https://discord.com/api/v10/channels/${window.data.currentChannel}/messages?before=${list.slice(-1)[0].id}&limit=26`)
      .then(res=>res.json())
      .then(res=>{
        let con = JSON.parse(res.content);
        if (con.code===50001) return;
        if (con.length<26) window.data.fullChannel[window.data.currentChannel] = true;
        window.data.messageCache[window.data.currentChannel] = window.data.messageCache[window.data.currentChannel].concat(con);
        showMessages(window.data.messageCache[window.data.currentChannel]);
      });
  }
  if (!window.data.fullChannel[window.data.currentChannel]&&list.length>0) {
    if (messageContainer.scrollHeight<=messageContainer.clientHeight) loadMore();
    messageContainer.onscroll = ()=>{
      if (messageContainer.scrollHeight-messageContainer.clientHeight+messageContainer.scrollTop>200) return;
      messageContainer.onscroll = ()=>{};
      loadMore();
    };
  }
}
function showThreads(threads) {
  if (!threads) {
    document.getElementById('threads').innerText = '';
    return;
  }
  document.getElementById('threads').innerHTML = threads
    .map(thr=>`<div onclick="switchChannel('${thr.guild_id}',false);setTop('${sanitizeHTML(thr.name)}', ${thr.type});switchMessage('${thr.id}',${thr.type})">
  ${thr.applied_tags?`<div>${thr.applied_tags}</div>`:''}
  <b>${thr.name}</b>
  <div>
    M ${thr.message_count}
  </div>
</div>`)
  .join('');
}
function switchMessage(id, type) {
  type = Number(type);
  messageContainer.style.display = 'none';
  messageContainer.style.flexDirection = '';
  document.querySelector('main .input-bar').style.display = 'none';
  document.getElementById('forum').style.display = 'none';
  // How?
  if (channelType.invalid.includes(type)) {
    report('User either entered a category or a unknow channel type?', [id, type]);
    return;
  }
  // Set current
  window.data.currentChannel = id;
  window.data.currentChannelType = type;
  document.querySelector('#channel button[selected]')?.removeAttribute?.('selected');
  document.querySelector(`#channel button[data-id="${id}"]`)?.setAttribute?.('selected', true);
  // Set last
  window.data.serverLastChannel[window.data.currentServer] = id;
  localStorage.setItem('slc',JSON.stringify(window.data.serverLastChannel));
  if (channelType.text.includes(type)) { // Text
    messageContainer.style.display = '';
    document.querySelector('main .input-bar').style.display = '';
    if (window.data.messageCache[id]) {
      messageContainer.scrollTop = 0;
      showMessages(window.data.messageCache[id]);
      return;
    }
    showMessages();
    proxyFetch(`https://discord.com/api/v10/channels/${id}/messages?limit=13`)
      .then(res=>res.json())
      .then(res=>{
        let con = JSON.parse(res.content);
        if (con.code === 50001) {
          alert('Could not access channel');
          return;
        }
        window.data.messageCache[id] = con;
        messageContainer.scrollTop = 0;
        showMessages(con);
      });
    return;
  }
  showMessages();
  if (channelType.forum.includes(type)) { // Forum
    document.getElementById('forum').style.display = '';
    if (window.data.threads[id]) {
      showThreads(window.data.threads[id]);
      return;
    }
    showThreads();
    proxyFetch(`https://discord.com/api/v10/channels/${id}/threads/search?archived=true&sort_by=last_message_time&sort_order=desc&limit=25&tag_setting=match_some&offset=0`)
      .then(res=>res.json())
      .then(res=>{
        window.data.threads[id] = JSON.parse(res.content).threads;
        showThreads(window.data.threads[id]);
      });
    return;
  }/* else if (channelType.voice.includes(type)) { // Voice
    return;
  }/* else if (channelType.store.includes(type)) { // Store
    return;
  }*/
  report(`Unhandled channel type: ${type}`, [id, type]);
}

/* Members */
function showMembers(members) {
  if (window.data.currentServer==='0') {
    document.getElementById('users').innerText = '';
    document.getElementById('users').style.display = 'none';
    return;
  }
  document.getElementById('users').style.display = '';
  let serverroles = window.data.servers
    .find(server=>server.id===window.data.currentServer).roles;
  let roles = serverroles
    .filter(role=>role.hoist)
    .toSorted((a,b)=>b.position-a.position);
  let online = serverroles.find(r=>r.position===0);
  online.name = 'Online';
  roles.push(online);
  let sections = {};
  roles.forEach(role=>sections[role.id]=[]);
  members.forEach(mem=>{
    for (let i = 0; i<roles.length; i++) {
      if (mem.roles.includes(roles[i].id)) {
        sections[roles[i].id].push(mem);
        return;
      }
    }
    sections[online.id].push(mem);
  });
  document.getElementById('users').innerHTML = Object.keys(sections).map(sec=>{
    let cat = roles.find(rol=>rol.id===sec);
    if (sections[sec].length<1) return '';
    return `<details open><summary style="--rc:${colorToRGB(cat.color===0?10070709:cat.color)}">${sanitizeHTML(cat.name)} — ${sections[sec].length}</summary>` + sections[sec].toSorted((a,b)=>getUserDisplay(a).localeCompare(getUserDisplay(b), undefined, { sensitivity: 'accent' })).map(mem=>`<button class="user" onclick="showMinifiedProfile(this, '${mem.user.id}')">
  ${window.data.extra_settings.nameplates&&mem.user.collectibles?.nameplate?`<video class="nameplate" src="https://cdn.discordapp.com/assets/collectibles/${mem.user.collectibles.nameplate.asset}asset.webm" muted loop aria-hidden="true"></video>`:''}
  <div class="avatar" aria-hidden="true" style="height:40px">
    <img src="${getUserAvatar(mem.user.id, mem.user.avatar)}" width="40" height="40" draggable="false" loading="lazy" aria-hidden="true">
    ${window.data.extra_settings.avatar_deco?`<img src="${getUserDeco(mem.user?.avatar_decoration_data?.asset)}" class="decoration" width="50" height="50" draggable="false" loading="lazy" aria-hidden="true" onerror="this.remove()">`:''}
  </div>
  <span style="--rc:${getUserColor(window.data.currentServer, mem)}">${getUserDisplay(mem)}</span>
</button>`).join('') + '</details>'
  }).join('');
  document.querySelectorAll('#users .user .nameplate')
    .forEach(plate=>{
      plate.parentElement.onmouseover = ()=>{
        plate.play();
      };
      plate.parentElement.onmouseleave = ()=>{
        plate.pause();
        plate.currentTime = 0;
      };
    });
}
function getMembers(guild_id) {
  // TODO: Support any server (currently only for servers where user has perms), user_ids: [100 ids]
  window.data.ws.socket.send(JSON.stringify({
    op: 8,
    d: {
      guild_id,
      query: '',
      limit: 0
    }
  }));
  window.data.servers.find(e=>e.id===guild_id).all_members = true;
}

/*
Channel types
0: GUILD_TEXT -
1: DM -
2: GUILD_VOICE
3: GROUP_DM -
4: GUILD_CATEGORY -
5: GUILD_NEWS -
6: GUILD_STORE
7: GUILD_LFG ?
8: LFG_GROUP_DM ?
9: THREAD_ALPHA -
10: NEWS_THREAD -
11: PUBLIC_THREAD -
12: PRIVATE_THREAD -
13: GUILD_STAGE_VOICE
14: GUILD_DIRECTORY
15: GUILD_FORUM
16: GUILD_MEDIA
17: LOBBY
18: DM_SDK
19: MEDIA_THREAD
20: GUILD_SPACE
21: GUILD_APP
*/
function channelName(ch) {
  let name = ch.id;
  if (ch.type === 1) {
    name = getUserDisplay(getUser(ch.recipient_ids[0]));
  } else if (ch.type === 3) {
    name = ch.name ?? (ch.recipient_ids.map(r=>getUserDisplay(getUser(r))).join(', '));
  } else {
    name = ch.name ?? ch.id;
  }
  return name;
}
function setTop(text, type) {
  document.getElementById('top-name').innerHTML = (type==='none'?'':getIcon(type, 20))+sanitizeHTML(text);
}
function renderChannel(ch) {
  let name = channelName(ch);
  if (ch.type===4) return `<button class="cat"><span title="${sanitizeHTML(name)}">${sanitizeHTML(name)}</span> <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256"><path d="M222.048 60.6656C229.965 52.9629 242.627 53.1361 250.33 61.0523C258.032 68.9688 257.859 81.6306 249.943 89.3336L142.031 194.334C138.121 198.138 133.053 200.02 127.998 199.998C122.942 200.02 117.874 198.138 113.964 194.334L6.05228 89.3336C-1.86377 81.6306 -2.03716 68.9687 5.66556 61.0523C13.3684 53.136 26.0302 52.9631 33.9468 60.6656L127.998 152.177L222.048 60.6656Z"></path></svg></button>`;
  return `<button data-id="${ch.id}" data-type="${ch.type}" data-name="${sanitizeHTML(name)}">
  ${ch.type===1&&window.data.extra_settings.nameplates&&getUser(ch.recipient_ids[0]).collectibles?.nameplate?`<video class="nameplate" src="https://cdn.discordapp.com/assets/collectibles/${getUser(ch.recipient_ids[0]).collectibles.nameplate.asset}asset.webm" muted loop aria-hidden="true"></video>`:''}
  ${ch.type===1?`<div class="avatar" aria-hidden="true"><img src="${getUserAvatar(ch.recipient_ids[0], getUser(ch.recipient_ids[0]).avatar, 32)}" width="20" height="20" draggable="false" loading="lazy" aria-hidden="true">${ch.type===1&&window.data.extra_settings.avatar_deco?`<img src="${getUserDeco(getUser(ch.recipient_ids[0])?.avatar_decoration_data?.asset)}" class="decoration" width="25" height="25" loading="lazy" aria-hidden="true" onerror="this.remove()">`:''}</div>`:''}
  ${ch.type!==1?(ch.type===3&&ch.icon?`<div class="avatar" aria-hidden="true"><img src="https://cdn.discordapp.com/channel-icons/${ch.id}/${ch.icon}.png?size=32" width="20" height="20" draggable="false" loading="lazy" aria-hidden="true"></div>`:getIcon(ch.rules?'rules':ch.type, 20)):''}
  ${ch.nsfw?getIcon('nsfw', 20).replace('>',' class="channel-notice">'):''}
  ${getFlags(ch.flags, channelFlags).IS_SPOILER_CHANNEL?getIcon('spoiler', 20).replace('>',' class="channel-notice">'):''}
  <span class="name">${sanitizeHTML(name)}</span>
  ${window.data.extra_settings.tags&&ch.type===1?getUserClan(getUser(ch.recipient_ids[0]).clan??getUser(ch.recipient_ids[0]).user?.clan, true):''}
</button>`;
}
function showChannels(list, changechannel=true, channelid) {
  let cat = {'':[]};
  showMembers([]);
  let rules;
  let server;
  if (channelid>10) {
    server = window.data.servers.find(e=>e.id===channelid);
    rules = server.rules_channel_id??server.properties.rules_channel_id;
    // Members
    server.all_members?showMembers(server.members??[]):getMembers(server.id);
    // Sort channels
    list = list.toSorted((a,b)=>(a.position+(channelType.voice.includes(a.type)?9999:0))-(b.position+(channelType.voice.includes(b.type)?9999:0)));
  }

  list.forEach(ch=>{
    if (ch.type===4) cat[ch.id] = [ch];
  });
  list.forEach(ch=>{
    if (ch.type===4) return;
    cat[ch.parent_id??''].push(ch);
    if (ch.id===rules) ch.rules = true;
  });

  document.getElementById('channel').innerHTML = (server?'<div id="channels-server-header"></div>':'')+
    Object.values(cat).map(ct=>`<div>${ct.map(renderChannel).join('')}</div>`).join('');
  Array.from(document.querySelectorAll('#channel button.cat'))
    .forEach(btn=>btn.onclick = ()=>{ btn.parentElement.classList.toggle('collapsed') });
  Array.from(document.querySelectorAll('#channel button[data-id]'))
    .forEach(b=>{
      b.onclick = ()=>{
        loading(b.getAttribute('data-name'));
        setTop(b.getAttribute('data-name'), b.getAttribute('data-type'))
        switchMessage(b.getAttribute('data-id'), b.getAttribute('data-type'));
      };
      b.oncontextmenu = (event)=>{showContextMenu(event, 'channel', {
        id: b.getAttribute('data-id'),
        name: b.getAttribute('data-name')
      })};
      let n = b.querySelector('.nameplate');
      if (n) {
        b.onmouseenter = ()=>{
          n.play();
        };
        b.onmouseleave = ()=>{
          n.pause();
          n.currentTime = 0;
        };
      }
    });
  if (server) {
    // Server banner
    document.getElementById('channels-server-header').innerHTML = `<span class="name">${sanitizeHTML(server.properties.name??server.name)}</span>
${(server.properties.banner??server.banner)?`<div><img src="https://cdn.discordapp.com/banners/${server.id}/${server.properties.banner??server.banner}.webp?size=240" draggable="false" loading="lazy" aria-hidden="true"></div>`:''}`;
  }
  if (changechannel) {
    let first = Object.entries(cat).filter(ct=>ct[0]===''?ct[1].length>0:ct[1].length>1)[0];
    first = first[1][first[0]===''?0:1];
    // Saved poss?
    if (window.data.serverLastChannel[channelid]) {
      let sav = list.find(ch=>ch.id===window.data.serverLastChannel[channelid]);
      if (sav) first = sav;
    }
    loading(channelName(first));
    setTop(channelName(first), first.type);
    switchMessage(first.id, first.type);
  }
}
function showUserChannel(id) {
  document.querySelector('main .input-bar').style.display = 'none';
  messageContainer.style.flexDirection = 'column';
  switch(id) {
    case 'overview':
      messageContainer.innerHTML = `<div>
  <div>
    ${getUserBanner(window.data.user.id, window.data.user.banner, window.data.user.banner_color??colorToRGB(window.data.user.accent_color??0))}
    <div class="avatar">
      <img src="${getUserAvatar(window.data.user.id, window.data.user.avatar, 80)}" width="80" height="80" draggable="false" loading="lazy" aria-hidden="true" style="border-radius:5rem">
      ${window.data.extra_settings.avatar_deco?`<img src="${getUserDeco(window.data.user?.avatar_decoration_data?.asset)}" class="decoration" width="100" height="100" draggable="false" loading="lazy" aria-hidden="true" onerror="this.remove()">`:''}
    </div>
  </div>
  <span class="name">${getUserDisplay(window.data.user)}</span>
</div>`;
      break;
    case 'fshcord':
      window.saveExtra = ()=>{
        localStorage.setItem('extra', JSON.stringify(window.data.extra_settings));
      };
      messageContainer.innerHTML = `<p>Some extra settings not available in normal discord.</p>
<hr style="width:100%;box-sizing:border-box;">
<label>Display avatar decorations?: <input name="avatar-deco" type="checkbox"${window.data.extra_settings.avatar_deco?' checked':''} onchange="window.data.extra_settings.avatar_deco=this.checked;saveExtra()"></label>
<label>Display nameplates?: <input name="nameplate" type="checkbox"${window.data.extra_settings.nameplates?' checked':''} onchange="window.data.extra_settings.nameplates=this.checked;saveExtra()"></label>
<label>Display tags?: <input name="tag" type="checkbox"${window.data.extra_settings.tags?' checked':''} onchange="window.data.extra_settings.tags=this.checked;saveExtra()"></label>`;
      break;
  }
}
function switchChannel(id, changechannel=true) {
  // Set selected
  if (id!==window.data.currentServer) {
    window.data.currentServer = id;
    let previous = document.querySelector('#server button[selected]');
    previous?.classList?.add('leaving');
    setTimeout(() => {
      previous?.classList?.remove('leaving');
      previous?.removeAttribute('selected');
    }, 250);
    document.querySelector(`#server button[data-id="${id}"]`).setAttribute('selected', true);
  }
  if (id == 0) {
    // Show dms
    showChannels(window.data.dms, changechannel, id);
  } else if (id == 1) {
    // User
    const user_channels = [
      { name: 'Overview', id: 'overview' },
      { name: 'Fshcord settings', id: 'fshcord' }
    ];
    document.getElementById('channel').innerHTML = user_channels.map(c=>`<button data-id="${c.id}" data-name="${c.name}">
  <span>${c.name}</span>
</button>`).join('');
    Array.from(document.querySelectorAll('#channel button[data-id]'))
      .forEach(b=>{
        b.onclick = ()=>{
          setTop(b.getAttribute('data-name'), 'none')
          showUserChannel(b.getAttribute('data-id'));
        };
      });
    setTop(user_channels[0].name, 'none')
    showUserChannel(user_channels[0].id);
  } else {
    let server = window.data.servers.find(e=>e.id===id);
    showChannels(server.channels, changechannel, id);
    if (!window.data.slash[id]) {
      proxyFetch(`https://discord.com/api/v10/guilds/${id}/application-command-index`)
        .then(res=>res.json())
        .then(res=>{
          window.data.slash[id] = JSON.parse(res.content);
        });
    }
  }
}

function showServers(list) {
  document.getElementById('server-list').innerHTML = list.map(s=>{
    if (s?.type==='folder') return `<div aria-label="${sanitizeHTML(s.name??'Folder')}" aria-role="button" class="server-folder" style="--folder-color:${colorToRGB(s.color??1579032)}">
  <svg onclick="let op=(this.getAttribute('open')==='true');this.setAttribute('open', !op);this.parentElement.style.height=(!op?'${60+s.guilds.length*55}px':'50px')" open="false"${getIcon('folder', 50).replace('<svg','').replace('viewBox="0 0 256 256"','viewBox="-64 -64 384 384"')}
  ${s.guilds.map(g=>`<button aria-label="${sanitizeHTML(g.properties?.name??g.name)}" data-id="${g.id}" class="server-clicky">${(g.properties?.icon??g.icon) == null ? (g.properties?.name??g.name).trim().split(/\s+/).map(word=>word[0]??'').join('') : `<img src="https://cdn.discordapp.com/icons/${g.id}/${g.properties?.icon??g.icon}.png?size=64" width="45" height="45" alt="${g.properties?.name??g.name}" draggable="false" loading="lazy">`}</button>`).join('')}
</div>`;
    return `<button aria-label="${sanitizeHTML(s.properties?.name??s.name??'Server')}" data-id="${s.id}" class="server-clicky">${(s.properties?.icon??s.icon??null) == null ? sanitizeHTML((s.properties?.name??s.name??'Server').trim().split(/\s+/).map(word=>word[0]??'').join('')) : `<img src="https://cdn.discordapp.com/icons/${s.id}/${s.properties?.icon??s.icon}.png?size=64" width="45" height="45" alt="${sanitizeHTML(s.properties?.name??s.name??'Server')}" draggable="false" loading="lazy">`}${(new Date(s.incidents_data?.dms_disabled_until)>new Date())||(new Date(s.incidents_data?.invites_disabled_until)>new Date())?'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256" class="paused-invites" title="Server has security actions enabled."><rect x="19" width="64" height="256" rx="15"/><rect x="173" width="64" height="256" rx="15"/></svg>':''}</button>`;
  }).join('');
  Array.from(document.querySelectorAll('#server button'))
    .forEach(b=>{
      // On hover
      tippy(b, {
        content: b.getAttribute('aria-label'),
        placement: 'right',
        maxWidth: 200
      });
      // On click
      b.onclick = ()=>{
        loading(b.getAttribute('aria-label'));
        switchChannel(b.getAttribute('data-id'));
      }
      b.oncontextmenu = (event)=>{showContextMenu(event, 'server', {
        id: b.getAttribute('data-id'),
        name: b.getAttribute('aria-label')
      })};
    });
  Array.from(document.querySelectorAll('#server .server-folder'))
    .forEach(b=>{
      tippy(b.children[0], {
        content: b.getAttribute('aria-label'),
        placement: 'right',
        maxWidth: 200
      });
    });
  document.querySelector('#server button[selected]')?.removeAttribute('selected');
  document.querySelector(`#server button[data-id="${window.data.currentServer}"]`).setAttribute('selected', true);
}
function switchServers() {
  let ordered = [];
  window.data.settings.guildFolders.folders.forEach(fold=>{
    if (!fold.id) {
      let g = window.data.servers.find(s=>s.id===fold.guildIds[0]);
      if (g) ordered.push(g);
    } else {
      let gs = fold.guildIds.map(gid=>window.data.servers.find(s=>s.id===gid)).filter(e=>!!e);
      ordered.push({
        type: 'folder',
        id: fold.id,
        name: fold.name,
        color: fold.color,
        guilds: gs
      });
    }
  });
  showServers(ordered);
}