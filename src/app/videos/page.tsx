'use client'

export default function VideosPage() {
  const videos = [
    {
      id: 1,
      title: 'Sora 赛车场景',
      account: '@ai_video_lab',
      likes: 24000,
      views: 890000,
      thumbnail: '🏎️',
    },
    {
      id: 2,
      title: 'Midjourney 赛博武士',
      account: '@mj_prompts',
      likes: 18000,
      views: 450000,
      thumbnail: '⚔️',
    },
    {
      id: 3,
      title: 'Runway 魔法森林',
      account: '@runway_magic',
      likes: 32000,
      views: 1200000,
      thumbnail: '🌲',
    },
    {
      id: 4,
      title: 'Kling 柴犬宇航员',
      account: '@kling_ai_cn',
      likes: 56000,
      views: 2300000,
      thumbnail: '🐕',
    },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-2">视频素材</h1>
        <p className="text-slate-400">共 89 个视频</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-red-500 transition-all group cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
              {video.thumbnail}
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
              <div className="text-xs text-slate-400 mb-3">
                <span className="inline-block w-3 h-3 bg-gradient-to-br from-red-500 to-cyan-500 rounded mr-1.5"></span>
                {video.account}
              </div>

              <div className="flex gap-3 text-xs text-slate-500">
                <span>♥ {(video.likes / 1000).toFixed(1)}k</span>
                <span>▷ {(video.views / 1000).toFixed(1)}k</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
