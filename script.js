const chats = [
  {
    id: 'arjun',
    name: 'Arjun Rao',
    initials: 'AR',
    status: 'online',
    preview: 'Are we still on for tonight?',
    time: '09:41',
    messages: [
      { text: 'Hey! Did you finish the mockups?', type: 'incoming', time: '09:31' },
      { text: 'Yes, just wrapped them up. Sending now.', type: 'outgoing', time: '09:33' },
      { text: 'Perfect. Are we still on for tonight?', type: 'incoming', time: '09:41' }
    ]
  },
  {
    id: 'design-team',
    name: 'Design Team',
    initials: 'DT',
    status: '5 participants',
    preview: 'Nina: Let\'s lock colors by 4 PM.',
    time: 'Yesterday',
    messages: [
      { text: 'Nina: Let\'s lock colors by 4 PM.', type: 'incoming', time: 'Yesterday' },
      { text: 'You: Works for me 👍', type: 'outgoing', time: 'Yesterday' }
    ]
  },
  {
    id: 'mom',
    name: 'Mom',
    initials: 'M',
    status: 'last seen today at 08:22',
    preview: 'Don\'t forget to call grandma.',
    time: '08:01',
    messages: [
      { text: 'Don\'t forget to call grandma.', type: 'incoming', time: '08:01' },
      { text: 'On it, thanks ❤️', type: 'outgoing', time: '08:04' }
    ]
  }
];

const chatList = document.getElementById('chatList');
const messagesEl = document.getElementById('messages');
const activeName = document.getElementById('activeName');
const activeStatus = document.getElementById('activeStatus');
const activeAvatar = document.getElementById('activeAvatar');
const composer = document.getElementById('composer');
const messageInput = document.getElementById('messageInput');
const searchInput = document.getElementById('search');
const messageTemplate = document.getElementById('messageTemplate');

let activeChatId = chats[0].id;

function renderChatList(filter = '') {
  chatList.innerHTML = '';

  chats
    .filter((chat) => chat.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((chat) => {
      const li = document.createElement('li');
      li.className = `chat-item ${chat.id === activeChatId ? 'active' : ''}`;
      li.dataset.chatId = chat.id;
      li.innerHTML = `
        <div class="avatar">${chat.initials}</div>
        <div>
          <p class="chat-name">${chat.name}</p>
          <p class="chat-preview">${chat.preview}</p>
        </div>
        <div>
          <p class="chat-time">${chat.time}</p>
        </div>
      `;

      li.addEventListener('click', () => {
        activeChatId = chat.id;
        renderChatList(searchInput.value);
        renderActiveChat();
      });

      chatList.appendChild(li);
    });
}

function renderActiveChat() {
  const activeChat = chats.find((chat) => chat.id === activeChatId);
  if (!activeChat) return;

  activeName.textContent = activeChat.name;
  activeStatus.textContent = activeChat.status;
  activeAvatar.textContent = activeChat.initials;

  messagesEl.innerHTML = '';
  activeChat.messages.forEach((message) => {
    const fragment = messageTemplate.content.cloneNode(true);
    const row = fragment.querySelector('.message-row');
    const bubble = fragment.querySelector('.bubble');
    row.classList.toggle('outgoing', message.type === 'outgoing');
    bubble.textContent = message.text;

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = message.time;
    bubble.appendChild(meta);

    messagesEl.appendChild(fragment);
  });

  messagesEl.scrollTop = messagesEl.scrollHeight;
}

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  if (!activeChat) return;

  const now = new Date();
  const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;

  activeChat.messages.push({ text, type: 'outgoing', time: timestamp });
  activeChat.preview = `You: ${text}`;
  activeChat.time = timestamp;

  messageInput.value = '';
  renderChatList(searchInput.value);
  renderActiveChat();
});

searchInput.addEventListener('input', () => renderChatList(searchInput.value));

renderChatList();
renderActiveChat();
