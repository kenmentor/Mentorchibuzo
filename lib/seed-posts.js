export const seedPosts = [
  {
    slug: "3d-unet-volumetric-segmentation",
    title: "3D U-Net: Teaching a Network to See in Volumes",
    excerpt:
      "Why slice-by-slice segmentation leaks context — and how a 3D encoder-decoder with skip connections learns anatomy in full volume.",
    date: "2026-12-09",
    tags: ["AI", "Deep Learning", "Medical Imaging"],
    readMinutes: 7,
    cover: "/images/unet-architecture.png",
    content: `## The problem with slices

Most medical scans are volumes — stacks of hundreds of slices forming a true 3D block. But the easy approach treats each slice as an independent photo: run a 2D segmenter per slice, stack the masks, call it a day.

It works until it doesn't. A vessel that drifts diagonally across slices looks like a flickering dot in 2D. The network never sees the continuity your eyes catch instantly, so thin structures break up and small lesions vanish between slices. The context the model needs lives *between* the slices — exactly where a 2D network can't look.

## Encoder, decoder, and the skip connections that matter

U-Net's idea is simple to state and tricky to train: compress the volume down to its essence, then expand back up to a full-resolution mask — while shuttling fine detail across via skip connections.

![3D U-Net volumetric architecture](/images/unet-architecture.png)

Three parts do the work:

- **Encoder (contracting path)** — stacked 3D convolutions and downsampling. Each level trades spatial resolution for richer features: edges become textures, textures become anatomical parts.
- **Decoder (expanding path)** — upsampling plus convolutions that rebuild the mask at full resolution, level by level.
- **Skip connections** — the quiet heroes. They pipe high-resolution feature maps straight from encoder to decoder, so the fine boundaries the encoder saw early aren't lost to downsampling. Without them, masks come out blobby.

> Downsampling learns *what* is there. Skip connections remember *exactly where*.

## Going 3D: what actually changes

Swapping 2D convolutions for 3D ones sounds mechanical. In practice two things bite:

**Memory explodes.** A 3D volume has orders of magnitude more voxels than a slice has pixels. Nobody fits a full high-resolution scan on a GPU, so training runs on randomly sampled 3D patches. Patch sampling doubles as augmentation: every epoch the network sees different windows of the same anatomy.

**Class imbalance gets brutal.** In a full volume, 99% of voxels can be background. A network that predicts "background everywhere" scores 99% accuracy and learns nothing. The fix is the loss function, not more data.

## Loss functions that respect tiny structures

| Loss | What it rewards |
|---|---|
| Cross-entropy | Per-voxel correctness (drowns in background) |
| Dice loss | Overlap between prediction and truth (ignores the background majority) |
| Combo (Dice + CE) | Stable training plus sharp boundaries |

Dice loss is the workhorse: it scores the overlap of predicted and true regions, so a small lesion counts as much as a large organ. Most serious volumetric work trains on a Dice + cross-entropy combo — Dice for the shape, cross-entropy for stable gradients.

## Inference: tile, predict, stitch

At inference time the volume still doesn't fit in memory, so we slide a window across it with generous overlap, predict each patch, and blend the overlaps. The overlap matters: patch edges see truncated context and predict worse, so edge predictions get down-weighted in the blend. Slow, unglamorous, and the reason production masks look seamless.

## Takeaways

1. Segment volumes, not slices — the context between slices is where small structures live.
2. Skip connections are non-negotiable; they carry the boundaries downsampling destroys.
3. Train on patches, optimize Dice, and blend overlapping tiles at inference.
4. Evaluate with native eyes: a radiologist spots a broken vessel in seconds that volumetric Dice scores will forgive.

Volumetric segmentation is one of those problems where the architecture diagram *is* the explanation — encoder down, decoder up, skips across. Everything else is memory management and honest evaluation.`,
  },
];

export const getPost = (slug) => seedPosts.find((p) => p.slug === slug);

export const formatDate = (iso) => {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
