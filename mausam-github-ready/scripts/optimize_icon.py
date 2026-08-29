from pathlib import Path
from PIL import Image

source = Path('/home/ubuntu/webdev-static-assets/mausam-icon.png')
project = Path('/home/ubuntu/mausam/assets/images')
project.mkdir(parents=True, exist_ok=True)

image = Image.open(source).convert('RGB')
image.thumbnail((768, 768), Image.Resampling.LANCZOS)
for name in ('icon.png', 'splash-icon.png', 'favicon.png', 'android-icon-foreground.png'):
    image.save(project / name, format='PNG', optimize=True, compress_level=9)
