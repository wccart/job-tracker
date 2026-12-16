(() => {
  'use strict';

  const STORAGE_KEY = 'offer_tracker_data_v1';

  const TRACK_META = {
    finance: { label: '💰 财务管理' },
    gov: { label: '🏛️ 政府咨询' },
    ops: { label: '📊 经营/职能' },
    sales: { label: '🤝 To-B销售' },
    other: { label: '📌 其他' }
  };

  const STAGE_META = {
    applied: { label: '已投递', next: 'test' },
    test: { label: '线上笔试', next: 'interview' },
    interview: { label: '一面/群面', next: 'final' },
    final: { label: '终面', next: 'offer' },
    offer: { label: '已拿Offer', next: null },
    closed: { label: '已结束', next: null }
  };

  const DEFAULT_PREP_CARDS = [
    {
      id: 'prep_1',
      cat: 'finance',
      title: '财政学背景怎么迁移到企业「财务管理 / 经营管理」？',
      body: '回答思路（3点法）：\n1. 宏观与财税合规优势：熟悉税收政策、预算编制与资金绩效评价，看企业财务不只是记账，能从税务筹划和政策红利视角降本增效。\n2. 量化与数据敏感度：熟练使用 Stata / Excel 处理大规模面板数据与回归建模，能快速搭建经营分析看板、拆解利润与成本驱动因素。\n3. 落地意识：结合具体课程/论文或实习案例，说明自己能把数据结论转化成可执行的经营建议。'
    },
    {
      id: 'prep_2',
      cat: 'finance',
      title: '政府咨询岗高频问：怎么拆解一个地方财政 / 政策评估课题？',
      body: '万能 4 步框架：\n1. 明确政策目标与约束（财政可持续性、合规边界、绩效指标）；\n2. 资料与数据摸底（统计年鉴、预决算公开数据、调研访谈）；\n3. 量化评估（利用 Stata 做对比分析/回归/成本效益测算）；\n4. 形成分层建议（短期止血/立行立改 + 中长期制度机制优化）。'
    },
    {
      id: 'prep_3',
      cat: 'sales',
      title: 'To-B 销售高频问：你没有纯销售经验，为什么觉得自己能做好？',
      body: '回答思路（贴合顾问式 To-B 销售）：\n1. To-B 销售核心不是「硬推销」，而是「帮客户算清账」——财政学/经济学背景让我擅长帮企业客户测算 ROI、降本收益和政策匹配度。\n2. 目标感与抗压能力：举一个你定目标、反复被拒但调整策略最终拿结果的经历（量化数字）。\n3. 快速学习与沟通：展示你对该公司产品和客户痛点的提前调研。'
    },
    {
      id: 'prep_4',
      cat: 'sales',
      title: 'To-B 销售情景题：客户一直压价 / 说「再考虑考虑」怎么办？',
      body: '三步拆解话术：\n1. 先共情不硬顶：「非常理解您对预算和成本的考量。」\n2. 挖真实异议（BANT）：区分是真的没预算、还是没看到价值、或是决策链里还有其他人没点头。\n3. 价值锚定 + 给台阶：把价格拆成「单日成本 / 预计节省的人力或增收」，提供分阶段方案或小范围试用，并明确下次跟进时间点。'
    },
    {
      id: 'prep_5',
      cat: 'group',
      title: '群面（无领导小组讨论）最稳拿 Offer 的「框架者」话术',
      body: '开场第 1～2 分钟切入（不硬抢 Leader，但掌握话语权）：\n「为了咱们 25 分钟高效出结论，建议大家先对齐一个讨论框架：我们可以分 3 步——① 前 5 分钟明确核心目标和评判标准（比如按成本/收益/可行性三个维度）；② 中间 15 分钟逐项排序或出方案；③ 最后 5 分钟留给总结同学梳理。大家觉得这个节奏可以吗？」\n\n💡 技巧：每次发言用「第一、第二、第三」；记笔记时顺手帮大家把跑偏的话题拉回目标。'
    },
    {
      id: 'prep_6',
      cat: 'star',
      title: '【模板】我的 Stata 实证/数据分析 STAR 故事（点上方新增写你的真实案例）',
      body: 'S（背景）：在 XX 财政/经济课题中，需要评估 XX 政策对 XX 的影响。\nT（任务）：清洗并匹配 X 年 X 省/市的面板数据，构建回归模型验证核心假设。\nA（行动）：用 Stata 处理缺失值与异常值，搭建双向固定效应/DID 模型，并完成平行趋势与稳健性检验。\nR（结果）：得出 XX 量化结论（如提升 X%），报告获高分/被采纳，并沉淀出可复用的分析脚本。'
    }
  ];

  const SAMPLE_JOBS = [
    {
      id: 'job_sample_1',
      company: '某省会城投 / 财政咨询机构',
      role: '政府咨询顾问（绩效评价方向）',
      track: 'gov',
      stage: 'interview',
      resumeVer: '职能/财务/咨询版',
      nextDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
      location: '广州 · 10-13K',
      channel: '官网校招',
      notes: 'JD 强调财政预算绩效、报告撰写与数据分析；准备用毕业论文的 Stata 案例讲清楚量化能力。'
    },
    {
      id: 'job_sample_2',
      company: '某头部 SaaS 科技企业',
      role: 'To-B 大客户销售管培生',
      track: 'sales',
      stage: 'test',
      resumeVer: 'To-B销售/营销版',
      nextDate: new Date(Date.now() + 1 * 86400000).toISOString().slice(0, 10),
      location: '深圳 · 12-16K + 提成',
      channel: 'Boss直聘',
      notes: '北森线上测评（行测 + 性格测试）；性格测试注意偏向目标导向与主动沟通。'
    },
    {
      id: 'job_sample_3',
      company: '某大型制造/消费集团',
      role: '财务管理 / 经营分析管培生',
      track: 'finance',
      stage: 'applied',
      resumeVer: '职能/财务/咨询版',
      nextDate: '',
      location: '广州/佛山 · 10-12K',
      channel: '校招宣讲会',
      notes: '重点关注成本核算、预算管控与经营复盘，需要提前复习基础财报三张表勾稽关系。'
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
          preps: Array.isArray(parsed.preps) && parsed.preps.length ? parsed.preps : DEFAULT_PREP_CARDS.slice(),
          quizStats: parsed.quizStats || { correct: 0, total: 0 }
        };
      }
    } catch (_) {}
    return {
      jobs: [],
      preps: DEFAULT_PREP_CARDS.slice(),
      quizStats: { correct: 0, total: 0 }
    };
  }

  let state = loadState();
  let activeTab = 'pipeline';
  let filterTrack = 'all';
  let filterStage = 'all';
  let filterPrep = 'all';
  let activeCheat = 'fractions';
  let currentQuiz = null;
  let quizAnswered = false;
  let quizSeconds = 0;
  let quizTimerId = null;
  let toastTimer = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  // ---------- RENDER PIPELINE ----------
  function renderPipeline() {
    const jobs = state.jobs;
    const total = jobs.length;
    const testCnt = jobs.filter((j) => j.stage === 'test').length;
    const intCnt = jobs.filter((j) => j.stage === 'interview' || j.stage === 'final').length;
    const offerCnt = jobs.filter((j) => j.stage === 'offer').length;
    const reachedInt = jobs.filter((j) => ['interview', 'final', 'offer'].includes(j.stage)).length;
    const rate = total ? Math.round((reachedInt / total) * 100) : 0;

    document.getElementById('kpiTotal').textContent = total;
    document.getElementById('kpiTest').textContent = testCnt;
    document.getElementById('kpiInterview').textContent = intCnt;
    document.getElementById('kpiOffer').textContent = offerCnt;
    document.getElementById('kpiInterviewRate').textContent = `进面率 ${rate}% · 保持投递节奏`;

    const filtered = jobs.filter((j) => {
      if (filterTrack !== 'all' && j.track !== filterTrack) return false;
      if (filterStage !== 'all' && j.stage !== filterStage) return false;
      return true;
    });

    const listEl = document.getElementById('jobList');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">还没有符合条件的投递记录～<br/>点右上角「＋」记一条，或去「复盘备份」载入示例体验！</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((j) => {
      const t = TRACK_META[j.track] || TRACK_META.other;
      const s = STAGE_META[j.stage] || STAGE_META.applied;
      const nextStage = s.next ? STAGE_META[s.next] : null;
      return `
        <div class="job-card" data-id="${esc(j.id)}">
          <div class="job-top">
            <div>
              <div class="job-company">${esc(j.company)}</div>
              <div class="job-role">${esc(j.role)}</div>
            </div>
            <span class="stage-badge stage-${esc(j.stage)}">${esc(s.label)}</span>
          </div>
          <div class="job-meta">
            <span class="meta-chip">${esc(t.label)}</span>
            ${j.resumeVer ? `<span class="meta-chip">📄 ${esc(j.resumeVer)}</span>` : ''}
            ${j.location ? `<span class="meta-chip">📍 ${esc(j.location)}</span>` : ''}
            ${j.nextDate ? `<span class="meta-chip date">⏰ ${esc(j.nextDate)}</span>` : ''}
          </div>
          ${j.notes ? `<div class="job-notes">${esc(j.notes)}</div>` : ''}
          <div class="job-foot">
            <button class="outline-btn" data-action="edit" data-id="${esc(j.id)}">编辑 / 复盘</button>
            ${nextStage ? `<button class="small-btn" data-action="advance" data-id="${esc(j.id)}">推进至「${esc(nextStage.label)}」→</button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  // ---------- RENDER PREP ----------
  function renderPrep() {
    const list = state.preps.filter((p) => filterPrep === 'all' || p.cat === filterPrep);
    const el = document.getElementById('prepList');
    if (!list.length) {
      el.innerHTML = `<div class="empty-state">该分类暂无卡片，点右上角「＋ 新增卡片」记录你的 STAR 故事！</div>`;
      return;
    }
    el.innerHTML = list.map((p, idx) => `
      <div class="prep-item">
        <div class="prep-head" data-toggle-prep="${esc(p.id)}">
          <span class="prep-title">${esc(p.title)}</span>
          <span style="color:var(--text-muted);font-size:12px;">展开 ▾</span>
        </div>
        <div class="prep-body ${idx === 0 ? '' : 'hidden'}" id="prep-body-${esc(p.id)}">${esc(p.body)}</div>
      </div>
    `).join('');
  }

  // ---------- QUIZ ENGINE ----------
  function makeOptions(ans, unit, stepPct = 0.08) {
    const vals = new Set([Number(ans.toFixed(1))]);
    const deltas = [-2, -1, 1, 2, -1.5, 1.5, 2.5];
    let guard = 0;
    while (vals.size < 4 && guard < 30) {
      guard++;
      const d = deltas[Math.floor(Math.random() * deltas.length)];
      let cand = ans * (1 + d * stepPct);
      if (cand <= 0) cand = Math.abs(ans) + guard * 5;
      vals.add(Number(cand.toFixed(1)));
    }
    return Array.from(vals)
      .sort(() => Math.random() - 0.5)
      .map((v) => ({
        val: v,
        label: unit === '%' ? `${v.toFixed(1)}%` : `${v.toFixed(1)}${unit}`,
        isCorrect: Math.abs(v - Number(ans.toFixed(1))) < 0.05
      }));
  }

  function generateQuiz() {
    const mode = Math.floor(Math.random() * 3);
    if (mode === 0) {
      // 增长量百化分秒杀
      const fracs = [
        [6, 16.7], [7, 14.3], [8, 12.5], [9, 11.1], [11, 9.1], [12, 8.3]
      ];
      const [n, r] = fracs[Math.floor(Math.random() * fracs.length)];
      const cur = (Math.floor(Math.random() * 45) + 15) * 100 + Math.floor(Math.random() * 90);
      const ans = cur / (n + 1);
      return {
        type: '增长量 · 百化分秒杀',
        q: `某地区 2026 年一般公共预算收入为 ${cur} 亿元，同比增长 ${r}%，则同比增长量约为多少亿元？`,
        options: makeOptions(ans, '亿', 0.12),
        explain: `技巧：${r}% ≈ 1/${n}，增长量 ≈ 现期 ÷ (n+1) = ${cur} ÷ ${n + 1} ≈ ${ans.toFixed(1)} 亿元！`
      };
    } else if (mode === 1) {
      // 基期量截位直除
      const cur = Math.floor(Math.random() * 600) + 250;
      const r = Math.floor(Math.random() * 18) + 8;
      const ans = cur / (1 + r / 100);
      return {
        type: '基期量 · 截位直除',
        q: `某企业本季度 To-B 签约额为 ${cur} 万元，环比增长 ${r}%，则上季度签约额约为多少万元？`,
        options: makeOptions(ans, '万', 0.09),
        explain: `技巧：基期 = 现期 ÷ (1 + r) = ${cur} ÷ ${(1 + r / 100).toFixed(2)} ≈ ${ans.toFixed(1)} 万元（截位留前3位直除即可秒选）。`
      };
    } else {
      // 同比增长率估算
      const base = Math.floor(Math.random() * 500) + 200;
      const diff = Math.floor(base * (0.08 + Math.random() * 0.25));
      const cur = base + diff;
      const ans = (diff / base) * 100;
      return {
        type: '增长率 · 截位估算',
        q: `某市专项债发行规模由去年的 ${base} 亿元增至今年的 ${cur} 亿元，同比增长率约为多少？`,
        options: makeOptions(ans, '%', 0.14),
        explain: `技巧：增长率 = (${cur} - ${base}) ÷ ${base} = ${diff} ÷ ${base} ≈ ${ans.toFixed(1)}%。`
      };
    }
  }

  function startNewQuiz() {
    currentQuiz = generateQuiz();
    quizAnswered = false;
    quizSeconds = 0;
    clearInterval(quizTimerId);
    document.getElementById('quizTypeTag').textContent = currentQuiz.type;
    document.getElementById('quizQuestion').textContent = currentQuiz.q;
    document.getElementById('quizExplain').classList.add('hidden');
    document.getElementById('quizTimer').textContent = '00:00';
    document.getElementById('quizOptions').innerHTML = currentQuiz.options.map((o, idx) =>
      `<button class="quiz-opt" data-opt="${idx}">${esc(o.label)}</button>`
    ).join('');
    quizTimerId = setInterval(() => {
      quizSeconds++;
      const mm = String(Math.floor(quizSeconds / 60)).padStart(2, '0');
      const ss = String(quizSeconds % 60).padStart(2, '0');
      document.getElementById('quizTimer').textContent = `${mm}:${ss}`;
    }, 1000);
    renderQuizScore();
  }

  function renderQuizScore() {
    document.getElementById('quizScoreBadge').textContent = `正确 ${state.quizStats.correct}/${state.quizStats.total}`;
  }

  function renderCheatSheet() {
    const el = document.getElementById('cheatContent');
    if (activeCheat === 'fractions') {
      const pairs = [
        ['1/2', '50%'], ['1/3', '33.3%'], ['1/4', '25%'],
        ['1/5', '20%'], ['1/6', '16.7%'], ['1/7', '14.3%'],
        ['1/8', '12.5%'], ['1/9', '11.1%'], ['1/11', '9.1%'],
        ['1/12', '8.3%'], ['1/13', '7.7%'], ['1/14', '7.1%'],
        ['1/15', '6.7%'], ['1/16', '6.25%'], ['1/18', '5.6%']
      ];
      el.innerHTML = `<div class="frac-grid">${pairs.map(([f, p]) => `<div class="frac-cell">${f} = ${p}</div>`).join('')}</div>`;
    } else if (activeCheat === 'figure') {
      el.innerHTML = `
        <strong>图形推理 15 秒扫描顺序（按优先级）：</strong><br/>
        1. <b>位置类</b>：元素组成完全相同 → 看平移、旋转、翻转；<br/>
        2. <b>样式类</b>：元素相似 → 看加减同异、黑白运算；<br/>
        3. <b>属性类</b>：先看<b>对称性</b>（轴对称数量/方向、中心对称），再看曲直/开闭；<br/>
        4. <b>数量类</b>：点、线、面（封闭区域数最常考！）、素（部分数）；<br/>
        5. <b>一笔画</b>：奇点数为 0 或 2（日、田、五角星、多圆相交特征图必考！）。
      `;
    } else {
      el.innerHTML = `
        <strong>性格测试（OPQ / 北森）避坑原则：</strong><br/>
        • <b>第一铁律：前后一致！</b> 同一特质会换 3 种问法，不要自相矛盾。<br/>
        • <b>投财务 / 政府咨询 / 职能岗</b>：突出「严谨细致、尊重规则、逻辑数据驱动、稳重抗压」。<br/>
        • <b>投 To-B 销售 / 营销岗</b>：突出「目标导向、主动社交、乐观抗挫、喜欢赢」。
      `;
    }
  }

  // ---------- RENDER BACKUP STATS ----------
  function renderTrackStats() {
    const el = document.getElementById('trackStatsList');
    el.innerHTML = Object.entries(TRACK_META).map(([key, meta]) => {
      const list = state.jobs.filter((j) => j.track === key);
      const ints = list.filter((j) => ['interview', 'final', 'offer'].includes(j.stage)).length;
      const offers = list.filter((j) => j.stage === 'offer').length;
      return `
        <div class="stat-row">
          <span>${meta.label}</span>
          <span>投递 <b>${list.length}</b> ｜ 进面 <b>${ints}</b> ｜ Offer <b>${offers}</b></span>
        </div>
      `;
    }).join('');
  }

  // ---------- MODALS ----------
  function openJobModal(job = null) {
    document.getElementById('jobModalTitle').textContent = job ? '编辑投递 & 复盘' : '新增投递记录';
    document.getElementById('jobId').value = job ? job.id : '';
    document.getElementById('jobCompany').value = job ? job.company : '';
    document.getElementById('jobRole').value = job ? job.role : '';
    document.getElementById('jobTrack').value = job ? job.track : 'finance';
    document.getElementById('jobStage').value = job ? job.stage : 'applied';
    document.getElementById('jobResumeVer').value = job ? (job.resumeVer || '职能/财务/咨询版') : '职能/财务/咨询版';
    document.getElementById('jobNextDate').value = job ? (job.nextDate || '') : '';
    document.getElementById('jobLocation').value = job ? (job.location || '') : '';
    document.getElementById('jobChannel').value = job ? (job.channel || '') : '';
    document.getElementById('jobNotes').value = job ? (job.notes || '') : '';
    document.getElementById('deleteJobBtn').classList.toggle('hidden', !job);
    document.getElementById('jobModal').classList.remove('hidden');
  }

  function closeJobModal() {
    document.getElementById('jobModal').classList.add('hidden');
  }

  function renderAll() {
    renderPipeline();
    renderPrep();
    renderTrackStats();
    renderCheatSheet();
    renderQuizScore();
  }

  // ---------- EVENTS ----------
  function bindEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-view').forEach((v) => v.classList.toggle('active', v.id === `view-${activeTab}`));
        if (activeTab === 'quiz' && !currentQuiz) startNewQuiz();
      });
    });

    // Open add job
    document.getElementById('openAddJobBtn').addEventListener('click', () => openJobModal(null));
    document.getElementById('bannerAddBtn').addEventListener('click', () => openJobModal(null));
    document.getElementById('closeJobModal').addEventListener('click', closeJobModal);
    document.getElementById('jobModal').addEventListener('click', (e) => {
      if (e.target.id === 'jobModal') closeJobModal();
    });

    // Save job
    document.getElementById('jobForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('jobId').value || `job_${Date.now()}`;
      const record = {
        id,
        company: document.getElementById('jobCompany').value.trim(),
        role: document.getElementById('jobRole').value.trim(),
        track: document.getElementById('jobTrack').value,
        stage: document.getElementById('jobStage').value,
        resumeVer: document.getElementById('jobResumeVer').value,
        nextDate: document.getElementById('jobNextDate').value,
        location: document.getElementById('jobLocation').value.trim(),
        channel: document.getElementById('jobChannel').value.trim(),
        notes: document.getElementById('jobNotes').value.trim()
      };
      const idx = state.jobs.findIndex((j) => j.id === id);
      if (idx >= 0) state.jobs[idx] = record;
      else state.jobs.unshift(record);
      saveState();
      closeJobModal();
      renderAll();
      showToast('已保存投递记录');
    });

    // Delete job
    document.getElementById('deleteJobBtn').addEventListener('click', () => {
      const id = document.getElementById('jobId').value;
      state.jobs = state.jobs.filter((j) => j.id !== id);
      saveState();
      closeJobModal();
      renderAll();
      showToast('已删除');
    });

    // Job list actions
    document.getElementById('jobList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const job = state.jobs.find((j) => j.id === btn.dataset.id);
      if (!job) return;
      if (btn.dataset.action === 'edit') {
        openJobModal(job);
      } else if (btn.dataset.action === 'advance') {
        const next = STAGE_META[job.stage]?.next;
        if (next) {
          job.stage = next;
          saveState();
          renderAll();
          showToast(`已推进至「${STAGE_META[next].label}」！`);
        }
      }
    });

    // Filters
    document.getElementById('trackFilterPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track]');
      if (!btn) return;
      filterTrack = btn.dataset.track;
      document.querySelectorAll('#trackFilterPills .pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderPipeline();
    });

    document.getElementById('stageFilterPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-stage]');
      if (!btn) return;
      filterStage = btn.dataset.stage;
      document.querySelectorAll('#stageFilterPills .mini-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderPipeline();
    });

    document.getElementById('prepFilterPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prep]');
      if (!btn) return;
      filterPrep = btn.dataset.prep;
      document.querySelectorAll('#prepFilterPills .mini-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderPrep();
    });

    // Expand prep card
    document.getElementById('prepList').addEventListener('click', (e) => {
      const head = e.target.closest('[data-toggle-prep]');
      if (!head) return;
      const body = document.getElementById(`prep-body-${head.dataset.togglePrep}`);
      if (body) body.classList.toggle('hidden');
    });

    // Add prep modal
    document.getElementById('openAddNoteBtn').addEventListener('click', () => {
      document.getElementById('prepTitle').value = '';
      document.getElementById('prepBody').value = '';
      document.getElementById('prepModal').classList.remove('hidden');
    });
    document.getElementById('closePrepModal').addEventListener('click', () => {
      document.getElementById('prepModal').classList.add('hidden');
    });
    document.getElementById('prepForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.preps.unshift({
        id: `prep_${Date.now()}`,
        cat: document.getElementById('prepCat').value,
        title: document.getElementById('prepTitle').value.trim(),
        body: document.getElementById('prepBody').value.trim()
      });
      saveState();
      document.getElementById('prepModal').classList.add('hidden');
      renderPrep();
      showToast('已添加面试卡片');
    });

    // Quiz events
    document.getElementById('nextQuizBtn').addEventListener('click', startNewQuiz);
    document.getElementById('quizOptions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-opt]');
      if (!btn || quizAnswered || !currentQuiz) return;
      quizAnswered = true;
      clearInterval(quizTimerId);
      const idx = Number(btn.dataset.opt);
      const opt = currentQuiz.options[idx];
      state.quizStats.total += 1;
      if (opt.isCorrect) {
        state.quizStats.correct += 1;
        btn.classList.add('correct');
      } else {
        btn.classList.add('wrong');
        currentQuiz.options.forEach((o, i) => {
          if (o.isCorrect) {
            document.querySelector(`#quizOptions [data-opt="${i}"]`)?.classList.add('correct');
          }
        });
      }
      saveState();
      renderQuizScore();
      const exp = document.getElementById('quizExplain');
      exp.textContent = currentQuiz.explain;
      exp.classList.remove('hidden');
    });

    document.getElementById('cheatTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cheat]');
      if (!btn) return;
      activeCheat = btn.dataset.cheat;
      document.querySelectorAll('#cheatTabs .mini-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderCheatSheet();
    });

    // Backup & Sample
    document.getElementById('loadSampleBtn').addEventListener('click', () => {
      if (!state.jobs.length) {
        state.jobs = SAMPLE_JOBS.slice();
        saveState();
        renderAll();
        showToast('已载入 3 条示例投递，切回看板看看！');
      } else {
        showToast('当前已有投递记录，无需载入示例');
      }
    });

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `offer-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast('已导出 JSON 备份');
    });

    const importInput = document.getElementById('importJsonInput');
    document.getElementById('importJsonBtn').addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (Array.isArray(parsed.jobs)) {
            state.jobs = parsed.jobs;
            if (Array.isArray(parsed.preps)) state.preps = parsed.preps;
            saveState();
            renderAll();
            showToast('恢复备份成功！');
          }
        } catch (_) {
          showToast('JSON 格式有误');
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      const header = ['公司', '岗位', '方向', '阶段', '简历版本', '下次日期', '城市薪资', '渠道', '复盘笔记'];
      const rows = state.jobs.map((j) => [
        j.company, j.role, TRACK_META[j.track]?.label || j.track, STAGE_META[j.stage]?.label || j.stage,
        j.resumeVer, j.nextDate, j.location, j.channel, j.notes
      ].map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','));
      const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `求职投递清单-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      showToast('已导出 Excel 表格 (CSV)');
    });
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  bindEvents();
  renderAll();
})();
