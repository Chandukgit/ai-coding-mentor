import os
import subprocess
import shutil
import re
import uuid
from pathlib import Path

class ExecutorService:
    def __init__(self):
        # We will create a temp directory inside the workspace
        self.workspace_dir = Path("/Users/chandukiliveti/Desktop/ai-coding-mentor")
        self.temp_dir = self.workspace_dir / "temp_run"

    def execute(self, code: str, language: str) -> dict:
        self.temp_dir.mkdir(exist_ok=True)
        run_id = str(uuid.uuid4())
        run_dir = self.temp_dir / run_id
        run_dir.mkdir(exist_ok=True)

        try:
            wrapped_code = self._wrap_code(code, language)
            
            if language == "python":
                file_path = run_dir / "solution.py"
                file_path.write_text(wrapped_code, encoding="utf-8")
                
                # Check for python3 vs python
                cmd = ["python3", str(file_path)]
                try:
                    subprocess.run(["python3", "--version"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                except FileNotFoundError:
                    cmd = ["python", str(file_path)]
                
                res = subprocess.run(cmd, capture_output=True, text=True, timeout=5)
                return {
                    "stdout": res.stdout,
                    "stderr": res.stderr,
                    "exit_code": res.returncode
                }
                
            elif language == "javascript":
                file_path = run_dir / "solution.js"
                file_path.write_text(wrapped_code, encoding="utf-8")
                
                cmd = ["node", str(file_path)]
                res = subprocess.run(cmd, capture_output=True, text=True, timeout=5)
                return {
                    "stdout": res.stdout,
                    "stderr": res.stderr,
                    "exit_code": res.returncode
                }
                
            elif language == "cpp":
                file_path = run_dir / "solution.cpp"
                file_path.write_text(wrapped_code, encoding="utf-8")
                
                executable = run_dir / "solution"
                compile_cmd = ["g++", "-std=c++17", str(file_path), "-o", str(executable)]
                
                compile_res = subprocess.run(compile_cmd, capture_output=True, text=True, timeout=10)
                if compile_res.returncode != 0:
                    return {
                        "stdout": "",
                        "stderr": f"Compilation Error:\n{compile_res.stderr}",
                        "exit_code": compile_res.returncode
                    }
                
                run_res = subprocess.run([str(executable)], capture_output=True, text=True, timeout=5)
                return {
                    "stdout": run_res.stdout,
                    "stderr": run_res.stderr,
                    "exit_code": run_res.returncode
                }
                
            elif language == "java":
                # Find class name in wrapped code
                match = re.search(r'public\s+class\s+(\w+)', wrapped_code)
                class_name = match.group(1) if match else "Solution"
                
                file_path = run_dir / f"{class_name}.java"
                file_path.write_text(wrapped_code, encoding="utf-8")
                
                compile_cmd = ["javac", str(file_path)]
                compile_res = subprocess.run(compile_cmd, capture_output=True, text=True, timeout=10)
                if compile_res.returncode != 0:
                    return {
                        "stdout": "",
                        "stderr": f"Compilation Error:\n{compile_res.stderr}",
                        "exit_code": compile_res.returncode
                    }
                
                run_res = subprocess.run(["java", "-cp", str(run_dir), class_name], capture_output=True, text=True, timeout=5)
                return {
                    "stdout": run_res.stdout,
                    "stderr": run_res.stderr,
                    "exit_code": run_res.returncode
                }
                
            else:
                return {
                    "stdout": "",
                    "stderr": f"Unsupported language: {language}",
                    "exit_code": -1
                }
                
        except subprocess.TimeoutExpired:
            return {
                "stdout": "",
                "stderr": "Error: Execution timed out (limit: 5s)",
                "exit_code": -2
            }
        except FileNotFoundError as e:
            missing_cmd = e.filename or "compiler/runtime"
            return {
                "stdout": "",
                "stderr": f"Error: '{missing_cmd}' command not found. Please verify that the compiler/interpreter is installed locally.",
                "exit_code": -3
            }
        except Exception as e:
            return {
                "stdout": "",
                "stderr": f"Execution failed: {str(e)}",
                "exit_code": -4
            }
        finally:
            shutil.rmtree(run_dir, ignore_errors=True)

    def _wrap_code(self, code: str, language: str) -> str:
        """
        Wraps/appends testing utilities to boilerplate functions if they are run directly 
        without a main block or print/console statements.
        """
        if language == "python":
            if "def two_sum" in code and "print(" not in code:
                return code + """

if __name__ == '__main__':
    print("Execution output for Two Sum test case:")
    print("Input: nums = [2, 7, 11, 15], target = 9")
    try:
        res = two_sum([2, 7, 11, 15], 9)
        print("Returned:", res)
    except Exception as e:
        print("Error during execution:", e)
"""
            elif "def reverse_string" in code and "print(" not in code:
                return code + """

if __name__ == '__main__':
    print("Execution output for Reverse a String test case:")
    print('Input: "hello"')
    try:
        res = reverse_string("hello")
        print("Returned:", repr(res))
    except Exception as e:
        print("Error during execution:", e)
"""
            elif "def max_subarray" in code and "print(" not in code:
                return code + """

if __name__ == '__main__':
    print("Execution output for Find Maximum Subarray test case:")
    print("Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]")
    try:
        res = max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])
        print("Returned:", res)
    except Exception as e:
        print("Error during execution:", e)
"""
            return code

        elif language == "javascript":
            if "function twoSum" in code and "console.log" not in code:
                return code + """
console.log("Execution output for Two Sum test case:");
console.log("Input: nums = [2, 7, 11, 15], target = 9");
try {
    console.log("Returned:", JSON.stringify(twoSum([2, 7, 11, 15], 9)));
} catch (e) {
    console.log("Error during execution:", e.message);
}
"""
            elif "function reverseString" in code and "console.log" not in code:
                return code + """
console.log("Execution output for Reverse a String test case:");
console.log("Input: 'hello'");
try {
    console.log("Returned:", JSON.stringify(reverseString("hello")));
} catch (e) {
    console.log("Error during execution:", e.message);
}
"""
            elif "function maxSubArray" in code and "console.log" not in code:
                return code + """
console.log("Execution output for Find Maximum Subarray test case:");
console.log("Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]");
try {
    console.log("Returned:", JSON.stringify(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])));
} catch (e) {
    console.log("Error during execution:", e.message);
}
"""
            return code

        elif language == "java":
            # If they don't have a class definition at all
            if "class " not in code:
                # Wrap it in class Solution
                inner_main = ""
                if "twoSum" in code:
                    inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Two Sum test case:");
        System.out.println("Input: nums = [2, 7, 11, 15], target = 9");
        try {
            int[] res = solver.twoSum(new int[]{2, 7, 11, 15}, 9);
            System.out.println("Returned: " + Arrays.toString(res));
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }"""
                elif "reverseString" in code:
                    inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Reverse a String test case:");
        System.out.println("Input: 'hello'");
        try {
            String res = solver.reverseString("hello");
            System.out.println("Returned: \\"" + res + "\\"");
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }"""
                elif "maxSubArray" in code:
                    inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Find Maximum Subarray test case:");
        System.out.println("Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]");
        try {
            int res = solver.maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4});
            System.out.println("Returned: " + res);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }"""
                return f"""import java.util.*;
