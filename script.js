// =====================================================
// BlogSphere - Full Stack Blog Platform
// Developer: Srikanth Koneti | Intern ID: CITS5145
// Codtech IT Solutions - Full Stack Web Development
// Duration: 4 Weeks | June 18, 2026 - July 16, 2026
// =====================================================

// ===== APP STATE =====
let currentUser = JSON.parse(localStorage.getItem('blogUser')) || null;
let currentPage = 'home';
let previousPage = 'home';
let currentPostId = null;
let activeCategory = 'all';

// ===== CATEGORY CONFIG =====
const CATEGORIES = {
  technology: { label: 'Technology', icon: '💻', color: '#6c63ff', bg: '#f0eeff' },
  lifestyle:  { label: 'Lifestyle',  icon: '🌿', color: '#10b981', bg: '#ecfdf5' },
  science:    { label: 'Science',    icon: '🔬', color: '#3b82f6', bg: '#eff6ff' },
  travel:     { label: 'Travel',     icon: '✈️', color: '#f59e0b', bg: '#fffbeb' },
  food:       { label: 'Food',       icon: '🍕', color: '#ef4444', bg: '#fef2f2' },
  education:  { label: 'Education',  icon: '📚', color: '#8b5cf6', bg: '#f5f3ff' },
};

// ===== SEED DATA =====
const SEED_POSTS = [
  {
    id: 1,
    title: 'Getting Started with Full-Stack Web Development in 2026',
    category: 'technology',
    content: `<p>Full-stack web development is one of the most exciting career paths in 2026. With the explosion of AI-assisted tools and modern frameworks, getting started has never been easier — yet the depth of knowledge required continues to grow.</p>
    <p>In this guide, we will cover the essential skills every full-stack developer needs:</p>
    <ul><li>HTML, CSS, and JavaScript fundamentals</li><li>Frontend frameworks like React and Vue</li><li>Backend technologies: Node.js, Python, and more</li><li>Database design and management</li><li>REST APIs and authentication</li><li>Deployment and DevOps basics</li></ul>
    <p>The journey starts with mastering the basics. Once you understand how the web works — HTTP, browsers, servers — everything else clicks into place. Build small projects, break things, fix them, and keep shipping!</p>`,
    author: 'Srikanth Koneti',
    authorId: 'system',
    date: '2026-06-18',
    tags: ['webdev', 'programming', 'career'],
    likes: 42,
    likedBy: [],
    comments: []
  },
  {
    id: 2,
    title: 'The Art of Minimalist Living: Less Is Truly More',
    category: 'lifestyle',
    content: `<p>Minimalism is more than just a design aesthetic — it is a philosophy for life. In a world overloaded with noise, notifications, and stuff, choosing less can be profoundly liberating.</p>
    <p>The core idea is simple: focus on what truly matters and eliminate the rest. This applies to physical possessions, digital clutter, commitments, and even relationships.</p>
    <p>Here are three powerful ways to start your minimalist journey:</p>
    <ul><li><strong>Declutter ruthlessly:</strong> Keep only things you use or love</li><li><strong>Digital detox:</strong> Unsubscribe, unfollow, and simplify your digital life</li><li><strong>Say no more often:</strong> Protect your time and energy fiercely</li></ul>
    <p>The goal is not emptiness, but intentionality. When you remove the unnecessary, you make room for what truly enriches your life.</p>`,
    author: 'Priya Sharma',
    authorId: 'system2',
    date: '2026-06-20',
    tags: ['minimalism', 'lifestyle', 'wellness'],
    likes: 35,
    likedBy: [],
    comments: []
  },
  {
    id: 3,
    title: 'Exploring Andhra Pradesh: Hidden Gems Beyond the Tourist Trail',
    category: 'travel',
    content: `<p>Andhra Pradesh is a treasure trove of natural beauty, ancient history, and vibrant culture. While Tirupati draws millions of pilgrims, the state holds countless hidden gems waiting to be discovered.</p>
    <p><strong>Belum Caves</strong> — the second largest cave system in India, stretching over 3 km underground with spectacular stalactites and stalagmites. The silence inside is almost spiritual.</p>
    <p><strong>Horsley Hills</strong> — often called the "Ooty of Andhra", these misty hills offer cool retreats, dense forests, and breathtaking valley views. Perfect for weekend escapes.</p>
    <p><strong>Kondapalli Fort</strong> — a medieval hill fortress near Vijayawada with spectacular views and rich history dating back to the 14th century.</p>
    <p>The coastal stretch from Bheemunipatnam to Kakinada offers pristine beaches that rival famous tourist spots but without the crowds. Pack light, drive slow, and let Andhra surprise you.</p>`,
    author: 'Ravi Kumar',
    authorId: 'system3',
    date: '2026-06-22',
    tags: ['travel', 'andhra', 'india', 'explore'],
    likes: 28,
    likedBy: [],
    comments: []
  },
  {
    id: 4,
    title: 'Machine Learning Basics Every Developer Should Know',
    category: 'science',
    content: `<p>Machine learning is no longer just for researchers. In 2026, ML capabilities are embedded in products we use every day — and developers who understand the basics have a significant advantage.</p>
    <p>You do not need a PhD to get started. Here are the fundamental concepts worth understanding:</p>
    <ul><li><strong>Supervised vs Unsupervised Learning:</strong> Does your model learn from labeled data or find patterns on its own?</li><li><strong>Overfitting:</strong> When a model learns training data too well and fails to generalize</li><li><strong>Loss functions:</strong> How we measure how wrong the model is</li><li><strong>Neural networks:</strong> Layers of interconnected nodes inspired by the brain</li></ul>
    <p>Start with scikit-learn in Python for classical ML, then explore PyTorch or TensorFlow for deep learning. The key is building intuition through hands-on projects.</p>`,
    author: 'Aditya Rao',
    authorId: 'system4',
    date: '2026-06-21',
    tags: ['machinelearning', 'ai', 'python', 'science'],
    likes: 55,
    likedBy: [],
    comments: []
  },
  {
    id: 5,
    title: 'Hyderabadi Biryani: A Recipe for the Perfect Dum Biryani',
    category: 'food',
    content: `<p>No dish captures the soul of Hyderabad like its legendary biryani. Slow-cooked over dum (steam), layered with fragrant basmati rice and marinated meat, it is a culinary masterpiece that has been refined over centuries.</p>
    <p><strong>Key ingredients:</strong> Long-grain aged basmati rice, chicken or mutton, yogurt, whole spices (bay leaves, cardamom, cloves), saffron soaked in warm milk, fried golden onions (birista), fresh mint and coriander.</p>
    <p><strong>The secret:</strong> Marinate the meat overnight in yogurt and spices. Parboil the rice to 70% and layer it with the meat. Seal the vessel with dough and cook over low heat (dum) for 45 minutes. The steam trapped inside does the magic.</p>
    <p>The result is rice where every grain is separate, infused with the aroma of saffron and the warmth of spices. Serve with raita and mirchi ka salan for the authentic Hyderabadi experience.</p>`,
    author: 'Meena Reddy',
    authorId: 'system5',
    date: '2026-06-19',
    tags: ['food', 'recipe', 'biryani', 'hyderabad'],
    likes: 61,
    likedBy: [],
    comments: []
  },
  {
    id: 6,
    title: 'How to Build Study Habits That Actually Stick',
    category: 'education',
    content: `<p>Most students know what to do — read the textbook, take notes, review before exams. Yet many struggle to make studying a consistent habit. The problem is usually not effort; it is strategy.</p>
    <p>Research in cognitive science points to a few powerful techniques:</p>
    <ul><li><strong>Spaced Repetition:</strong> Review material at increasing intervals rather than cramming. Apps like Anki automate this beautifully.</li><li><strong>Active Recall:</strong> Test yourself rather than re-reading. Closing your notes and writing down what you remember is far more effective.</li><li><strong>Pomodoro Technique:</strong> 25 minutes of focused work, 5-minute break. Repeat. This prevents burnout and builds momentum.</li><li><strong>The Feynman Method:</strong> Explain the concept in simple terms as if teaching a child. Gaps in your understanding become immediately visible.</li></ul>
    <p>Pair these strategies with a consistent environment — same desk, same time — and your brain will start associating that context with focus. Small, consistent actions beat heroic cramming sessions every time.</p>`,
    author: 'Lakshmi Devi',
    authorId: 'system6',
    date: '2026-06-23',
    tags: ['education', 'study', 'productivity', 'learning'],
    likes: 47,
    likedBy: [],
    comments: []
  }
];

