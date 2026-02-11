---
title: "Linux Process Management"
lastUpdated: "2026-02-10"
---

# Linux Process Management

## Process Basics in Linux

In Linux, a **process** is an instance of an executing program. Every process has a unique Process ID (PID).

```
+----------------------------------------------------------+
|                 LINUX PROCESS BASICS                      |
+----------------------------------------------------------+
|                                                          |
|  Process Attributes:                                     |
|  +--------------------------------------------------+   |
|  | PID        | Unique process identifier            |   |
|  | PPID       | Parent process ID                    |   |
|  | UID        | User ID (owner)                      |   |
|  | GID        | Group ID                             |   |
|  | Priority   | Scheduling priority (nice value)     |   |
|  | State      | Running, sleeping, stopped, etc.     |   |
|  | Memory     | Virtual memory mapping               |   |
|  | Files      | Open file descriptors                |   |
|  +--------------------------------------------------+   |
|                                                          |
|  First process: init (PID 1) or systemd                  |
|  All other processes are descendants of PID 1            |
|                                                          |
+----------------------------------------------------------+
```

## Process States in Linux

```
+----------------------------------------------------------+
|                 LINUX PROCESS STATES                      |
+----------------------------------------------------------+
|                                                          |
|  State Codes (ps output):                                |
|  +--------+-------------------------------------------+  |
|  | R      | Running or runnable (on run queue)        |  |
|  | S      | Interruptible sleep (waiting for event)   |  |
|  | D      | Uninterruptible sleep (usually I/O)       |  |
|  | T      | Stopped (by signal or debugger)           |  |
|  | Z      | Zombie (terminated but not reaped)        |  |
|  | I      | Idle (kernel thread)                      |  |
|  +--------+-------------------------------------------+  |
|                                                          |
|  State Diagram:                                          |
|                                                          |
|       fork()                                             |
|          |                                               |
|          v                                               |
|      +--------+                                          |
|      | READY  |<-----------------------+                 |
|      | (R)    |                        |                 |
|      +--------+                        |                 |
|          |                             |                 |
|          | Scheduler                   | I/O complete    |
|          v                             |                 |
|      +--------+      I/O wait      +--------+           |
|      |RUNNING |  ------------->   |SLEEPING|            |
|      | (R)    |                   | (S/D)  |            |
|      +--------+                   +--------+            |
|          |                             |                 |
|          | Signal                      |                 |
|          v                             |                 |
|      +--------+                        |                 |
|      |STOPPED | (Ctrl+Z, SIGSTOP)      |                 |
|      | (T)    |------------------------+                 |
|      +--------+     (SIGCONT)                           |
|          |                                               |
|          | exit()                                        |
|          v                                               |
|      +--------+       wait()       +--------+           |
|      | ZOMBIE | ---------------->  | (gone) |           |
|      | (Z)    |    by parent       +--------+           |
|      +--------+                                          |
|                                                          |
+----------------------------------------------------------+
```

## Process Creation

### fork() System Call

