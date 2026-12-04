<script>
    let { image, name, sku, platform, price, stock, trailer, originalIndex } =
        $props();
    let label = $state("label");
    let badgeClass = $state("badgeClass");
    let status = $derived.by(() => {
        if (stock <= 0) {
            return { label: "Out of stock", badgeClass: "badge-refunded" };
        }
        if (stock <= 5) {
            return { label: "Low stock", badgeClass: "badge-pending" };
        }
        return { label: "In stock", badgeClass: "badge-paid" };
    });
</script>

<tr>
    <td>
        <div class="prod-cell">
            <img
                class="prod-thumb"
                src={image || ""}
                alt={name}
                onerror={(e) => (e.currentTarget.style.visibility = "hidden")}
            />

            <div>
                <div style="font-weight: 700;">{name}</div>
                <div style="font-size: 12px; color: var(--text-muted);">
                    {sku}
                </div>
            </div>
        </div>
    </td>
    <td>{platform}</td>
    <td>
        Php {Number(price).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}
    </td>
    <td>
        <span class={"badge " + status.badgeClass}>{status.label}</span>
        <div class="stock-sub">{stock} units</div>
    </td>
    <td>
        {#if trailer}
            <a
                href={trailer}
                target="_blank"
                class="tx-link"
                style="font-size: 13px;"
            >
                View trailer
            </a>
        {:else}
            <button
                type="button"
                onclick={"openEditModal(" + originalIndex + ")"}
                class="btn btn-quiet btn-sm"
            >
                + Add trailer
            </button>
        {/if}
    </td>
    <td>
        <div class="action-links">
            <button
                type="button"
                onclick={"openEditModal(" + originalIndex + ")"}
                class="btn btn-quiet btn-sm"
            >
                Edit
            </button>
            <button
                type="button"
                onclick={"openDeleteModal(" + originalIndex + ")"}
                class="delete-link"
            >
                Delete
            </button>
        </div>
    </td>
</tr>
