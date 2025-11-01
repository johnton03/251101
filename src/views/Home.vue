<template>
  <div class="home">
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">打造精美的Vue组件库</h1>
          <p class="hero-description">
            收集了各种实用的UI组件和图标，助力你的下一个Vue项目
          </p>
          <div class="hero-actions">
            <router-link to="/icons" class="btn btn-primary btn-large">
              探索图标
            </router-link>
            <router-link to="/docs" class="btn btn-outline btn-large">
              查看文档
            </router-link>
          </div>
        </div>
        <div class="hero-visual">
          <div class="visual-card">
            <div class="icon-grid-preview">
              <div class="icon-preview" v-for="i in 9" :key="i">
                <div class="icon-placeholder"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <h2 class="section-title">为什么选择我们的组件库</h2>
        <div class="features-grid">
          <div class="feature-card" v-for="feature in features" :key="feature.title">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      features: [
        {
          icon: '🎨',
          title: '精美设计',
          description: '每个组件都经过精心设计，提供优秀的用户体验'
        },
        {
          icon: '⚡',
          title: '高性能',
          description: '优化的代码结构，确保组件的快速渲染和响应'
        },
        {
          icon: '🔧',
          title: '易于使用',
          description: '详细的文档和示例，快速上手使用'
        },
        {
          icon: '📱',
          title: '响应式',
          description: '完美适配各种屏幕尺寸和设备'
        },
        {
          icon: '🎯',
          title: 'TypeScript',
          description: '完整的TypeScript支持，更好的开发体验'
        },
        {
          icon: '🔄',
          title: '持续更新',
          description: '定期更新和维护，跟进最新技术趋势'
        }
      ]
    }
  }
}
</script>

<style scoped>
.home {
  padding-bottom: 4rem;
}

.hero {
  padding: 4rem 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-content {
  text-align: center;
  margin-bottom: 4rem;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #42b883, #2c3e50);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.25rem;
  color: #6c757d;
  margin-bottom: 2.5rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-large {
  padding: 1rem 2rem;
  font-size: 1.1rem;
}

.btn-outline {
  background: transparent;
  border: 2px solid #42b883;
  color: #42b883;
}

.btn-outline:hover {
  background: #42b883;
  color: white;
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.visual-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  max-width: 500px;
  width: 100%;
}

.icon-grid-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.icon-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.icon-preview:hover {
  background: #42b883;
  transform: scale(1.1);
}

.icon-placeholder {
  width: 30px;
  height: 30px;
  background: #6c757d;
  border-radius: 6px;
}

.features {
  padding: 6rem 0;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #2c3e50;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  border: 1px solid #f1f3f4;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.feature-card h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.feature-card p {
  color: #6c757d;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-large {
    width: 100%;
    max-width: 300px;
  }
}
</style>