```
+----------------------------------------------------------+
|                     FORK() SYSTEM CALL                    |
+----------------------------------------------------------+
|                                                          |
|  fork() creates a new process (child) as copy of parent  |
|                                                          |
|  Before fork():           After fork():                  |
|                                                          |
|  +----------+             +----------+  +----------+     |
|  | Parent   |   fork()    | Parent   |  | Child    |     |
|  | PID=1000 | ----------> | PID=1000 |  | PID=1001 |     |
|  +----------+             +----------+  +----------+     |
|                           | fork()=1001| fork()=0  |     |
|                           | (child PID)| (success) |     |
|                                                          |
|  Code Example:                                           |
|  +--------------------------------------------------+   |
|  | pid_t pid = fork();                               |   |
|  |                                                   |   |
|  | if (pid < 0) {                                    |   |
|  |     // Fork failed                                |   |
|  | } else if (pid == 0) {                            |   |
|  |     // Child process code                         |   |
|  |     printf("I am child, PID: %d\n", getpid());    |   |
|  | } else {                                          |   |
|  |     // Parent process code                        |   |
|  |     printf("Child PID: %d\n", pid);               |   |
|  | }                                                 |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### exec() Family

```
+----------------------------------------------------------+
|                   EXEC() SYSTEM CALLS                     |
+----------------------------------------------------------+
|                                                          |
|  exec() replaces current process image with new program  |
|                                                          |
|  Before exec():           After exec():                  |
|  +----------+             +----------+                   |
|  | Program A|   exec()    | Program B|                   |
|  | PID=1001 | ----------> | PID=1001 | (Same PID!)       |
|  +----------+             +----------+                   |
|                                                          |
|  exec() Variants:                                        |
|  +--------+-----------------------------------------------+
|  | execl  | List of arguments                            |
|  | execv  | Array (vector) of arguments                  |
|  | execle | List + environment                           |
|  | execve | Vector + environment                         |
|  | execlp | Search PATH + list                           |
|  | execvp | Search PATH + vector                         |
|  +--------+-----------------------------------------------+
|                                                          |
|  Common Pattern: fork() + exec()                         |
|  +--------------------------------------------------+   |
|  | pid = fork();                                     |   |
|  | if (pid == 0) {                                   |   |
|  |     execvp("ls", args);  // Child runs ls         |   |
|  |     // Only reached if exec fails                 |   |
|  | }                                                 |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### wait() System Call

```
+----------------------------------------------------------+
|                   WAIT() SYSTEM CALL                      |
+----------------------------------------------------------+
|                                                          |
|  Parent waits for child to terminate                     |
|                                                          |
|  Without wait():                With wait():             |
|  +--------+  +--------+         +--------+  +--------+   |
|  | Parent |  | Child  |         | Parent |  | Child  |   |
|  +--------+  +--------+         +--------+  +--------+   |
|      |           |                  |           |        |
|      |           | exit()           |           | exit() |
|      |           v                  |           v        |
|      |       +--------+             | wait()  +--------+ |
|      |       | Zombie |             |<--------|  Gone  | |
|      v       +--------+             v         +--------+ |
|   (continues)                    (continues)             |
|                                                          |
|  Functions:                                              |
|  - wait(&status)      : Wait for any child               |
|  - waitpid(pid, &status, options) : Wait for specific    |
|  - waitid()           : More flexible                    |
|                                                          |
|  Status Macros:                                          |
|  - WIFEXITED(status)  : Normal termination?              |
|  - WEXITSTATUS(status): Exit code                        |
|  - WIFSIGNALED(status): Killed by signal?                |
|  - WTERMSIG(status)   : Signal number                    |
|                                                          |
+----------------------------------------------------------+
```

## Signals

```
+----------------------------------------------------------+
|                      SIGNALS                              |
+----------------------------------------------------------+
|                                                          |
|  Signals are software interrupts sent to processes       |
|                                                          |
|  Common Signals:                                         |
|  +----------+-----+-----------------------------------+  |
|  | SIGHUP   |  1  | Hangup (terminal closed)          |  |
|  | SIGINT   |  2  | Interrupt (Ctrl+C)                |  |
|  | SIGQUIT  |  3  | Quit (Ctrl+\)                     |  |
|  | SIGKILL  |  9  | Kill (cannot be caught)           |  |
|  | SIGSEGV  | 11  | Segmentation fault                |  |
|  | SIGTERM  | 15  | Termination request               |  |
|  | SIGSTOP  | 19  | Stop (cannot be caught)           |  |
|  | SIGTSTP  | 20  | Terminal stop (Ctrl+Z)            |  |
|  | SIGCONT  | 18  | Continue if stopped               |  |
|  | SIGCHLD  | 17  | Child status changed              |  |
|  +----------+-----+-----------------------------------+  |
|                                                          |
|  Sending Signals:                                        |
|  $ kill -SIGTERM 1234    # Send SIGTERM to PID 1234     |
|  $ kill -9 1234          # Send SIGKILL (force kill)    |
|  $ killall firefox       # Kill all firefox processes   |
|  $ pkill -u john         # Kill all of user john's      |
|                                                          |
|  Signal Handling:                                        |
|  - Default action (terminate, ignore, stop)              |
|  - Custom handler (signal() or sigaction())              |
|  - SIGKILL and SIGSTOP cannot be caught                  |
|                                                          |
+----------------------------------------------------------+
```

