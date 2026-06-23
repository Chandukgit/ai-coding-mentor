export const LANGUAGES = [
  { id: 'python', label: 'Python', icon: '🐍' },
  { id: 'javascript', label: 'JavaScript', icon: '⚡' },
  { id: 'java', label: 'Java', icon: '☕' },
  { id: 'cpp', label: 'C++', icon: '⚙️' },
]

export const ACTIONS = [
  {
    id: 'explain',
    label: 'Explain Code',
    icon: '📖',
    color: 'var(--action-explain)',
    description: 'Understand what your code does'
  },
  {
    id: 'findBug',
    label: 'Find Bug',
    icon: '🐛',
    color: 'var(--action-bug)',
    description: 'Detect errors & logical issues'
  },
  {
    id: 'optimize',
    label: 'Optimize',
    icon: '⚡',
    color: 'var(--action-optimize)',
    description: 'Improve time & space complexity'
  },
  {
    id: 'guide',
    label: 'Guide Me',
    icon: '🧭',
    color: 'var(--action-guide)',
    description: 'Get hints without spoilers'
  },
]

export const SAMPLE_PROBLEMS = [
  {
    title: 'Two Sum',
    problem: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

Constraints:
- 2 ≤ nums.length ≤ 10^4
- -10^9 ≤ nums[i] ≤ 10^9
- Only one valid answer exists.

Example:
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]`,
    code: {
      python: `def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i+1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return None`,
      javascript: `function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return null;
}`,
      java: `public int[] twoSum(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target) {
                return new int[]{i, j};
            }
        }
    }
    return new int[]{};
}`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    for (int i = 0; i < nums.size(); i++) {
        for (int j = i + 1; j < nums.size(); j++) {
            if (nums[i] + nums[j] == target) {
                return {i, j};
            }
        }
    }
    return {};
}`,
    }
  },
  {
    title: 'Reverse a String',
    problem: `Write a function that reverses a string.

Constraints:
- 1 ≤ s.length ≤ 10^5
- s consists of printable ASCII characters.

Example:
Input: "hello"
Output: "olleh"`,
    code: {
      python: `def reverse_string(s):
    result = ""
    for char in s:
        result = char + result
    return result`,
      javascript: `function reverseString(s) {
    let result = "";
    for (let char of s) {
        result = char + result;
    }
    return result;
}`,
      java: `public String reverseString(String s) {
    String result = "";
    for (char c : s.toCharArray()) {
        result = c + result;
    }
    return result;
}`,
      cpp: `string reverseString(string s) {
    string result = "";
    for (char c : s) {
        result = c + result;
    }
    return result;
}`,
    }
  },
  {
    title: 'Find Maximum Subarray',
    problem: `Given an integer array nums, find the subarray with the largest sum and return its sum.

Constraints:
- 1 ≤ nums.length ≤ 10^5
- -10^4 ≤ nums[i] ≤ 10^4

Example:
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6 (subarray [4,-1,2,1])`,
    code: {
      python: `def max_subarray(nums):
    max_sum = float('-inf')
    for i in range(len(nums)):
        current = 0
        for j in range(i, len(nums)):
            current += nums[j]
            max_sum = max(max_sum, current)
    return max_sum`,
      javascript: `function maxSubArray(nums) {
    let maxSum = -Infinity;
    for (let i = 0; i < nums.length; i++) {
        let current = 0;
        for (let j = i; j < nums.length; j++) {
            current += nums[j];
            maxSum = Math.max(maxSum, current);
        }
    }
    return maxSum;
}`,
      java: `public int maxSubArray(int[] nums) {
    int maxSum = Integer.MIN_VALUE;
    for (int i = 0; i < nums.length; i++) {
        int current = 0;
        for (int j = i; j < nums.length; j++) {
            current += nums[j];
            maxSum = Math.max(maxSum, current);
        }
    }
    return maxSum;
}`,
      cpp: `int maxSubArray(vector<int>& nums) {
    int maxSum = INT_MIN;
    for (int i = 0; i < nums.size(); i++) {
        int current = 0;
        for (int j = i; j < nums.size(); j++) {
            current += nums[j];
            maxSum = max(maxSum, current);
        }
    }
    return maxSum;
}`,
    }
  },
]
