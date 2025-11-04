'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { getMoviePosterUrl, formatRating } from '../lib/tmdb'

/**
 * 电影卡片组件 - Apple 简约风格
 * @param {Object} props
 * @param {number} props.id - 电影ID
 * @param {string} props.title - 电影标题
 * @param {string} props.originalTitle - 原始标题
 * @param {string} props.posterPath - 海报路径
 * @param {number} props.rating - 评分
 * @param {string} props.overview - 简介
 * @param {string} props.releaseDate - 上映日期
 * @param {number} props.index - 卡片索引（用于动画延迟）
 * @param {Function} props.onClick - 点击回调
 */
export default function MovieCard({ 
  id = null,
  title = 'Unknown Movie', 
  originalTitle = '',
  posterPath = null,
  rating = 0,
  overview = '暂无简介',
  releaseDate = '',
  index = 0,
  onClick = () => {}
}) {
  const posterUrl = getMoviePosterUrl(posterPath)

  // 根据评分获取等级和颜色
  const getRatingInfo = useMemo(() => {
    if (rating >= 8.0) {
      return {
        level: '优秀',
        levelEn: 'Excellent',
        color: 'text-emerald-600',
        bgColor: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        starColor: 'text-emerald-600',
      }
    } else if (rating >= 7.0) {
      return {
        level: '良好',
        levelEn: 'Good',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        starColor: 'text-blue-600',
      }
    } else if (rating >= 6.0) {
      return {
        level: '一般',
        levelEn: 'Average',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        starColor: 'text-yellow-600',
      }
    } else if (rating >= 5.0) {
      return {
        level: '较差',
        levelEn: 'Below Average',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        starColor: 'text-orange-600',
      }
    } else {
      return {
        level: '差',
        levelEn: 'Poor',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        starColor: 'text-red-600',
      }
    }
  }, [rating])

  // 截断简介文本
  const truncatedOverview = useMemo(() => {
    if (!overview) return '暂无简介'
    const maxLength = 100
    return overview.length > maxLength 
      ? overview.substring(0, maxLength) + '...'
      : overview
  }, [overview])

  // 格式化日期
  const formattedDate = useMemo(() => {
    if (!releaseDate) return ''
    try {
      const date = new Date(releaseDate)
      return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'short', day: 'numeric' })
    } catch {
      return releaseDate
    }
  }, [releaseDate])

  return (
    <motion.div
      className="group relative w-full h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2 }
      }}
      onClick={() => id && onClick(id)}
    >
      {/* 海报图片区域 */}
      <div className="relative w-full aspect-[2/3] bg-gray-100 overflow-hidden">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            priority={index < 4}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <span className="text-gray-400 text-4xl">🎬</span>
          </div>
        )}
        
        {/* 排名标签 */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center">
          <span className="text-white text-sm font-semibold">{index + 1}</span>
        </div>

        {/* 评分标签 - 根据等级显示不同颜色 */}
        <div className={`absolute top-3 right-3 ${getRatingInfo.bgColor} ${getRatingInfo.borderColor} border backdrop-blur-sm rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 flex items-center gap-1 shadow-sm`}>
          <span className={`text-xs sm:text-sm ${getRatingInfo.starColor}`}>★</span>
          <span className={`text-xs sm:text-sm font-semibold ${getRatingInfo.color}`}>
            {formatRating(rating)}
          </span>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        {/* 标题区域 */}
        <div className="mb-3">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 line-clamp-2 leading-tight">
            {title}
          </h3>
          {originalTitle && originalTitle !== title && (
            <p className="text-xs sm:text-sm text-gray-500 line-clamp-1">
              {originalTitle}
            </p>
          )}
        </div>

        {/* 简介 */}
        <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 flex-1 mb-3 leading-relaxed">
          {truncatedOverview}
        </p>

        {/* 底部信息 */}
        <div className="pt-3 border-t border-gray-100">
          {formattedDate && (
            <p className="text-xs text-gray-400">
              {formattedDate}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}