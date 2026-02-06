export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            ⚡️ Z-Image
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            An Efficient Image Generation Foundation Model with Single-Stream Diffusion Transformer
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 rounded-lg border bg-card">
            <h3 className="font-semibold text-lg mb-2">🚀 Z-Image-Turbo</h3>
            <p className="text-sm text-muted-foreground">
              Distilled version with sub-second inference on H800 GPUs, fitting within 16GB VRAM
            </p>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <h3 className="font-semibold text-lg mb-2">🎨 Z-Image</h3>
            <p className="text-sm text-muted-foreground">
              Foundation model focused on high-quality generation with rich aesthetics and diversity
            </p>
          </div>

          <div className="p-6 rounded-lg border bg-card">
            <h3 className="font-semibold text-lg mb-2">✍️ Z-Image-Edit</h3>
            <p className="text-sm text-muted-foreground">
              Fine-tuned variant for creative image editing with instruction-following capabilities
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://huggingface.co/Tongyi-MAI/Z-Image"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            🤗 Hugging Face
          </a>
          <a
            href="https://www.modelscope.cn/models/Tongyi-MAI/Z-Image"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            🤖 ModelScope
          </a>
          <a
            href="https://arxiv.org/abs/2511.22699"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            📄 Paper
          </a>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>This is a web interface for the Z-Image project. The Python inference code is available in the repository.</p>
        </div>
      </div>
    </div>
  );
}
