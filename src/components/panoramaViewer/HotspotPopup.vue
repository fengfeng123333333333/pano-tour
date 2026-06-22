<template>
	<div v-if="hotspot" class="hotspot-popup" @click="$emit('close')">
		<div class="hotspot-card" :style="{ top: hotspot.y + 'px', left: hotspot.x + 'px' }" @click.stop>
			<div class="hotspot-card__arrow"></div>
			<div class="hotspot-card__title">{{ hotspot.label }}</div>
			<div class="hotspot-card__desc">{{ hotspot.description }}</div>
		</div>
	</div>
</template>

<script setup>
defineProps({
	hotspot: {
		type: Object,
		default: null
	}
})

defineEmits(['close'])
</script>

<style scoped>
.hotspot-popup {
	position: fixed;
	inset: 0;
	z-index: 60;
	background: rgba(0, 0, 0, 0.2);
}

.hotspot-card {
	position: absolute;
	transform: translate(-50%, 12px);
	width: min(86vw, 260px);
	background: #fff;
	border-radius: 10px;
	padding: 12px 16px;
	box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}

.hotspot-card__arrow {
	position: absolute;
	top: -8px;
	left: 50%;
	transform: translateX(-50%);
	width: 0;
	height: 0;
	border-left: 8px solid transparent;
	border-right: 8px solid transparent;
	border-bottom: 8px solid #fff;
}

.hotspot-card__title {
	font-size: 16px;
	font-weight: 600;
	color: #333;
	margin-bottom: 8px;
}

.hotspot-card__desc {
	font-size: 13px;
	color: #666;
	line-height: 1.5;
}
</style>
