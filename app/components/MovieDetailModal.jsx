'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { 
  fetchMovieDetails, 
  getMoviePosterUrl, 
  getBackdropUrl, 
  formatRating, 
  formatRuntime 
} from '../lib/tmdb'

/**
 * 电影详情模态框组件 - Apple 简约风格
 * @param {Object} props
 * @param {number} props.movieId - 电影ID
 * @param {boolean} props.isOpen - 是否打开
 * @param {Function} props.onClose - 关闭回调
 * @param {string} props.language - 语言
 */
export default function MovieDetailModal({ 
  movieId = null,
  isOpen = false,
  onClose = () => {},
  language = 'en-US'
}) {
  const [movieDetails, setMovieDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isOpen || !movieId) {
      setMovieDetails(null)
      setError(null)
      return
    }

    const abortController = new AbortController()
    let isMounted = true

    async function loadMovieDetails() {
      if (!isMounted) return

      setLoading(true)
      setError(null)

      try {
        const data = await fetchMovieDetails(movieId, language, abortController.signal)

        if (!isMounted) return

        setMovieDetails(data)
      } catch (err) {
        if (err.name === 'AbortError') {
          return
        }

        if (!isMounted) return

        console.error('加载电影详情失败:', err)
        setError(err.message || '无法加载电影详情')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadMovieDetails()

    return () => {
      isMounted = false
      abortController.abort()
    }
  }, [movieId, isOpen, language])

  // ESC 键关闭（在模态框内处理）
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
    }

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  // 根据评分获取等级信息
  const getRatingInfo = (rating) => {
    if (!rating) return null
    if (rating >= 8.0) {
      return { level: 'Excellent', color: 'text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200' }
    } else if (rating >= 7.0) {
      return { level: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' }
    } else if (rating >= 6.0) {
      return { level: 'Average', color: 'text-yellow-600', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' }
    } else if (rating >= 5.0) {
      return { level: 'Below Average', color: 'text-orange-600', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' }
    } else {
      return { level: 'Poor', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' }
    }
  }

  if (!isOpen) return null

  const backdropUrl = movieDetails ? getBackdropUrl(movieDetails.backdrop_path) : null
  const posterUrl = movieDetails ? getMoviePosterUrl(movieDetails.poster_path, 'w500') : null
  const ratingInfo = movieDetails ? getRatingInfo(movieDetails.vote_average) : null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* 模态框 */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-10">
                  <div className="text-center">
                    <motion.div
                      className="w-12 h-12 border-2 border-gray-300 border-t-gray-900 rounded-full mx-auto mb-4"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <p className="text-gray-600 text-sm font-medium">加载中...</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-6 bg-red-50 border-l-4 border-red-400">
                  <p className="text-red-800 font-medium">⚠️ {error}</p>
                </div>
              )}

              {movieDetails && (
                <div className="overflow-y-auto">
                  {/* 顶部背景和关闭按钮 */}
                  <div className="relative h-64 sm:h-80 md:h-96">
                    {backdropUrl ? (
                      <Image
                        src={backdropUrl}
                        alt={movieDetails.title || 'Movie backdrop'}
                        fill
                        className="object-cover"
                        sizes="100vw"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600" />
                    )}
                    
                    {/* 渐变遮罩 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent" />
                    
                    {/* 关闭按钮 */}
                    <button
                      onClick={onClose}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                      aria-label="Close"
                    >
                      <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* 主要内容区域 */}
                  <div className="relative px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* 左侧：海报 */}
                      <div className="flex-shrink-0 lg:w-64">
                        {posterUrl ? (
                          <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg">
                            <Image
                              src={posterUrl}
                              alt={movieDetails.title || 'Movie poster'}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 256px"
                            />
                          </div>
                        ) : (
                          <div className="aspect-[2/3] bg-gray-200 rounded-xl flex items-center justify-center">
                            <span className="text-gray-400 text-4xl">🎬</span>
                          </div>
                        )}
                      </div>

                      {/* 右侧：详情信息 */}
                      <div className="flex-1 min-w-0">
                        {/* 标题和基本信息 */}
                        <div className="mb-6">
                          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                            {movieDetails.title || movieDetails.original_title}
                          </h2>
                          
                          {movieDetails.original_title && movieDetails.original_title !== movieDetails.title && (
                            <p className="text-lg text-gray-600 mb-4">
                              {movieDetails.original_title}
                            </p>
                          )}

                          {movieDetails.tagline && (
                            <p className="text-lg text-gray-500 italic mb-4">
                              "{movieDetails.tagline}"
                            </p>
                          )}

                          {/* 评分和基本信息 */}
                          <div className="flex flex-wrap items-center gap-4 mb-4">
                            {movieDetails.vote_average > 0 && (
                              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${ratingInfo?.bgColor} ${ratingInfo?.borderColor} ${ratingInfo?.borderColor}`}>
                                <span className={`text-lg ${ratingInfo?.starColor || 'text-yellow-500'}`}>★</span>
                                <span className={`font-semibold ${ratingInfo?.color || 'text-gray-900'}`}>
                                  {formatRating(movieDetails.vote_average)}
                                </span>
                                <span className={`text-sm ${ratingInfo?.color || 'text-gray-600'}`}>
                                  ({movieDetails.vote_count?.toLocaleString() || 0} votes)
                                </span>
                              </div>
                            )}

                            {movieDetails.release_date && (
                              <div className="flex items-center gap-2 text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{new Date(movieDetails.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                              </div>
                            )}

                            {movieDetails.runtime && (
                              <div className="flex items-center gap-2 text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{formatRuntime(movieDetails.runtime)}</span>
                              </div>
                            )}

                            {movieDetails.status && (
                              <div className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                                movieDetails.status === 'Released' ? 'bg-green-100 text-green-800' :
                                movieDetails.status === 'In Production' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {movieDetails.status}
                              </div>
                            )}
                          </div>

                          {/* 类型 */}
                          {movieDetails.genres && movieDetails.genres.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {movieDetails.genres.map((genre) => (
                                <span
                                  key={genre.id}
                                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                                >
                                  {genre.name}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* 简介 */}
                        {movieDetails.overview && (
                          <div className="mb-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Overview</h3>
                            <p className="text-gray-700 leading-relaxed">{movieDetails.overview}</p>
                          </div>
                        )}

                        {/* 详细信息网格 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          {/* 制片公司 */}
                          {movieDetails.production_companies && movieDetails.production_companies.length > 0 && (
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-3">Production Companies</h3>
                              <div className="space-y-2">
                                {movieDetails.production_companies.slice(0, 5).map((company) => (
                                  <div key={company.id} className="flex items-center gap-2">
                                    {company.logo_path && (
                                      <div className="relative w-8 h-8 flex-shrink-0">
                                        <Image
                                          src={`https://image.tmdb.org/t/p/w92${company.logo_path}`}
                                          alt={company.name}
                                          fill
                                          className="object-contain"
                                          sizes="32px"
                                        />
                                      </div>
                                    )}
                                    <span className="text-gray-700">{company.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 制片国家 */}
                          {movieDetails.production_countries && movieDetails.production_countries.length > 0 && (
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-3">Production Countries</h3>
                              <div className="flex flex-wrap gap-2">
                                {movieDetails.production_countries.map((country, index) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                  >
                                    {country.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 语言 */}
                          {movieDetails.spoken_languages && movieDetails.spoken_languages.length > 0 && (
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-3">Spoken Languages</h3>
                              <div className="flex flex-wrap gap-2">
                                {movieDetails.spoken_languages.map((lang, index) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                  >
                                    {lang.english_name || lang.name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* 预算和收入 */}
                          {(movieDetails.budget > 0 || movieDetails.revenue > 0) && (
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-3">Financials</h3>
                              <div className="space-y-2 text-gray-700">
                                {movieDetails.budget > 0 && (
                                  <div>
                                    <span className="font-medium">Budget: </span>
                                    <span>${movieDetails.budget.toLocaleString()}</span>
                                  </div>
                                )}
                                {movieDetails.revenue > 0 && (
                                  <div>
                                    <span className="font-medium">Revenue: </span>
                                    <span>${movieDetails.revenue.toLocaleString()}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* 演职人员 */}
                        {movieDetails.credits && (
                          <div className="mb-6">
                            {/* 导演 */}
                            {movieDetails.credits.crew && movieDetails.credits.crew.filter(person => person.job === 'Director').length > 0 && (
                              <div className="mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Director</h3>
                                <div className="flex flex-wrap gap-3">
                                  {movieDetails.credits.crew
                                    .filter(person => person.job === 'Director')
                                    .slice(0, 3)
                                    .map((director) => (
                                      <span key={director.id} className="text-gray-700">
                                        {director.name}
                                      </span>
                                    ))}
                                </div>
                              </div>
                            )}

                            {/* 主要演员 */}
                            {movieDetails.credits.cast && movieDetails.credits.cast.length > 0 && (
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Cast</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                  {movieDetails.credits.cast.slice(0, 8).map((actor) => (
                                    <div key={actor.id} className="text-center">
                                      {actor.profile_path ? (
                                        <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                                          <Image
                                            src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                                            alt={actor.name}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                                          />
                                        </div>
                                      ) : (
                                        <div className="aspect-[2/3] bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                                          <span className="text-gray-400">👤</span>
                                        </div>
                                      )}
                                      <p className="text-sm font-medium text-gray-900 truncate">{actor.name}</p>
                                      {actor.character && (
                                        <p className="text-xs text-gray-500 truncate">{actor.character}</p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 推荐电影 */}
                        {movieDetails.recommendations && movieDetails.recommendations.results && movieDetails.recommendations.results.length > 0 && (
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendations</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                              {movieDetails.recommendations.results.slice(0, 4).map((movie) => (
                                <div key={movie.id} className="text-center">
                                  {movie.poster_path ? (
                                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                                      <Image
                                        src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`}
                                        alt={movie.title}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                                      />
                                    </div>
                                  ) : (
                                    <div className="aspect-[2/3] bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                                      <span className="text-gray-400">🎬</span>
                                    </div>
                                  )}
                                  <p className="text-sm font-medium text-gray-900 line-clamp-2">{movie.title}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

