<template>
  <div class="icons-page">
    <div class="container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1>图标库</h1>
        <p>发现精美的SVG图标，点击即可预览和下载</p>
      </div>

      <!-- 搜索和筛选 -->
      <div class="filters-section">
        <div class="search-box">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="搜索图标名称或标签..."
            class="search-input"
          >
        </div>
        
        <div class="category-filters">
          <button
            v-for="category in categories"
            :key="category.id"
            :class="['category-btn', { active: selectedCategory === category.id }]"
            @click="selectCategory(category.id)"
          >
            {{ category.name }} ({{ category.count }})
          </button>
        </div>
      </div>

      <!-- 图标网格 -->
      <div class="icons-grid">
        <IconCard
          v-for="icon in filteredIcons"
          :key="icon.id"
          :icon="icon"
          @preview="handlePreview"
          @download="handleDownload"
        />
      </div>

      <!-- 空状态 -->
      <div v-if="filteredIcons.length === 0" class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>未找到匹配的图标</h3>
        <p>尝试调整搜索关键词或选择其他分类</p>
      </div>
    </div>
  </div>
</template>

<script>
import { iconCategories, iconsData } from '@/data/icons.js'
import IconCard from '@/components/ui/IconCard.vue'

export default {
  name: 'Icons',
  components: {
    IconCard
  },
  data() {
    return {
      categories: iconCategories,
      icons: iconsData,
      searchQuery: '',
      selectedCategory: 'all'
    }
  },
  computed: {
    filteredIcons() {
      let filtered = this.icons

      // 按分类筛选
      if (this.selectedCategory !== 'all') {
        filtered = filtered.filter(icon => icon.category === this.selectedCategory)
      }

      // 按搜索词筛选
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(icon => 
          icon.name.toLowerCase().includes(query) ||
          icon.tags.some(tag => tag.toLowerCase().includes(query))
        )
      }

      return filtered
    }
  },
  methods: {
    selectCategory(categoryId) {
      this.selectedCategory = categoryId
    },
    handlePreview(icon) {
      alert(`预览图标: ${icon.name}`)
      // 后续可以添加模态框预览
    },
    handleDownload(icon) {
      // 创建下载链接
      const blob = new Blob([icon.svg], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${icon.id}.svg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      alert(`已下载: ${icon.name}.svg`)
    }
  }
}
</script>

<style scoped>
.icons-page {
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #6c757d;
  font-size: 1.1rem;
}

.filters-section {
  margin-bottom: 2rem;
}

.search-box {
  margin-bottom: 1.5rem;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.category-btn {
  padding: 0.5rem 1rem;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.category-btn:hover {
  border-color: #42b883;
  color: #42b883;
}

.category-btn.active {
  background: #42b883;
  border-color: #42b883;
  color: white;
}

.icons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #6c757d;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .icons-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
  
  .category-filters {
    justify-content: center;
  }
}
</style>