// ===== LOCAL STORAGE HELPERS =====
function getPosts() {
  let posts = JSON.parse(localStorage.getItem('blogPosts'));
  if (!posts || posts.length === 0) {
    localStorage.setItem('blogPosts', JSON.stringify(SEED_POSTS));
    return SEED_POSTS;
  }
  return posts;
}

function savePosts(posts) {
  localStorage.setItem('blogPosts', JSON.stringify(posts));
}

function getUsers() {
  return JSON.parse(localStorage.getItem('blogUsers')) || [];
}

function saveUsers(users) {
  localStorage.setItem('blogUsers', JSON.stringify(users));
}

// ===== PAGE NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  previousPage = currentPage;
  currentPage = page;

  document.getElementById(page + 'Page').classList.add('active');

  const link = document.querySelector(`.nav-link[onclick="showPage('${page}')"]`);
  if (link) link.classList.add('active');

  if (page === 'home') renderHome();
  if (page === 'explore') renderExplore();
  if (page === 'write' && !currentUser) {
    openModal('loginModal');
    showPage('home');
    return;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  showPage(previousPage === 'postDetail' ? 'home' : previousPage);
}

// ===== AUTH =====
function register() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPassword').value;
  const errEl = document.getElementById('regError');

  if (!name || !email || !pass) { errEl.textContent = 'All fields are required.'; return; }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }
  if (!/\S+@\S+\.\S+/.test(email)) { errEl.textContent = 'Please enter a valid email.'; return; }

  const users = getUsers();
  if (users.find(u => u.email === email)) { errEl.textContent = 'Email already registered.'; return; }

  const user = { id: Date.now().toString(), name, email, password: pass, joinDate: new Date().toISOString() };
  users.push(user);
  saveUsers(users);

  loginUser(user);
  closeModal('registerModal');
  showToast('Welcome to BlogSphere, ' + name + '! 🎉', 'success');
  errEl.textContent = '';
}