## Process Monitoring Commands

### ps Command

```
+----------------------------------------------------------+
|                    PS COMMAND                             |
+----------------------------------------------------------+
|                                                          |
|  ps - Report process status                              |
|                                                          |
|  Common Usage:                                           |
|  +--------------------------------------------------+   |
|  | ps                 | Current shell processes      |   |
|  | ps -e              | All processes                |   |
|  | ps -ef             | Full format                  |   |
|  | ps aux             | BSD-style all processes      |   |
|  | ps -u username     | Processes by user            |   |
|  | ps -p 1234         | Specific PID                 |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example Output (ps aux):                                |
|  USER   PID %CPU %MEM    VSZ   RSS TTY  STAT START TIME CMD|
|  root     1  0.0  0.1 167784 13192 ?    Ss   Jan01  0:12 systemd|
|  alice 1234  2.5  1.5 285732 123456 pts/0 Sl  10:00  1:23 firefox|
|                                                          |
|  Columns:                                                |
|  - USER: Process owner                                   |
|  - PID: Process ID                                       |
|  - %CPU: CPU usage                                       |
|  - %MEM: Memory usage                                    |
|  - VSZ: Virtual memory size                              |
|  - RSS: Resident set size (physical memory)              |
|  - TTY: Controlling terminal                             |
|  - STAT: Process state                                   |
|                                                          |
+----------------------------------------------------------+
```

### top Command

```
+----------------------------------------------------------+
|                     TOP COMMAND                           |
+----------------------------------------------------------+
|                                                          |
|  top - Dynamic process viewer                            |
|                                                          |
|  Display:                                                |
|  +--------------------------------------------------+   |
|  | top - 10:00:00 up 5 days, 2:30, 3 users          |   |
|  | Tasks: 200 total, 2 running, 198 sleeping        |   |
|  | %Cpu(s): 15.0 us, 5.0 sy, 0.0 ni, 79.0 id        |   |
|  | MiB Mem: 16000.0 total, 8000.0 free, 6000.0 used |   |
|  | MiB Swap: 2000.0 total, 2000.0 free, 0.0 used    |   |
|  |                                                   |   |
|  | PID USER     PR  NI    VIRT    RES    SHR S %CPU |   |
|  | 1234 alice   20   0  285732 123456  45678 S 25.0 |   |
|  | 5678 bob     20   0  123456  67890  12345 S 10.0 |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Interactive Commands:                                   |
|  - k: Kill process (enter PID)                           |
|  - r: Renice process (change priority)                   |
|  - q: Quit                                               |
|  - M: Sort by memory                                     |
|  - P: Sort by CPU                                        |
|  - 1: Show individual CPUs                               |
|                                                          |
|  Variants: htop (enhanced), atop (historical)            |
|                                                          |
+----------------------------------------------------------+
```

### pstree Command

```
+----------------------------------------------------------+
|                   PSTREE COMMAND                          |
+----------------------------------------------------------+
|                                                          |
|  pstree - Display process tree                           |
|                                                          |
|  $ pstree                                                |
|  systemd-+-ModemManager---2*[{ModemManager}]             |
|          |-NetworkManager---2*[{NetworkManager}]         |
|          |-accounts-daemon---2*[{accounts-daemon}]       |
|          |-agetty                                        |
|          |-sshd-+-sshd---sshd---bash---pstree            |
|          |      `-sshd---sshd---bash                     |
|          |-systemd-journal                               |
|          `-systemd-logind                                |
|                                                          |
|  Options:                                                |
|  - pstree -p    : Show PIDs                              |
|  - pstree -u    : Show user changes                      |
|  - pstree 1234  : Tree from specific PID                 |
|  - pstree user  : Tree for specific user                 |
|                                                          |
+----------------------------------------------------------+
```

