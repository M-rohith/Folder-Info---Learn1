# Folder-Info---Learn1

A simple Node.js command-line application that scans a specified folder and displays its directory structure, file and folder counts, and total file size.

## Functionalities

1. **Command-line Input:** Accepts a folder path through command-line arguments.
2. **Tree Structure Display:** Displays the folder contents in a tree-like structure.
3. **Recursive Counting:** Counts all files and subfolders, including those inside nested directories.
4. **Folder Size Calculation:** Calculates the combined size of all files within the specified folder and its subfolders.
5. **Summary:** Displays the total number of files, folders, items, and the combined file size.

## Sample Output

```text
===============================================
                   FOLDER INFO
===============================================

Folder Name : Folder-Info---Learn1
Folder Path : C:\Users\rohit\OneDrive\Desktop\Project File 1\Folder-Info---Learn1

-------------------------------------------------
     CONTENTS
-------------------------------------------------

Folder-Info---Learn1
├── Edge-case-tests
│   ├── deep-test
│   │   └── l1
│   │       └── l2
│   │           └── l3
│   │               └── l4
│   │                   └── finaltext.txt
│   ├── empty-folder
│   ├── mixed-test
│   └── parent
├── folder-info.js
├── README.md
├── recursion-test.js
└── test-folder.js

------------------------------------------------
     Summary
------------------------------------------------

Total Files : 56
Total Folders : 40
Total Items : 96

Total Size : 1061.28 KB
```
**Note:** The directory tree has been shortened for readability. The summary reflects the complete scan.

## Requirements

- [Node.js](https://nodejs.org/) installed on your system.

## Usage

Clone the repository:

```bash
git clone https://github.com/M-rohith/Folder-Info---Learn1.git
```

Navigate to the project directory:

```bash
cd Folder-Info---Learn1
```

Run the program:

```bash
node folder-info.js
```

To scan a specific folder:

```bash
node folder-info.js "path/to/folder"
```

## Technologies Used

1. **Programming Language**
   - JavaScript

2. **Runtime Environment**
   - Node.js (v24 or later)

3. **Built-in Node.js Modules**
   - `node:path` – Used for handling and resolving folder paths.
   - `node:fs/promises` – Used for reading folder contents and retrieving file information asynchronously.

## Usage Examples

### 1. Without Command-Line Arguments

```bash
node folder-info.js
```

Scans the current working directory (`cwd`) and displays its folder structure, file and folder counts, and total file size.

### 2. With a Specific Folder Path

**A. Using a folder name (relative path)**

```bash
node folder-info.js test-folder
```

Scans the specified folder if it is located within the current working directory.

**B. Using an absolute folder path**

```bash
node folder-info.js "C:\Users\rohit\Documents\test-folder"
```

Scans the folder using its complete path.

**Note:** Use quotation marks around paths containing spaces.

## How It Works

1. **Path Handling:** The program accepts a folder path and displays the folder name and complete folder path.

2. **Folder Scanning:** The `inspectFolder(folderpath, prefix)` function scans the specified directory to identify files and subfolders.

3. **File Processing:** When a file is encountered:
   - Its size is retrieved.
   - The file count is incremented.
   - Its size is added to the total file size.

4. **Recursive Folder Scanning:** When a subfolder is encountered:
   - The folder count is incremented.
   - The `inspectFolder()` function calls itself with the subfolder path and updated prefix.
   - This process continues through nested folders until all accessible directories have been scanned.

5. **Summary Generation:** Finally, the program displays:
   - Total number of files.
   - Total number of subfolders.
   - Total number of items.
   - Combined size of all scanned files.

**Idea from** : https://roadmap.sh/projects/nodejs-folder-info