function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');

  if (!email || !pass) { errEl.textContent = 'Please enter email and password.'; return; }

  const users = getUsers();
  const user  = users.find(u => u.email === email && u.password === pass);

  if (!user) { errEl.textContent = 'Invalid email or password.'; return; }

  loginUser(user);
  closeModal('loginModal');
  showToast('Welcome back, ' + user.name + '! 👋', 'success');
  errEl.textContent = '';
}

function loginUser(user) {
  currentUser = user;
  localStorage.setItem('blogUser', JSON.stringify(user));
  updateAuthUI();
}

function logout() {
  currentUser = null;
  localStorage.removeItem('blogUser');
  updateAuthUI();
  showPage('home');
  showToast('You have been logged out.', '');
}

function updateAuthUI() {
  const isLoggedIn = !!currentUser;
  document.getElementById('guestActions').style.display = isLoggedIn ? 'none' : 'flex';
  document.getElementById('userActions').style.display  = isLoggedIn ? 'flex' : 'none';
  document.getElementById('writeLink').style.display    = isLoggedIn ? 'inline' : 'none';

  if (isLoggedIn) {
    document.getElementById('userBadge').textContent = '👤 ' + currentUser.name.split(' ')[0];
  }
}

// ===== MODALS =====
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
  // Clear errors
  const err = document.querySelector('#' + id + ' .error-msg');
  if (err) err.textContent = '';
}

function closeModalOut(e, id) {
  if (e.target.id === id) closeModal(id);
}

function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), 150);
}

function togglePass(id, icon) {
  const input = document.getElementById(id);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

// ===== RENDER HOME =====
function renderHome() {
  const posts = getPosts();

  // Stats
  const authors = new Set(posts.map(p => p.authorId)).size;
  document.getElementById('totalPosts').textContent = posts.length;
  document.getElementById('totalAuthors').textContent = authors;

  // Featured: top 3 by likes
  const featured = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 3);
  document.getElementById('featuredPosts').innerHTML = featured.map(renderPostCard).join('');

  // Categories
  const catGrid = document.getElementById('categoriesGrid');
  catGrid.innerHTML = Object.entries(CATEGORIES).map(([key, cat]) => {
    const count = posts.filter(p => p.category === key).length;
    return `<div class="category-card" onclick="filterAndGo('${key}')">
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.label}</div>
      <div class="cat-count">${count} article${count !== 1 ? 's' : ''}</div>
    </div>`;
  }).join('');
}

