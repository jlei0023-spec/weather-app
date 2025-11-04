// TMDB API 服务函数
// 注意：请设置环境变量 NEXT_PUBLIC_TMDB_BEARER_TOKEN
// 获取 Bearer Token: https://developer.themoviedb.org/docs
const TMDB_BEARER_TOKEN = process.env.NEXT_PUBLIC_TMDB_BEARER_TOKEN || '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

/**
 * 获取热门电影列表
 * @param {number} page - 页码（默认1）
 * @param {string} language - 语言（默认en-US）
 * @param {string} region - 地区代码（可选，ISO-3166-1）
 * @param {AbortSignal} signal - 可选的取消信号，用于取消请求
 * @returns {Promise<Object>} 电影数据
 */
export async function fetchPopularMovies(page = 1, language = 'en-US', region = '', signal = null) {
  if (!TMDB_BEARER_TOKEN) {
    throw new Error('TMDB Bearer Token 未设置，请设置环境变量 NEXT_PUBLIC_TMDB_BEARER_TOKEN');
  }

  try {
    let url = `${TMDB_BASE_URL}/movie/popular?language=${language}&page=${page}`;
    
    // 如果提供了地区代码，添加到查询参数
    if (region) {
      url += `&region=${region}`;
    }
    
    const fetchOptions = {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'Authorization': `Bearer ${TMDB_BEARER_TOKEN}`,
      },
    };

    // 如果提供了 AbortSignal，添加到请求选项
    if (signal) {
      fetchOptions.signal = signal;
    }

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    // 如果是取消请求的错误，不记录错误日志
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error('获取电影数据失败:', error);
    throw error;
  }
}

/**
 * 获取电影海报图片URL
 * @param {string} posterPath - 海报路径
 * @param {string} size - 图片尺寸（默认w500）
 * @returns {string} 完整的图片URL
 */
export function getMoviePosterUrl(posterPath, size = 'w500') {
  if (!posterPath) {
    return null;
  }
  return `${TMDB_IMAGE_BASE_URL.replace('/w500', `/${size}`)}${posterPath}`;
}

/**
 * 获取电影详情
 * @param {number} movieId - 电影ID
 * @param {string} language - 语言（默认en-US）
 * @param {AbortSignal} signal - 可选的取消信号，用于取消请求
 * @returns {Promise<Object>} 电影详情数据
 */
export async function fetchMovieDetails(movieId, language = 'en-US', signal = null) {
  if (!TMDB_BEARER_TOKEN) {
    throw new Error('TMDB Bearer Token 未设置，请设置环境变量 NEXT_PUBLIC_TMDB_BEARER_TOKEN');
  }

  if (!movieId) {
    throw new Error('电影ID不能为空');
  }

  try {
    const url = `${TMDB_BASE_URL}/movie/${movieId}?language=${language}&append_to_response=credits,videos,recommendations`;
    
    const fetchOptions = {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'Authorization': `Bearer ${TMDB_BEARER_TOKEN}`,
      },
    };

    // 如果提供了 AbortSignal，添加到请求选项
    if (signal) {
      fetchOptions.signal = signal;
    }

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    // 如果是取消请求的错误，不记录错误日志
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error('获取电影详情失败:', error);
    throw error;
  }
}

/**
 * 获取背景图片URL
 * @param {string} backdropPath - 背景图片路径
 * @param {string} size - 图片尺寸（默认original）
 * @returns {string} 完整的图片URL
 */
export function getBackdropUrl(backdropPath, size = 'original') {
  if (!backdropPath) {
    return null;
  }
  return `https://image.tmdb.org/t/p/${size}${backdropPath}`;
}

/**
 * 格式化评分显示
 * @param {number} voteAverage - 评分
 * @returns {string} 格式化的评分
 */
export function formatRating(voteAverage) {
  return voteAverage ? voteAverage.toFixed(1) : 'N/A';
}

/**
 * 格式化时长（分钟转换为小时和分钟）
 * @param {number} minutes - 时长（分钟）
 * @returns {string} 格式化的时长
 */
export function formatRuntime(minutes) {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
}
