/* ══════════════════════════════════════════════
   INKWELL BLOG — script.js
   Auth · Posts · Comments · Editor · Profile
   ══════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────
const SEED_USER = {
  id: 'u_seed',
  name: 'Alex Morgan',
  email: 'user@inkwell.com',
  pass: 'demo1234',
  bio: 'Writer, thinker, and lifelong learner. Passionate about technology, philosophy, and great coffee.',
  joined: new Date('2024-01-15').toISOString(),
};

const SEED_POSTS = [
  {
    id: 'post_1',
    authorId: 'u_seed',
    authorName: 'Alex Morgan',
    title: 'The Art of Slow Reading in a Fast World',
    excerpt: 'In an age of infinite scroll and 280-character thoughts, there is radical power in sitting down with a book and truly absorbing every word.',
    body: `<p>We live in an era defined by speed. News arrives before events fully unfold. Opinions form in milliseconds. Attention spans, we are told endlessly, are shrinking to the size of a goldfish's memory.</p><p>And yet — the book endures.</p><h2>Why Slowing Down Matters</h2><p>There is something almost countercultural about reading slowly. About letting a sentence sit with you. About rereading a paragraph not because you missed something, but because it was simply <em>that good</em>.</p><blockquote>Reading is the soul's most intimate act — a private conversation with a mind that may have lived centuries before your own.</blockquote><p>When we read slowly, we don't just absorb information. We engage in a kind of conversation across time. The author, long dead perhaps, speaks directly to some corner of your consciousness that no notification can reach.</p><h2>The Practice</h2><p>Here is what slow reading looks like in practice:</p><ul><li>Keep a pencil nearby. Mark passages that move you.</li><li>Read in silence. Real silence, not music silence.</li><li>Let yourself be bored. Boredom is where insight grows.</li><li>Finish fewer books, better.</li></ul><p>The goal is not to consume more — it is to be <strong>changed</strong> by what you read. That transformation takes time.</p><hr/><p>Put the phone in another room. Make tea. Open a book. The world will wait.</p>`,
    tags: ['reading', 'mindfulness', 'culture'],
    coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop',
    createdAt: new Date('2026-05-10').toISOString(),
    likes: ['u_2', 'u_3'],
    comments: [
      { id:'c1', authorId:'u_seed', authorName:'Alex Morgan', text:'This resonated with me deeply. I started doing exactly this last month and the difference is remarkable.', createdAt: new Date('2026-05-11').toISOString() }
    ],
    bookmarks: [],
  },
  {
    id: 'post_2',
    authorId: 'u_seed',
    authorName: 'Alex Morgan',
    title: 'Why Every Developer Should Keep a Paper Notebook',
    excerpt: 'Digital tools are powerful, but there is something irreplaceable about the friction of pen on paper when it comes to thinking through hard problems.',
    body: `<p>I have tried every note-taking app in existence. Notion, Obsidian, Roam, Bear — you name it. And I keep coming back to a cheap spiral notebook and a ballpoint pen.</p><p>This is not nostalgia. It is strategy.</p><h2>The Friction Advantage</h2><p>Writing by hand is <em>slower</em>. You cannot copy-paste. You cannot search. You cannot version-control. And those limitations are exactly the point.</p><blockquote>The constraint of paper forces you to decide what actually matters before your pen touches the page.</blockquote><p>When you know you have limited space and limited speed, your brain automatically filters. Only the important things get written down. This is not a bug. It is the killer feature.</p><h2>How I Use My Notebook</h2><p>My system is simple:</p><ul><li>Morning pages — three pages of unfiltered thought, every morning</li><li>Problem sketches — whiteboard-style diagrams for architecture decisions</li><li>Post-mortems — what went wrong and why, in my own words</li><li>Weekly reviews — what shipped, what didn't, what I learned</li></ul><p>The notebook never crashes. It has no notification settings. It does not ask you to upgrade to a Pro plan.</p><p>Give it a try. One week. A cheap notebook and a pen. You might surprise yourself.</p>`,
    tags: ['developer', 'productivity', 'tools'],
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=400&fit=crop',
    createdAt: new Date('2026-05-15').toISOString(),
    likes: ['u_3'],
    comments: [],
    bookmarks: [],
  },
  {
    id: 'post_3',
    authorId: 'u_seed',
    authorName: 'Alex Morgan',
    title: 'On the Quiet Courage of Starting Over',
    excerpt: 'There is a particular kind of bravery required to abandon what is comfortable and begin again — and we rarely celebrate it enough.',
    body: `<p>Nobody warns you about the grief that comes with starting over. We talk about the excitement — the fresh start, the blank slate, the new chapter. But underneath all that freshness is the weight of what you left behind.</p><p>And that weight is real. It deserves to be acknowledged.</p><h2>What Starting Over Actually Looks Like</h2><p>It looks like being a beginner again when you were just getting good. It looks like explaining yourself to people who only know your old context. It looks like impostor syndrome with extra steps.</p><blockquote>The bravest thing you can do is not to leap — it is to stay leaped, on the days when doubt tells you to climb back.</blockquote><p>Most people who start over will tell you the hardest part wasn't the decision. It was the Tuesday afternoons, three months in, when the novelty had worn off and the competence hadn't arrived yet.</p><h2>Why We Do It Anyway</h2><p>Because the alternative — staying in a life that no longer fits — costs more than the leap ever could. Not in money or status. In <strong>aliveness</strong>.</p><p>You know the feeling. When something clicks into place and you think: <em>yes, this is what I was made for.</em> That feeling is worth the grief of leaving things behind.</p><p>So here's to the quiet courage of starting over. It doesn't make the headlines. But it shapes lives.</p>`,
    tags: ['life', 'courage', 'growth'],
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
    createdAt: new Date('2026-05-20').toISOString(),
    likes: [],
    comments: [],
    bookmarks: [],
  },
];

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
let currentUser  = null;
let posts        = [];
let feedFilter   = 'all';
let activeTag    = null;
let editingPostId = null;
let postTags     = [];
let editorCoverB64 = null;
let currentReadingPostId = null;
let confirmCallback = null;

// ─────────────────────────────────────────────
// LOCAL STORAGE
// ─────────────────────────────────────────────
const LS = {
  get: k => JSON.parse(localStorage.getItem(k) || 'null'),
  set: (k,v) => localStorage.setItem(k, JSON.stringify(v)),
  del: k => localStorage.removeItem(k),
};

function loadPosts()   { posts = LS.get('inkwell_posts') || []; }
function savePosts()   { LS.set('inkwell_posts', posts); }
function loadSession() { return LS.get('inkwell_session'); }
function saveSession() { LS.set('inkwell_session', currentUser); }
function clearSession(){ LS.del('inkwell_session'); }

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Seed data if first visit
  if (!LS.get('inkwell_seeded')) {
    const users = [SEED_USER];
    LS.set('inkwell_users', users);
    LS.set('inkwell_posts', SEED_POSTS);
    LS.set('inkwell_seeded', true);
  }

  loadPosts();

  // Restore session
  const session = loadSession();
  if (session) {
    currentUser = session;
    enterApp();
  } else {
    goPage('auth');
  }

  // Reader scroll progress
  document.getElementById('pg-post').addEventListener('scroll', updateReadingProgress);

  // Comment char counter
  document.getElementById('commentInput').addEventListener('input', function() {
    document.getElementById('ccChar').textContent = `${this.value.length} / 500`;
    autoResize(this);
  });

  // Close dropdowns on outside click
  document.addEventListener('click', e => {
    const dd = document.getElementById('nbDropdown');
    const av = document.getElementById('nbAvatar');
    if (!dd.contains(e.target) && !av.contains(e.target)) {
      dd.classList.add('hidden');
    }
  });

  // Auto-resize editor title
  const titleEl = document.getElementById('postTitle');
  titleEl.addEventListener('input', () => autoResize(titleEl));

  // Tag input
  document.getElementById('tagInput').addEventListener('keydown', handleTagInput);
});

// ─────────────────────────────────────────────
// PAGE ROUTING
// ─────────────────────────────────────────────
function goPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('pg-' + name);
  if (pg) { pg.classList.add('active'); pg.scrollTop = 0; window.scrollTo(0,0); }
}

function enterApp() {
  const initial = currentUser.name.charAt(0).toUpperCase();
  document.getElementById('nbAvatar').textContent   = initial;
  document.getElementById('nbdName').textContent    = currentUser.name;
  document.getElementById('nbdEmail').textContent   = currentUser.email;
  goPage('feed');
  renderFeed();
}

// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────
let authMode = 'login';

function authSwitch(mode) {
  authMode = mode;
  document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
  document.getElementById('tabLogin').classList.toggle('active', mode === 'login');
  document.getElementById('tabSignup').classList.toggle('active', mode === 'signup');
  // Move underline
  const ink = document.getElementById('atabInk');
  const activeTab = document.getElementById(mode === 'login' ? 'tabLogin' : 'tabSignup');
  ink.style.left  = activeTab.offsetLeft + 'px';
  ink.style.width = activeTab.offsetWidth + 'px';
  clearAuthMsgs();
}

// Init underline on load
setTimeout(() => authSwitch('login'), 50);

function clearAuthMsgs() {
  document.querySelectorAll('.ferr').forEach(e => { e.textContent=''; e.classList.remove('show'); });
  ['loginMsg','signupMsg'].forEach(id => {
    const el = document.getElementById(id);
    el.className = 'auth-msg hidden'; el.textContent = '';
  });
}

function doLogin(e) {
  e.preventDefault();
  clearAuthMsgs();
  const email = document.getElementById('liEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('liPass').value;
  if (!isEmail(email)) { showFerr('liEmailErr','Enter a valid email'); return; }
  if (!pass)            { showFerr('liPassErr','Password is required'); return; }

  const users = LS.get('inkwell_users') || [];
  const user  = users.find(u => u.email === email && u.pass === pass);
  if (!user) {
    showAuthMsg('loginMsg','error','Incorrect email or password.');
    return;
  }
  currentUser = user;
  saveSession();
  enterApp();
  toast(`Welcome back, ${user.name.split(' ')[0]}! ✍️`, 'ok');
}

function doSignup(e) {
  e.preventDefault();
  clearAuthMsgs();
  const name  = document.getElementById('suName').value.trim();
  const email = document.getElementById('suEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('suPass').value;
  const bio   = document.getElementById('suBio').value.trim();

  let ok = true;
  if (!name)                { showFerr('suNameErr','Name is required'); ok=false; }
  if (!isEmail(email))      { showFerr('suEmailErr','Enter a valid email'); ok=false; }
  if (pass.length < 6)      { showFerr('suPassErr','Password must be 6+ characters'); ok=false; }
  if (!ok) return;

  const users = LS.get('inkwell_users') || [];
  if (users.find(u => u.email === email)) {
    showAuthMsg('signupMsg','error','An account with this email already exists.');
    return;
  }

  const newUser = {
    id: 'u_' + Date.now(),
    name, email, pass, bio,
    joined: new Date().toISOString(),
  };
  users.push(newUser);
  LS.set('inkwell_users', users);
  currentUser = newUser;
  saveSession();
  enterApp();
  toast('Account created! Welcome to Inkwell 🌿', 'ok');
}

function doLogout() {
  clearSession();
  currentUser = null;
  goPage('auth');
  document.getElementById('nbDropdown').classList.add('hidden');
  toast('Signed out. See you soon!', '');
}

// ─────────────────────────────────────────────
// FEED
// ─────────────────────────────────────────────
function setFeedFilter(filter, btn) {
  feedFilter = filter;
  document.querySelectorAll('.nb-link').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderFeed();
}

function renderFeed() {
  loadPosts();
  const search = (document.getElementById('searchQ')?.value || '').toLowerCase().trim();
  const sort   = document.getElementById('sortSel')?.value || 'newest';

  let filtered = posts.filter(p => {
    if (feedFilter === 'mine')      return p.authorId === currentUser.id;
    if (feedFilter === 'bookmarks') return p.bookmarks?.includes(currentUser.id);
    return true;
  });

  if (activeTag) {
    filtered = filtered.filter(p => p.tags && p.tags.includes(activeTag));
  }

  if (search) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(search) ||
      (p.excerpt && p.excerpt.toLowerCase().includes(search)) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(search)))
    );
  }

  // Sort
  if (sort === 'newest')  filtered.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (sort === 'oldest')  filtered.sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt));
  if (sort === 'popular') filtered.sort((a,b) => (b.likes?.length||0) - (a.likes?.length||0));
  if (sort === 'az')      filtered.sort((a,b) => a.title.localeCompare(b.title));

  const grid  = document.getElementById('feedGrid');
  const empty = document.getElementById('feedEmpty');
  document.getElementById('fcCount').textContent = `${filtered.length} post${filtered.length!==1?'s':''}`;

  if (filtered.length === 0) {
    grid.innerHTML = ''; empty.classList.remove('hidden'); return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = filtered.map((p,i) => buildPostCard(p,i)).join('');
  renderTagBar();
}

function buildPostCard(p, idx) {
  const isOwner    = p.authorId === currentUser.id;
  const liked      = p.likes?.includes(currentUser.id);
  const bookmarked = p.bookmarks?.includes(currentUser.id);
  const delay      = Math.min(idx * 60, 500);
  const readTime   = calcReadTime(p.body);
  const excerpt    = p.excerpt || stripHtml(p.body).slice(0, 160) + '…';

  const coverHtml = p.coverImage
    ? `<div class="pc-cover"><img src="${esc(p.coverImage)}" alt="" loading="lazy"
         onerror="this.parentElement.style.display='none'"/></div>`
    : `<div class="pc-cover-placeholder"><div class="pc-initials">${esc(p.title.slice(0,2).toUpperCase())}</div></div>`;

  const tagsHtml = (p.tags||[]).slice(0,3).map(t =>
    `<span class="pc-tag">${esc(t)}</span>`).join('');

  return `
  <div class="post-card" style="animation-delay:${delay}ms" onclick="openPost('${p.id}')">
    ${coverHtml}
    <div class="pc-body">
      ${tagsHtml ? `<div class="pc-tags">${tagsHtml}</div>` : ''}
      <div class="pc-title">${esc(p.title)}</div>
      <div class="pc-excerpt">${esc(excerpt)}</div>
      <div class="pc-footer">
        <div class="pc-author">
          <div class="pc-author-avatar">${esc(p.authorName.charAt(0).toUpperCase())}</div>
          <div>
            <div class="pc-author-name">${esc(p.authorName)}</div>
            <div class="pc-date">${fmtDate(p.createdAt)}</div>
          </div>
        </div>
        <span class="pc-read-time"><i class="fas fa-clock"></i> ${readTime} min</span>
      </div>
    </div>
    <div class="pc-actions" onclick="event.stopPropagation()">
      <button class="pca-btn ${liked?'liked':''}" onclick="toggleLike('${p.id}')">
        <i class="${liked?'fas':'far'} fa-heart"></i> ${p.likes?.length||0}
      </button>
      <button class="pca-btn" onclick="openPost('${p.id}')">
        <i class="far fa-comment"></i> ${p.comments?.length||0}
      </button>
      <button class="pca-btn ${bookmarked?'bookmarked':''}" onclick="toggleBookmark('${p.id}')">
        <i class="${bookmarked?'fas':'far'} fa-bookmark"></i>
      </button>
      ${isOwner ? `
        <button class="pca-btn pca-edit" onclick="openEditor('${p.id}')">
          <i class="fas fa-pen"></i>
        </button>
        <button class="pca-btn pca-delete" onclick="confirmDeletePost('${p.id}')">
          <i class="fas fa-trash"></i>
        </button>` : ''}
    </div>
  </div>`;
}

function renderTagBar() {
  const tagCount = {};
  posts.forEach(p => (p.tags||[]).forEach(t => tagCount[t] = (tagCount[t]||0)+1));
  const top = Object.entries(tagCount).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const bar = document.getElementById('tagBar');
  bar.innerHTML = top.map(([t]) =>
    `<button class="tag-pill ${activeTag===t?'active':''}" onclick="filterTag('${esc(t)}')">#${esc(t)}</button>`
  ).join('');
}

function filterTag(tag) {
  activeTag = activeTag === tag ? null : tag;
  renderFeed();
}

// ─────────────────────────────────────────────
// LIKE & BOOKMARK
// ─────────────────────────────────────────────
function toggleLike(postId) {
  const p = posts.find(x => x.id === postId);
  if (!p) return;
  p.likes = p.likes || [];
  const idx = p.likes.indexOf(currentUser.id);
  if (idx === -1) { p.likes.push(currentUser.id); toast('Liked! ❤️','ok'); }
  else            { p.likes.splice(idx,1); }
  savePosts();
  renderFeed();
  if (currentReadingPostId === postId) renderReaderActions(p);
}

function toggleBookmark(postId) {
  const p = posts.find(x => x.id === postId);
  if (!p) return;
  p.bookmarks = p.bookmarks || [];
  const idx = p.bookmarks.indexOf(currentUser.id);
  if (idx === -1) { p.bookmarks.push(currentUser.id); toast('Bookmarked ✨','ok'); }
  else            { p.bookmarks.splice(idx,1); toast('Removed from bookmarks'); }
  savePosts();
  renderFeed();
  if (currentReadingPostId === postId) renderReaderActions(p);
}

// ─────────────────────────────────────────────
// POST READER
// ─────────────────────────────────────────────
function openPost(postId) {
  const p = posts.find(x => x.id === postId);
  if (!p) return;
  currentReadingPostId = postId;

  const readTime = calcReadTime(p.body);
  const coverHtml = p.coverImage
    ? `<div class="ra-cover"><img src="${esc(p.coverImage)}" alt="" onerror="this.parentElement.remove()"/></div>` : '';

  const tagsHtml = (p.tags||[]).map(t => `<span class="ra-tag">${esc(t)}</span>`).join('');

  document.getElementById('readerArticle').innerHTML = `
    ${tagsHtml ? `<div class="ra-tags">${tagsHtml}</div>` : ''}
    <h1 class="ra-title">${esc(p.title)}</h1>
    <div class="ra-meta">
      <div class="ra-author">
        <div class="ra-author-avatar">${esc(p.authorName.charAt(0).toUpperCase())}</div>
        <div>
          <div class="ra-author-name">${esc(p.authorName)}</div>
          <div class="ra-author-date">${fmtDateLong(p.createdAt)}</div>
        </div>
      </div>
      <div class="ra-read-time"><i class="fas fa-clock"></i> ${readTime} min read</div>
    </div>
    ${coverHtml}
    <div class="ra-body">${p.body}</div>
  `;

  renderReaderActions(p);
  renderComments(p);

  // Update comment compose avatar
  document.getElementById('ccAvatar').textContent = currentUser.name.charAt(0).toUpperCase();

  goPage('post');
}

function renderReaderActions(p) {
  const liked      = p.likes?.includes(currentUser.id);
  const bookmarked = p.bookmarks?.includes(currentUser.id);
  const isOwner    = p.authorId === currentUser.id;

  document.getElementById('readerBarActions').innerHTML = `
    <button class="rba-btn ${liked?'liked':''}" onclick="toggleLike('${p.id}')">
      <i class="${liked?'fas':'far'} fa-heart"></i> ${p.likes?.length||0}
    </button>
    <button class="rba-btn ${bookmarked?'bookmarked':''}" onclick="toggleBookmark('${p.id}')">
      <i class="${bookmarked?'fas':'far'} fa-bookmark"></i>
    </button>
    ${isOwner ? `
      <button class="rba-btn" onclick="openEditor('${p.id}')">
        <i class="fas fa-pen"></i> Edit
      </button>
      <button class="rba-btn" onclick="confirmDeletePost('${p.id}')">
        <i class="fas fa-trash"></i>
      </button>` : ''}
  `;
}

function updateReadingProgress() {
  const pg = document.getElementById('pg-post');
  const bar = document.getElementById('readerProgress');
  const scrollable = pg.scrollHeight - pg.clientHeight;
  if (scrollable > 0) {
    bar.style.width = Math.min(100, (pg.scrollTop / scrollable) * 100) + '%';
  }
}

// ─────────────────────────────────────────────
// COMMENTS
// ─────────────────────────────────────────────
function renderComments(p) {
  const list = p.comments || [];
  document.getElementById('commentCount').textContent = list.length;

  const listEl = document.getElementById('commentsList');
  if (list.length === 0) {
    listEl.innerHTML = '<p style="color:var(--ink-3);font-size:.88rem;font-style:italic;padding:.5rem 0">No comments yet. Be the first to share your thoughts!</p>';
    return;
  }

  listEl.innerHTML = list.map(c => {
    const isOwn = c.authorId === currentUser.id;
    return `
    <div class="comment-item" id="cmt_${c.id}">
      <div class="cmt-avatar">${esc(c.authorName.charAt(0).toUpperCase())}</div>
      <div class="cmt-body">
        <div class="cmt-head">
          <span class="cmt-name">${esc(c.authorName)}</span>
          <span class="cmt-date">${fmtDate(c.createdAt)}</span>
          ${isOwn ? `<span class="cmt-mine-tag">You</span>` : ''}
        </div>
        <div class="cmt-text">${esc(c.text)}</div>
        ${isOwn ? `
        <div class="cmt-actions">
          <button class="cmt-btn" onclick="deleteComment('${p.id}','${c.id}')">
            <i class="fas fa-trash"></i> Delete
          </button>
        </div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function postComment() {
  const input = document.getElementById('commentInput');
  const text  = input.value.trim();
  if (!text)         { toast('Write something first!','warn'); return; }
  if (text.length > 500) { toast('Comment too long (max 500 chars)','warn'); return; }

  const p = posts.find(x => x.id === currentReadingPostId);
  if (!p) return;

  const comment = {
    id: 'c_' + Date.now(),
    authorId:   currentUser.id,
    authorName: currentUser.name,
    text,
    createdAt: new Date().toISOString(),
  };
  p.comments = p.comments || [];
  p.comments.push(comment);
  savePosts();
  input.value = '';
  input.style.height = '';
  document.getElementById('ccChar').textContent = '0 / 500';
  renderComments(p);
  toast('Comment posted!','ok');
}

function deleteComment(postId, commentId) {
  const p = posts.find(x => x.id === postId);
  if (!p) return;
  p.comments = p.comments.filter(c => c.id !== commentId);
  savePosts();
  renderComments(p);
  toast('Comment deleted','');
}

// ─────────────────────────────────────────────
// EDITOR
// ─────────────────────────────────────────────
function openEditor(postId) {
  editingPostId   = postId || null;
  postTags        = [];
  editorCoverB64  = null;

  document.getElementById('nbDropdown').classList.add('hidden');

  // Reset
  document.getElementById('postTitle').value   = '';
  document.getElementById('editorContent').innerHTML = '';
  document.getElementById('tagChips').innerHTML = '';
  document.getElementById('tagInput').value    = '';
  document.getElementById('coverImg').classList.add('hidden');
  document.getElementById('coverRemove').classList.add('hidden');
  document.getElementById('coverPlaceholder').classList.remove('hidden');
  document.getElementById('editorStatus').textContent = 'Draft';
  document.getElementById('editorStatus').className   = 'editor-status';
  document.getElementById('btnPublishText').textContent = postId ? 'Update' : 'Publish';
  document.getElementById('wordCount').textContent  = '0 words';
  document.getElementById('readTime').textContent   = '~0 min read';

  if (postId) {
    const p = posts.find(x => x.id === postId);
    if (!p) return;
    document.getElementById('postTitle').value     = p.title;
    document.getElementById('editorContent').innerHTML = p.body;
    postTags = [...(p.tags||[])];
    renderTagChips();
    if (p.coverImage) {
      document.getElementById('coverImg').src = p.coverImage;
      document.getElementById('coverImg').classList.remove('hidden');
      document.getElementById('coverRemove').classList.remove('hidden');
      document.getElementById('coverPlaceholder').classList.add('hidden');
    }
    updateEditorStatus();
    updateWordCount();
  }

  const titleEl = document.getElementById('postTitle');
  goPage('editor');
  setTimeout(() => { autoResize(titleEl); titleEl.focus(); }, 100);
}

function publishPost() {
  const title   = document.getElementById('postTitle').value.trim();
  const content = document.getElementById('editorContent').innerHTML.trim();

  if (!title)   { toast('Add a title to your post','warn'); return; }
  if (!content || content === '<br>') { toast('Write some content first!','warn'); return; }

  const coverImg = document.getElementById('coverImg');
  const cover    = coverImg.classList.contains('hidden') ? null : (editorCoverB64 || coverImg.src);

  const excerpt  = stripHtml(content).slice(0, 180).trim();

  if (editingPostId) {
    const p = posts.find(x => x.id === editingPostId);
    if (!p) return;
    p.title      = title;
    p.body       = content;
    p.excerpt    = excerpt;
    p.tags       = [...postTags];
    p.coverImage = cover;
    p.updatedAt  = new Date().toISOString();
    savePosts();
    toast('Post updated! ✨','ok');
    goPage('feed');
    renderFeed();
  } else {
    const newPost = {
      id:         'post_' + Date.now(),
      authorId:   currentUser.id,
      authorName: currentUser.name,
      title,
      excerpt,
      body:       content,
      tags:       [...postTags],
      coverImage: cover,
      createdAt:  new Date().toISOString(),
      likes:      [],
      comments:   [],
      bookmarks:  [],
    };
    posts.unshift(newPost);
    savePosts();
    toast('Post published! 🎉','ok');
    goPage('feed');
    renderFeed();
  }
}

function updateEditorStatus() {
  const title   = document.getElementById('postTitle').value.trim();
  const content = document.getElementById('editorContent').textContent.trim();
  const statusEl = document.getElementById('editorStatus');
  if (title || content) {
    statusEl.textContent = '● Editing';
    statusEl.className   = 'editor-status saved';
  } else {
    statusEl.textContent = 'Draft';
    statusEl.className   = 'editor-status';
  }
  updateWordCount();
}

function updateWordCount() {
  const text  = document.getElementById('editorContent').textContent || '';
  const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  const mins  = Math.max(1, Math.ceil(words / 200));
  document.getElementById('wordCount').textContent = `${words.toLocaleString()} words`;
  document.getElementById('readTime').textContent  = `~${mins} min read`;
}

// Cover image
function handleCoverImage(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast('Image too large (max 5MB)','warn'); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    editorCoverB64 = ev.target.result;
    const img = document.getElementById('coverImg');
    img.src = editorCoverB64;
    img.classList.remove('hidden');
    document.getElementById('coverRemove').classList.remove('hidden');
    document.getElementById('coverPlaceholder').classList.add('hidden');
  };
  reader.readAsDataURL(file);
}
function removeCover() {
  editorCoverB64 = null;
  const img = document.getElementById('coverImg');
  img.src = ''; img.classList.add('hidden');
  document.getElementById('coverRemove').classList.add('hidden');
  document.getElementById('coverPlaceholder').classList.remove('hidden');
  document.getElementById('coverFile').value = '';
}

// Tags
function handleTagInput(e) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = document.getElementById('tagInput').value.trim().replace(/,/g,'').toLowerCase();
    addTag(val);
  }
}
function addTag(tag) {
  if (!tag || postTags.includes(tag) || postTags.length >= 5) return;
  postTags.push(tag);
  document.getElementById('tagInput').value = '';
  renderTagChips();
}
function removeTag(tag) {
  postTags = postTags.filter(t => t !== tag);
  renderTagChips();
}
function renderTagChips() {
  document.getElementById('tagChips').innerHTML = postTags.map(t =>
    `<div class="tag-chip">#${esc(t)}<button onclick="removeTag('${esc(t)}')" title="Remove">×</button></div>`
  ).join('');
}

// Rich text formatting
function fmt(cmd, val) {
  document.getElementById('editorContent').focus();
  document.execCommand(cmd, false, val || null);
  updateWordCount();
}
function insertLink() {
  const url = prompt('Enter URL:');
  if (url) document.execCommand('createLink', false, url);
}

// ─────────────────────────────────────────────
// DELETE POST
// ─────────────────────────────────────────────
function confirmDeletePost(postId) {
  document.getElementById('confirmTitle').textContent = 'Delete this post?';
  document.getElementById('confirmBody').textContent  = 'This will permanently delete the post and all its comments.';
  document.getElementById('btnConfOk').textContent    = 'Delete Post';
  confirmCallback = () => {
    posts = posts.filter(p => p.id !== postId);
    savePosts();
    renderFeed();
    if (currentReadingPostId === postId) goPage('feed');
    toast('Post deleted','err');
  };
  document.getElementById('confirmOverlay').classList.remove('hidden');
}
function closeConfirm() {
  document.getElementById('confirmOverlay').classList.add('hidden');
  confirmCallback = null;
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnConfOk').addEventListener('click', () => {
    if (confirmCallback) confirmCallback();
    closeConfirm();
  });
});

// ─────────────────────────────────────────────
// PROFILE
// ─────────────────────────────────────────────
function goProfile() {
  document.getElementById('nbDropdown').classList.add('hidden');
  renderProfile();
  goPage('profile');
}

// Override goPage to handle profile
const _origGoPage = goPage;

function goPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('pg-' + name);
  if (pg) { pg.classList.add('active'); pg.scrollTop = 0; window.scrollTo(0,0); }
  if (name === 'profile') renderProfile();
}

function renderProfile() {
  const initial = currentUser.name.charAt(0).toUpperCase();
  document.getElementById('pcAvatar').textContent = initial;
  document.getElementById('pcName').textContent   = currentUser.name;
  document.getElementById('pcEmail').textContent  = currentUser.email;
  document.getElementById('pcBio').textContent    = currentUser.bio || 'No bio yet.';

  const myPosts = posts.filter(p => p.authorId === currentUser.id);
  const totalLikes    = myPosts.reduce((s,p) => s + (p.likes?.length||0), 0);
  const totalComments = myPosts.reduce((s,p) => s + (p.comments?.length||0), 0);
  document.getElementById('psTotalPosts').textContent    = myPosts.length;
  document.getElementById('psTotalLikes').textContent    = totalLikes;
  document.getElementById('psTotalComments').textContent = totalComments;

  const grid  = document.getElementById('profilePostsGrid');
  const empty = document.getElementById('profileEmpty');
  if (myPosts.length === 0) {
    grid.innerHTML = ''; empty.classList.remove('hidden'); return;
  }
  empty.classList.add('hidden');
  const sorted = [...myPosts].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  grid.innerHTML = sorted.map((p,i) => buildPostCard(p,i)).join('');
}

function openProfileEdit() {
  document.getElementById('peName').value = currentUser.name;
  document.getElementById('peBio').value  = currentUser.bio || '';
  document.getElementById('profileEditForm').classList.remove('hidden');
}
function closeProfileEdit() {
  document.getElementById('profileEditForm').classList.add('hidden');
}
function saveProfile() {
  const name = document.getElementById('peName').value.trim();
  const bio  = document.getElementById('peBio').value.trim();
  if (!name) { toast('Name is required','warn'); return; }

  currentUser.name = name;
  currentUser.bio  = bio;
  saveSession();

  // Update in users list
  const users = LS.get('inkwell_users') || [];
  const idx   = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) { users[idx] = { ...users[idx], name, bio }; LS.set('inkwell_users', users); }

  // Update post author names
  posts.forEach(p => { if (p.authorId === currentUser.id) p.authorName = name; });
  savePosts();

  // Update navbar
  document.getElementById('nbAvatar').textContent = name.charAt(0).toUpperCase();
  document.getElementById('nbdName').textContent  = name;

  closeProfileEdit();
  renderProfile();
  toast('Profile updated!','ok');
}

// ─────────────────────────────────────────────
// MOBILE NAV
// ─────────────────────────────────────────────
function toggleMobileNav() {
  const nav = document.getElementById('nbNav');
  nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
}

function toggleUserMenu() {
  document.getElementById('nbDropdown').classList.toggle('hidden');
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function toggleEye(inputId, btn) {
  const el   = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  el.type    = el.type === 'password' ? 'text' : 'password';
  icon.className = el.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

function esc(s) {
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

function calcReadTime(body) {
  const words = stripHtml(body).trim().split(/\s+/).filter(w=>w).length;
  return Math.max(1, Math.ceil(words / 200));
}

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

function fmtDateLong(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}

function showFerr(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg; el.classList.add('show');
}

function showAuthMsg(id, type, msg) {
  const el = document.getElementById(id);
  el.className   = `auth-msg ${type}`;
  el.textContent = msg;
}

function toast(msg, type='') {
  const stack = document.getElementById('toastStack');
  const el    = document.createElement('div');
  el.className = `toast-item ${type}`;
  const icons = { ok:'fa-circle-check', err:'fa-circle-xmark', warn:'fa-triangle-exclamation' };
  el.innerHTML = `<i class="fas ${icons[type]||'fa-circle-info'}"></i> ${msg}`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.animation = 'toastOut .3s ease forwards';
    setTimeout(() => el.remove(), 320);
  }, 3200);
}
