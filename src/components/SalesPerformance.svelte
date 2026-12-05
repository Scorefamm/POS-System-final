<script lang="ts">
    import { onMount } from "svelte";
    import Chart from "chart.js/auto";
    let chartCanvas: HTMLCanvasElement;

    onMount(() => {
        const chart = new Chart(chartCanvas, {
            type: "line",
            data: {
                labels: [
                    "Sun 15",
                    "Mon 16",
                    "Tue 17",
                    "Wed 18",
                    "Thu 19",
                    "Fri 20",
                    "Today",
                ],
                datasets: [
                    {
                        label: "Sales (Php)",
                        data: [1400, 1650, 1580, 1980, 1750, 2200, 1850],
                        borderColor: "#7254C9",
                        backgroundColor: "rgba(114, 84, 201, 0.12)",
                        borderWidth: 3,
                        pointBackgroundColor: "#7254C9",
                        pointRadius: 4,
                        fill: true,
                        tension: 0.2,
                    },
                ],
            },
            options: {
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: "#EAE8E3" } },
                    x: { grid: { display: false } },
                },
            },
        });

        return () => chart.destroy();
    });
</script>

<div class="card">
    <div style="margin-bottom: 16px;">
        <h3 style="font-size: 16px;">Sales performance</h3>
        <div style="font-size: 24px; font-weight: 700; margin-top: 4px;">
            Php 14,260{" "}
            <span
                style="font-size: 12px; color: var(--success-green); font-weight: 500;"
            >
                ↑ 9.6% from previous 7 days
            </span>
        </div>
    </div>
    <canvas bind:this={chartCanvas} id="salesChart" height="100"></canvas>
</div>
