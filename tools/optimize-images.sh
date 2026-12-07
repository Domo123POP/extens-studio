#!/bin/bash
# 壓縮圖片（macOS 內建 sips，不用另外安裝任何東西）
#
# 用法：
#   bash tools/optimize-images.sh 原始圖片資料夾 輸出資料夾 [最長邊像素，預設 1600]
# 範例：
#   bash tools/optimize-images.sh ~/Desktop/原圖 images/works 1600
#
# 會做的事：
#   - 最長邊縮到指定尺寸（不放大）
#   - 轉成 JPEG、品質 80
#   - 輸出檔名自動改成小寫、空白換成連字號（避免 GitHub Pages 大小寫問題）
#   - 不會動到原始檔

set -euo pipefail

SRC="${1:?請指定原始圖片資料夾}"
DST="${2:?請指定輸出資料夾}"
MAX="${3:-1600}"

mkdir -p "$DST"

shopt -s nullglob nocaseglob
count=0
for f in "$SRC"/*.{jpg,jpeg,png,heic,tif,tiff,webp}; do
  name="$(basename "${f%.*}" | tr '[:upper:]' '[:lower:]' | tr ' _' '--')"
  out="$DST/$name.jpg"
  sips -Z "$MAX" -s format jpeg -s formatOptions 80 "$f" --out "$out" >/dev/null
  printf '%-40s %6s KB\n' "$out" "$(( $(stat -f%z "$out") / 1024 ))"
  count=$((count + 1))
done

echo "完成：共處理 $count 張圖片。"
echo "建議：作品封面 1200px、內頁大圖 1600–2000px，每張盡量 < 300 KB。"
