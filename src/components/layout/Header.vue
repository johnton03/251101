<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <h1>🔧 Vue组件库</h1>
      </div>
      <nav class="nav">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/icons" class="nav-link">图标库</router-link>
        <router-link to="/docs" class="nav-link">文档</router-link>
      </nav>
      <div class="actions">
        <button class="btn btn-primary" @click="downloadAll">下载资源包</button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  methods: {
    downloadAll() {
      alert('下载功能待实现')
    }
  }
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 20px rgba(0,0,0,0.1);
  z-index: 1000;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(66, 184, 131, 0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo h1 {
  color: #42b883;
  font-size: 1.5rem;
  margin: 0;
  font-weight: 700;
}

.nav {
  display: flex;
  gap: 1rem;
}

.nav-link {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  background: #f8f9fa;
  color: #42b883;
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: #42b883;
  color: white;
  box-shadow: 0 4px 15px rgba(66, 184, 131, 0.3);
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.btn-primary {
  background: linear-gradient(135deg, #42b883, #369870);
  color: white;
  box-shadow: 0 4px 15px rgba(66, 184, 131, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(66, 184, 131, 0.4);
}
</style>