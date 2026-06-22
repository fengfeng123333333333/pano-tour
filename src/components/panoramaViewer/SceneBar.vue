<template>
	<div class="scene-bar">
		<div v-for="s in scenes" :key="s.id" class="scene-bar__item"
			:class="{ 'scene-bar__item--active': currentScene === s.id }" @click="$emit('switch', s.id)">
			<img :src="s.thumb" alt="" class="bar_img">
			<div class="bar_title">
				{{ s.name }}
			</div>
		</div>
	</div>
</template>

<script setup>
	defineProps({
		scenes: {
			type: Array,
			required: true
		},
		currentScene: {
			type: String,
			required: true
		}
	})

	defineEmits(['switch'])
</script>

<style scoped>
	.scene-bar {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 50;
		display: flex;
		gap: 10px;
		padding: 12px 16px;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		background: rgba(0, 0, 0, 0.3);
	}

	.scene-bar__item {
		height: 100px;
		width: 100px;
		flex-shrink: 0;
		cursor: pointer;
		user-select: none;
		transition: all 0.2s;
		position: relative;
		border: 5px solid #fff;
		border-radius: 8px;
	}

	.bar_img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.bar_title {
		position: absolute;
		width: 100%;
		background: rgba(255, 255, 255, 0.35);
		font-size: 18px;
		color: #fff;
		text-align: center;
		padding: 5px 10px;
		bottom: 0;
		left: 0;
	}

	.scene-bar__item--active {
		border: 5px solid red;
	}

	.scene-bar__item:hover {
		background: rgba(255, 255, 255, 0.25);
	}
</style>