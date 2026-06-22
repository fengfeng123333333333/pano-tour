<template>
	<div v-if="visible" class="loading">
		<div class="loading__spinner"></div>
		<span>{{ text }}</span>
	</div>
</template>

<script setup>
defineProps({
	visible: {
		type: Boolean,
		default: false
	},
	text: {
		type: String,
		default: '全景加载中...'
	}
})
</script>

<style scoped>
.loading {
	position: absolute;
	inset: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 16px;
	background: rgba(0, 0, 0, 0.85);
	z-index: 100;
	color: rgba(255, 255, 255, 0.8);
	font-size: 14px;
}

.loading__spinner {
	width: 36px;
	height: 36px;
	border: 3px solid rgba(255, 255, 255, 0.2);
	border-top-color: #fff;
	border-radius: 50%;
	animation: spin 0.8s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}
</style>
