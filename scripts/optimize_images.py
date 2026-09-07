import os
import subprocess
import sys

TARGET_DIRS = ['public/projects', 'public/profile']
MAX_DIMENSION = 2400
QUALITY = '82'

def optimize_image(filepath):
    # Check file size in MB
    size_mb = os.path.getsize(filepath) / (1024 * 1024)
    if size_mb < 0.9:
        return 0, 0
    
    original_size = os.path.getsize(filepath)
    cmd = ['sips', '-Z', str(MAX_DIMENSION), '-s', 'formatOptions', QUALITY, filepath]
    try:
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        new_size = os.path.getsize(filepath)
        saved = original_size - new_size
        return original_size, new_size
    except Exception as e:
        print(f"Failed to optimize {filepath}: {e}", file=sys.stderr)
        return 0, 0

def main():
    total_original = 0
    total_new = 0
    optimized_count = 0
    
    for target_dir in TARGET_DIRS:
        if not os.path.exists(target_dir):
            continue
        for root, _, files in os.walk(target_dir):
            for file in files:
                ext = os.path.splitext(file)[1].lower()
                if ext in ['.jpg', '.jpeg']:
                    filepath = os.path.join(root, file)
                    orig, new = optimize_image(filepath)
                    if orig > 0:
                        total_original += orig
                        total_new += new
                        optimized_count += 1
                        print(f"Optimized: {file} ({orig / 1024 / 1024:.1f}MB -> {new / 1024 / 1024:.1f}MB)")

    print("\n" + "="*50)
    print(f"Total images optimized: {optimized_count}")
    orig_mb = total_original / 1024 / 1024
    new_mb = total_new / 1024 / 1024
    saved_mb = orig_mb - new_mb
    print(f"Original size: {orig_mb:.1f} MB")
    print(f"New size: {new_mb:.1f} MB")
    print(f"Space saved: {saved_mb:.1f} MB ({(saved_mb / orig_mb * 100) if orig_mb > 0 else 0:.1f}%)")
    print("="*50)

if __name__ == '__main__':
    main()
