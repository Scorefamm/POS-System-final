<script>
    import ProductsTableItem from "./ProductsTableItem.svelte";
    async function fetchInventory() {
        const fetchInventoryResponse = await fetch(
            import.meta.env.PUBLIC_API_URL + "/inventory",
        );
        const InventoryResponse = await fetchInventoryResponse.json();
        let list = InventoryResponse.map((p, idx) => ({
            ...p,
            originalIndex: idx,
        }));

        return list;
    }
    // let promise = $state(fetchInventory());
    let products = [
        {
            name: "Spider-Man 2",
            sku: "PS5-SPM-002",
            platform: "PlayStation 5",
            category: "Action-adventure",
            price: 3490.0,
            stock: 18,
            image: "images/spiderman-2.jpg",
            description:
                "Be greater. Together. An action-packed adventure for PlayStation 5.",
            trailer: "https://www.youtube.com/watch?v=9fVYKsEmuRo",
        },
        {
            name: "Ghost of Yotei",
            sku: "PS5-GOY-001",
            platform: "PlayStation 5",
            category: "Action-adventure",
            price: 3990.0,
            stock: 4,
            image: "images/ghost-of-yotei.jpg",
            description:
                "A new warrior rises in the rugged northern frontier of Japan.",
            trailer: "https://www.youtube.com/watch?v=7z7kqwuf0a8",
        },
    ];

    let list = products.map((p, idx) => ({ ...p, originalIndex: idx }));
</script>

<!-- Products Table Card -->
<div class="card">
    <div
        style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;"
    >
        <h3>
            All products{" "}
            <span
                id="tableCountBadge"
                class="badge badge-pending"
                style="margin-left: 8px;"
            >
                8
            </span>
        </h3>
        <span style="font-size: 13px; color: var(--text-muted);">
            Manage pricing, availability, and product details.
        </span>
    </div>

    <!-- Search & Filter Bar -->
    <!-- <div style="display: flex; gap: 12px; margin-bottom: 20px;">
        <input
            type="text"
            id="prodSearch"
            onkeyup="renderProducts()"
            class="input-control"
            style="flex: 1;"
            placeholder="Search by product name or SKU.."
        />
        <select
            id="platformFilter"
            onchange="renderProducts()"
            class="input-control"
        >
            <option value="">All platforms</option>
            <option value="PlayStation 5">PlayStation 5</option>
            <option value="Switch 1">Switch 1</option>
            <option value="Switch 2">Switch 2</option>
        </select>
        <select
            id="stockFilter"
            onchange="renderProducts()"
            class="input-control"
        >
            <option value="">All stock levels</option>
            <option value="in">In stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
        </select>
        <select
            id="sortFilter"
            onchange="renderProducts()"
            class="input-control"
        >
            <option value="default">Sort products</option>
            <option value="name">Name (A–Z)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="stock-asc">Stock (Lowest first)</option>
        </select>
    </div> -->

    <table id="productsTable">
        <thead>
            <tr>
                <th>Product</th>
                <th>Platform</th>
                <th>Price</th>
                <th>Stock</th>
                <th>YouTube trailer</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody id="productsTableBody">
            {#if list.length === 0}
                <tr>
                    <td
                        colspan="6"
                        style="text-align: center; color: var(--text-muted);"
                    >
                        No matching products found.
                    </td>
                </tr>
            {:else}
                {#each list as product}
                    <ProductsTableItem {...product} />
                {/each}
            {/if}
        </tbody>
    </table>

    <!-- Footer -->
    <div
        style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; font-size: 13px; color: var(--text-muted);"
    >
        <span id="showingLabel">Showing 1–8 of 8 products</span>
        <div style="display: flex; gap: 6px;">
            <button
                type="button"
                class="btn btn-secondary"
                style="height: 32px; padding: 0 12px;"
            >
                Previous
            </button>
            <button
                type="button"
                class="btn btn-primary"
                style="height: 32px; padding: 0 12px;"
            >
                1
            </button>
            <button
                type="button"
                class="btn btn-secondary"
                style="height: 32px; padding: 0 12px;"
            >
                Next
            </button>
        </div>
    </div>
</div>
