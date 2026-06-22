<template>
	<div class="panorama-app">
		<div id="pano-viewer" class="viewer"></div>

		<!-- <LoadingOverlay :visible="!ready" /> -->

		<TopBar title="票务系统720度全景" />

		<div v-if="error" class="error-tip">全景加载失败，请刷新重试</div>

		<HotspotPopup :hotspot="hotspot" @close="hotspot = null" />

		<SceneBar :scenes="SCENES" :currentScene="currentScene" @switch="switchScene" />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import '@photo-sphere-viewer/core/index.css'
import '@photo-sphere-viewer/markers-plugin/index.css'
import { Viewer } from '@photo-sphere-viewer/core'
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin'
import { AutorotatePlugin } from '@photo-sphere-viewer/autorotate-plugin'
import { EquirectangularTilesAdapter } from '@photo-sphere-viewer/equirectangular-tiles-adapter'
import { SCENES, hotspotMap, MARKER_IMAGE } from '../components/panoramaViewer/scenes.js'
import TopBar from '../components/panoramaViewer/TopBar.vue'
// import LoadingOverlay from '../components/panoramaViewer/LoadingOverlay.vue'
import HotspotPopup from '../components/panoramaViewer/HotspotPopup.vue'
import SceneBar from '../components/panoramaViewer/SceneBar.vue'

const ready = ref(false)
const hotspot = ref(null)
const error = ref(false)
const currentScene = ref(SCENES[0].id)

let viewer = null

function loadMarkers(sceneId) {
	const markersPlugin = viewer?.getPlugin('markers')
	if (!markersPlugin) return

	markersPlugin.clearMarkers(false)

	const scene = SCENES.find(s => s.id === sceneId)
	if (!scene) return

	markersPlugin.setMarkers(scene.markers.map(m => ({
		id: m.id,
		position: { yaw: m.yaw, pitch: m.pitch },
		tooltip: m.tooltip,
		image: m.image || MARKER_IMAGE,
		size: m.image ? { width: 120, height: 60 } : { width: 32, height: 42 },
		anchor: 'bottom center',
		data: { type: m.type, hotspotId: m.id, targetScene: m.targetScene }
	})), true)

	scene.markers.forEach(m => markersPlugin.showMarkerTooltip(m.id))
}

function switchScene(sceneId) {
	currentScene.value = sceneId
	hotspot.value = null
	const scene = SCENES.find(s => s.id === sceneId)
	if (!viewer || !scene) return

	viewer.setPanorama(buildPanoramaConfig(scene))
	loadMarkers(sceneId)
}

function buildPanoramaConfig(scene) {
	return {
		width: scene.tiles.width,
		levels: scene.tiles.levels,
		tileUrl: scene.tiles.tileUrl,
		baseUrl: scene.tiles.baseUrl || scene.tiles.tileUrl(0, 0, 0)
	}
}

onMounted(async () => {
	await nextTick()
	const container = document.getElementById('pano-viewer')
	if (!container) return

	const scene0 = SCENES[0]

	viewer = new Viewer({
		container,
		adapter: EquirectangularTilesAdapter,
		panorama: buildPanoramaConfig(scene0),
		defaultZoomLvl: 0,
		navbar: false,
		plugins: [
			[AutorotatePlugin, {
				autostartDelay: 1000,
				autostartOnIdle: true,
				autorotateSpeed: '0.3rpm'
			}],
			[MarkersPlugin, {
				clickEventOnMarker: true
			}]
		],
		loadingTxt: false
	})

	viewer.addEventListener('load-error', () => {
		error.value = true
	})

	viewer.addEventListener('ready', () => {
		ready.value = true

		const markersPlugin = viewer.getPlugin('markers')
		if (markersPlugin) {
			markersPlugin.addEventListener('select-marker', (e) => {
				const data = e.marker?.data || {}
				if (data.type === 'nav' && data.targetScene) {
					switchScene(data.targetScene)
					return
				}

				const id = data.hotspotId || e.marker?.id
				if (!id || !hotspotMap[id]) return

				const domEl = e.marker?.domElement
				if (domEl) {
					const rect = domEl.getBoundingClientRect()
					const x = rect.left + rect.width / 2
					const y = rect.bottom + window.scrollY
					hotspot.value = { ...hotspotMap[id], x, y }
				} else {
					hotspot.value = hotspotMap[id]
				}
			})
		}

		loadMarkers(SCENES[0].id)
	})
})

onUnmounted(() => {
	viewer?.destroy()
})
</script>

<style>
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

.panorama-app {
	width: 100vw;
	height: 100vh;
	height: 100dvh;
	position: relative;
	overflow: hidden;
	background: #000;
	touch-action: none;
}

.viewer {
	width: 100%;
	height: 100%;
}

.viewer .psv-loader {
	display: none;
}

.viewer .psv-marker[data-tooltip="直行"] img,
.viewer .psv-marker[data-tooltip="左转"] img,
.viewer .psv-marker[data-tooltip="右转"] img {
	width: 80px;
	height: auto;
	transform: rotate(-90deg);
}

.error-tip {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	z-index: 100;
	color: #fff;
	font-size: 16px;
	background: rgba(0, 0, 0, 0.7);
	padding: 12px 24px;
	border-radius: 8px;
}
</style>
