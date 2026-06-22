<template>
	<div class="topbar">
		<span class="topbar__title">{{ title }}</span>
	</div>
</template>

<script setup>
	defineProps({
		title: {
			type: String,
			required: true
		}
	})
</script>

<style scoped>
	.topbar {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		z-index: 50;
		padding: max(16px, env(safe-area-inset-top)) 20px 16px;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0.6), transparent);
	}

	.topbar__title {
		color: #fff;
		font-size: clamp(14px, 4vw, 18px);
		font-weight: 600;
	}
</style>