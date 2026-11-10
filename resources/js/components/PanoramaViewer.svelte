<script>
    import { onMount } from "svelte";
    import pannellum from "pannellum";
    import "pannellum/build/pannellum.css";

    let { images = [] } = $props();

    let viewerElement;
    let viewerInstance = null;

    let selectedScene = $state(0);
    let loadError = $state(false);

    let validImages = $derived(
        images.filter((image) => image?.url)
    );

    function selectScene(index) {
        if (!viewerInstance || index === selectedScene) return;

        try {
            viewerInstance.loadScene(`scene-${index}`);
            selectedScene = index;
            loadError = false;
        } catch (error) {
            console.error("Unable to change panorama scene:", error);
        }
    }

    onMount(() => {
        if (!validImages.length || !viewerElement) return;

        try {
            if (!pannellum?.viewer) {
                throw new Error("Pannellum viewer is unavailable.");
            }

            const scenes = Object.fromEntries(
                validImages.map((image, index) => [
                    `scene-${index}`,
                    {
                        type: "equirectangular",
                        panorama: image.url,
                        title:
                            image.caption ||
                            image.alt_text ||
                            `Panorama ${index + 1}`,
                    },
                ])
            );

            viewerInstance = pannellum.viewer(viewerElement, {
                default: {
                    firstScene: "scene-0",
                    sceneFadeDuration: 800,
                    autoLoad: true,
                },
                scenes,
            });
        } catch (error) {
            console.error("Pannellum initialization error:", error);
            loadError = true;
        }

        return () => {
            viewerInstance?.destroy();
            viewerInstance = null;
        };
    });
</script>

<div class="space-y-4">
    {#if validImages.length > 0}
        <!-- 360° Viewer -->
        <div
            class="overflow-hidden rounded-xl bg-gray-900 shadow h-[320px] sm:h-[420px] lg:h-[480px]"
        >
            <div
                bind:this={viewerElement}
                class="w-full h-full"
            ></div>
        </div>

        {#if loadError}
            <p class="text-sm text-red-600">
                Unable to load the 360° viewer. Please check the panorama image.
            </p>
        {/if}

        <!-- Panorama Selection -->
        {#if validImages.length > 1}
            <div>
                <h4 class="text-sm font-medium text-gray-700 mb-3">
                    Explore other views
                </h4>

                <div class="flex gap-3 overflow-x-auto pb-2">
                    {#each validImages as image, index}
                        <button
                            type="button"
                            onclick={() => selectScene(index)}
                            aria-label={`View panorama ${index + 1}`}
                            aria-pressed={selectedScene === index}
                            class={`flex-shrink-0 w-28 sm:w-36 overflow-hidden rounded-lg border-2 transition ${
                                selectedScene === index
                                    ? "border-blue-600"
                                    : "border-transparent hover:border-gray-300"
                            }`}
                        >
                            <img
                                src={image.url}
                                alt={image.alt_text || `Panorama ${index + 1}`}
                                class="w-full h-20 object-cover"
                                loading="lazy"
                            />

                            <span class="block px-2 py-2 text-xs text-center text-gray-700 truncate">
                                {image.caption || `View ${index + 1}`}
                            </span>
                        </button>
                    {/each}
                </div>
            </div>
        {/if}
    {:else}
        <div class="rounded-lg border border-dashed border-gray-300 p-8 text-center">
            <p class="text-sm text-gray-500">
                No panoramic images available.
            </p>
        </div>
    {/if}
</div>
