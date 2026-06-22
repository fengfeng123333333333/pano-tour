import zhiXingImg from '../../assets/直行.png'
import zuoZhuanImg from '../../assets/左转.png'
import youZhuanImg from '../../assets/右转.png'

const NAV_IMAGES = {
	zhiXing: zhiXingImg,
	zuoZhuan: zuoZhuanImg,
	youZhuan: youZhuanImg,
}

const SCENES = [{
		id: 'shangcheng',
		name: '商城',
		thumb: '/tiles/商城/thumb.jpg',
		tiles: sceneTiles('商城'),
		markers: [{
				id: 'nav-zhiXing',
				yaw: -0.85,
				pitch: -0.1,
				tooltip: '直行',
				image: NAV_IMAGES.zhiXing,
				type: 'nav',
				targetScene: 'haian'
			},
			{
				id: 'nav-zuoZhuan',
				yaw: 4.8,
				pitch: -0.5,
				tooltip: '左转',
				image: NAV_IMAGES.zuoZhuan,
				type: 'nav',
				targetScene: 'hu'
			},
			{
				id: 'nav-youZhuan',
				yaw: 1.2,
				pitch: -0.5,
				tooltip: '右转',
				image: NAV_IMAGES.youZhuan,
				type: 'nav',
				targetScene: 'huangliang'
			},
		]
	},
	{
		id: 'shinei',
		name: '室内',
		thumb: '/tiles/室内/thumb.jpg',
		tiles: sceneTiles('室内'),
		markers: []
	},
	{
		id: 'haian',
		name: '海岸',
		thumb: '/tiles/海岸/thumb.jpg',
		tiles: sceneTiles('海岸'),
		markers: []
	},
	{
		id: 'hu',
		name: '湖',
		thumb: '/tiles/湖/thumb.jpg',
		tiles: sceneTiles('湖'),
		markers: []
	},
	{
		id: 'huangliang',
		name: '荒凉',
		thumb: '/tiles/荒凉/thumb.jpg',
		tiles: sceneTiles('荒凉'),
		markers: []
	},
	{
		id: 'huangmo',
		name: '荒漠',
		thumb: '/tiles/荒漠/thumb.jpg',
		tiles: sceneTiles('荒漠'),
		markers: []
	},
	{
		id: 'jiaoshi',
		name: '礁石',
		thumb: '/tiles/礁石/thumb.jpg',
		tiles: sceneTiles('礁石'),
		markers: []
	},
	{
		id: 'jiaoshitan',
		name: '礁石滩',
		thumb: '/tiles/礁石滩/thumb.jpg',
		tiles: sceneTiles('礁石滩'),
		markers: []
	},
	{
		id: 'jiejiao',
		name: '街角',
		thumb: '/tiles/街角/thumb.jpg',
		tiles: sceneTiles('街角'),
		markers: []
	},
	{
		id: 'caoyuan',
		name: '草原',
		thumb: '/tiles/草原/thumb.jpg',
		tiles: sceneTiles('草原'),
		markers: []
	},
]

function sceneTiles(dir) {
	return {
		width: 8192,
		levels: [{
				width: 512,
				cols: 2,
				rows: 1
			},
			{
				width: 2000,
				cols: 4,
				rows: 2
			},
			{
				width: 4000,
				cols: 8,
				rows: 4
			},
			{
				width: 8000,
				cols: 16,
				rows: 8
			},
		],
		tileUrl: (col, row, level) =>
			`/tiles/${dir}/L${level}/${col}_${row}.jpg`,
		baseUrl: `/tiles/${dir}/thumb.jpg`
	}
}

const ALL_MARKERS = SCENES.flatMap(s => s.markers)

const hotspotMap = {}
ALL_MARKERS.filter(m => m.type !== 'nav').forEach((m) => {
	hotspotMap[m.id] = {
		label: m.label,
		description: m.description
	}
})

const MARKER_IMAGE = 'data:image/svg+xml,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42">
      <circle cx="16" cy="14" r="12" fill="#e74c3c" stroke="#fff" stroke-width="3"/>
      <polygon points="16,42 8,28 24,28" fill="#e74c3c"/>
    </svg>`)

export {
	SCENES,
	hotspotMap,
	MARKER_IMAGE
}