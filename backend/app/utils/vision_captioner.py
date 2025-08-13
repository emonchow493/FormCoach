import os
from typing import List

class VisionCaptioner:
    """Generates captions for images using a local open-source model (BLIP) if available.
    Falls back to simple placeholders when the model is unavailable.
    """

    def __init__(self):
        self.model = None
        self.processor = None
        self._initialized = False

    def _lazy_init(self):
        if self._initialized:
            return
        self._initialized = True
        try:
            from transformers import BlipProcessor, BlipForConditionalGeneration
            import torch  # noqa: F401
            self.processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
            self.model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")
        except Exception as e:
            # Model not available; stay in fallback mode
            self.model = None
            self.processor = None

    def describe_images(self, image_paths: List[str]) -> List[str]:
        self._lazy_init()
        descriptions: List[str] = []
        if self.model is None or self.processor is None:
            # Fallback descriptions
            for idx, _ in enumerate(image_paths, start=1):
                descriptions.append(f"Frame {idx}: Unable to analyze locally. Provide general feedback based on common form issues.")
            return descriptions

        from PIL import Image
        import torch

        for idx, path in enumerate(image_paths, start=1):
            try:
                image = Image.open(path).convert("RGB")
                inputs = self.processor(images=image, return_tensors="pt")
                out = self.model.generate(**inputs, max_new_tokens=40)
                caption = self.processor.decode(out[0], skip_special_tokens=True)
                descriptions.append(f"Frame {idx}: {caption}")
            except Exception:
                descriptions.append(f"Frame {idx}: Unable to analyze this frame.")
        return descriptions 