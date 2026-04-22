export const chapters = [
  {
    id: 1,
    emoji: "📦",
    title: "Arrays + Two Pointers + Sliding Window",
    subtitle: "Har assessment ka pehla topic",
    difficulty: "Easy → Medium",
    color: "#22d3ee",
    dark: "#061820",
    accent: "#0891b2",
    estimatedTime: "3-4 hrs",
    sections: [
      {
        id: "arr-basics",
        title: "Array Basics",
        icon: "🧱",
        blocks: [
          {
            type: "concept",
            title: "Array Kya Hai — Seedha Samjho",
            content: `Array = Memory mein ek line mein rakhe hue boxes.
Har box ka ek number hota hai jise INDEX kehte hain.
Python mein index 0 se shuru hota hai.

  a = [3, 1, 4, 1, 5, 9, 2, 6]
       ↑                       ↑
     a[0]=3                 a[7]=6

INDEX TRICKS:
  a[0]    → pehla element   (3)
  a[-1]   → aakhri element  (6)
  a[-2]   → aakhri se doosra (2)
  a[2:5]  → slice [4,1,5]   (index 2 se 4 tak)
  a[:3]   → [3,1,4]         (shuru se 2 tak)
  a[3:]   → [1,5,9,2,6]     (3 se aakhir tak)
  a[::-1] → [6,2,9,5,1,4,1,3] (reverse)
  a[::2]  → [3,4,5,2]       (har doosra element)`
          },
          {
            type: "tip",
            title: "⚡ Zaroori Python Shortcuts",
            content: `# Ye exam mein TIME BACHATE HAIN:
len(a)           → length
sum(a)           → total sum
min(a), max(a)   → min aur max
sorted(a)        → naya sorted array (original safe)
a.sort()         → in-place sort (original change)
a.count(x)       → x kitni baar aaya
a.index(x)       → x pehli baar kahan hai
list(range(n))   → [0,1,2,...,n-1]
[0]*n            → n zeros ki list

# List comprehension (bahut kaam aata hai):
squares = [x*x for x in a]
evens   = [x for x in a if x%2==0]
matrix  = [[0]*cols for _ in range(rows)]  # 2D array`
          },
          {
            type: "warning",
            title: "🚨 Common Mistakes — Ye Galat Mat Karna",
            content: `❌ a2 = a        # GALAT! Dono same memory point karte hain
✅ a2 = a[:]     # SAHI! Naya copy banta hai
✅ a2 = a.copy() # SAHI! Naya copy

❌ for i in range(len(a)-1):  # Last element miss ho sakta hai
✅ for i in range(len(a)):    # Sabhi elements

❌ a[len(a)]     # IndexError! Index 0 to len-1 hota hai
✅ a[len(a)-1]   # Ya simply a[-1]

❌ if a == []:   # Technically sahi but verbose
✅ if not a:     # Pythonic way to check empty`
          }
        ]
      },
      {
        id: "arr-patterns",
        title: "Problem Patterns",
        icon: "🔍",
        blocks: [
          {
            type: "concept",
            title: "Keywords Se Problem Pehchano — MOST IMPORTANT",
            content: `Problem padhte waqt YE WORDS dhundho:

KEYWORD(S)                    →  APPROACH
─────────────────────────────────────────────────────
"subarray" + "maximum sum"    →  Kadane's Algorithm
"subarray" + "sum = k"        →  Prefix Sum + HashMap
"contiguous" + "size k"       →  Fixed Sliding Window
"longest" + "subarray/string" →  Variable Sliding Window
"two numbers" + "sum/target"  →  Two Pointers (sorted) / HashMap
"sorted array" + kuch bhi     →  Two Pointers ZAROOR try karo
"duplicates?"                 →  HashSet
"in-place"                    →  Extra space mat use karo
"non-decreasing" / "sorted"   →  Binary Search possible hai
"first/last occurrence"       →  Binary Search (modified)
"rotate" + "array"            →  Reversal trick ya Binary Search
"maximum minimum"             →  Binary Search on Answer
"pairs" + "difference"        →  Sort + Two Pointers
"triplets" + "sum = 0"        →  Sort + Two Pointers (3Sum)

🎯 EXAM STRATEGY:
  1. Problem padho → keywords underline karo (mentally)
  2. Keywords se approach decide karo
  3. Edge cases socho
  4. Code likho`
          },
          {
            type: "code",
            title: "Kadane's Algorithm — Maximum Subarray Sum",
            content: `# PROBLEM: Array mein kisi bhi contiguous subarray ka max sum
# Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
# Answer: 6  (subarray [4,-1,2,1])

def kadane(a):
    # Edge case pehle!
    if not a:
        return 0
    
    max_sum = a[0]   # Global max (a[0] lo, -inf nahi!)
    curr    = a[0]   # Current subarray sum
    
    for x in a[1:]:
        # Ya toh x ko naye subarray ka start banao
        # Ya toh existing mein add karo
        curr    = max(x, curr + x)
        max_sum = max(max_sum, curr)
    
    return max_sum

# TRACE: a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
# x=-2: curr=-2,  max=-2
# x=1:  curr=1,   max=1    (1 > -2+1=-1, toh fresh start)
# x=-3: curr=-2,  max=1
# x=4:  curr=4,   max=4    (4 > -2+4=2, fresh start)
# x=-1: curr=3,   max=4
# x=2:  curr=5,   max=5
# x=1:  curr=6,   max=6  ✅

# VARIATION: Subarray bhi return karna ho?
def kadane_with_indices(a):
    max_sum = curr = a[0]
    start = end = temp_start = 0
    for i in range(1, len(a)):
        if a[i] > curr + a[i]:
            curr = a[i]
            temp_start = i
        else:
            curr += a[i]
        if curr > max_sum:
            max_sum = curr
            start, end = temp_start, i
    return max_sum, a[start:end+1]`
          }
        ]
      },
      {
        id: "two-pointers",
        title: "Two Pointers",
        icon: "✌️",
        blocks: [
          {
            type: "concept",
            title: "Two Pointers — Pura Flow",
            content: `IDEA: Sorted array mein ek left pointer (shuru se) aur
ek right pointer (aakhir se) — dono andar ki taraf chalte hain.

KAB USE KARO:
  ✅ Array SORTED hai (ya sort kar sakte ho)
  ✅ Pairs/Triplets dhundne hain
  ✅ In-place reverse karna hai
  ✅ Palindrome check karna hai

TEMPLATE (ratta maar lo):
  left, right = 0, len(a) - 1
  while left < right:
      current = process(a[left], a[right])
      if condition_met:
          # answer mila
          left += 1  # ya dono move karo
          right -= 1
      elif too_small:
          left += 1   # sum badhaana hai
      else:
          right -= 1  # sum chhota karna hai

WHY DOES IT WORK?
  Sorted array mein:
  • Sum chhota hai → left badhao (bada number lo)
  • Sum bada hai  → right ghataao (chhota number lo)
  • Guaranteed O(n) — dono pointers milte milte rukenge`
          },
          {
            type: "code",
            title: "Two Pointers — 3 Classic Problems",
            content: `# ─── PROBLEM 1: Two Sum (Sorted Array) ───
def two_sum_sorted(a, target):
    left, right = 0, len(a) - 1
    while left < right:
        s = a[left] + a[right]
        if s == target:   return [left, right]
        elif s < target:  left += 1
        else:             right -= 1
    return []

# ─── PROBLEM 2: 3Sum (All triplets summing to 0) ───
def three_sum(a):
    a.sort()
    result = []
    for i in range(len(a) - 2):
        if i > 0 and a[i] == a[i-1]:  # Skip duplicates
            continue
        left, right = i + 1, len(a) - 1
        while left < right:
            s = a[i] + a[left] + a[right]
            if s == 0:
                result.append([a[i], a[left], a[right]])
                while left < right and a[left] == a[left+1]:  left += 1
                while left < right and a[right] == a[right-1]: right -= 1
                left += 1; right -= 1
            elif s < 0: left += 1
            else:       right -= 1
    return result

# ─── PROBLEM 3: Container With Most Water ───
# Heights diye hain, do lines ke beech max paani
def max_water(height):
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        # Width = right - left, Height = min of both
        water = min(height[left], height[right]) * (right - left)
        best = max(best, water)
        # TRICK: Chhoti wall move karo
        # Badi wall move karne se koi fayda nahi (min wahi rahega)
        if height[left] < height[right]: left += 1
        else:                            right -= 1
    return best`
          },
          {
            type: "tip",
            title: "⚡ Two Pointers — Fast & Slow (Linked List + Array)",
            content: `Fast-Slow pointers — ek aage bhaage, ek dheere chale:

# Middle of array dhundho:
def find_middle(a):
    slow, fast = 0, 0
    while fast < len(a) - 1 and fast + 1 < len(a) - 1:
        slow += 1
        fast += 2
    return slow  # Middle index

# Remove duplicates from sorted array (in-place):
def remove_duplicates(a):
    if not a: return 0
    slow = 0
    for fast in range(1, len(a)):
        if a[fast] != a[slow]:
            slow += 1
            a[slow] = a[fast]
    return slow + 1  # New length

# Move all zeros to end (in-place):
def move_zeros(a):
    slow = 0
    for fast in range(len(a)):
        if a[fast] != 0:
            a[slow], a[fast] = a[fast], a[slow]
            slow += 1`
          }
        ]
      },
      {
        id: "sliding-window",
        title: "Sliding Window",
        icon: "🪟",
        blocks: [
          {
            type: "concept",
            title: "Sliding Window — Do Types Yaad Rakho",
            content: `Window = Array ka ek portion. Slide karte hain matlab
ek element add karo right se, ek remove karo left se.

TYPE 1 — FIXED SIZE WINDOW (size k diya ho):
  ┌───┬───┬───┐───────────────
  │ 0 │ 1 │ 2 │ 3   4   5  ...   window size = 3
  └───┴───┴───┘
            ↓ slide
       ┌───┬───┬───┐──────────
       │ 1 │ 2 │ 3 │ 4   5  ...
       └───┴───┴───┘

  Step 1: Pehli window ka result nikalo (0 to k-1)
  Step 2: Har slide mein: naya right add karo, purana left remove karo

TYPE 2 — VARIABLE SIZE WINDOW (condition diya ho):
  Right pointer badhata rehta hai.
  Jab condition toot jaaye → left badhao jab tak condition theek ho.
  
  CONDITION EXAMPLES:
  • "Longest subarray with sum ≤ k"
  • "Longest substring with at most k distinct chars"
  • "Minimum window containing all chars"`
          },
          {
            type: "code",
            title: "Sliding Window — 4 Problems",
            content: `# ─── FIXED WINDOW: Max sum of subarray of size k ───
def max_sum_k(a, k):
    if len(a) < k: return -1
    window = sum(a[:k])      # Pehli window
    best   = window
    for i in range(k, len(a)):
        window += a[i] - a[i-k]  # Right add, Left remove
        best = max(best, window)
    return best

# ─── VARIABLE WINDOW: Longest substring without repeating ───
def longest_unique_substring(s):
    seen  = {}   # char → last seen index
    left  = 0
    best  = 0
    for right, ch in enumerate(s):
        # Agar char pehle dekha aur window ke andar hai
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1  # Left ko aage badho
        seen[ch] = right
        best = max(best, right - left + 1)
    return best

# ─── VARIABLE WINDOW: Minimum window substring ───
# s mein t ke sare chars dhundho minimum window mein
from collections import Counter
def min_window(s, t):
    need  = Counter(t)
    have  = {}
    formed = 0           # Kitne unique chars satisfy ho gaye
    required = len(need)
    left = 0
    best = float('inf')
    result = ""
    for right, ch in enumerate(s):
        have[ch] = have.get(ch, 0) + 1
        if ch in need and have[ch] == need[ch]:
            formed += 1
        while formed == required:  # Valid window mili
            if right - left + 1 < best:
                best   = right - left + 1
                result = s[left:right+1]
            have[s[left]] -= 1
            if s[left] in need and have[s[left]] < need[s[left]]:
                formed -= 1
            left += 1
    return result

# ─── VARIABLE WINDOW: Longest subarray with sum ≤ k ───
def longest_subarray_sum_k(a, k):
    left = curr_sum = best = 0
    for right in range(len(a)):
        curr_sum += a[right]
        while curr_sum > k:      # Condition tooti
            curr_sum -= a[left]
            left += 1
        best = max(best, right - left + 1)
    return best`
          },
          {
            type: "warning",
            title: "🚨 Edge Cases — Kabhi Mat Bhulo",
            content: `Array/Sliding Window mein YE ZAROOR CHECK KARO:

1. EMPTY INPUT:
   if not a: return 0  ← PEHLI LINE hamesha!

2. SINGLE ELEMENT:
   if len(a) == 1: return a[0]

3. k > len(a) (fixed window ke liye):
   if k > len(a): return -1

4. ALL SAME ELEMENTS:
   a = [5,5,5,5] → duplicates logic check karo

5. ALL NEGATIVE (Kadane's):
   max_sum = a[0]  ← float('-inf') nahi! 
   Kyunki problem poochh sakta hai "max sum" jo negative bhi ho sakta hai.

6. OVERFLOW (Python mein usually nahi hota):
   Python integers unlimited size ke hote hain ✅

7. SORTED vs UNSORTED:
   Sorted → Two Pointers use karo
   Unsorted + pairs → HashMap use karo

DEBUG TRICK:
  Chote input pe manually trace karo:
  a = [1, 2, 3], k = 2
  Window 1: [1,2] sum=3
  Window 2: [2,3] sum=5  ← manually verify`
          }
        ]
      }
    ]
  },
  {
    id: 2,
    emoji: "🗺️",
    title: "HashMap + HashSet + Prefix Sum",
    subtitle: "O(1) lookup ka jadoo",
    difficulty: "Easy → Medium",
    color: "#a78bfa",
    dark: "#110820",
    accent: "#7c3aed",
    estimatedTime: "2-3 hrs",
    sections: [
      {
        id: "hashmap-basics",
        title: "HashMap Basics",
        icon: "📖",
        blocks: [
          {
            type: "concept",
            title: "HashMap (dict) — Ek Notebook",
            content: `HashMap = Ek notebook jisme naam (key) → number (value) store hai.

  d = {}                    # Khali notebook
  d["apple"] = 5            # "apple" pe 5 likha
  d["banana"] = 3           # "banana" pe 3 likha
  
  d["apple"]                # → 5
  d.get("mango", 0)         # → 0 (nahi mila toh default)
  "apple" in d              # → True
  "mango" in d              # → False
  d.keys()                  # → dict_keys(['apple','banana'])
  d.values()                # → dict_values([5, 3])
  d.items()                 # → [('apple',5), ('banana',3)]
  del d["apple"]            # Delete karo
  d.pop("banana", None)     # Pop (None if not exists)

HASHSET — Sirf unique cheezein:
  s = set()
  s.add(3); s.add(5); s.add(3)  # {3, 5} (duplicate nahi)
  3 in s        # → True  O(1)!
  s.discard(3)  # Remove (error nahi deta)
  s.remove(3)   # Remove (KeyError deta hai agar nahi hai)

⚡ DONO KI SPEED: O(1) average (INSTANT lookup!)`
          },
          {
            type: "code",
            title: "Collections — Exam Mein Kaam Aane Wale",
            content: `from collections import Counter, defaultdict, OrderedDict, deque

# ─── COUNTER: Frequency count ───
a = [1, 1, 2, 3, 3, 3]
c = Counter(a)          # Counter({3:3, 1:2, 2:1})
c[3]                    # → 3
c.most_common(2)        # → [(3,3), (1,2)]  Top 2
c["missing"]            # → 0  (KeyError nahi!)

s = "hello world"
c = Counter(s)          # Char frequency
c['l']                  # → 3

# ─── defaultdict: Auto-initialize ───
d = defaultdict(int)    # Default value = 0
d["x"] += 1             # KeyError nahi! Seedha increment

d = defaultdict(list)   # Default value = []
d["group"].append(5)    # Automatically list banata hai

d = defaultdict(set)    # Default value = set()

# ─── MOST COMMON PATTERN: Frequency ───
def frequency_map(a):
    freq = {}
    for x in a:
        freq[x] = freq.get(x, 0) + 1  # Safe increment
    return freq

# Equivalent to:
freq = Counter(a)

# ─── Anagram check ───
def is_anagram(s, t):
    return Counter(s) == Counter(t)`
          },
          {
            type: "tip",
            title: "⚡ Golden Rule — O(n²) se O(n) mein",
            content: `Jab bhi NESTED LOOP dikh raha ho, poochho:
"Kya main ek pass mein kuch store karke
 doosri pass mein O(1) mein dhundh sakta hoon?"

Agar HAAN → HashMap lagao!

EXAMPLE:
  # BRUTE FORCE O(n²):
  for i in range(n):
      for j in range(i+1, n):
          if a[i] + a[j] == target: ...
  
  # OPTIMIZED O(n) with HashMap:
  seen = {}
  for i, num in enumerate(a):
      complement = target - num
      if complement in seen:
          return [seen[complement], i]
      seen[num] = i

PATTERN: "Jo dhundh rahe ho uska complement store karo pehle"`
          }
        ]
      },
      {
        id: "hashmap-problems",
        title: "HashMap Problems",
        icon: "💡",
        blocks: [
          {
            type: "code",
            title: "Classic HashMap Problems",
            content: `# ─── Two Sum (Unsorted) ───
def two_sum(a, target):
    seen = {}  # value → index
    for i, num in enumerate(a):
        if target - num in seen:
            return [seen[target - num], i]
        seen[num] = i
    return []

# ─── Longest Consecutive Sequence ───
# [100,4,200,1,3,2] → 4 ([1,2,3,4])
def longest_consecutive(a):
    s = set(a)
    best = 0
    for num in s:
        if num - 1 not in s:  # Sequence ka start dhundho
            length = 1
            while num + length in s:
                length += 1
            best = max(best, length)
    return best

# ─── Group Anagrams ───
# ["eat","tea","tan","ate","nat","bat"]
# → [["eat","tea","ate"],["tan","nat"],["bat"]]
def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = tuple(sorted(w))  # Anagrams ka same key hoga
        groups[key].append(w)
    return list(groups.values())

# ─── First Non-Repeating Character ───
def first_unique(s):
    freq = Counter(s)
    for i, ch in enumerate(s):
        if freq[ch] == 1:
            return i
    return -1

# ─── Subarray with equal 0s and 1s ───
# 0 ko -1 maano, phir subarray sum = 0 dhundho
def equal_zeros_ones(a):
    a = [-1 if x == 0 else 1 for x in a]
    prefix = {0: -1}  # sum → first index
    curr = best = 0
    for i, x in enumerate(a):
        curr += x
        if curr in prefix:
            best = max(best, i - prefix[curr])
        else:
            prefix[curr] = i
    return best`
          }
        ]
      },
      {
        id: "prefix-sum",
        title: "Prefix Sum",
        icon: "📊",
        blocks: [
          {
            type: "concept",
            title: "Prefix Sum — Range Queries Ka Jadoo",
            content: `PREFIX SUM kya hai:
Har index tak ka RUNNING TOTAL store karo.

  a      = [2,  4,  1,  3,  5]
  index  =  0   1   2   3   4
  prefix = [0,  2,  6,  7, 10, 15]
             ↑
           Extra 0 shuru mein (easy calculation ke liye)

  prefix[i] = a[0] + a[1] + ... + a[i-1]

RANGE SUM QUERY O(1):
  Sum of a[l..r] = prefix[r+1] - prefix[l]
  
  Sum of a[1..3]  = prefix[4] - prefix[1]
                  = 10 - 2 = 8
  Check: 4 + 1 + 3 = 8 ✅

BUILD KAISE KARO:
  def build_prefix(a):
      n = len(a)
      prefix = [0] * (n + 1)
      for i in range(n):
          prefix[i+1] = prefix[i] + a[i]
      return prefix

USE CASES:
  ✅ Range sum queries
  ✅ Subarray sum = k
  ✅ 2D matrix prefix sum
  ✅ Even/Odd prefix sums`
          },
          {
            type: "code",
            title: "Prefix Sum — Killer Problems",
            content: `# ─── Subarray Sum Equals K (MOST IMPORTANT) ───
# Count karo kitne subarrays ka sum = k
def subarray_sum_k(a, k):
    prefix_count = {0: 1}  # sum=0, ek baar (empty subarray)
    curr_sum = 0
    count    = 0
    
    for x in a:
        curr_sum += x
        # Agar (curr_sum - k) pehle aaya hai →
        # woh pehla subarray + ye naya = sum k waala subarray!
        count += prefix_count.get(curr_sum - k, 0)
        prefix_count[curr_sum] = prefix_count.get(curr_sum, 0) + 1
    
    return count

# WHY DOES IT WORK?
# Agar prefix[j] - prefix[i] = k
# Toh subarray a[i..j-1] ka sum = k
# prefix[j] - k = prefix[i]
# Toh hum check karte hain: kya (curr_sum - k) pehle dekha?

# ─── Product of Array Except Self ───
# Output[i] = product of all elements except a[i]
# No division allowed!
def product_except_self(a):
    n = len(a)
    result = [1] * n
    
    # Left prefix products
    left = 1
    for i in range(n):
        result[i] = left
        left *= a[i]
    
    # Right suffix products (in-place multiply)
    right = 1
    for i in range(n-1, -1, -1):
        result[i] *= right
        right *= a[i]
    
    return result

# ─── 2D Prefix Sum ───
def build_2d_prefix(matrix):
    rows, cols = len(matrix), len(matrix[0])
    prefix = [[0]*(cols+1) for _ in range(rows+1)]
    for r in range(rows):
        for c in range(cols):
            prefix[r+1][c+1] = (matrix[r][c]
                               + prefix[r][c+1]
                               + prefix[r+1][c]
                               - prefix[r][c])
    return prefix

def query_2d(prefix, r1, c1, r2, c2):
    return (prefix[r2+1][c2+1] - prefix[r1][c2+1]
                                - prefix[r2+1][c1] + prefix[r1][c1])`
          }
        ]
      }
    ]
  },
  {
    id: 3,
    emoji: "🔎",
    title: "Sorting + Binary Search",
    subtitle: "O(log n) ki taqat",
    difficulty: "Easy → Medium",
    color: "#34d399",
    dark: "#011a0e",
    accent: "#059669",
    estimatedTime: "3-4 hrs",
    sections: [
      {
        id: "sorting",
        title: "Sorting",
        icon: "🔀",
        blocks: [
          {
            type: "concept",
            title: "Python Sorting — Sab Kuch",
            content: `Python ka sort() → TIMSORT → O(n log n) guaranteed.
Kuch prove nahi karna. Bas use karo.

BASIC:
  a.sort()                         # In-place, ascending
  a.sort(reverse=True)             # In-place, descending
  b = sorted(a)                    # Naya array, original safe
  b = sorted(a, reverse=True)      # Descending

CUSTOM SORT (key parameter):
  # By second element of tuple:
  pairs.sort(key=lambda x: x[1])
  
  # By length of string:
  words.sort(key=len)
  
  # By negative (for reverse without reverse=True):
  a.sort(key=lambda x: -x)
  
  # Multiple criteria (tuple of keys):
  intervals.sort(key=lambda x: (x[0], x[1]))
  
  # Sort by absolute value:
  a.sort(key=abs)

SORTING ALGORITHMS (Interview ke liye yaad rakho):
  Name          │ Best     │ Average  │ Worst    │ Space  │ Stable
  ──────────────┼──────────┼──────────┼──────────┼────────┼───────
  Bubble Sort   │ O(n)     │ O(n²)    │ O(n²)    │ O(1)   │ Yes
  Selection Sort│ O(n²)    │ O(n²)    │ O(n²)    │ O(1)   │ No
  Insertion Sort│ O(n)     │ O(n²)    │ O(n²)    │ O(1)   │ Yes
  Merge Sort    │ O(nlogn) │ O(nlogn) │ O(nlogn) │ O(n)   │ Yes
  Quick Sort    │ O(nlogn) │ O(nlogn) │ O(n²)    │ O(logn)│ No
  Heap Sort     │ O(nlogn) │ O(nlogn) │ O(nlogn) │ O(1)   │ No
  Counting Sort │ O(n+k)   │ O(n+k)   │ O(n+k)   │ O(k)   │ Yes
  Tim Sort      │ O(n)     │ O(nlogn) │ O(nlogn) │ O(n)   │ Yes`
          }
        ]
      },
      {
        id: "binary-search",
        title: "Binary Search",
        icon: "🎯",
        blocks: [
          {
            type: "concept",
            title: "Binary Search — THE Template",
            content: `IDEA: Sorted mein aadha kaat ke dhundho.
Har step mein search space HALF ho jaata hai.
n=1000000 → sirf 20 steps! (log₂ 1000000 ≈ 20)

TEMPLATE 1 — Exact search:
  def binary_search(a, target):
      left, right = 0, len(a) - 1
      while left <= right:          # <= (equal bhi check karo)
          mid = left + (right-left)//2  # Overflow-safe
          if a[mid] == target:   return mid
          elif a[mid] < target:  left  = mid + 1
          else:                  right = mid - 1
      return -1

  left <= right kab? → Exact match dhundh rahe ho
  left <  right kab? → Boundary dhundh rahe ho

TEMPLATE 2 — Left boundary (first occurrence):
  def lower_bound(a, target):
      left, right = 0, len(a)  # right = len(a) (closed)
      while left < right:
          mid = (left + right) // 2
          if a[mid] < target:  left  = mid + 1
          else:                right = mid     # Don't exclude mid
      return left  # Pehla index jahan a[i] >= target

TEMPLATE 3 — Right boundary (last occurrence):
  def upper_bound(a, target):
      left, right = 0, len(a)
      while left < right:
          mid = (left + right) // 2
          if a[mid] <= target: left  = mid + 1
          else:                right = mid
      return left - 1  # Last index jahan a[i] <= target`
          },
          {
            type: "code",
            title: "Binary Search Variations",
            content: `import bisect

# Python bisect library (SHORTCUT):
# bisect_left(a, x)  → lower bound (first position for x)
# bisect_right(a, x) → upper bound (after last x)
# insort_left(a, x)  → insert keeping sorted

# ─── Count occurrences of target ───
def count_occurrences(a, target):
    left  = bisect.bisect_left(a, target)
    right = bisect.bisect_right(a, target)
    return right - left  # 0 agar nahi mila

# ─── Search in Rotated Sorted Array ───
# [4,5,6,7,0,1,2], target=0 → index 4
def search_rotated(a, target):
    left, right = 0, len(a) - 1
    while left <= right:
        mid = (left + right) // 2
        if a[mid] == target: return mid
        
        # Check: kaunsa half sorted hai?
        if a[left] <= a[mid]:  # LEFT HALF sorted hai
            if a[left] <= target < a[mid]:
                right = mid - 1   # Target left mein hai
            else:
                left = mid + 1    # Target right mein hai
        else:                  # RIGHT HALF sorted hai
            if a[mid] < target <= a[right]:
                left = mid + 1    # Target right mein hai
            else:
                right = mid - 1  # Target left mein hai
    return -1

# ─── Find Peak Element ───
# Peak = a[i] > a[i-1] and a[i] > a[i+1]
def find_peak(a):
    left, right = 0, len(a) - 1
    while left < right:
        mid = (left + right) // 2
        if a[mid] < a[mid + 1]:
            left = mid + 1   # Peak right mein hai
        else:
            right = mid      # Peak left mein (ya mid hi hai)
    return left

# ─── Square Root (integer) ───
def sqrt_int(x):
    if x < 2: return x
    left, right = 1, x // 2
    while left <= right:
        mid = (left + right) // 2
        if mid * mid == x:   return mid
        elif mid * mid < x:  left  = mid + 1
        else:                right = mid - 1
    return right  # Floor value`
          },
          {
            type: "concept",
            title: "Binary Search on Answer — Advanced",
            content: `Jab ANSWER ek range mein ho aur check karna ho
"Kya X answer possible hai?"

TEMPLATE:
  def solve():
      left, right = min_answer, max_answer
      while left < right:
          mid = (left + right) // 2
          if is_feasible(mid):
              right = mid        # Chhota try karo (minimize ke liye)
          else:
              left = mid + 1
      return left

  # Maximize ke liye:
  # if is_feasible(mid): left = mid + 1
  # else:                right = mid - 1
  # return right (ya left-1)

EXAMPLE — "Minimum Speed to Arrive on Time":
  left, right = 1, max_possible_speed
  Binary search on speed
  is_feasible(speed) → check if all trains arrived in time

EXAMPLE — "Koko Eating Bananas":
  left, right = 1, max(piles)
  Binary search on eating speed k
  is_feasible(k) → total hours needed ≤ h

KEYWORDS JO HINT DETE HAIN:
  "minimum speed/time/days"  → Binary Search on Answer (minimize)
  "maximum size/capacity"    → Binary Search on Answer (maximize)
  "at least k operations"    → Binary Search on Answer`
          }
        ]
      }
    ]
  },
  {
    id: 4,
    emoji: "📚",
    title: "Stack + Queue + Linked List",
    subtitle: "Linear data structures",
    difficulty: "Medium",
    color: "#fb923c",
    dark: "#1a0900",
    accent: "#ea580c",
    estimatedTime: "3-4 hrs",
    sections: [
      {
        id: "stack",
        title: "Stack",
        icon: "📚",
        blocks: [
          {
            type: "concept",
            title: "Stack — LIFO",
            content: `Stack = Plate ki stack. Last rakha, first uthao.
LIFO = Last In First Out

Python mein list = perfect Stack:
  stack = []
  stack.append(x)   # push  → O(1)
  stack.pop()       # pop   → O(1)
  stack[-1]         # peek  → O(1) (top element)
  not stack         # empty check

KAB USE KARO:
  ✅ Matching brackets/parentheses
  ✅ Next Greater/Smaller Element
  ✅ Undo/Redo operations
  ✅ DFS (iterative)
  ✅ Expression evaluation
  ✅ Histogram problems`
          },
          {
            type: "code",
            title: "Stack Problems",
            content: `# ─── Valid Parentheses ───
def is_valid(s):
    stack = []
    mapping = {')':'(', '}':'{', ']':'['}
    for ch in s:
        if ch in '({[':
            stack.append(ch)
        elif ch in ')}]':
            if not stack or stack[-1] != mapping[ch]:
                return False
            stack.pop()
    return len(stack) == 0  # Stack khali ho = sab matched

# ─── Monotonic Stack: Next Greater Element ───
def next_greater(a):
    n = len(a)
    result = [-1] * n
    stack  = []  # Indices store karo (values nahi)
    
    for i in range(n):
        # Stack ka top element chhotha hai naye se? Replace!
        while stack and a[stack[-1]] < a[i]:
            idx = stack.pop()
            result[idx] = a[i]  # a[i] is Next Greater for idx
        stack.append(i)
    return result
    # a = [2,1,3,4] → result = [3,3,4,-1]

# ─── Min Stack — O(1) minimum ───
class MinStack:
    def __init__(self):
        self.stack     = []
        self.min_stack = []  # Parallel min tracker
    
    def push(self, x):
        self.stack.append(x)
        # Min stack mein current minimum rakho
        m = min(x, self.min_stack[-1] if self.min_stack else x)
        self.min_stack.append(m)
    
    def pop(self):
        self.stack.pop()
        self.min_stack.pop()
    
    def get_min(self):
        return self.min_stack[-1]  # O(1)!

# ─── Largest Rectangle in Histogram ───
def largest_rectangle(heights):
    stack = []  # Indices
    best  = 0
    heights.append(0)  # Sentinel to flush remaining
    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] > h:
            height = heights[stack.pop()]
            width  = i if not stack else i - stack[-1] - 1
            best   = max(best, height * width)
        stack.append(i)
    heights.pop()
    return best`
          }
        ]
      },
      {
        id: "queue",
        title: "Queue + Deque",
        icon: "🚶",
        blocks: [
          {
            type: "code",
            title: "Queue, Deque, Monotonic Deque",
            content: `from collections import deque

# ─── Queue: FIFO ───
q = deque()
q.append(x)      # Enqueue right  O(1)
q.appendleft(x)  # Enqueue left   O(1)
q.popleft()      # Dequeue left   O(1)  ← USE THIS, not list.pop(0)!
q[-1]            # Rear peek
q[0]             # Front peek

# 🚨 list.pop(0) = O(n) → SLOW!
# ✅ deque.popleft() = O(1) → FAST!

# ─── Sliding Window Maximum (Monotonic Deque) ───
# Each window of size k ka maximum
def max_sliding_window(a, k):
    dq     = deque()  # Indices, decreasing values maintain
    result = []
    
    for i, num in enumerate(a):
        # Purane indices (window se bahar) remove karo
        while dq and dq[0] < i - k + 1:
            dq.popleft()
        # Chhote elements (useless) remove karo right se
        while dq and a[dq[-1]] < num:
            dq.pop()
        dq.append(i)
        # Window complete ho gayi
        if i >= k - 1:
            result.append(a[dq[0]])  # Front = maximum
    return result

# ─── BFS Template (Queue use) ───
def bfs(graph, start):
    visited = {start}
    q       = deque([start])
    while q:
        node = q.popleft()
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                q.append(neighbor)

# ─── BFS with Distance ───
def bfs_distance(graph, start):
    dist = {start: 0}
    q    = deque([start])
    while q:
        node = q.popleft()
        for neighbor in graph[node]:
            if neighbor not in dist:
                dist[neighbor] = dist[node] + 1
                q.append(neighbor)
    return dist`
          }
        ]
      },
      {
        id: "linked-list",
        title: "Linked List",
        icon: "🔗",
        blocks: [
          {
            type: "concept",
            title: "Linked List — Pointers Ka Khel",
            content: `Linked List = Chain of nodes. Har node mein:
  - DATA (value)
  - NEXT (agle node ka address)

  class ListNode:
      def __init__(self, val=0, next=None):
          self.val  = val
          self.next = next

  # Create: 1 → 2 → 3 → None
  head = ListNode(1)
  head.next = ListNode(2)
  head.next.next = ListNode(3)

TRAVERSE:
  curr = head
  while curr:
      print(curr.val)
      curr = curr.next

3 IMPORTANT PATTERNS:

1. DUMMY NODE TRICK:
   dummy = ListNode(0)
   dummy.next = head
   # Edge cases automatically handle!
   # Empty list, single node sab kuch easy ho jaata hai
   return dummy.next

2. FAST-SLOW POINTERS:
   slow = fast = head
   while fast and fast.next:
       slow = slow.next        # 1 step
       fast = fast.next.next   # 2 steps
   # slow is at MIDDLE!

3. REVERSE POINTER:
   prev, curr = None, head
   while curr:
       next_node  = curr.next  # Save
       curr.next  = prev       # Reverse!
       prev, curr = curr, next_node
   return prev  # New head`
          },
          {
            type: "code",
            title: "Linked List Problems",
            content: `# ─── Reverse Linked List ───
def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt       = curr.next
        curr.next = prev
        prev      = curr
        curr      = nxt
    return prev

# ─── Detect Cycle (Floyd's) ───
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:  # Dono mile → cycle!
            return True
    return False

# ─── Find Cycle Start ───
def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            # Reset slow to head, keep fast at meeting point
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow  # Cycle start!
    return None

# ─── Merge Two Sorted Lists ───
def merge_sorted(l1, l2):
    dummy = curr = ListNode(0)
    while l1 and l2:
        if l1.val < l2.val:
            curr.next, l1 = l1, l1.next
        else:
            curr.next, l2 = l2, l2.next
        curr = curr.next
    curr.next = l1 or l2
    return dummy.next

# ─── Find Middle ───
def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow  # Middle node

# ─── Remove Nth from End ───
def remove_nth(head, n):
    dummy = ListNode(0, head)
    left  = dummy
    right = head
    for _ in range(n):     # Right ko n aage bhejo
        right = right.next
    while right:           # Dono ek saath chalao
        left  = left.next
        right = right.next
    left.next = left.next.next  # Remove!
    return dummy.next`
          }
        ]
      }
    ]
  },
  {
    id: 5,
    emoji: "🌳",
    title: "Recursion + Trees + BST",
    subtitle: "Recursive thinking master karo",
    difficulty: "Medium → Hard",
    color: "#4ade80",
    dark: "#011a08",
    accent: "#16a34a",
    estimatedTime: "4-5 hrs",
    sections: [
      {
        id: "recursion",
        title: "Recursion",
        icon: "🔄",
        blocks: [
          {
            type: "concept",
            title: "Recursion — Dimaag Clear Karo",
            content: `Recursion = Function apne aap ko call karta hai.
Badi problem → Chhoti same problem → Aur chhoti → ... → Base case

HAMESHA YE 2 CHEEZ PEHLE SOCHO:
  1. BASE CASE: Kab rukna hai? (PEHLE LIKHO!)
  2. RECURSIVE CASE: Kaise chhoti problem banate hain?

TEMPLATE:
  def solve(n):
      # 1. BASE CASE PEHLE (hamesha!)
      if n <= 0: return 0
      if n == 1: return 1
      
      # 2. RECURSIVE STEP
      return n + solve(n - 1)

CALL STACK VISUALIZE KARO:
  factorial(4)
  → 4 * factorial(3)
        → 3 * factorial(2)
              → 2 * factorial(1)
                    → 1  (base case!)
              ← 2 * 1 = 2
        ← 3 * 2 = 6
  ← 4 * 6 = 24

DEBUG: Recursion limit hit ho raha hai?
  import sys
  sys.setrecursionlimit(10**6)
  Ya iteration mein convert karo (stack use karke)`
          }
        ]
      },
      {
        id: "trees",
        title: "Trees",
        icon: "🌳",
        blocks: [
          {
            type: "code",
            title: "Tree Traversals + Important Problems",
            content: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

# ─── TRAVERSALS (ratta maar lo) ───
def inorder(root):    # Left→Root→Right (BST = sorted!)
    if not root: return []
    return inorder(root.left) + [root.val] + inorder(root.right)

def preorder(root):   # Root→Left→Right (copy/serialize)
    if not root: return []
    return [root.val] + preorder(root.left) + preorder(root.right)

def postorder(root):  # Left→Right→Root (delete/size)
    if not root: return []
    return postorder(root.left) + postorder(root.right) + [root.val]

def level_order(root):  # BFS (level by level)
    if not root: return []
    from collections import deque
    q, result = deque([root]), []
    while q:
        node = q.popleft()
        result.append(node.val)
        if node.left:  q.append(node.left)
        if node.right: q.append(node.right)
    return result

# ─── HEIGHT / DEPTH ───
def height(root):
    if not root: return 0
    return 1 + max(height(root.left), height(root.right))

# ─── DIAMETER (longest path) ───
def diameter(root):
    ans = [0]
    def depth(node):
        if not node: return 0
        l, r = depth(node.left), depth(node.right)
        ans[0] = max(ans[0], l + r)
        return 1 + max(l, r)
    depth(root)
    return ans[0]

# ─── Invert / Mirror Tree ───
def invert(root):
    if not root: return None
    root.left, root.right = invert(root.right), invert(root.left)
    return root

# ─── Lowest Common Ancestor ───
def lca(root, p, q):
    if not root or root == p or root == q: return root
    left  = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right: return root  # p aur q alag subtrees mein
    return left or right

# ─── Validate BST ───
def is_valid_bst(root, mn=float('-inf'), mx=float('inf')):
    if not root: return True
    if not (mn < root.val < mx): return False
    return (is_valid_bst(root.left, mn, root.val) and
            is_valid_bst(root.right, root.val, mx))

# ─── Path Sum ───
def has_path_sum(root, target):
    if not root: return False
    if not root.left and not root.right:  # Leaf node
        return target == root.val
    return (has_path_sum(root.left,  target - root.val) or
            has_path_sum(root.right, target - root.val))

# ─── Max Path Sum ───
def max_path_sum(root):
    ans = [float('-inf')]
    def gain(node):
        if not node: return 0
        l = max(gain(node.left), 0)   # Negative? Don't take
        r = max(gain(node.right), 0)
        ans[0] = max(ans[0], l + r + node.val)
        return node.val + max(l, r)   # Return one side only
    gain(root)
    return ans[0]`
          }
        ]
      }
    ]
  },
  {
    id: 6,
    emoji: "💡",
    title: "Dynamic Programming",
    subtitle: "Sub-problems yaad rakho",
    difficulty: "Hard → Complex",
    color: "#f472b6",
    dark: "#1a0010",
    accent: "#db2777",
    estimatedTime: "5-6 hrs",
    sections: [
      {
        id: "dp-intro",
        title: "DP Introduction",
        icon: "🧠",
        blocks: [
          {
            type: "concept",
            title: "DP — Fear Mat Karo",
            content: `DP = "Pehle ke answers yaad rakho, dubara mat nikalo"

DP = Recursion + Memoization (Top-Down)
   = Tabulation (Bottom-Up)

KAISE PEHCHANO:
  ✅ "Maximum/Minimum dhundho"
  ✅ "Kitne tarike se?"
  ✅ "Kya possible hai?"
  ✅ "Optimal choice at each step"
  ✅ Same subproblem baar baar aa raha ho

KEYWORDS:
  "minimum cost/steps"    → DP
  "maximum profit/value"  → DP
  "number of ways"        → DP (count)
  "can we achieve/reach"  → DP (boolean)
  "longest subsequence"   → DP

5 STEPS TO SOLVE ANY DP:
  Step 1: STATE define karo — dp[i] ka matlab kya hai?
  Step 2: TRANSITION likho — dp[i] = f(dp[i-1], dp[i-2]...)
  Step 3: BASE CASES — dp[0]=?, dp[1]=?
  Step 4: ORDER — left to right? right to left? diagonal?
  Step 5: ANSWER — dp[n]? max(dp)? dp[n][m]?`
          },
          {
            type: "code",
            title: "DP Patterns — Sab Yaad Rakho",
            content: `# ─── PATTERN 1: 1D DP ───
# Climbing Stairs (1 ya 2 step)
def climb_stairs(n):
    if n <= 2: return n
    dp = [0] * (n+1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n+1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]  # Same as Fibonacci!

# House Robber (adjacent nahi loot sakte)
def rob(a):
    if not a: return 0
    if len(a) == 1: return a[0]
    dp = [0] * len(a)
    dp[0], dp[1] = a[0], max(a[0], a[1])
    for i in range(2, len(a)):
        dp[i] = max(dp[i-1], dp[i-2] + a[i])
    return dp[-1]

# ─── PATTERN 2: 0/1 Knapsack ───
# Items mein se select karo, weight W se zyada nahi
def knapsack(weights, values, W):
    n  = len(weights)
    dp = [[0]*(W+1) for _ in range(n+1)]
    for i in range(1, n+1):
        for w in range(W+1):
            dp[i][w] = dp[i-1][w]  # Exclude item i
            if weights[i-1] <= w:
                dp[i][w] = max(dp[i][w],
                               dp[i-1][w-weights[i-1]] + values[i-1])
    return dp[n][W]

# Space optimized (1D):
def knapsack_1d(weights, values, W):
    dp = [0] * (W+1)
    for i in range(len(weights)):
        for w in range(W, weights[i]-1, -1):  # REVERSE!
            dp[w] = max(dp[w], dp[w-weights[i]] + values[i])
    return dp[W]

# ─── PATTERN 3: LCS ───
def lcs(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

# ─── PATTERN 4: Coin Change ───
def coin_change(coins, amount):
    dp = [float('inf')] * (amount+1)
    dp[0] = 0
    for coin in coins:
        for amt in range(coin, amount+1):
            dp[amt] = min(dp[amt], dp[amt-coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1

# ─── PATTERN 5: LIS ───
def lis(a):
    dp = [1] * len(a)
    for i in range(1, len(a)):
        for j in range(i):
            if a[j] < a[i]:
                dp[i] = max(dp[i], dp[j]+1)
    return max(dp)

# LIS in O(n log n) with patience sort:
def lis_fast(a):
    tails = []
    for x in a:
        lo, hi = 0, len(tails)
        while lo < hi:
            mid = (lo+hi)//2
            if tails[mid] < x: lo = mid+1
            else:              hi = mid
        if lo == len(tails): tails.append(x)
        else:                tails[lo] = x
    return len(tails)

# ─── PATTERN 6: Edit Distance ───
def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j],    # delete
                                   dp[i][j-1],    # insert
                                   dp[i-1][j-1])  # replace
    return dp[m][n]`
          }
        ]
      }
    ]
  },
  {
    id: 7,
    emoji: "🕸️",
    title: "Graphs — BFS + DFS + Shortest Path",
    subtitle: "Connections aur shortest paths",
    difficulty: "Hard → Complex",
    color: "#38bdf8",
    dark: "#001520",
    accent: "#0284c7",
    estimatedTime: "4-5 hrs",
    sections: [
      {
        id: "graph-basics",
        title: "Graph Basics",
        icon: "🗺️",
        blocks: [
          {
            type: "concept",
            title: "Graph Build Karna + BFS + DFS",
            content: `Graph = Nodes (cities) + Edges (roads)

BUILD (Adjacency List — HAMESHA YAHI):
  from collections import defaultdict
  graph = defaultdict(list)
  
  # Undirected:
  graph[u].append(v)
  graph[v].append(u)
  
  # Directed:
  graph[u].append(v)
  
  # Weighted:
  graph[u].append((v, weight))

BFS vs DFS:
  BFS (Queue) → Shortest path, Level order, Min steps
  DFS (Stack/Recursion) → Connected components, Cycle, Topo sort

  def bfs(graph, start):
      from collections import deque
      visited = {start}
      q = deque([(start, 0)])  # (node, distance)
      while q:
          node, dist = q.popleft()
          for neighbor in graph[node]:
              if neighbor not in visited:
                  visited.add(neighbor)
                  q.append((neighbor, dist+1))

  def dfs(graph, node, visited):
      visited.add(node)
      for neighbor in graph[node]:
          if neighbor not in visited:
              dfs(graph, neighbor, visited)`
          },
          {
            type: "code",
            title: "Graph Problems + Dijkstra + Union Find",
            content: `# ─── Number of Islands (Grid BFS) ───
def num_islands(grid):
    if not grid: return 0
    rows, cols = len(grid), len(grid[0])
    count = 0
    def bfs(r, c):
        from collections import deque
        q = deque([(r,c)])
        grid[r][c] = '0'
        while q:
            r, c = q.popleft()
            for dr, dc in [(0,1),(0,-1),(1,0),(-1,0)]:
                nr, nc = r+dr, c+dc
                if 0<=nr<rows and 0<=nc<cols and grid[nr][nc]=='1':
                    grid[nr][nc] = '0'
                    q.append((nr,nc))
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                bfs(r,c); count+=1
    return count

# ─── Dijkstra (Weighted Shortest Path) ───
import heapq
def dijkstra(graph, start, n):
    dist = [float('inf')] * n
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]: continue  # Stale entry
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(heap, (dist[v], v))
    return dist

# ─── Topological Sort (Kahn's BFS) ───
def topo_sort(graph, n):
    indegree = [0] * n
    for u in range(n):
        for v in graph[u]: indegree[v] += 1
    from collections import deque
    q = deque([i for i in range(n) if indegree[i]==0])
    result = []
    while q:
        node = q.popleft(); result.append(node)
        for v in graph[node]:
            indegree[v] -= 1
            if indegree[v]==0: q.append(v)
    return result if len(result)==n else []  # Empty = cycle!

# ─── Union Find (Disjoint Set) ───
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank   = [0] * n
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]
    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py: return False  # Already same component
        if self.rank[px] < self.rank[py]: px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]: self.rank[px] += 1
        return True`
          }
        ]
      }
    ]
  },
  {
    id: 8,
    emoji: "💰",
    title: "Greedy + Heaps",
    subtitle: "Har baar best choice karo",
    difficulty: "Medium → Hard",
    color: "#fbbf24",
    dark: "#1a1100",
    accent: "#d97706",
    estimatedTime: "3-4 hrs",
    sections: [
      {
        id: "greedy",
        title: "Greedy",
        icon: "💰",
        blocks: [
          {
            type: "concept",
            title: "Greedy — Local Optimal = Global Optimal",
            content: `Greedy = "Abhi jo best lagta hai woh karo"

KAISE PEHCHANO:
  ✅ "Optimal/Maximum/Minimum chahiye"
  ✅ Har step mein independent choice
  ✅ Local optimal → provably Global optimal

GREEDY KAB FAIL HOTA HAI:
  ❌ Jab ek choice future choices bigaad de
  ❌ Tab DP use karo

CLASSIC PATTERNS:
  • Sort by end time → Interval scheduling
  • Sort by ratio → Fractional knapsack
  • Always take max available → Heap + greedy
  • Two pointer on sorted → Greedy pairs`
          },
          {
            type: "code",
            title: "Greedy + Heap Problems",
            content: `import heapq

# ─── Activity Selection (Max non-overlapping) ───
def max_activities(intervals):
    intervals.sort(key=lambda x: x[1])  # End time se sort!
    count, end = 1, intervals[0][1]
    for start, e in intervals[1:]:
        if start >= end:
            count += 1; end = e
    return count

# ─── Meeting Rooms II (Min rooms needed) ───
def min_meeting_rooms(intervals):
    intervals.sort()
    heap = []  # Min-heap of end times
    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heapreplace(heap, end)
        else:
            heapq.heappush(heap, end)
    return len(heap)

# ─── Kth Largest Element ───
def kth_largest(a, k):
    heap = a[:k]
    heapq.heapify(heap)
    for x in a[k:]:
        if x > heap[0]:
            heapq.heapreplace(heap, x)
    return heap[0]

# ─── Top K Frequent Elements ───
def top_k_frequent(a, k):
    freq = Counter(a)
    return heapq.nlargest(k, freq.keys(), key=freq.get)

# ─── Find Median from Data Stream ───
class MedianFinder:
    def __init__(self):
        self.lo = []  # Max-heap (left half) — negatives
        self.hi = []  # Min-heap (right half)
    def add(self, num):
        heapq.heappush(self.lo, -num)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def median(self):
        if len(self.lo) > len(self.hi): return -self.lo[0]
        return (-self.lo[0] + self.hi[0]) / 2

# ─── Jump Game II (Min jumps) ───
def jump(a):
    jumps = curr_end = farthest = 0
    for i in range(len(a)-1):
        farthest = max(farthest, i + a[i])
        if i == curr_end:
            jumps    += 1
            curr_end  = farthest
    return jumps`
          }
        ]
      }
    ]
  }
];
