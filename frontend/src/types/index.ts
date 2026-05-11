export type Language = 
  | 'python' 
  | 'javascript' 
  | 'typescript' 
  | 'cpp' 
  | 'c' 
  | 'java' 
  | 'ruby' 
  | 'go' 
  | 'rust' 
  | 'php'

export interface ExecutionResult {
  stdout: string
  stderr: string
  executionTime: string
  memory?: string
  exitCode: number
}

export interface TerminalCommand {
  id: string
  command: string
  output: string
  timestamp: Date
}

export interface CompilerState {
  language: Language
  code: string
  output: ExecutionResult | null
  isExecuting: boolean
  terminalHistory: TerminalCommand[]
}

export const LANGUAGE_EXTENSIONS: Record<Language, string> = {
  python: 'py',
  javascript: 'js',
  typescript: 'ts',
  cpp: 'cpp',
  c: 'c',
  java: 'java',
  ruby: 'rb',
  go: 'go',
  rust: 'rs',
  php: 'php',
}

export const LANGUAGE_DISPLAY_NAMES: Record<Language, string> = {
  python: 'Python',
  javascript: 'JavaScript (Node.js)',
  typescript: 'TypeScript',
  cpp: 'C++',
  c: 'C',
  java: 'Java',
  ruby: 'Ruby',
  go: 'Go',
  rust: 'Rust',
  php: 'PHP',
}

export const SUPPORTED_LANGUAGES: Language[] = [
  'python', 
  'javascript', 
  'typescript',
  'cpp', 
  'c', 
  'java', 
  'ruby',
  'go',
  'rust',
  'php'
]

export const PYTHON_LIBS = [
  'numpy',
  'pandas', 
  'matplotlib',
  'scipy',
  'sklearn',
  'pillow',
  ' requests',
  'flask',
  'django',
  'pytest',
  'seaborn',
  'plotly',
  'keras',
  'torch',
  'tensorflow',
  'opencv',
  'sympy',
  'networkx',
]

export const DEFAULT_CODE: Record<Language, string> = {
  python: `# Welcome to Dragon Compiler
# Select a language using the terminal commands

import numpy as np
import pandas as pd

def main():
    print("Hello from Dragon Compiler!")
    print("Current language: Python with NumPy & Pandas")
    
    # Demo: NumPy array operations
    arr = np.array([1, 2, 3, 4, 5])
    print(f"NumPy array: {arr}")
    print(f"Sum: {arr.sum()}")
    
    # Demo: Pandas DataFrame
    df = pd.DataFrame({'a': [1, 2, 3], 'b': [4, 5, 6]})
    print(f"\\nDataFrame:\\n{df}")

if __name__ == "__main__":
    main()`,
  javascript: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

function main() {
  console.log("Hello from Dragon Compiler!");
  console.log("Current language: JavaScript");
  
  // Try some JavaScript code:
  for (let i = 0; i < 5; i++) {
    console.log(\`Count: \${i}\`);
  }
}

main();`,
  typescript: `// Welcome to Dragon Compiler
// TypeScript with type checking

function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

const message: string = greet("Dragon Compiler");
console.log(message);

const numbers: number[] = [1, 2, 3, 4, 5];
numbers.forEach((n, i) => console.log(\`Number \${i}: \${n}\`));`,
  cpp: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

#include <iostream>
using namespace std;

int main() {
    cout << "Hello from Dragon Compiler!" << endl;
    cout << "Current language: C++" << endl;
    
    // Try some C++ code:
    for (int i = 0; i < 5; i++) {
        cout << "Count: " << i << endl;
    }
    
    return 0;
}`,
  c: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

#include <stdio.h>

int main() {
    printf("Hello from Dragon Compiler!\\n");
    printf("Current language: C\\n");
    
    // Try some C code:
    for (int i = 0; i < 5; i++) {
        printf("Count: %d\\n", i);
    }
    
    return 0;
}`,
  java: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Dragon Compiler!");
        System.out.println("Current language: Java");
        
        // Try some Java code:
        for (int i = 0; i < 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}`,
  ruby: `# Welcome to Dragon Compiler
# Select a language using the terminal commands

def main
  puts "Hello from Dragon Compiler!"
  puts "Current language: Ruby"
  
  # Try some Ruby code:
  5.times do |i|
    puts "Count: #{i}"
  end
end

main`,
  go: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

package main

import "fmt"

func main() {
    fmt.Println("Hello from Dragon Compiler!")
    fmt.Println("Current language: Go")
    
    // Try some Go code:
    for i := 0; i < 5; i++ {
        fmt.Printf("Count: %d\\n", i)
    }
}`,
  rust: `// Welcome to Dragon Compiler
// Select a language using the terminal commands

fn main() {
    println!("Hello from Dragon Compiler!");
    println!("Current language: Rust");
    
    // Try some Rust code:
    for i in 0..5 {
        println!("Count: {}", i);
    }
}`,
  php: `<?php
// Welcome to Dragon Compiler
// Select a language using the terminal commands

echo "Hello from Dragon Compiler!\\n";
echo "Current language: PHP\\n";

// Try some PHP code:
for ($i = 0; $i < 5; $i++) {
    echo "Count: $i\\n";
}
?>`,
}