## Process Priority and Nice Values

```
+----------------------------------------------------------+
|               PROCESS PRIORITY (NICE)                     |
+----------------------------------------------------------+
|                                                          |
|  Nice values range: -20 (highest priority) to 19 (lowest)|
|                                                          |
|  +--------+-------------------------------------------+  |
|  | Range  | Who can use                               |  |
|  +--------+-------------------------------------------+  |
|  | -20 to -1 | Root only (higher priority)           |  |
|  | 0         | Default priority                      |  |
|  | 1 to 19   | Any user (lower priority)             |  |
|  +--------+-------------------------------------------+  |
|                                                          |
|  Commands:                                               |
|  +--------------------------------------------------+   |
|  | nice -n 10 command    | Start with nice value 10 |   |
|  | renice 5 -p 1234      | Change PID 1234 to nice 5|   |
|  | renice -5 -u john     | User john's processes    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Priority Calculation:                                   |
|  PR (Priority) = 20 + Nice Value                         |
|                                                          |
|  Example:                                                |
|  Nice = 0  -> PR = 20 (normal)                           |
|  Nice = 10 -> PR = 30 (lower priority)                   |
|  Nice = -10 -> PR = 10 (higher priority)                 |
|                                                          |
+----------------------------------------------------------+
```

## Background and Foreground Processes

```
+----------------------------------------------------------+
|          BACKGROUND AND FOREGROUND PROCESSES              |
+----------------------------------------------------------+
|                                                          |
|  Foreground: Attached to terminal, receives input        |
|  Background: Detached, runs independently                |
|                                                          |
|  Commands:                                               |
|  +--------------------------------------------------+   |
|  | command &          | Start in background          |   |
|  | Ctrl+Z             | Suspend foreground process   |   |
|  | bg                 | Resume suspended in background|  |
|  | fg                 | Bring to foreground          |   |
|  | jobs               | List background jobs         |   |
|  | jobs -l            | List with PIDs               |   |
|  | fg %1              | Bring job 1 to foreground    |   |
|  | kill %1            | Kill job 1                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example Session:                                        |
|  $ long_command &                                        |
|  [1] 1234                                                |
|  $ jobs                                                  |
|  [1]+  Running    long_command &                         |
|  $ fg %1                                                 |
|  long_command                                            |
|  ^Z                                                      |
|  [1]+  Stopped    long_command                           |
|  $ bg %1                                                 |
|  [1]+ long_command &                                     |
|                                                          |
+----------------------------------------------------------+
```

## Daemon Processes

```
+----------------------------------------------------------+
|                   DAEMON PROCESSES                        |
+----------------------------------------------------------+
|                                                          |
|  Daemon: Background process that runs continuously       |
|                                                          |
|  Characteristics:                                        |
|  - No controlling terminal (TTY = ?)                     |
|  - Usually started at boot                               |
|  - Parent is often init/systemd (PPID = 1)               |
|  - Names often end with 'd' (sshd, httpd, crond)         |
|                                                          |
|  Creating a Daemon:                                      |
|  1. Fork and exit parent                                 |
|  2. Create new session (setsid)                          |
|  3. Change directory to /                                |
|  4. Close file descriptors                               |
|  5. Redirect stdin/stdout/stderr to /dev/null           |
|                                                          |
|  Modern Way: Use systemd service unit                    |
|                                                          |
+----------------------------------------------------------+
```

## systemd and Service Management

