'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import MovieCard from '../components/MovieCard'
import MovieDetailModal from '../components/MovieDetailModal'
import { fetchPopularMovies } from '../lib/tmdb'

// 常用语言列表
const LANGUAGES = [
  { code: 'en-US', name: 'English' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'ja-JP', name: '日本語' },
  { code: 'ko-KR', name: '한국어' },
  { code: 'fr-FR', name: 'Français' },
  { code: 'es-ES', name: 'Español' },
  { code: 'de-DE', name: 'Deutsch' },
]

// 每页展示数量选项
const ITEMS_PER_PAGE_OPTIONS = [2, 4, 6, 8, 12]

export default function MoviesPage() {
  const [moviesData, setMoviesData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [language, setLanguage] = useState('en-US')
  const [itemsPerPage, setItemsPerPage] = useState(4)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedMovieId, setSelectedMovieId] = useState(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  useEffect(() => {
    // 创建 AbortController 用于取消请求
    const abortController = new AbortController()
    let isMounted = true

    async function loadMoviesData() {
      if (!isMounted) return
      
      setLoading(true)
      setError(null)
      
      try {
        const data = await fetchPopularMovies(page, language, '', abortController.signal)
        
        // 检查组件是否仍然挂载
        if (!isMounted) return
        
        if (data.results && data.results.length > 0) {
          // 根据每页展示数量截取电影
          const movies = data.results.slice(0, itemsPerPage).map((movie, index) => ({
            id: movie.id,
            title: movie.title || '未知电影',
            originalTitle: movie.original_title || movie.title || '',
            posterPath: movie.poster_path,
            rating: movie.vote_average || 0,
            overview: movie.overview || '暂无简介',
            releaseDate: movie.release_date || '',
          }))
          
          setMoviesData(movies)
          
          // 保存总页数
          if (data.total_pages) {
            setTotalPages(data.total_pages)
          }
        } else {
          throw new Error('未获取到电影数据')
        }
      } catch (err) {
        // 如果是取消请求，不记录错误
        if (err.name === 'AbortError') {
          return
        }
        
        if (!isMounted) return
        
        console.error('加载电影数据失败:', err)
        setError(err.message || '无法加载电影数据，请检查 API Key 是否设置')
        
        // 使用默认示例数据
        const defaultMovies = [
          {
            id: 1,
            title: '示例电影 1',
            originalTitle: 'Example Movie 1',
            posterPath: null,
            rating: 8.5,
            overview: '这是一部示例电影的简介...',
            releaseDate: '2024-01-01',
          },
          {
            id: 2,
            title: '示例电影 2',
            originalTitle: 'Example Movie 2',
            posterPath: null,
            rating: 7.8,
            overview: '这是另一部示例电影的简介...',
            releaseDate: '2024-02-01',
          },
          {
            id: 3,
            title: '示例电影 3',
            originalTitle: 'Example Movie 3',
            posterPath: null,
            rating: 9.2,
            overview: '这是一部高分示例电影的简介...',
            releaseDate: '2024-03-01',
          },
          {
            id: 4,
            title: '示例电影 4',
            originalTitle: 'Example Movie 4',
            posterPath: null,
            rating: 6.5,
            overview: '这是一部中等评分的示例电影简介...',
            releaseDate: '2024-04-01',
          },
        ]
        setMoviesData(defaultMovies)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadMoviesData()

    // 清理函数：组件卸载时取消请求并标记为未挂载
    return () => {
      isMounted = false
      abortController.abort()
    }
  }, [page, language, itemsPerPage])

  // 处理页码变化
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages && !loading) {
      setPage(newPage)
    }
  }

  // 处理语言变化
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage)
    setPage(1) // 切换语言时重置到第一页
  }

  // 处理每页展示数量变化
  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage)
    setPage(1) // 切换每页数量时重置到第一页
  }

  // 处理电影卡片点击
  const handleMovieCardClick = (movieId) => {
    setSelectedMovieId(movieId)
    setIsDetailModalOpen(true)
  }

  // 关闭详情模态框
  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false)
    setSelectedMovieId(null)
  }

  // 防止背景滚动
  useEffect(() => {
    if (isDetailModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isDetailModalOpen])

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="w-12 h-12 border-2 border-gray-300 border-t-gray-900 rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <p className="text-gray-600 text-sm font-medium">加载中...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="h-screen overflow-hidden bg-gray-50 flex flex-col relative">
      {/* 页面标题 - Apple 简约风格 */}
      <motion.div
        className="text-center pt-6 sm:pt-8 pb-4 sm:pb-6 px-4 flex-shrink-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mb-2">
          Popular Movies
        </h1>
      </motion.div>

      {/* 错误提示 */}
      {error && (
        <motion.div
          className="mx-4 sm:mx-6 lg:mx-8 mb-4 flex-shrink-0"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 max-w-7xl mx-auto">
            <p className="font-medium text-xs sm:text-sm text-yellow-800">⚠️ {error}</p>
            <p className="text-xs mt-1 text-yellow-600">提示：请设置环境变量 NEXT_PUBLIC_TMDB_BEARER_TOKEN</p>
          </div>
        </motion.div>
      )}

      {/* 电影卡片容器 - 响应式流式布局 */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-28">
        <div className="max-w-7xl mx-auto py-4 sm:py-6">
          <div className={`grid gap-4 sm:gap-5 lg:gap-6 auto-rows-fr ${
            itemsPerPage === 2 ? 'grid-cols-1 sm:grid-cols-2' :
            itemsPerPage === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' :
            itemsPerPage === 6 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' :
            itemsPerPage === 8 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' :
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}>
            {moviesData.map((movie, index) => (
              <div
                key={movie.id || index}
                className="min-h-[400px] sm:min-h-[450px]"
              >
                <MovieCard
                  id={movie.id}
                  title={movie.title}
                  originalTitle={movie.originalTitle}
                  posterPath={movie.posterPath}
                  rating={movie.rating}
                  overview={movie.overview}
                  releaseDate={movie.releaseDate}
                  index={index}
                  onClick={handleMovieCardClick}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 参数控制区域 - 固定悬浮在底部 */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            {/* 语言选择器 */}
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="text-xs sm:text-sm text-gray-700 font-medium whitespace-nowrap">Language</label>
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:bg-white"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 每页展示数量 */}
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="text-xs sm:text-sm text-gray-700 font-medium whitespace-nowrap">Items per Page</label>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:bg-white"
              >
                {ITEMS_PER_PAGE_OPTIONS.map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            {/* 分页控制 */}
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="text-xs sm:text-sm text-gray-700 font-medium whitespace-nowrap">Page</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page <= 1 || loading}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium shadow-sm hover:shadow disabled:shadow-none"
                >
                  ← Prev
                </button>
                <div className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-lg text-gray-900 min-w-[80px] sm:min-w-[90px] text-center font-medium">
                  {page} / {totalPages.toLocaleString()}
                </div>
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page >= totalPages || loading}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium shadow-sm hover:shadow disabled:shadow-none"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 电影详情模态框 */}
      <MovieDetailModal
        movieId={selectedMovieId}
        isOpen={isDetailModalOpen}
        onClose={handleCloseDetailModal}
        language={language}
      />
    </div>
  )
}