function filterAndGo(cat) {
  activeCategory = cat;
  showPage('explore');
  setTimeout(() => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.filter-btn[onclick="filterCategory('${cat}', this)"]`);
    if (btn) btn.classList.add('active');
    renderExplore();
  }, 50);
}

// ===== RENDER EXPLORE =====
function renderExplore() {
  const posts = getPosts();
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let filtered = posts;

  if (activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }
  if (search) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(search) ||
      p.content.toLowerCase().includes(search) ||
      p.author.toLowerCase().includes(search) ||
      p.tags.join(' ').toLowerCase().includes(search)
    );
  }

  const container = document.getElementById('allPosts');
  const noResults = document.getElementById('noResults');

  if (filtered.length === 0) {
    container.innerHTML = '';
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    container.innerHTML = filtered.map(renderPostCard).join('');
  }
}

function filterPosts() {
  renderExplore();
}

function filterCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderExplore();
}

// ===== POST CARD TEMPLATE =====
function renderPostCard(post) {
  const cat = CATEGORIES[post.category] || CATEGORIES.technology;
  const isLiked = currentUser && post.likedBy && post.likedBy.includes(currentUser.id);
  const excerpt = post.content.replace(/<[^>]*>/g, '').substring(0, 150) + '...';
  const initials = post.author.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return `<div class="post-card" onclick="openPost(${post.id})">
    <div class="card-banner" style="background: linear-gradient(135deg, ${cat.color}22, ${cat.color}44)">
      <span>${cat.icon}</span>
    </div>
    <div class="card-body">
      <span class="card-category" style="background:${cat.bg};color:${cat.color}">${cat.label}</span>
      <div class="card-title">${post.title}</div>
      <div class="card-excerpt">${excerpt}</div>
      <div class="card-meta">
        <div class="card-author">
          <div class="author-avatar">${initials}</div>
          <span>${post.author}</span>
        </div>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            <i class="fas fa-heart"></i> ${post.likes}
          </button>
          <span><i class="fas fa-comment"></i> ${(post.comments || []).length}</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ===== OPEN POST =====
function openPost(id) {
  const posts = getPosts();
  const post  = posts.find(p => p.id === id);
  if (!post) return;

  currentPostId = id;
  previousPage = currentPage;

  const cat = CATEGORIES[post.category] || CATEGORIES.technology;
  const initials = post.author.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  const isLiked = currentUser && post.likedBy && post.likedBy.includes(currentUser.id);

  document.getElementById('postDetailContent').innerHTML = `
    <div class="post-detail-header">
      <div class="post-detail-banner" style="background: linear-gradient(135deg, ${cat.color}33, ${cat.color}66)">
        <span style="font-size:5rem">${cat.icon}</span>
      </div>
      <span class="post-detail-category" style="background:${cat.bg};color:${cat.color}">${cat.label}</span>
      <h1 class="post-detail-title">${post.title}</h1>
      <div class="post-detail-meta">
        <div class="author-avatar" style="width:40px;height:40px;font-size:1rem">${initials}</div>
        <div>
          <strong>${post.author}</strong><br>
          <small style="color:var(--text-muted)">${formatDate(post.date)}</small>
        </div>
        <span style="margin-left:auto"><i class="fas fa-heart" style="color:var(--accent)"></i> ${post.likes} likes</span>
      </div>
    </div>
    <div class="post-detail-body">${post.content}</div>
    ${post.tags.length ? `<div class="post-detail-tags">${post.tags.map(t => `<span class="tag">#${t}</span>`).join('')}</div>` : ''}
    <div class="detail-actions">
      <button class="like-big-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${post.id}, true)" id="detailLikeBtn">
        <i class="fas fa-heart"></i> ${isLiked ? 'Liked' : 'Like'} (${post.likes})
      </button>
    </div>`;

  // Comments
  document.getElementById('commentCount').textContent = (post.comments || []).length;
  renderComments(post);

  if (currentUser) {
    document.getElementById('commentInputArea').style.display = 'block';
    document.getElementById('commentLoginMsg').style.display  = 'none';
  } else {
    document.getElementById('commentInputArea').style.display = 'none';
    document.getElementById('commentLoginMsg').style.display  = 'block';
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('postDetailPage').classList.add('active');
  currentPage = 'postDetail';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderComments(post) {
  const list = document.getElementById('commentsList');
  const comments = post.comments || [];
  if (comments.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);margin-top:1rem">No comments yet. Be the first!</p>';
    return;
  }
  list.innerHTML = comments.map(c => {
    const initials = c.author.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    return `<div class="comment-item">
      <div class="comment-header">
        <div class="comment-avatar">${initials}</div>
        <span class="comment-author">${c.author}</span>
        <span class="comment-date">${formatDate(c.date)}</span>
      </div>
      <div class="comment-body">${c.text}</div>
    </div>`;
  }).join('');
}

function addComment() {
  if (!currentUser) { openModal('loginModal'); return; }
  const text = document.getElementById('commentText').value.trim();
  if (!text) { showToast('Please write a comment first.', 'error'); return; }

  const posts = getPosts();
  const post  = posts.find(p => p.id === currentPostId);
  if (!post) return;

  if (!post.comments) post.comments = [];
  post.comments.push({
    id: Date.now(),
    author: currentUser.name,
    authorId: currentUser.id,
    text,
    date: new Date().toISOString().split('T')[0]
  });

  savePosts(posts);
  document.getElementById('commentText').value = '';
  document.getElementById('commentCount').textContent = post.comments.length;
  renderComments(post);
  showToast('Comment posted! 💬', 'success');
}

// ===== LIKES =====
function toggleLike(postId, fromDetail = false) {
  if (!currentUser) { openModal('loginModal'); return; }

  const posts = getPosts();
  const post  = posts.find(p => p.id === postId);
  if (!post) return;

  if (!post.likedBy) post.likedBy = [];
  const idx = post.likedBy.indexOf(currentUser.id);

  if (idx === -1) {
    post.likedBy.push(currentUser.id);
    post.likes++;
  } else {
    post.likedBy.splice(idx, 1);
    post.likes--;
  }

  savePosts(posts);
  const isLiked = idx === -1;

  if (fromDetail) {
    const btn = document.getElementById('detailLikeBtn');
    if (btn) {
      btn.className = `like-big-btn ${isLiked ? 'liked' : ''}`;
      btn.innerHTML = `<i class="fas fa-heart"></i> ${isLiked ? 'Liked' : 'Like'} (${post.likes})`;
    }
  }

  // Refresh current page cards
  if (currentPage === 'home') renderHome();
  if (currentPage === 'explore') renderExplore();
}

// ===== WRITE =====
function publishPost() {
  if (!currentUser) { openModal('loginModal'); return; }

  const title   = document.getElementById('postTitle').value.trim();
  const cat     = document.getElementById('postCategory').value;
  const tagsRaw = document.getElementById('postTags').value;
  const content = document.getElementById('postContent').innerHTML.trim();

  if (!title) { showToast('Please enter a title.', 'error'); return; }
  if (!cat)   { showToast('Please select a category.', 'error'); return; }
  if (!content || content === '' || content === '<br>') {
    showToast('Please write some content.', 'error'); return;
  }

  const tags = tagsRaw.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  const posts = getPosts();

  const newPost = {
    id: Date.now(),
    title,
    category: cat,
    content,
    author: currentUser.name,
    authorId: currentUser.id,
    date: new Date().toISOString().split('T')[0],
    tags,
    likes: 0,
    likedBy: [],
    comments: []
  };

  posts.unshift(newPost);
  savePosts(posts);
  clearDraft();
  showToast('Article published successfully! 🎉', 'success');
  setTimeout(() => { showPage('explore'); }, 800);
}

function clearDraft() {
  document.getElementById('postTitle').value    = '';
  document.getElementById('postCategory').value = '';
  document.getElementById('postTags').value     = '';
  document.getElementById('postContent').innerHTML = '';
  document.getElementById('charCount').textContent = '0 characters';
}

function formatText(cmd) {
  document.getElementById('postContent').focus();
  document.execCommand(cmd, false, null);
}

// Track character count in editor
document.addEventListener('DOMContentLoaded', () => {
  const editor = document.getElementById('postContent');
  if (editor) {
    editor.addEventListener('input', () => {
      const text = editor.innerText.trim();
      document.getElementById('charCount').textContent = text.length + ' characters';
    });
  }
});

// ===== HAMBURGER =====
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className   = 'toast show ' + type;
  setTimeout(() => { toast.className = 'toast'; }, 3000);
}

// ===== UTILS =====
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ===== INIT =====
function init() {
  // Ensure seed data
  getPosts();
  updateAuthUI();
  renderHome();

  // ESC closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['loginModal', 'registerModal'].forEach(closeModal);
    }
  });
}

init();
