import os
import json
import urllib.request
import urllib.parse
import concurrent.futures

# Target directory
target_dir = '/home/abdullah/MyProject/Shishushikkha/public/images/learning/'
os.makedirs(target_dir, exist_ok=True)

# Load JSON
json_path = '/home/abdullah/MyProject/Shishushikkha/src/data/learning-items.json'
with open(json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

# Find all unique english words and map them to their sanitized file name
word_map = {}

def sanitize(word):
    s = word.lower().strip()
    s = s.replace('/', '-').replace(' ', '-').replace("'", '')
    return s

for item in data['learningItems']:
    if 'exampleWordMeaningEn' in item:
        e = item['exampleWordMeaningEn']
        word_map[e] = sanitize(e)
    for w in item.get('words', []):
        if 'meaningEn' in w:
            e = w['meaningEn']
            word_map[e] = sanitize(e)
    for a in item.get('animals', []):
        if 'meaningEn' in a:
            e = a['meaningEn']
            word_map[e] = sanitize(e)

print(f"Total unique English words to download: {len(word_map)}")

# Download function
def download_image(word, filename):
    filepath = os.path.join(target_dir, f"{filename}.jpg")
    if os.path.exists(filepath):
        return word, True
    
    # Try downloading from loremflickr
    query = urllib.parse.quote(word)
    url = f"https://loremflickr.com/320/320/{query}"
    
    headers = {'User-Agent': 'Mozilla/5.0'}
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            content = response.read()
            if len(content) > 1000:
                with open(filepath, 'wb') as out_f:
                    out_f.write(content)
                return word, True
            else:
                return word, False
    except Exception as e:
        print(f"Error downloading {word}: {e}")
        return word, False

# Download concurrently
success_count = 0
failed_words = []

with concurrent.futures.ThreadPoolExecutor(max_workers=15) as executor:
    futures = {executor.submit(download_image, word, filename): word for word, filename in word_map.items()}
    for future in concurrent.futures.as_completed(futures):
        word = futures[future]
        try:
            word, success = future.result()
            if success:
                success_count += 1
            else:
                failed_words.append(word)
        except Exception as e:
            print(f"Future error for {word}: {e}")
            failed_words.append(word)

print(f"Successfully downloaded {success_count}/{len(word_map)} images.")
if failed_words:
    print(f"Failed to download: {failed_words}")

# Update JSON URLs
for item in data['learningItems']:
    if 'exampleWordMeaningEn' in item:
        e = item['exampleWordMeaningEn']
        sanitized = word_map[e]
        if os.path.exists(os.path.join(target_dir, f"{sanitized}.jpg")):
            item['image']['url'] = f"/images/learning/{sanitized}.jpg"
            
    for w in item.get('words', []):
        if 'meaningEn' in w:
            e = w['meaningEn']
            sanitized = word_map[e]
            if os.path.exists(os.path.join(target_dir, f"{sanitized}.jpg")):
                w['image']['url'] = f"/images/learning/{sanitized}.jpg"
                
    for a in item.get('animals', []):
        if 'meaningEn' in a:
            e = a['meaningEn']
            sanitized = word_map[e]
            if os.path.exists(os.path.join(target_dir, f"{sanitized}.jpg")):
                a['image']['url'] = f"/images/learning/{sanitized}.jpg"

# Save JSON
with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print("Updated learning-items.json successfully!")