```
+----------------------------------------------------------+
|               SYSTEMD SERVICE MANAGEMENT                  |
+----------------------------------------------------------+
|                                                          |
|  systemd - System and service manager (PID 1)            |
|                                                          |
|  Commands (systemctl):                                   |
|  +--------------------------------------------------+   |
|  | systemctl start sshd    | Start service           |   |
|  | systemctl stop sshd     | Stop service            |   |
|  | systemctl restart sshd  | Restart service         |   |
|  | systemctl status sshd   | Show status             |   |
|  | systemctl enable sshd   | Enable at boot          |   |
|  | systemctl disable sshd  | Disable at boot         |   |
|  | systemctl list-units    | List all units          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example Status Output:                                  |
|  $ systemctl status sshd                                 |
|  * sshd.service - OpenSSH server daemon                  |
|     Loaded: loaded (/usr/lib/systemd/system/sshd.service)|
|     Active: active (running) since Mon 2024-01-01        |
|   Main PID: 1234 (sshd)                                  |
|      Tasks: 1 (limit: 4915)                              |
|     Memory: 3.2M                                         |
|     CGroup: /system.slice/sshd.service                   |
|             `-1234 /usr/sbin/sshd -D                     |
|                                                          |
+----------------------------------------------------------+
```

## /proc Filesystem for Processes

```
+----------------------------------------------------------+
|              /PROC PROCESS INFORMATION                    |
+----------------------------------------------------------+
|                                                          |
|  /proc/[pid]/ - Directory for each process               |
|                                                          |
|  Important Files:                                        |
|  +--------------------------------------------------+   |
|  | cmdline  | Command line arguments                 |   |
|  | cwd      | Current working directory (symlink)    |   |
|  | environ  | Environment variables                  |   |
|  | exe      | Executable file (symlink)              |   |
|  | fd/      | Open file descriptors                  |   |
|  | maps     | Memory mappings                        |   |
|  | stat     | Process status                         |   |
|  | status   | Human-readable status                  |   |
|  | task/    | Thread information                     |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example:                                                |
|  $ cat /proc/1234/status                                 |
|  Name:   firefox                                         |
|  State:  S (sleeping)                                    |
|  Pid:    1234                                            |
|  PPid:   1000                                            |
|  Uid:    1000    1000    1000    1000                    |
|  VmSize: 285732 kB                                       |
|  VmRSS:  123456 kB                                       |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **fork():** Creates child process (returns 0 to child, PID to parent)
2. **exec():** Replaces process image with new program
3. **wait():** Parent waits for child to terminate
4. **SIGKILL (9):** Cannot be caught or ignored
5. **Nice values:** -20 to 19 (lower = higher priority)
6. **Zombie:** Terminated but parent hasn't called wait()

**Common Questions:**
- Explain fork-exec model
- What are zombie processes?
- Difference between SIGTERM and SIGKILL
- How to change process priority?

## Summary

```
+----------------------------------------------------------+
|          LINUX PROCESS MANAGEMENT SUMMARY                 |
+----------------------------------------------------------+
|                                                          |
|  PROCESS CREATION:                                       |
|  - fork(): Create child process                          |
|  - exec(): Replace process image                         |
|  - wait(): Wait for child termination                    |
|                                                          |
|  SIGNALS:                                                |
|  - SIGINT (2): Interrupt (Ctrl+C)                        |
|  - SIGKILL (9): Force kill                               |
|  - SIGTERM (15): Termination request                     |
|                                                          |
|  MONITORING:                                             |
|  - ps: Static process listing                            |
|  - top: Dynamic process viewer                           |
|  - pstree: Process hierarchy                             |
|                                                          |
|  PRIORITY:                                               |
|  - nice: Start with modified priority                    |
|  - renice: Change running process priority               |
|                                                          |
|  SERVICE MANAGEMENT:                                     |
|  - systemctl: Manage systemd services                    |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Processes** are instances of executing programs with unique PIDs
2. **fork()** creates child as copy; **exec()** replaces process image
3. **wait()** prevents zombie processes by reaping children
4. **Signals** provide inter-process communication mechanism
5. **Nice values** control scheduling priority (-20 to 19)
6. **Daemons** are background processes without terminal
7. **systemd** manages services in modern Linux
8. **/proc** provides process information interface
