# Lecture 03: What is a Process?

## 1. What is a Process?

A **Process** is a program that is currently being executed (running) by the computer.

In simple words:

- Program = A set of instructions stored on disk.
- Process = A program that is currently executing.

A process is a basic unit of execution managed by the Operating System.

## 2. States of a Process

During execution, a process can move through different states:

1. **New:** The process is being created.
2. **Ready:** The process is waiting for CPU time.
3. **Running:** The CPU is executing the process.
4. **Waiting (Blocked):** The process is waiting for an event or resource, such as file or network input.
5. **Terminated:** The process has finished execution.

## 3. Viewing Processes in Task Manager

We can see running processes on our laptop using Windows Task Manager.

**Steps:**

1. Press `Ctrl + Shift + Esc`.
2. Open the Processes tab.
3. View running applications and background processes.

Not every process needs a visible user interface (UI).

Some processes run in the background to perform tasks without showing anything on the screen.

## 4. PID (Process ID)

**PID** stands for Process ID.

- Every process running in the operating system gets a unique process ID.
- The OS uses the PID to identify and manage a process.

Example: A process might have PID `1234`.

## 5. PPID (Parent Process ID)

**PPID** stands for Parent Process ID.

- It identifies the parent process that created another process.
- A process can create child processes.

Example:

- Parent Process PID: `1000`
- Child Process PID: `1234`
- Child Process PPID: `1000`

## 6. Context Switching

**Context Switching** is the process of switching the CPU from one process (or thread) to another.

The Operating System saves the current process state and restores the state of another process.

This allows multiple processes to share CPU time.

**Example:**

Suppose you are:

- Listening to music.
- Browsing the internet.
- Downloading a file.

The CPU switches between tasks so they can make progress.

### Tools to Observe Processes

We can explore processes and their details using:

- Windows Task Manager
- Process Hacker (third-party tool)
- System Informer (process monitoring tool)

## Key Takeaways

- A process is a program in execution.
- A process moves through different states.
- Task Manager shows running and background processes.
- PID identifies a process.
- PPID identifies its parent process.
- Context switching allows the CPU to switch between processes.
