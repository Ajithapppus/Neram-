document.addEventListener('DOMContentLoaded', () => {
    // --- View Management ---
    const views = {
        splash: document.getElementById('splash-screen'),
        auth: document.getElementById('auth-view'),
        main: document.getElementById('main-app')
    };

    const mainViews = {
        discover: document.getElementById('swipe-view'),
        chats: document.getElementById('chat-list-view'),
        profile: document.getElementById('profile-view-main')
    };

    function switchView(viewName) {
        Object.values(views).forEach(v => v.classList.add('hidden'));
        if (views[viewName]) {
            views[viewName].classList.remove('hidden');
        }
    }

    function switchMainView(viewId) {
        Object.values(mainViews).forEach(v => {
            v.classList.add('hidden');
            v.classList.remove('active');
        });
        const target = document.getElementById(viewId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('active');
        }
    }

    // --- Splash Screen ---
    setTimeout(() => {
        switchView('auth');
    }, 2500);

    // --- Auth Logic ---
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const registerFields = document.getElementById('register-fields');
    const authSubmit = document.getElementById('auth-submit');
    const authForm = document.getElementById('auth-form');
    const ageCheck = document.getElementById('age-check');

    let isRegisterMode = false;

    tabLogin.addEventListener('click', () => {
        isRegisterMode = false;
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        registerFields.classList.add('hidden');
        authSubmit.textContent = 'Login';
    });

    tabRegister.addEventListener('click', () => {
        isRegisterMode = true;
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        registerFields.classList.remove('hidden');
        authSubmit.textContent = 'Register';
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (isRegisterMode) {
            if (!ageCheck.checked) {
                alert('You must be 18 years or older to use Snehithan.');
                return;
            }
        }
        
        // Simulate Login/Register
        authSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        setTimeout(() => {
            switchView('main');
            initApp();
        }, 1500);
    });

    // --- Bottom Navigation ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            switchMainView(targetId);
        });
    });

    // --- Mock Data ---
    const profiles = [
        { id: 1, name: "Anjali", age: 23, location: "Kochi", bio: "Art lover & classical dancer. Let's explore the city!", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop", tags: ["Art", "Dance", "Music"], verified: true },
        { id: 2, name: "Niya", age: 25, location: "Trivandrum", bio: "Software Dev by day, foodie by night. 🍕", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&h=600&fit=crop", tags: ["Tech", "Foodie", "Travel"], verified: false },
        { id: 3, name: "Sneha", age: 22, location: "Calicut", bio: "Always up for a drive and strong filter coffee. ☕", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&h=600&fit=crop", tags: ["Coffee", "Driving"], verified: true },
        { id: 4, name: "Kavya", age: 24, location: "Thrissur", bio: "Bookworm & cinema enthusiast. Suggest me a good Malayalam movie.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=600&fit=crop", tags: ["Movies", "Books"], verified: true }
    ];

    const matches = [
        { id: 101, name: "Devika", img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop" },
        { id: 102, name: "Lakshmi", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" }
    ];

    const chats = [
        { id: 201, name: "Amrutha", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop", lastMsg: "Naale kanamo?", time: "10:30 AM", unread: true },
        { id: 202, name: "Gopika", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop", lastMsg: "Hahaha athe 😂", time: "Yesterday", unread: false }
    ];

    // --- Initialize App ---
    let currentProfileIndex = 0;
    
    function initApp() {
        renderCards();
        renderMatches();
        renderChats();
    }

    // --- Swipe Logic ---
    const cardsDeck = document.getElementById('cards-deck');
    
    function renderCards() {
        cardsDeck.innerHTML = '';
        if (currentProfileIndex >= profiles.length) {
            cardsDeck.innerHTML = `<div style="text-align:center; padding-top:50px; color:var(--text-secondary);">
                <h3>No more profiles</h3>
                <p>Check back later for new people around you!</p>
            </div>`;
            return;
        }

        const profile = profiles[currentProfileIndex];
        const card = document.createElement('div');
        card.className = 'card';
        card.style.backgroundImage = `url(${profile.img})`;
        
        let tagsHtml = profile.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        
        card.innerHTML = `
            <div class="card-info">
                <div class="card-name">
                    ${profile.name}, ${profile.age} 
                    ${profile.verified ? '<i class="fa-solid fa-circle-check verified-badge"></i>' : ''}
                </div>
                <div class="card-bio">${profile.bio}</div>
                <div class="card-tags">${tagsHtml}</div>
                <div style="margin-top:8px; font-size:0.8rem; color:#ccc;">
                    <i class="fa-solid fa-location-dot"></i> ${profile.location}
                </div>
            </div>
        `;
        
        cardsDeck.appendChild(card);
    }

    function handleAction(type) {
        if (currentProfileIndex >= profiles.length) return;
        
        const card = cardsDeck.querySelector('.card');
        if (!card) return;

        if (type === 'like' || type === 'super') {
            card.style.transform = 'translateX(150%) rotate(30deg)';
        } else {
            card.style.transform = 'translateX(-150%) rotate(-30deg)';
        }
        
        card.style.opacity = '0';
        
        setTimeout(() => {
            const matchedUser = profiles[currentProfileIndex];
            currentProfileIndex++;
            renderCards();
            
            // Random match simulation (30% chance on like)
            if ((type === 'like' || type === 'super') && Math.random() > 0.6) {
                showMatchScreen(matchedUser);
            }
        }, 300);
    }

    document.getElementById('btn-nope').addEventListener('click', () => handleAction('nope'));
    document.getElementById('btn-like').addEventListener('click', () => handleAction('like'));
    document.getElementById('btn-super').addEventListener('click', () => handleAction('super'));

    // --- Match Screen ---
    const matchOverlay = document.getElementById('match-overlay');
    const matchThemImg = document.getElementById('match-them-img');

    function showMatchScreen(user) {
        matchThemImg.src = user.img;
        matchOverlay.classList.remove('hidden');
    }

    document.getElementById('btn-keep-swiping').addEventListener('click', () => {
        matchOverlay.classList.add('hidden');
    });

    document.getElementById('btn-send-message').addEventListener('click', () => {
        matchOverlay.classList.add('hidden');
        navItems[1].click(); // Go to chats
    });

    // --- Matches & Chats ---
    function renderMatches() {
        const matchesRow = document.getElementById('new-matches');
        matchesRow.innerHTML = matches.map(m => `
            <div class="match-item">
                <img src="${m.img}" alt="${m.name}" class="match-avatar">
                <span>${m.name}</span>
            </div>
        `).join('');
    }

    function renderChats() {
        const chatList = document.getElementById('chat-list');
        chatList.innerHTML = chats.map(c => `
            <div class="chat-item" data-id="${c.id}" data-name="${c.name}" data-img="${c.img}">
                <img src="${c.img}" alt="${c.name}">
                <div class="chat-item-info">
                    <div class="chat-item-header">
                        <h4>${c.name}</h4>
                        <span class="chat-time">${c.time}</span>
                    </div>
                    <div class="chat-preview ${c.unread ? 'unread' : ''}">${c.lastMsg}</div>
                </div>
                ${c.unread ? '<div class="unread-indicator"></div>' : ''}
            </div>
        `).join('');

        document.querySelectorAll('.chat-item').forEach(item => {
            item.addEventListener('click', () => openChat(item.dataset));
        });
    }

    // --- Active Chat System ---
    const activeChatWindow = document.getElementById('active-chat-window');
    const chatUserName = document.getElementById('chat-user-name');
    const chatUserImg = document.getElementById('chat-user-img');
    const chatMessages = document.getElementById('chat-messages');
    const messageInput = document.getElementById('message-input');
    const sendMsgBtn = document.getElementById('send-msg-btn');

    function openChat(user) {
        chatUserName.textContent = user.name;
        chatUserImg.src = user.img;
        
        // Mock some previous messages
        chatMessages.innerHTML = `
            <div class="msg msg-received">Hi there! 👋</div>
            <span class="msg-time" style="align-self:flex-start">10:00 AM</span>
            <div class="msg msg-sent">Hello! How are you doing?</div>
            <span class="msg-time" style="align-self:flex-end">10:05 AM</span>
        `;
        
        activeChatWindow.classList.remove('hidden');
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 10);
    }

    document.getElementById('close-chat').addEventListener('click', () => {
        activeChatWindow.classList.add('hidden');
    });

    function sendMessage() {
        const text = messageInput.value.trim();
        if (!text) return;

        // Add sent message
        const msgDiv = document.createElement('div');
        msgDiv.className = 'msg msg-sent fade-in-up';
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'msg-time';
        timeSpan.style.alignSelf = 'flex-end';
        timeSpan.textContent = 'Just now';
        chatMessages.appendChild(timeSpan);

        messageInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate reply
        setTimeout(() => {
            const replyDiv = document.createElement('div');
            replyDiv.className = 'msg msg-received fade-in-up';
            replyDiv.textContent = "That sounds interesting! ☺️";
            chatMessages.appendChild(replyDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 2000);
    }

    sendMsgBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // --- Call System ---
    const callWindow = document.getElementById('call-window');
    const callBgImg = document.getElementById('call-bg-img');
    const callAvatar = document.getElementById('call-avatar');
    const callName = document.getElementById('call-name');
    const callStatus = document.getElementById('call-status');

    function startCall(isVideo) {
        const userName = chatUserName.textContent;
        const userImg = chatUserImg.src;

        callName.textContent = userName;
        callAvatar.src = userImg;
        callBgImg.src = userImg;
        callStatus.textContent = isVideo ? "Requesting Video Call..." : "Ringing...";
        
        callWindow.classList.remove('hidden');
        
        // Simulate answer
        setTimeout(() => {
            callStatus.textContent = "00:01";
            let secs = 1;
            callWindow.timer = setInterval(() => {
                secs++;
                const m = String(Math.floor(secs / 60)).padStart(2, '0');
                const s = String(secs % 60).padStart(2, '0');
                callStatus.textContent = `${m}:${s}`;
            }, 1000);
        }, 3000);
    }

    document.getElementById('btn-voice-call').addEventListener('click', () => startCall(false));
    document.getElementById('btn-video-call').addEventListener('click', () => startCall(true));

    document.getElementById('end-call-btn').addEventListener('click', () => {
        clearInterval(callWindow.timer);
        callWindow.classList.add('hidden');
    });

    // --- Logout ---
    document.getElementById('btn-logout').addEventListener('click', () => {
        switchView('auth');
    });

});