public class Solution {{
    {code}
    {inner_main}
}}"""
            else:
                # If they have a class but no main method, inject it if it is the Solution class
                if "public static void main" not in code:
                    # Let's find out if we can insert it before the last closing brace
                    last_brace_index = code.rfind("}")
                    if last_brace_index != -1:
                        inner_main = ""
                        if "twoSum" in code:
                            inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Two Sum test case:");
        System.out.println("Input: nums = [2, 7, 11, 15], target = 9");
        try {
            int[] res = solver.twoSum(new int[]{2, 7, 11, 15}, 9);
            System.out.println("Returned: " + Arrays.toString(res));
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
"""
                        elif "reverseString" in code:
                            inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Reverse a String test case:");
        System.out.println("Input: 'hello'");
        try {
            String res = solver.reverseString("hello");
            System.out.println("Returned: \\"" + res + "\\"");
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
"""
                        elif "maxSubArray" in code:
                            inner_main = """
    public static void main(String[] args) {
        Solution solver = new Solution();
        System.out.println("Execution output for Find Maximum Subarray test case:");
        System.out.println("Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]");
        try {
            int res = solver.maxSubArray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4});
            System.out.println("Returned: " + res);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
"""
                        return code[:last_brace_index] + inner_main + code[last_brace_index:]
            return code

        elif language == "cpp":
            headers = ""
            if "#include" not in code:
                headers = """#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <climits>
using namespace std;
"""
            main_block = ""
            if "int main(" not in code:
                if "twoSum" in code:
                    main_block = """
int main() {
    cout << "Execution output for Two Sum test case:" << endl;
    cout << "Input: nums = [2, 7, 11, 15], target = 9" << endl;
    try {
        vector<int> nums = {2, 7, 11, 15};
        vector<int> res = twoSum(nums, 9);
        cout << "Returned: [";
        for (size_t i = 0; i < res.size(); i++) {
            cout << res[i] << (i < res.size() - 1 ? ", " : "");
        }
        cout << "]" << endl;
    } catch (exception& e) {
        cout << "Error: " << e.what() << endl;
    }
    return 0;
}
"""
                elif "reverseString" in code:
                    main_block = """
int main() {
    cout << "Execution output for Reverse a String test case:" << endl;
    cout << "Input: 'hello'" << endl;
    try {
        string res = reverseString("hello");
        cout << "Returned: \\"" << res << "\\"" << endl;
    } catch (exception& e) {
        cout << "Error: " << e.what() << endl;
    }
    return 0;
}
"""
                elif "maxSubArray" in code:
                    main_block = """
int main() {
    cout << "Execution output for Find Maximum Subarray test case:" << endl;
    cout << "Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]" << endl;
    try {
        vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        int res = maxSubArray(nums);
        cout << "Returned: " << res << endl;
    } catch (exception& e) {
        cout << "Error: " << e.what() << endl;
    }
    return 0;
}
"""
            return headers + "\n" + code + "\n" + main_block

        return code
