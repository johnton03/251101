// 图标数据
export const iconCategories = [
  { id: 'all', name: '全部', count: 0 },
  { id: 'arrows', name: '箭头方向', count: 0 },
  { id: 'social', name: '社交媒体', count: 0 },
  { id: 'files', name: '文件文档', count: 0 },
  { id: 'devices', name: '设备', count: 0 }
]

// 图标数据
export const iconsData = [
  // 箭头方向图标
  {
    id: 'arrow-up',
    name: '上箭头',
    category: 'arrows',
    tags: ['箭头', '向上', '方向'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
  },
  {
    id: 'arrow-down',
    name: '下箭头',
    category: 'arrows',
    tags: ['箭头', '向下', '方向'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>'
  },
  {
    id: 'arrow-left',
    name: '左箭头',
    category: 'arrows',
    tags: ['箭头', '向左', '方向'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
  },
  {
    id: 'arrow-right',
    name: '右箭头',
    category: 'arrows',
    tags: ['箭头', '向右', '方向'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
  },

  // 社交媒体图标
  {
    id: 'github',
    name: 'GitHub',
    category: 'social',
    tags: ['代码', '仓库', '开发'],
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    category: 'social',
    tags: ['社交', '微博', '新闻'],
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>'
  },

  // 文件文档图标
  {
    id: 'file',
    name: '文件',
    category: 'files',
    tags: ['文档', '文本', '文件'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M13 2v7h7"/></svg>'
  },
  {
    id: 'folder',
    name: '文件夹',
    category: 'files',
    tags: ['目录', '存储', '文件夹'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>'
  },

  // 设备图标
  {
    id: 'smartphone',
    name: '手机',
    category: 'devices',
    tags: ['移动', '电话', '设备'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><path d="M12 18h.01"/></svg>'
  },
  {
    id: 'laptop',
    name: '笔记本电脑',
    category: 'devices',
    tags: ['电脑', '工作', '设备'],
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 19h18M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"/></svg>'
  }
]

// 计算每个分类的数量
iconCategories.forEach(category => {
  if (category.id === 'all') {
    category.count = iconsData.length
  } else {
    category.count = iconsData.filter(icon => icon.category === category.id).length
  }
})