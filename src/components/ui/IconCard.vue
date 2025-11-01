<template>
  <div class="icon-card" @click="handleClick">
    <div class="icon-preview" v-html="icon.svg"></div>
    <div class="icon-info">
      <h3>{{ icon.name }}</h3>
      <p class="icon-category">{{ getCategoryName(icon.category) }}</p>
      <div class="icon-tags">
        <span v-for="tag in icon.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
      <div class="icon-actions">
        <button class="btn btn-sm" @click.stop="previewIcon">预览</button>
        <button class="btn btn-sm btn-primary" @click.stop="downloadIcon">
          下载 SVG
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { iconCategories } from '@/data/icons.js'

export default {
  name: 'IconCard',
  props: {
    icon: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('icon-click', this.icon)
    },
    previewIcon() {
      this.$emit('preview', this.icon)
    },
    downloadIcon() {
      this.$emit('download', this.icon)
    },
    getCategoryName(categoryId) {
      const category = iconCategories.find(cat => cat.id === categoryId)
      return category ? category.name : categoryId
    }
  }
}
</script>

<style scoped>
.icon-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1px solid #f1f3f4;
}

.icon-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.icon-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;
  margin-bottom: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
}

.icon-preview svg {
  width: 40px;
  height: 40px;
  color: #42b883;
}

.icon-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
}

.icon-category {
  color: #6c757d;
  font-size: 0.875rem;
  margin: 0 0 0.75rem 0;
}

.icon-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-bottom: 1rem;
}

.tag {
  background: #e9ecef;
  color: #495057;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
}

.icon-actions {
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.3s ease;
  flex: 1;
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.btn-primary {
  background: #42b883;
  color: white;
}

.btn-primary:hover {
  background: #369870;
}
</style>